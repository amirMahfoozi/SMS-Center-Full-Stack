from __future__ import annotations

from math import ceil
from typing import Any, Dict, List


def parse_bool(value: Any, default: bool = True) -> bool:
    if value is None:
        return default
    if isinstance(value, bool):
        return value
    return str(value).lower() not in {'false', '0', 'no', 'off'}


def paginate(items: List[Dict[str, Any]], page: Any = 1, size: Any = 10, sorted_state: bool = False) -> Dict[str, Any]:
    try:
        page_index = max(int(page) - 1, 0)
    except Exception:
        page_index = 0
    try:
        page_size = max(int(size), 1)
    except Exception:
        page_size = 10

    start = page_index * page_size
    end = start + page_size
    content = items[start:end]
    total = len(items)
    total_pages = max(ceil(total / page_size), 1)

    return {
        'content': content,
        'data': content,
        'items': content,
        'pageable': {
            'sort': {'sorted': sorted_state, 'unsorted': not sorted_state, 'empty': not sorted_state},
            'offset': start,
            'pageNumber': page_index,
            'pageSize': page_size,
            'paged': True,
            'unpaged': False,
        },
        'totalPages': total_pages,
        'totalElements': total,
        'total': total,
        'last': page_index >= total_pages - 1,
        'size': page_size,
        'number': page_index,
        'sort': {'sorted': sorted_state, 'unsorted': not sorted_state, 'empty': not sorted_state},
        'numberOfElements': len(content),
        'first': page_index == 0,
        'empty': len(content) == 0,
    }
