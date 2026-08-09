from __future__ import annotations

from uuid import uuid4


def generate_id(prefix: str = 'id') -> str:
    clean = ''.join(ch for ch in prefix if ch.isalnum()).lower() or 'id'
    return f"{clean}_{uuid4().hex[:12]}"
