#!/usr/bin/env python3
"""Week 5 CRUD compatibility checker for the SMS Center backend.

Run this while the FastAPI backend is running.  It verifies the exact contract
that the Angular generic table pages rely on:

1. Login works and returns a JWT token.
2. /Userent/me works with the token.
3. Each important table resource has Entitydefin metadata.
4. List endpoints support paginate=false and paginate=true.
5. Sorting and search query params do not crash.
6. Optional safe CRUD smoke test: create -> get -> patch -> search -> delete.

The script uses only Python standard library modules, so it does not add any
new dependency to the project.
"""
from __future__ import annotations

import argparse
import json
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass
from typing import Any, Dict, Iterable, List, Optional, Tuple


@dataclass(frozen=True)
class CrudTarget:
    group: str
    route: str
    resource: str
    search_field: str
    sort_field: str
    sample: Dict[str, Any]
    write: bool = True


# This is the same practical list we use for the Week 5 demo path.  It covers
# the pages that should look professional before moving to Week 6 dashboards.
CRUD_TARGETS: List[CrudTarget] = [
    CrudTarget('Administration', '/user', 'Userent', 'email', 'email', {
        'firstName': 'Compatibility',
        'lastName': 'User',
        'email': 'crud.compat.user@example.com',
        'userName': 'crud.compat.user@example.com',
        'password': 'admin1234',
        'roleIds': ['OPERATOR_Rolestore'],
        'active': True,
    }),
    CrudTarget('Administration', '/role', 'Rolestore', 'name', 'name', {'name': 'Compatibility Role', 'description': 'Temporary role created by compatibility check', 'active': True}),
    CrudTarget('Administration', '/privilege', 'Privilegestore', 'name', 'name', {'name': 'Compatibility Privilege', 'description': 'Temporary privilege created by compatibility check', 'active': True}),
    CrudTarget('Administration', '/account', 'Accountent', 'name', 'name', {'name': 'Compatibility Account', 'ownerUserId': 'u_admin', 'accountType': 'Demo', 'creditLimit': 1000, 'currencyId': 'cur_usd', 'status': 'Active', 'description': 'Temporary test row'}),
    CrudTarget('Administration', '/carrier', 'Carrier', 'name', 'name', {'name': 'Compatibility Carrier', 'company': 'CompatCo', 'countryId': 'country_ir', 'mccMnc': '00000', 'status': 'Testing', 'description': 'Temporary test row'}),
    CrudTarget('Administration', '/product', 'Product', 'name', 'name', {'name': 'Compatibility Product', 'type': 'A2P', 'direction': 'Outbound', 'unitId': 'unit_sms', 'status': 'Active', 'description': 'Temporary test row'}),
    CrudTarget('Administration', '/agreement', 'Agreement', 'name', 'name', {'name': 'Compatibility Agreement', 'accountId': 'acc_alpha', 'carrierId': 'car_mci', 'productId': 'prod_a2p', 'status': 'Draft', 'description': 'Temporary test row'}),
    CrudTarget('Administration', '/currency', 'CurrencyUnit', 'code', 'code', {'code': 'TST', 'name': 'Test Currency', 'symbol': 'T', 'precision': 2}),
    CrudTarget('Administration', '/country', 'Country', 'name', 'name', {'name': 'Compatibility Country', 'isoCode': 'TC', 'dialCode': '+000', 'region': 'Demo'}),

    CrudTarget('Messaging', '/smschannel', 'SmsChannel', 'name', 'name', {'name': 'Compatibility Channel', 'protocol': 'HTTP', 'host': 'https://compat.demo.local', 'port': 443, 'carrierId': 'car_demo', 'status': 'Testing'}),
    CrudTarget('Messaging', '/smspoi', 'SmsPoi', 'name', 'name', {'name': 'Compatibility POI', 'ip': '10.0.0.99', 'port': 2775, 'channelIds': ['chan_http_demo'], 'status': 'Standby'}),
    CrudTarget('Messaging', '/smscampaign', 'SmsCampaign', 'name', 'name', {'name': 'Compatibility Campaign', 'shortCodeId': 'sc_1000', 'productId': 'prod_a2p', 'contactGroupId': 'cg_test', 'templateId': 'txt_campaign', 'status': 'Draft', 'description': 'Temporary test row'}),
    CrudTarget('Messaging', '/ShortCode', 'ShortCode', 'code', 'code', {'code': '9999', 'accountId': 'acc_alpha', 'carrierId': 'car_mci', 'status': 'Testing', 'description': 'Temporary test row'}),
    CrudTarget('Messaging', '/smspack', 'SmsPackEntity', 'name', 'name', {'name': 'Compatibility SMS Pack', 'messageCount': 1234, 'price': 12.34, 'currencyId': 'cur_usd', 'status': 'Draft'}),
    CrudTarget('Messaging', '/TextTemplate', 'TextTemplate', 'name', 'name', {'name': 'Compatibility Text Template', 'content': 'Compatibility message body', 'language': 'EN', 'status': 'Draft'}),
    CrudTarget('Messaging', '/contact', 'Contact', 'mobileNumber', 'mobileNumber', {'firstName': 'Compat', 'lastName': 'Contact', 'mobileNumber': '+989129999999', 'email': 'compat.contact@example.com', 'groupId': 'cg_test', 'status': 'Active'}),
    CrudTarget('Messaging', '/contactgroup', 'ContactGroup', 'name', 'name', {'name': 'Compatibility Contact Group', 'description': 'Temporary group', 'contactCount': 0, 'status': 'Active'}),

    CrudTarget('Routing & Rates', '/RoutingRules', 'RoutingRules', 'name', 'name', {'name': 'Compatibility Route', 'routeContextId': 'ctx_ir_a2p', 'carrierIds': ['car_mci'], 'priority': 99, 'status': 'Testing'}),
    CrudTarget('Routing & Rates', '/RouteContext', 'RouteContext', 'name', 'name', {'name': 'Compatibility Context', 'countryId': 'country_ir', 'productId': 'prod_a2p', 'priority': 9, 'description': 'Temporary context'}),
    CrudTarget('Routing & Rates', '/ratecompilation', 'RateCompilation', 'name', 'name', {'name': 'Compatibility Rate Compilation', 'rateSheetId': 'rate_sheet_mci_may', 'effectiveFrom': '2026/06/01 - 00:00', 'status': 'Draft', 'description': 'Temporary test row'}),
    CrudTarget('Routing & Rates', '/emailrule', 'EmailRule', 'name', 'name', {'name': 'Compatibility Email Rule', 'mailFromMask': '*@compat.example', 'subjectMask': '*compat*', 'enabled': True, 'description': 'Temporary rule'}),
    CrudTarget('Routing & Rates', '/autoimprule', 'AutoImpRule', 'name', 'name', {'name': 'Compatibility Import Rule', 'resource': 'Contact', 'fileMask': '*.csv', 'enabled': True, 'description': 'Temporary rule'}),
    CrudTarget('Routing & Rates', '/SmsRatesSettings', 'SmsRatesSettings', 'name', 'name', {'name': 'Compatibility Rate', 'countryId': 'country_ir', 'carrierId': 'car_mci', 'price': 0.01, 'currencyId': 'cur_usd', 'status': 'Testing'}),
    CrudTarget('Routing & Rates', '/MessageLimits', 'MessageLimits', 'name', 'name', {'name': 'Compatibility Limit', 'maxPerMinute': 10, 'maxPerDay': 100, 'accountId': 'acc_alpha', 'status': 'Testing'}),

    CrudTarget('Finance', '/invoice', 'Invoice', 'invoiceNumber', 'invoiceNumber', {'invoiceNumber': 'INV-COMPAT-001', 'accountId': 'acc_alpha', 'amount': 10, 'currencyId': 'cur_usd', 'dueDate': '2026/06/01 - 00:00', 'status': 'Draft'}),
    CrudTarget('Finance', '/payment', 'Payments', 'reference', 'reference', {'reference': 'PAY-COMPAT-001', 'invoiceId': 'inv_001', 'accountId': 'acc_alpha', 'amount': 10, 'paidAt': '2026/06/01 - 00:00', 'status': 'Pending'}),
    CrudTarget('Finance', '/charge', 'Charges', 'name', 'name', {'name': 'Compatibility Charge', 'accountId': 'acc_alpha', 'amount': 10, 'currencyId': 'cur_usd', 'type': 'Test', 'status': 'Open'}),
    CrudTarget('Finance', '/recurringfee', 'RecurringFee', 'name', 'name', {'name': 'Compatibility Recurring Fee', 'accountId': 'acc_alpha', 'amount': 10, 'period': 'Monthly', 'status': 'Active'}),
    CrudTarget('Finance', '/BankAccounts', 'BankAccounts', 'name', 'name', {'name': 'Compatibility Bank Account', 'bankName': 'Compatibility Bank', 'iban': 'COMPAT-IBAN', 'currencyId': 'cur_usd', 'status': 'Testing'}),

    CrudTarget('System', '/Notifications', 'Notifications', 'title', 'title', {'title': 'Compatibility Notification', 'shortDescription': 'Temporary notification', 'type': 'test', 'seen': False}),
    CrudTarget('System', '/ServiceNotifications', 'ServiceNotifications', 'title', 'title', {'title': 'Compatibility Service Notification', 'subject': 'Compatibility subject', 'body': 'Temporary service notification', 'scheduledAt': '2026/06/01 - 00:00', 'status': 'Draft'}),
    CrudTarget('System', '/systemsetting', 'SystemSetting', 'name', 'name', {'name': 'Compatibility Setting', 'value': 'true', 'description': 'Temporary setting', 'active': True}),
    CrudTarget('System', '/MenuModel', 'MenuModel', 'viewName', 'name', {'name': '99-99', 'viewName': 'Compatibility Menu', 'icon': 'bx bx-test-tube', 'urlfield': '/compatibility', 'parentId': None, 'roleName': ['ADMIN_Rolestore'], 'color': '#696cff'}, write=False),
]


class ApiClient:
    def __init__(self, base_url: str, timeout: int = 15) -> None:
        self.base_url = base_url.rstrip('/')
        self.timeout = timeout
        self.token: Optional[str] = None

    def request(self, method: str, path: str, payload: Any = None) -> Tuple[int, Any]:
        url = f"{self.base_url}/{path.lstrip('/')}"
        data: Optional[bytes] = None
        headers = {'Accept': 'application/json'}
        if payload is not None:
            data = json.dumps(payload).encode('utf-8')
            headers['Content-Type'] = 'application/json'
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        req = urllib.request.Request(url, data=data, headers=headers, method=method.upper())
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                raw = resp.read().decode('utf-8')
                if not raw:
                    return resp.status, None
                try:
                    return resp.status, json.loads(raw)
                except json.JSONDecodeError:
                    return resp.status, raw
        except urllib.error.HTTPError as exc:
            raw = exc.read().decode('utf-8', errors='replace')
            try:
                body: Any = json.loads(raw)
            except json.JSONDecodeError:
                body = raw
            return exc.code, body
        except urllib.error.URLError as exc:
            raise RuntimeError(f'Cannot connect to {self.base_url}. Is uvicorn running? ({exc})') from exc

    def get(self, path: str) -> Tuple[int, Any]:
        return self.request('GET', path)

    def post(self, path: str, payload: Any) -> Tuple[int, Any]:
        return self.request('POST', path, payload)

    def patch(self, path: str, payload: Any) -> Tuple[int, Any]:
        return self.request('PATCH', path, payload)

    def delete(self, path: str) -> Tuple[int, Any]:
        return self.request('DELETE', path)


def encode_query(params: Dict[str, Any]) -> str:
    return urllib.parse.urlencode(params, doseq=True, safe=':/~')


def list_url(resource: str, *, paginate: bool, search: str = '', order_by: str = '', direction: str = '') -> str:
    return f"{resource}?" + encode_query({
        'orderBy': order_by,
        'direction': direction,
        'page': 1 if paginate else 0,
        'size': 10,
        'paginate': str(paginate).lower(),
        'search': search,
    })


def first_content(payload: Any) -> List[Dict[str, Any]]:
    if isinstance(payload, list):
        return payload
    if isinstance(payload, dict) and isinstance(payload.get('content'), list):
        return payload['content']
    return []


def has_metadata(payload: Any) -> bool:
    items = first_content(payload)
    if not items:
        return False
    first = items[0]
    return isinstance(first, dict) and bool(first.get('fields')) and bool(first.get('endpoint'))


def assert_status(status: int, expected: Iterable[int] = (200,)) -> Optional[str]:
    if status not in set(expected):
        return f'HTTP {status}'
    return None


def check_target(client: ApiClient, target: CrudTarget, do_write: bool) -> Dict[str, str]:
    result: Dict[str, str] = {
        'group': target.group,
        'resource': target.resource,
        'route': target.route,
        'metadata': 'FAIL',
        'list': 'FAIL',
        'page': 'FAIL',
        'sort': 'FAIL',
        'search': 'FAIL',
        'crud': 'SKIP' if not (do_write and target.write) else 'FAIL',
        'notes': '',
    }
    notes: List[str] = []

    status, body = client.get(list_url('Entitydefin', paginate=False, search=f'endpoint:/{target.resource}', order_by='', direction=''))
    if assert_status(status) is None and has_metadata(body):
        result['metadata'] = 'OK'
    else:
        notes.append(f'metadata={status}')

    status, body = client.get(list_url(target.resource, paginate=False))
    if assert_status(status) is None and isinstance(body, list):
        result['list'] = 'OK'
    else:
        notes.append(f'list={status}')

    status, body = client.get(list_url(target.resource, paginate=True))
    if assert_status(status) is None and isinstance(body, dict) and isinstance(body.get('content'), list):
        result['page'] = 'OK'
    else:
        notes.append(f'page={status}')

    status, _body = client.get(list_url(target.resource, paginate=True, order_by=target.sort_field, direction='asc'))
    if assert_status(status) is None:
        result['sort'] = 'OK'
    else:
        notes.append(f'sort={status}')

    search_value = target.sample.get(target.search_field) or target.sample.get('name') or target.sample.get('title') or ''
    status, _body = client.get(list_url(target.resource, paginate=True, search=f'{target.search_field}~{search_value}'))
    if assert_status(status) is None:
        result['search'] = 'OK'
    else:
        notes.append(f'search={status}')

    if do_write and target.write:
        temp_id = f"compat_{target.resource.lower()}_{int(time.time() * 1000)}"
        payload = dict(target.sample)
        payload['id'] = temp_id
        if target.resource == 'Userent':
            unique_email = f'{temp_id}@example.com'
            payload['email'] = unique_email
            payload['userName'] = unique_email
        try:
            status, created = client.post(target.resource, payload)
            if assert_status(status) is not None or not isinstance(created, dict):
                raise AssertionError(f'create={status}')

            status, fetched = client.get(f'{target.resource}/{temp_id}')
            if assert_status(status) is not None or not isinstance(fetched, dict):
                raise AssertionError(f'get={status}')

            patch_payload = {'status': 'Compatibility Updated'}
            if target.resource == 'Userent':
                patch_payload = {'lastName': 'Updated'}
            status, updated = client.patch(f'{target.resource}/{temp_id}', patch_payload)
            if assert_status(status) is not None or not isinstance(updated, dict):
                raise AssertionError(f'patch={status}')

            status, _searched = client.get(list_url(target.resource, paginate=True, search=f'{target.search_field}~{search_value}'))
            if assert_status(status) is not None:
                raise AssertionError(f'search-after-create={status}')

            status, _deleted = client.delete(f'{target.resource}/ids?ids={urllib.parse.quote(temp_id)}')
            if assert_status(status) is not None:
                raise AssertionError(f'delete={status}')

            result['crud'] = 'OK'
        except Exception as exc:  # keep checking other resources
            notes.append(str(exc))
            try:
                client.delete(f'{target.resource}/ids?ids={urllib.parse.quote(temp_id)}')
            except Exception:
                pass

    result['notes'] = '; '.join(notes)
    return result


def print_table(rows: List[Dict[str, str]]) -> None:
    headers = ['group', 'resource', 'metadata', 'list', 'page', 'sort', 'search', 'crud', 'notes']
    widths = {h: max(len(h), *(len(str(r.get(h, ''))) for r in rows)) for h in headers}
    line = ' | '.join(h.upper().ljust(widths[h]) for h in headers)
    sep = '-+-'.join('-' * widths[h] for h in headers)
    print(line)
    print(sep)
    for row in rows:
        print(' | '.join(str(row.get(h, '')).ljust(widths[h]) for h in headers))


def main() -> int:
    parser = argparse.ArgumentParser(description='Run Week 5 CRUD compatibility checks against the SMS Center backend.')
    parser.add_argument('--base-url', default='http://localhost:30036', help='Backend base URL. Default: http://localhost:30036')
    parser.add_argument('--email', default='admin@example.com', help='Login email/username')
    parser.add_argument('--password', default='admin1234', help='Login password')
    parser.add_argument('--no-write', action='store_true', help='Only test metadata/list/search/sort. Do not create/update/delete temporary rows.')
    parser.add_argument('--json', action='store_true', help='Print raw JSON result instead of a table.')
    args = parser.parse_args()

    client = ApiClient(args.base_url)
    status, auth = client.post('authenticate', {'email': args.email, 'username': args.email, 'password': args.password})
    if status != 200 or not isinstance(auth, dict) or not (auth.get('token') or auth.get('access_token')):
        print(f'Login failed: HTTP {status} {auth}', file=sys.stderr)
        return 2
    client.token = auth.get('token') or auth.get('access_token')

    status, me = client.get('Userent/me')
    if status != 200:
        print(f'/Userent/me failed: HTTP {status} {me}', file=sys.stderr)
        return 2

    rows = [check_target(client, target, do_write=not args.no_write) for target in CRUD_TARGETS]
    failed = [r for r in rows if any(r[col] == 'FAIL' for col in ['metadata', 'list', 'page', 'sort', 'search', 'crud'])]

    if args.json:
        print(json.dumps({'ok': not failed, 'failed': len(failed), 'total': len(rows), 'rows': rows}, ensure_ascii=False, indent=2))
    else:
        print_table(rows)
        print()
        print(f"Result: {'PASS' if not failed else 'FAIL'} ({len(rows) - len(failed)}/{len(rows)} resources passed)")

    return 1 if failed else 0


if __name__ == '__main__':
    raise SystemExit(main())
