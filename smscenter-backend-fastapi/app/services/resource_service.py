from __future__ import annotations

import json
from typing import Any, Dict, List, Optional

from app.db.connection import db_session
from app.services import user_service
from app.utils.ids import generate_id
from app.utils.pagination import paginate, parse_bool
from app.utils.query import matches_search, parse_field_search, sort_items
from app.utils.time import utc_now_iso

RESOURCE_ALIASES = {
    'userent': 'Userent',
    'users': 'Userent',
    'rolestore': 'Rolestore',
    'role': 'Rolestore',
    'privilegestore': 'Privilegestore',
    'privilege': 'Privilegestore',
    'menumodel': 'MenuModel',
    'entitydefin': 'Entitydefin',
    'entitydefinition': 'Entitydefin',
    'account': 'Accountent',
    'accountent': 'Accountent',
    'carrier': 'Carrier',
    'product': 'Product',
    'agreement': 'Agreement',
    'notification': 'Notifications',
    'notifications': 'Notifications',
    'service-notifications': 'ServiceNotifications',
}

BLOCKED_RESOURCE_NAMES = {'authenticate', 'reguser', 'forgetpassword', 'file', 'files', 'docs', 'openapi.json'}


def normalize_resource(resource: str) -> str:
    clean = (resource or '').strip().strip('/')
    if clean.lower() in RESOURCE_ALIASES:
        return RESOURCE_ALIASES[clean.lower()]
    return clean[:1].upper() + clean[1:]


def _json_load(value: str) -> Dict[str, Any]:
    return json.loads(value or '{}')


def _list_menu() -> List[Dict[str, Any]]:
    with db_session() as conn:
        rows = conn.execute("SELECT data FROM menu_model ORDER BY data").fetchall()
    return [_json_load(row['data']) for row in rows]


def _menu_roles(item: Dict[str, Any]) -> List[str]:
    roles = item.get('roleName') or item.get('roleNames') or item.get('roleIds') or []
    if isinstance(roles, str):
        return [roles]
    if isinstance(roles, list):
        return [str(role) for role in roles if role]
    return []


def _filter_menu_by_user(items: List[Dict[str, Any]], current_user: Optional[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Apply a lightweight role-based menu filter for the Angular sidebar.

    Admin users see the whole menu.  Operators and partners only receive rows
    whose roleName list contains one of their role ids.  Parent menu groups are
    kept automatically when one of their children is visible, so the frontend can
    still build its hierarchical tree from the flat list.
    """
    role_ids = [str(role) for role in (current_user or {}).get('roleIds', [])]
    if not role_ids or 'ADMIN_Rolestore' in role_ids:
        return items

    by_id = {item.get('id'): item for item in items}
    visible_ids: set[str] = set()

    for item in items:
        item_roles = _menu_roles(item)
        if not item_roles or any(role in item_roles for role in role_ids):
            current = item
            while current and current.get('id') not in visible_ids:
                visible_ids.add(current.get('id'))
                parent_id = current.get('parentId')
                current = by_id.get(parent_id) if parent_id else None

    return [item for item in items if item.get('id') in visible_ids]


def _get_menu(record_id: str) -> Optional[Dict[str, Any]]:
    with db_session() as conn:
        row = conn.execute("SELECT data FROM menu_model WHERE id = ?", (record_id,)).fetchone()
    return _json_load(row['data']) if row else None


def _list_entity_definitions() -> List[Dict[str, Any]]:
    with db_session() as conn:
        rows = conn.execute("SELECT data FROM entity_definitions ORDER BY name").fetchall()
    return [_json_load(row['data']) for row in rows]


def _get_entity_definition(name: str) -> Optional[Dict[str, Any]]:
    """Return metadata for a resource without relying on SQLite JSON1.

    Some Windows/Python SQLite builds used by students do not include the
    json_extract() function.  The frontend frequently asks for metadata with
    queries like endpoint:/Userent, so we keep the database query simple and
    inspect the stored JSON in Python instead.
    """
    raw_name = str(name or '').strip()
    normalized = normalize_resource(raw_name)

    def variants(value: Any) -> set[str]:
        text = str(value or '').strip()
        if not text:
            return set()
        no_slash = text.strip('/')
        normalized_text = normalize_resource(no_slash)
        return {
            text.lower(),
            no_slash.lower(),
            normalized_text.lower(),
            f"/{normalized_text}".lower(),
        }

    wanted = variants(raw_name) | variants(normalized) | variants(f"/{normalized}")

    with db_session() as conn:
        # Fast path for the common case: entity_definitions.name == resource name.
        row = conn.execute(
            "SELECT data FROM entity_definitions WHERE lower(name) = lower(?)",
            (normalized,),
        ).fetchone()
        if not row and raw_name:
            row = conn.execute(
                "SELECT data FROM entity_definitions WHERE lower(name) = lower(?)",
                (raw_name,),
            ).fetchone()
        if row:
            return _json_load(row['data'])

        rows = conn.execute("SELECT data FROM entity_definitions").fetchall()

    for row in rows:
        definition = _json_load(row['data'])
        definition_values = (
            definition.get('name'),
            definition.get('id'),
            definition.get('endpoint'),
            definition.get('friendlyName'),
        )
        if any(wanted & variants(value) for value in definition_values):
            return definition

    return None


def _friendly_name(resource: str) -> str:
    result = []
    for index, char in enumerate(resource):
        if index > 0 and char.isupper() and resource[index - 1].islower():
            result.append(' ')
        result.append(char)
    return ''.join(result).strip() or resource


def _fallback_definition(resource: str) -> Dict[str, Any]:
    """Create safe metadata for frontend pages that do not have curated fields yet."""
    resource = normalize_resource(resource)

    def f(name: str, datatype: str = 'String', private: bool = False, mandatory: bool = False) -> Dict[str, Any]:
        return {
            'id': None,
            'ownerId': None,
            'resellerId': None,
            'lastUpdatedBy': None,
            'dateUpdated': None,
            'dateAdded': None,
            'friendlyName': name,
            'fieldName': name,
            'fieldDatatype': datatype,
            'label': name.replace('_', ' ').replace('-', ' ').title(),
            'hint': None,
            'defValue': None,
            'fieldDataRef': datatype,
            'pattern': None,
            'haspAttern': False,
            'ismAndaTory': mandatory,
            'isPrivate': private,
            'isPassword': False,
            'noEditable': False,
            'validationType': None,
            'validations': None,
        }

    return {
        'id': f'def_{resource}',
        'name': resource,
        'endpoint': f'/{resource}',
        'friendlyName': _friendly_name(resource),
        'fields': [
            f('id', private=True),
            f('ownerId', 'Userent.id', private=True),
            f('lastUpdatedBy', private=True),
            f('dateAdded', 'LocalDateTime', private=True),
            f('dateUpdated', 'LocalDateTime', private=True),
            f('name', mandatory=True),
            f('description'),
            f('status'),
        ],
        'setting': [
            {'name': 'add', 'value': 'true'},
            {'name': 'edit', 'value': 'true'},
            {'name': 'delete', 'value': 'true'},
            {'name': 'search', 'value': 'true'},
            {'name': 'export', 'value': 'true'},
            {'name': 'import', 'value': 'true'},
            {'name': 'views', 'value': 'true'},
        ],
    }


def _resource_from_entity_search(term: Any) -> Optional[str]:
    parsed = parse_field_search(str(term) if term is not None else None)
    if not parsed:
        return None
    field_name, _operator, value = parsed
    if field_name.lower() not in {'endpoint', 'name'}:
        return None
    return normalize_resource(str(value).strip().strip('/'))


def _field_order(resource: str) -> List[str]:
    definition = _get_entity_definition(resource)
    if not definition:
        definition = _fallback_definition(resource)
    return [field.get('fieldName') or field.get('friendlyName') for field in definition.get('fields', []) if field.get('fieldName') or field.get('friendlyName')]


def _order_item_for_frontend(resource: str, item: Dict[str, Any]) -> Dict[str, Any]:
    """
    The Angular table indexes row values against Entitydefin.fields.  This helper
    guarantees the JSON key order follows the metadata field order and includes
    missing private keys as null, so visible columns do not shift.
    """
    ordered: Dict[str, Any] = {}
    for key in _field_order(resource):
        ordered[key] = item.get(key)

    # Preserve extra values for detail/edit views, but put them after known fields
    # so they do not break the visible table columns.
    for key, value in item.items():
        if key not in ordered:
            ordered[key] = value
    return ordered


def _order_items_for_frontend(resource: str, items: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    return [_order_item_for_frontend(resource, item) for item in items]


def _list_records(resource: str) -> List[Dict[str, Any]]:
    with db_session() as conn:
        rows = conn.execute(
            "SELECT data FROM resource_records WHERE resource = ? ORDER BY createdAt DESC",
            (resource,),
        ).fetchall()
    return [_json_load(row['data']) for row in rows]


def _get_record(resource: str, record_id: str) -> Optional[Dict[str, Any]]:
    with db_session() as conn:
        row = conn.execute(
            "SELECT data FROM resource_records WHERE resource = ? AND id = ?",
            (resource, record_id),
        ).fetchone()
    return _json_load(row['data']) if row else None


def list_resource(resource: str, query: Dict[str, Any], current_user: Optional[Dict[str, Any]] = None) -> Any:
    resource = normalize_resource(resource)
    if resource.lower() in BLOCKED_RESOURCE_NAMES:
        return None

    if resource == 'Userent':
        items = user_service.list_users()
    elif resource == 'MenuModel':
        items = _filter_menu_by_user(_list_menu(), current_user)
    elif resource == 'Entitydefin':
        items = _list_entity_definitions()
    else:
        items = _list_records(resource)

    filtered = [item for item in items if matches_search(item, query.get('search'))]

    # Prevent blank Angular CRUD pages when a route exists but the curated
    # metadata has not been written yet. This keeps the platform usable while we
    # gradually polish individual entities during development.
    if resource == 'Entitydefin' and not filtered:
        requested_resource = _resource_from_entity_search(query.get('search'))
        if requested_resource:
            filtered = [_fallback_definition(requested_resource)]

    sorted_items = sort_items(filtered, query.get('orderBy'), query.get('direction'))
    if resource not in {'MenuModel', 'Entitydefin'}:
        sorted_items = _order_items_for_frontend(resource, sorted_items)

    if not parse_bool(query.get('paginate'), True):
        return sorted_items
    return paginate(sorted_items, query.get('page', 1), query.get('size', 10), sorted_state=bool(query.get('orderBy')))


def get_resource(resource: str, record_id: str) -> Optional[Dict[str, Any]]:
    resource = normalize_resource(resource)
    if resource == 'Userent':
        item = user_service.get_user_by_id(record_id)
        return _order_item_for_frontend(resource, item) if item else None
    if resource == 'MenuModel':
        return _get_menu(record_id)
    if resource == 'Entitydefin':
        return _get_entity_definition(record_id) or _fallback_definition(record_id)
    item = _get_record(resource, record_id)
    return _order_item_for_frontend(resource, item) if item else None


def _with_defaults(resource: str, payload: Dict[str, Any], auth_user: Optional[Dict[str, Any]]) -> Dict[str, Any]:
    now = utc_now_iso()
    item = dict(payload)
    item.setdefault('id', generate_id(resource))
    item.setdefault('createdAt', now)
    item.setdefault('updatedAt', now)
    item.setdefault('dateAdded', now)
    item.setdefault('dateUpdated', now)
    if auth_user:
        item.setdefault('ownerId', auth_user.get('userName'))
        item.setdefault('lastUpdatedBy', auth_user.get('userName'))
    if not item.get('friendlyName'):
        item['friendlyName'] = item.get('name') or item.get('title') or item.get('email') or item.get('userName') or item['id']
    return item


def create_resource(resource: str, payload: Dict[str, Any], auth_user: Optional[Dict[str, Any]] = None) -> Dict[str, Any]:
    resource = normalize_resource(resource)
    if resource == 'Userent':
        return _order_item_for_frontend(resource, user_service.create_user(payload))

    item = _with_defaults(resource, payload, auth_user)
    now = utc_now_iso()
    if resource == 'MenuModel':
        with db_session() as conn:
            conn.execute(
                "INSERT OR REPLACE INTO menu_model (id, data) VALUES (?, ?)",
                (item['id'], json.dumps(item, ensure_ascii=False)),
            )
        return item
    if resource == 'Entitydefin':
        name = item.get('name') or item.get('friendlyName') or item['id']
        with db_session() as conn:
            conn.execute(
                "INSERT OR REPLACE INTO entity_definitions (name, data) VALUES (?, ?)",
                (name, json.dumps(item, ensure_ascii=False)),
            )
        return item

    with db_session() as conn:
        conn.execute(
            """
            INSERT OR REPLACE INTO resource_records (resource, id, data, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?)
            """,
            (resource, item['id'], json.dumps(item, ensure_ascii=False), item.get('createdAt', now), now),
        )
    return _order_item_for_frontend(resource, item)


def create_many(resource: str, payloads: List[Dict[str, Any]], auth_user: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
    return [create_resource(resource, payload, auth_user) for payload in payloads]


def update_resource(resource: str, record_id: str, patch: Dict[str, Any], auth_user: Optional[Dict[str, Any]] = None) -> Optional[Dict[str, Any]]:
    resource = normalize_resource(resource)
    if resource == 'Userent':
        item = user_service.update_user(record_id, patch)
        return _order_item_for_frontend(resource, item) if item else None
    current = get_resource(resource, record_id)
    if not current:
        return None
    merged = _with_defaults(resource, {**current, **patch, 'id': record_id}, auth_user)
    merged['updatedAt'] = utc_now_iso()
    merged['dateUpdated'] = merged['updatedAt']
    return create_resource(resource, merged, auth_user)


def delete_resource(resource: str, record_id: str) -> bool:
    resource = normalize_resource(resource)
    if resource == 'Userent':
        return user_service.delete_user(record_id)
    if resource == 'MenuModel':
        with db_session() as conn:
            cur = conn.execute("DELETE FROM menu_model WHERE id = ?", (record_id,))
            return cur.rowcount > 0
    if resource == 'Entitydefin':
        with db_session() as conn:
            cur = conn.execute("DELETE FROM entity_definitions WHERE name = ?", (record_id,))
            return cur.rowcount > 0
    with db_session() as conn:
        cur = conn.execute(
            "DELETE FROM resource_records WHERE resource = ? AND id = ?",
            (resource, record_id),
        )
        return cur.rowcount > 0


def delete_many(resource: str, ids: List[str]) -> int:
    return sum(1 for item_id in ids if delete_resource(resource, item_id))
