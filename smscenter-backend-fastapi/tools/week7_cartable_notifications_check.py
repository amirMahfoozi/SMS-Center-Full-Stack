from __future__ import annotations

import sys
from typing import Any, Dict

import requests

BASE_URL = 'http://localhost:30036'
EMAIL = 'admin@example.com'
PASSWORD = 'admin1234'


def ok(name: str, status: bool, note: str = '') -> bool:
    print(f'{name:<42} {"OK" if status else "FAIL"} {note}')
    return status


def main() -> int:
    passed = True
    login = requests.post(f'{BASE_URL}/authenticate', json={'email': EMAIL, 'password': PASSWORD}, timeout=10)
    passed &= ok('login', login.status_code == 200, str(login.status_code))
    token = login.json().get('token') or login.json().get('access_token')
    passed &= ok('token received', bool(token))
    headers = {'Authorization': f'Bearer {token}'}

    for resource in ['Cartable', 'Notifications', 'Payments', 'Invoice', 'Accountent']:
        r = requests.get(f'{BASE_URL}/{resource}', params={'paginate': 'false'}, headers=headers, timeout=10)
        data: Any = r.json() if r.status_code == 200 else []
        passed &= ok(f'{resource} list', r.status_code == 200 and isinstance(data, list) and len(data) > 0, f'{len(data) if isinstance(data, list) else 0} rows')

    meta = requests.get(f'{BASE_URL}/Entitydefin', params={'paginate': 'false', 'search': 'endpoint:/Cartable'}, headers=headers, timeout=10)
    meta_data = meta.json() if meta.status_code == 200 else []
    passed &= ok('Cartable metadata', meta.status_code == 200 and len(meta_data) > 0)

    nc = requests.get(f'{BASE_URL}/NotificationCenter/', params={'limit': 20, 'include_read': 'true'}, headers=headers, timeout=10)
    nc_data: Dict[str, Any] = nc.json() if nc.status_code == 200 else {}
    passed &= ok('NotificationCenter summary', nc.status_code == 200 and 'items' in nc_data and 'summary' in nc_data)

    print('\nResult:', 'PASS' if passed else 'FAIL')
    return 0 if passed else 1


if __name__ == '__main__':
    sys.exit(main())
