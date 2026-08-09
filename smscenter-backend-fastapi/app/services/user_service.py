from __future__ import annotations

import json
from typing import Any, Dict, List, Optional

from app.core.security import hash_password, verify_password
from app.db.connection import db_session
from app.utils.ids import generate_id
from app.utils.time import utc_now_iso


def _row_to_user(row: Any, include_password: bool = False) -> Dict[str, Any]:
    user = {
        'id': row['id'],
        'firstName': row['firstName'],
        'lastName': row['lastName'],
        'email': row['email'],
        'userName': row['userName'],
        'roleIds': json.loads(row['roleIds'] or '[]'),
        'active': bool(row['active']),
        'createdAt': row['createdAt'],
        'updatedAt': row['updatedAt'],
        'friendlyName': f"{row['firstName']} {row['lastName']}".strip() or row['userName'],
    }
    if include_password:
        user['passwordHash'] = row['passwordHash']
    return user


def list_users() -> List[Dict[str, Any]]:
    with db_session() as conn:
        rows = conn.execute("SELECT * FROM users ORDER BY createdAt DESC").fetchall()
    return [_row_to_user(row) for row in rows]


def get_user_by_id(user_id: str, include_password: bool = False) -> Optional[Dict[str, Any]]:
    with db_session() as conn:
        row = conn.execute("SELECT * FROM users WHERE id = ?", (user_id,)).fetchone()
    return _row_to_user(row, include_password=include_password) if row else None


def get_user_by_login(login: str, include_password: bool = False) -> Optional[Dict[str, Any]]:
    with db_session() as conn:
        row = conn.execute(
            "SELECT * FROM users WHERE email = ? OR userName = ?",
            (login, login),
        ).fetchone()
    return _row_to_user(row, include_password=include_password) if row else None


def create_user(payload: Dict[str, Any]) -> Dict[str, Any]:
    now = utc_now_iso()
    user_id = payload.get('id') or generate_id('user')
    email = payload.get('email') or payload.get('userName')
    user_name = payload.get('userName') or email
    if not email:
        raise ValueError('email is required')

    password = payload.get('password') or payload.get('passwordHash') or 'admin1234'
    if str(password).startswith('pbkdf2_sha256$'):
        password_hash = str(password)
    else:
        password_hash = hash_password(str(password))

    role_ids = payload.get('roleIds') or payload.get('roles') or []
    if isinstance(role_ids, str):
        role_ids = [role_ids]

    with db_session() as conn:
        conn.execute(
            """
            INSERT INTO users (id, firstName, lastName, email, userName, passwordHash, roleIds, active, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                user_id,
                payload.get('firstName') or payload.get('first_name') or '',
                payload.get('lastName') or payload.get('last_name') or '',
                email,
                user_name,
                password_hash,
                json.dumps(role_ids),
                1 if payload.get('active', True) else 0,
                now,
                now,
            ),
        )
    return get_user_by_id(user_id)  # type: ignore[return-value]


def update_user(user_id: str, patch: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    current = get_user_by_id(user_id, include_password=True)
    if not current:
        return None

    updated = dict(current)
    for key in ['firstName', 'lastName', 'email', 'userName', 'active']:
        if key in patch:
            updated[key] = patch[key]
    if 'roleIds' in patch:
        updated['roleIds'] = patch.get('roleIds') or []
    password_hash = current['passwordHash']
    if patch.get('password'):
        password_hash = hash_password(str(patch['password']))
    elif patch.get('passwordHash') and not str(patch['passwordHash']).startswith('pbkdf2_sha256$'):
        password_hash = hash_password(str(patch['passwordHash']))
    elif patch.get('passwordHash'):
        password_hash = patch['passwordHash']

    now = utc_now_iso()
    with db_session() as conn:
        conn.execute(
            """
            UPDATE users
            SET firstName = ?, lastName = ?, email = ?, userName = ?, passwordHash = ?, roleIds = ?, active = ?, updatedAt = ?
            WHERE id = ?
            """,
            (
                updated.get('firstName') or '',
                updated.get('lastName') or '',
                updated.get('email'),
                updated.get('userName'),
                password_hash,
                json.dumps(updated.get('roleIds') or []),
                1 if updated.get('active', True) else 0,
                now,
                user_id,
            ),
        )
    return get_user_by_id(user_id)


def delete_user(user_id: str) -> bool:
    with db_session() as conn:
        cursor = conn.execute("DELETE FROM users WHERE id = ?", (user_id,))
        return cursor.rowcount > 0


def authenticate_user(login: str, password: str) -> Optional[Dict[str, Any]]:
    user = get_user_by_login(login, include_password=True)
    if not user or not user.get('active'):
        return None
    if not verify_password(password, user['passwordHash']):
        return None
    user.pop('passwordHash', None)
    return user
