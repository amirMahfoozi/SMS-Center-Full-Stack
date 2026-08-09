from __future__ import annotations

import sys
from typing import Any

import requests

BASE_URL = 'http://localhost:30036'
EMAIL = 'admin@example.com'
PASSWORD = 'admin1234'


def ok(name: str, condition: bool, detail: str = '') -> bool:
    status = 'OK' if condition else 'FAIL'
    print(f'{name:<42} {status:<5} {detail}')
    return condition


def get_json(path: str, token: str) -> Any:
    response = requests.get(f'{BASE_URL}{path}', headers={'Authorization': f'Bearer {token}'}, timeout=15)
    response.raise_for_status()
    return response.json()


def main() -> int:
    auth = requests.post(f'{BASE_URL}/authenticate', json={'email': EMAIL, 'password': PASSWORD}, timeout=15)
    if not ok('login', auth.status_code == 200, str(auth.status_code)):
        return 1
    token = auth.json().get('token') or auth.json().get('access_token') or auth.json().get('jwt')
    if not ok('token received', bool(token)):
        return 1

    checks: list[bool] = []
    dashboard = get_json('/DashboardStats', token)
    checks.append(ok('DashboardStats.kpis', len(dashboard.get('kpis', [])) >= 6))
    checks.append(ok('DashboardStats.traffic series', len(dashboard.get('traffic', {}).get('series', [])) >= 2))
    checks.append(ok('DashboardStats.status donut', len(dashboard.get('status', {}).get('series', [])) >= 5))
    checks.append(ok('DashboardStats.carrier chart', len(dashboard.get('carriers', {}).get('categories', [])) >= 5))
    checks.append(ok('DashboardStats.top accounts', len(dashboard.get('topAccounts', [])) >= 4))
    checks.append(ok('DashboardStats.route health', len(dashboard.get('routeHealth', [])) >= 3))

    for field in ['partnumber', 'delivered', 'margin', 'deliverydelay', 'mbr', 'priceclient', 'pricevendor']:
        rows = get_json(f'/queryBase/interval?field={field}&tbl=smspart&period=365d&interval=30d', token)
        checks.append(ok(f'queryBase/interval {field}', len(rows) >= 12 and 'sum(partnumberfield)' in rows[0]))

    stats = get_json('/SmsStatistics?search=select%20cnt,ownerfield%20from%20demo%20group%20by%20ownerfield', token)
    checks.append(ok('SmsStatistics ownerfield', len(stats) >= 5 and 'ownerfield' in stats[0]))

    print('\nResult:', 'PASS' if all(checks) else 'FAIL')
    return 0 if all(checks) else 1


if __name__ == '__main__':
    sys.exit(main())
