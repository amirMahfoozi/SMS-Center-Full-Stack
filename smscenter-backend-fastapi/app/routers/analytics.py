from __future__ import annotations

import math
from datetime import datetime, timedelta, timezone
from typing import Any, Dict, List

from fastapi import APIRouter, Depends, Query

from app.dependencies.auth import get_current_user

router = APIRouter(tags=['analytics'])

PERSIAN_ARABIC_DIGITS = str.maketrans('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩', '01234567890123456789')

FIELD_PROFILES: Dict[str, Dict[str, Any]] = {
    'partnumber': {'label': 'Submitted SMS', 'base': 382000, 'amplitude': 0.22, 'unit': 'messages'},
    'sent': {'label': 'Sent SMS', 'base': 365000, 'amplitude': 0.18, 'unit': 'messages'},
    'delivered': {'label': 'Delivered SMS', 'base': 351000, 'amplitude': 0.17, 'unit': 'messages'},
    'reported': {'label': 'DLR Reports', 'base': 342000, 'amplitude': 0.16, 'unit': 'reports'},
    'queued': {'label': 'Queued SMS', 'base': 8200, 'amplitude': 0.35, 'unit': 'messages'},
    'attempts': {'label': 'Submit Attempts', 'base': 394000, 'amplitude': 0.20, 'unit': 'attempts'},
    'totalsegment': {'label': 'SMS Segments', 'base': 512000, 'amplitude': 0.20, 'unit': 'segments'},
    'refnumber': {'label': 'Reference Numbers', 'base': 374000, 'amplitude': 0.18, 'unit': 'refs'},
    'priceclient': {'label': 'Client Price', 'base': 15200, 'amplitude': 0.14, 'unit': 'USD'},
    'pricevendor': {'label': 'Vendor Cost', 'base': 9870, 'amplitude': 0.12, 'unit': 'USD'},
    'margin': {'label': 'Gross Margin', 'base': 5330, 'amplitude': 0.20, 'unit': 'USD'},
    'marginperattempts': {'label': 'Margin / 1K Attempts', 'base': 13.8, 'amplitude': 0.16, 'unit': 'USD'},
    'mbr': {'label': 'MBR', 'base': 97.4, 'amplitude': 0.015, 'unit': '%'},
    'deliverydelay': {'label': 'Delivery Delay', 'base': 2.8, 'amplitude': 0.35, 'unit': 'sec'},
    'sentdelay': {'label': 'Submit Delay', 'base': 0.9, 'amplitude': 0.40, 'unit': 'sec'},
    'timereported': {'label': 'Time To Report', 'base': 5.7, 'amplitude': 0.30, 'unit': 'sec'},
    'timequeued': {'label': 'Queue Time', 'base': 1.4, 'amplitude': 0.45, 'unit': 'sec'},
    'msglength': {'label': 'Average Message Length', 'base': 128, 'amplitude': 0.08, 'unit': 'chars'},
}


def _normalize_text(value: str | None) -> str:
    return (value or '').translate(PERSIAN_ARABIC_DIGITS).strip().lower()


def _parse_duration(value: str | None, default_number: int, default_unit: str = 'd') -> tuple[int, str]:
    text = _normalize_text(value)
    if not text:
        return default_number, default_unit
    number = ''.join(ch for ch in text if ch.isdigit())
    unit = ''.join(ch for ch in text if ch.isalpha()) or default_unit
    return int(number or default_number), unit


def _bucket_count(period: str, interval: str) -> int:
    p_num, p_unit = _parse_duration(period, 365, 'd')
    i_num, i_unit = _parse_duration(interval, 30, 'd')
    if p_unit == 'd' and p_num <= 1 and i_unit == 'h':
        return 25
    if p_unit == 'd' and p_num <= 7:
        return 8
    if p_unit == 'd' and p_num <= 30:
        return 31
    if p_unit == 'd' and p_num >= 365:
        return 13
    return max(6, min(40, int(math.ceil(p_num / max(i_num, 1))) + 1))


def _profile(field: str) -> Dict[str, Any]:
    return FIELD_PROFILES.get(_normalize_text(field), FIELD_PROFILES['partnumber'])


def _series_values(field: str, count: int) -> List[float | int]:
    profile = _profile(field)
    base = float(profile['base'])
    amplitude = float(profile['amplitude'])
    key = _normalize_text(field)
    values: List[float | int] = []
    for index in range(count):
        seasonal = math.sin((index + 2) * 0.78) * amplitude
        weekly = math.cos((index + 1) * 0.37) * amplitude * 0.45
        growth = 1 + (index / max(count - 1, 1)) * 0.08
        value = base * max(0.05, 1 + seasonal + weekly) * growth
        if key in {'mbr'}:
            value = min(99.8, max(90, value))
            values.append(round(value, 2))
        elif 'delay' in key or key.startswith('time') or key == 'marginperattempts':
            values.append(round(value, 2))
        else:
            values.append(int(round(value)))
    return values


def _timestamp_for_bucket(index: int, count: int, interval: str) -> str:
    _, i_unit = _parse_duration(interval, 30, 'd')
    now = datetime.now(timezone.utc).replace(minute=0, second=0, microsecond=0)
    if i_unit == 'h':
        dt = now - timedelta(hours=(count - index - 1))
    else:
        interval_num, _ = _parse_duration(interval, 1, 'd')
        dt = now - timedelta(days=(count - index - 1) * max(interval_num, 1))
    return dt.isoformat()


def _interval_payload(field: str, period: str, interval: str) -> List[Dict[str, Any]]:
    count = _bucket_count(period, interval)
    values = _series_values(field, count)
    normalized_field = _normalize_text(field) or 'partnumber'
    field_key = f'sum({normalized_field}field)'
    items: List[Dict[str, Any]] = []
    for index, value in enumerate(values):
        items.append({
            'id': f'{normalized_field}_{index + 1}',
            'first(ts)': _timestamp_for_bucket(index, count, interval),
            'cnt': value,
            'value': value,
            field_key: value,
            # Older Angular chart code reads this key regardless of the selected field.
            'sum(partnumberfield)': value,
        })
    return items


@router.get('/queryBase/interval')
def query_base_interval(
    field: str = Query('partnumber'),
    tbl: str = Query('smspart'),
    period: str = Query('365d'),
    interval: str = Query('30d'),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> List[Dict[str, Any]]:
    """SMS analytical cube interval endpoint.

    The original frontend expects a legacy endpoint named queryBase/interval.
    Return deterministic SMS
    operations numbers instead of connecting to a telecom analytics database.
    """
    return _interval_payload(field, period, interval)


@router.get('/SmsStatistics')
def sms_statistics(
    search: str = Query('', description='Legacy SQL-like query string from Angular reports'),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> List[Dict[str, Any]]:
    text = _normalize_text(search)

    field = 'partnumber'
    for candidate in FIELD_PROFILES:
        if f'{candidate}field' in text or f'sum({candidate}' in text:
            field = candidate
            break

    if 'ownerfield' in text or 'group by ownerfield' in text:
        owners = ['Alpha Telecom', 'Orion Messaging', 'Nova Partner', 'Global Wholesale', 'Internal Operations']
        values = _series_values(field, len(owners))
        return [
            {'id': f'{field}_owner_{index}', 'ownerfield': owner, 'cnt': values[index], 'value': values[index]}
            for index, owner in enumerate(owners)
        ]

    day_period = 30
    if 'interval(1d)' in text:
        day_period = 1
    elif 'interval(7d)' in text:
        day_period = 7
    elif 'interval(30d)' in text:
        day_period = 30
    elif 'interval(365d)' in text:
        day_period = 365

    interval = '1h' if day_period == 1 else ('30d' if day_period == 365 else '1d')
    period = f'{day_period}d'
    payload = _interval_payload(field, period, interval)
    return [{'id': row['id'], 'cnt': row['cnt'], 'first(ts)': row['first(ts)']} for row in payload]


@router.get('/DashboardStats')
def dashboard_stats(current_user: Dict[str, Any] = Depends(get_current_user)) -> Dict[str, Any]:
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    submitted = [318000, 336500, 352000, 371000, 394500, 421000, 448200, 463000, 482500, 509000, 531000, 558000]
    delivered = [303500, 322200, 337600, 356400, 380500, 405200, 431100, 445300, 465100, 489600, 511200, 539300]
    revenue = [9300, 9800, 10120, 10800, 11780, 12640, 13410, 13980, 14650, 15380, 16150, 16930]
    cost = [6100, 6420, 6700, 7110, 7620, 8180, 8640, 9020, 9490, 9910, 10420, 10980]
    failed = 12640
    queued = 3840
    delivery_rate = round(sum(delivered) / sum(submitted) * 100, 2)
    gross_margin = sum(revenue) - sum(cost)

    return {
        'generatedAt': datetime.now(timezone.utc).isoformat(),
        'kpis': [
            {'label': 'Submitted SMS', 'value': sum(submitted), 'unit': 'messages', 'trend': '+12.8%', 'description': 'Total A2P/OTP traffic this year', 'icon': 'bx bx-send', 'tone': 'primary'},
            {'label': 'Delivered SMS', 'value': sum(delivered), 'unit': 'messages', 'trend': '+11.4%', 'description': 'Messages with positive DLR/report status', 'icon': 'bx bx-check-circle', 'tone': 'success'},
            {'label': 'Delivery Rate', 'value': delivery_rate, 'unit': '%', 'trend': '+0.9%', 'description': 'Delivered divided by submitted messages', 'icon': 'bx bx-pulse', 'tone': 'info'},
            {'label': 'Gross Margin', 'value': gross_margin, 'unit': 'USD', 'trend': '+18.3%', 'description': 'Client revenue minus vendor route cost', 'icon': 'bx bx-trending-up', 'tone': 'warning'},
            {'label': 'Queued / Failed', 'value': f'{queued} / {failed}', 'unit': '', 'trend': '-4.2%', 'description': 'Operational backlog and failed submissions', 'icon': 'bx bx-error-circle', 'tone': 'danger'},
            {'label': 'Active Routes', 'value': 18, 'unit': 'routes', 'trend': '+3', 'description': 'Enabled routing rules and vendor paths', 'icon': 'bx bx-git-branch', 'tone': 'purple'},
        ],
        'traffic': {
            'categories': months,
            'series': [
                {'name': 'Submitted', 'data': submitted},
                {'name': 'Delivered', 'data': delivered},
            ],
        },
        'status': {
            'labels': ['Delivered', 'Reported', 'Queued', 'Failed', 'Rejected'],
            'series': [86.7, 7.9, 2.1, 2.4, 0.9],
        },
        'carriers': {
            'categories': ['MCI Gateway', 'MTN Gateway', 'Global Connect', 'Backup SMPP', 'HTTP Gateway'],
            'series': [{'name': 'SMS Volume', 'data': [1480000, 1215000, 812000, 356000, 224000]}],
        },
        'revenue': {
            'categories': months,
            'series': [
                {'name': 'Client Revenue', 'data': revenue},
                {'name': 'Vendor Cost', 'data': cost},
            ],
        },
        'topAccounts': [
            {'name': 'Alpha Telecom Account', 'traffic': 1482000, 'deliveryRate': 97.3, 'revenue': 42650, 'status': 'Active'},
            {'name': 'Orion Messaging Account', 'traffic': 1089000, 'deliveryRate': 96.5, 'revenue': 31180, 'status': 'Active'},
            {'name': 'Nova Partner Account', 'traffic': 412000, 'deliveryRate': 94.7, 'revenue': 9340, 'status': 'Pending'},
            {'name': 'Internal Operations', 'traffic': 58000, 'deliveryRate': 98.1, 'revenue': 0, 'status': 'Testing'},
        ],
        'routeHealth': [
            {'route': 'Iran Primary Route', 'carrier': 'MCI Gateway', 'asr': 62.4, 'dlr': 97.1, 'mbr': 98.4, 'latency': '0.8s', 'status': 'Healthy'},
            {'route': 'Iran Secondary Route', 'carrier': 'MTN Gateway', 'asr': 59.8, 'dlr': 96.2, 'mbr': 97.6, 'latency': '1.1s', 'status': 'Healthy'},
            {'route': 'Global Backup Route', 'carrier': 'Global Connect', 'asr': 53.1, 'dlr': 93.8, 'mbr': 95.1, 'latency': '2.4s', 'status': 'Watch'},
        ],
        'channelStatus': [
            {'name': 'SMPP MCI Primary', 'protocol': 'SMPP', 'mps': 420, 'queue': 184, 'status': 'Online'},
            {'name': 'SMPP MTN Secondary', 'protocol': 'SMPP', 'mps': 310, 'queue': 92, 'status': 'Online'},
            {'name': 'HTTP Global Gateway', 'protocol': 'HTTP', 'mps': 120, 'queue': 38, 'status': 'Testing'},
        ],
        'alerts': [
            {'severity': 'Warning', 'title': 'Delivery delay above threshold', 'message': 'Global backup route p95 delay reached 8.2 seconds.'},
            {'severity': 'Info', 'title': 'Rate sheet parsed', 'message': 'MCI May rate sheet is ready for compilation.'},
            {'severity': 'Critical', 'title': 'Negative margin watch', 'message': 'One test route has vendor cost higher than client price.'},
        ],
    }
