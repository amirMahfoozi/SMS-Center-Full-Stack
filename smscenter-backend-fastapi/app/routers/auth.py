from __future__ import annotations

from typing import Any, Dict

from fastapi import APIRouter, Depends, HTTPException, status

from app.core.security import create_access_token
from app.dependencies.auth import get_current_user
from app.services.user_service import authenticate_user, create_user

router = APIRouter(tags=['auth'])


@router.post('/authenticate')
def authenticate(payload: Dict[str, Any]):
    login = payload.get('username') or payload.get('email') or payload.get('userName')
    password = payload.get('password')
    if not login or not password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='username/email and password are required')

    user = authenticate_user(str(login), str(password))
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid credentials')

    token = create_access_token({
        'sub': user['id'],
        'userName': user['userName'],
        'roleIds': user.get('roleIds', []),
    })
    return {
        'token': token,
        'access_token': token,
        'token_type': 'bearer',
        'id': user['id'],
        'userName': user['userName'],
        'email': user['email'],
        'roleIds': user.get('roleIds', []),
        'isAdmin': 'ADMIN_Rolestore' in user.get('roleIds', []),
    }


@router.post('/reguser')
def register_user(payload: Dict[str, Any]):
    try:
        user = create_user(payload)
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc))
    return user


@router.post('/forgetpassword')
def forget_password(payload: Dict[str, Any]):
    # Placeholder: real email reset is outside this project scope.
    return {'ok': True, 'message': 'If this email exists, a reset link would be sent.'}


@router.get('/Userent/me')
def me(current_user: Dict = Depends(get_current_user)):
    return {
        **current_user,
        'isAdmin': 'ADMIN_Rolestore' in current_user.get('roleIds', []),
    }
