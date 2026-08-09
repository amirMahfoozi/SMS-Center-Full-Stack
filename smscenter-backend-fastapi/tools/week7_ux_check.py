from __future__ import annotations

import sys
from typing import Any, Dict

import requests

BASE_URL = 'http://localhost:30036'


def ok(name: str, condition: bool, detail: str = '') -> bool:
    status = 'OK' if condition else 'FAIL'
    print(f'{name:<44} {status:<5} {detail}')
    return condition


def login(email: str, password: str) -> str:
    response = requests.post(f'{BASE_URL}/authenticate', json={'email': email, 'password': password}, timeout=15)
    response.raise_for_status()
    payload = response.json()
    return payload.get('token') or payload.get('access_token')


def get(path: str, token: str) -> Any:
    response = requests.get(f'{BASE_URL}{path}', headers={'Authorization': f'Bearer {token}'}, timeout=15)
    response.raise_for_status()
    return response.json()


def post(path: str, token: str, body: Dict[str, Any] | None = None) -> Any:
    response = requests.post(f'{BASE_URL}{path}', headers={'Authorization': f'Bearer {token}'}, json=body or {}, timeout=15)
    response.raise_for_status()
    return response.json()


def menu_count(token: str) -> int:
    data = get('/MenuModel?orderBy=name&direction=&page=0&size=1000&paginate=true&search=', token)
    return int(data.get('totalElements', 0))


def main() -> int:
    checks: list[bool] = []

    admin_token = login('admin@example.com', 'admin1234')
    checks.append(ok('admin login', bool(admin_token)))

    operator_token = login('operator@example.com', 'operator1234')
    checks.append(ok('operator login', bool(operator_token)))

    partner_token = login('partner@example.com', 'partner1234')
    checks.append(ok('partner login', bool(partner_token)))

    admin_menu = menu_count(admin_token)
    operator_menu = menu_count(operator_token)
    partner_menu = menu_count(partner_token)
    checks.append(ok('admin menu contains full sidebar', admin_menu >= 30, str(admin_menu)))
    checks.append(ok('operator menu is limited', 5 < operator_menu < admin_menu, str(operator_menu)))
    checks.append(ok('partner menu is limited', 3 < partner_menu < admin_menu, str(partner_menu)))

    center = get('/NotificationCenter/?limit=8&include_read=true', admin_token)
    checks.append(ok('notification center total', center.get('total', 0) >= 5, str(center.get('total'))))
    checks.append(ok('notification center unread', center.get('unread', 0) >= 1, str(center.get('unread'))))
    checks.append(ok('notification center severity summary', 'critical' in center.get('summary', {})))

    unread_items = [item for item in center.get('items', []) if not item.get('seen')]
    if unread_items:
        first_id = unread_items[0]['id']
        read_result = post(f'/NotificationCenter/{first_id}/read', admin_token)
        checks.append(ok('mark one notification read', read_result.get('ok') is True, first_id))
    else:
        checks.append(ok('mark one notification read', True, 'no unread item to mark'))

    read_all = post('/NotificationCenter/read-all', admin_token)
    checks.append(ok('mark all notifications read', read_all.get('ok') is True))

    refreshed = get('/NotificationCenter/?limit=8&include_read=true', admin_token)
    checks.append(ok('notification unread after read-all', refreshed.get('unread') == 0, str(refreshed.get('unread'))))

    print('\nResult:', 'PASS' if all(checks) else 'FAIL')
    return 0 if all(checks) else 1


if __name__ == '__main__':
    sys.exit(main())
