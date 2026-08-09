from __future__ import annotations

import json
import re
from typing import Any, Dict, Iterable, List, Tuple


_FIELD_SEARCH_RE = re.compile(r"^\s*([A-Za-z_][A-Za-z0-9_.-]*)\s*([:~])\s*(.*?)\s*$")


def _stringify(value: Any) -> str:
    """Return a stable, searchable lowercase representation of any JSON-like value."""
    if value is None:
        return ""
    if isinstance(value, (list, tuple, set)):
        return " ".join(_stringify(item) for item in value)
    if isinstance(value, dict):
        return json.dumps(value, ensure_ascii=False, default=str).lower()
    return str(value).lower()


def _get_value(item: Dict[str, Any], field_path: str) -> Any:
    """Resolve case-insensitive field paths such as roleName or parent.child."""
    current: Any = item
    for part in field_path.split("."):
        if not isinstance(current, dict):
            return None
        lowered = part.lower()
        matching_key = next((key for key in current.keys() if str(key).lower() == lowered), None)
        if matching_key is None:
            return None
        current = current.get(matching_key)
    return current


def parse_field_search(term: str | None) -> Tuple[str, str, str] | None:
    """
    Parse the search syntax used by the Angular frontend.

    Supported examples:
    - endpoint:/Userent      exact/contains check on one field
    - roleName~ADMIN_Rolestore
    - email~admin@example.com
    """
    if not term:
        return None
    match = _FIELD_SEARCH_RE.match(str(term))
    if not match:
        return None
    field_name, operator, value = match.groups()
    return field_name, operator, value


def matches_search(item: Dict[str, Any], term: str | None) -> bool:
    if not term:
        return True

    parsed = parse_field_search(term)
    if parsed:
        field_name, operator, expected_raw = parsed
        expected = _stringify(expected_raw).strip()
        actual = _stringify(_get_value(item, field_name))
        if operator == ":":
            # The legacy frontend uses ':' for metadata filters like
            # endpoint:/Userent.  Treat it as a case-insensitive contains
            # match, with exact equality also naturally passing.
            return expected in actual
        if operator == "~":
            return expected in actual

    needle = str(term).lower()
    try:
        haystack = json.dumps(item, ensure_ascii=False, default=str).lower()
    except Exception:
        haystack = str(item).lower()
    return needle in haystack


def sort_items(items: List[Dict[str, Any]], order_by: str | None, direction: str | None) -> List[Dict[str, Any]]:
    if not order_by:
        return items
    reverse = str(direction or '').lower() in {'desc', 'descending', '-1'}

    def key_fn(item: Dict[str, Any]) -> Any:
        value = _get_value(item, order_by) or item.get(order_by)
        if value is None:
            return ''
        return value

    return sorted(items, key=key_fn, reverse=reverse)
