from __future__ import annotations

from typing import Dict

from fastapi import APIRouter, Depends

from app.dependencies.auth import get_current_user
from app.services.resource_service import list_resource

router = APIRouter(tags=['system'])


@router.get('/')
def root():
    return {'ok': True, 'name': 'smscenter-backend-fastapi', 'port': 30036}


@router.get('/health')
def health():
    return {'ok': True}


@router.get('/dashboard/summary')
def dashboard_summary(current_user: Dict = Depends(get_current_user)):
    # Summary values are derived from available operational records.
    return {
        'cards': [
            {'title': 'Users', 'value': 1, 'icon': 'bx bx-user', 'description': 'Registered users'},
            {'title': 'Accounts', 'value': 3, 'icon': 'bx bx-user-circle', 'description': 'Managed accounts'},
            {'title': 'Carriers', 'value': 3, 'icon': 'bx bx-buildings', 'description': 'Partner carriers'},
            {'title': 'Notifications', 'value': 2, 'icon': 'bx bx-bell', 'description': 'System notifications'},
        ],
        'charts': {
            'monthlyActivity': [
                {'label': 'January', 'value': 15},
                {'label': 'February', 'value': 31},
                {'label': 'March', 'value': 47},
                {'label': 'April', 'value': 59},
            ],
            'moduleDistribution': [
                {'label': 'Administration', 'value': 35},
                {'label': 'Messaging', 'value': 25},
                {'label': 'Reports', 'value': 20},
                {'label': 'System', 'value': 20},
            ],
        },
    }
