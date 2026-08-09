from __future__ import annotations

import sys
from typing import Any, Dict, List

import requests

BASE_URL = 'http://localhost:30036'


def ok(label: str, passed: bool, note: str = '') -> None:
    status = 'OK' if passed else 'FAIL'
    print(f'{label:<42} {status:<5} {note}')
    if not passed:
        raise SystemExit(1)


def main() -> None:
    session = requests.Session()
    login = session.post(f'{BASE_URL}/authenticate', json={'email': 'admin@example.com', 'password': 'admin1234'}, timeout=10)
    ok('login admin', login.status_code == 200, str(login.status_code))
    token = login.json().get('token') or login.json().get('access_token')
    ok('token received', bool(token))
    session.headers.update({'Authorization': f'Bearer {token}'})

    shortcuts = session.get(f'{BASE_URL}/ShortCut', params={'paginate': 'false', 'search': 'ownerId~admin@example.com'}, timeout=10)
    ok('shortcut list', shortcuts.status_code == 200 and isinstance(shortcuts.json(), list), str(shortcuts.status_code))
    ok('shortcut seed rows', len(shortcuts.json()) >= 4, f'{len(shortcuts.json())} rows')

    payload = {
        'title': 'QA Shortcut',
        'shortDescription': 'Created by Week 7 final polish check',
        'iconField': 'bx bx-check-circle',
        'urlfield': '/AdminDashboard',
        'orderField': 99,
        'ownerId': 'admin@example.com',
        'status': 'Active',
    }
    created = session.post(f'{BASE_URL}/ShortCut', json=payload, timeout=10)
    ok('shortcut create', created.status_code == 200, str(created.status_code))
    shortcut_id = created.json().get('id')
    ok('shortcut id', bool(shortcut_id), str(shortcut_id))
    deleted = session.delete(f'{BASE_URL}/ShortCut/{shortcut_id}', timeout=10)
    ok('shortcut delete', deleted.status_code == 200, str(deleted.status_code))

    metadata = session.get(f'{BASE_URL}/Entitydefin', params={'paginate': 'false', 'search': 'endpoint:/Contact'}, timeout=10)
    ok('contact metadata', metadata.status_code == 200 and metadata.json(), str(metadata.status_code))

    rows: List[Dict[str, Any]] = [
        {'firstName': 'ImportQA', 'lastName': 'One', 'mobileNumber': '+989129990001', 'email': 'import.qa1@example.com', 'groupId': 'cg_test', 'status': 'Active'},
        {'firstName': 'ImportQA', 'lastName': 'Two', 'mobileNumber': '+989129990002', 'email': 'import.qa2@example.com', 'groupId': 'cg_test', 'status': 'Active'},
    ]
    imported = session.post(f'{BASE_URL}/Contact/array', json=rows, timeout=10)
    ok('contact array import', imported.status_code == 200 and len(imported.json()) == 2, str(imported.status_code))

    search = session.get(f'{BASE_URL}/Contact', params={'paginate': 'false', 'search': 'firstName~ImportQA'}, timeout=10)
    ok('imported contact search', search.status_code == 200 and len(search.json()) >= 2, f'{len(search.json()) if search.status_code == 200 else search.status_code} rows')

    for item in imported.json():
        if item.get('id'):
            session.delete(f"{BASE_URL}/Contact/{item['id']}", timeout=10)

    print('\nResult: PASS')


if __name__ == '__main__':
    try:
        main()
    except requests.RequestException as exc:
        print(f'FAIL: backend not reachable or request failed: {exc}')
        sys.exit(1)
