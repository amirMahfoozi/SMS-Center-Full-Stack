from __future__ import annotations

from typing import Any, Dict, List

from fastapi import APIRouter, Depends, HTTPException, Query

from app.dependencies.auth import get_current_user
from app.services.resource_service import delete_resource, get_resource, list_resource, update_resource

router = APIRouter(prefix='/NotificationCenter', tags=['notifications'])


def _severity_rank(value: str | None) -> int:
    order = {'critical': 0, 'error': 1, 'warning': 2, 'success': 3, 'info': 4}
    return order.get(str(value or '').lower(), 5)


def _normalize_notification(item: Dict[str, Any]) -> Dict[str, Any]:
    severity = item.get('severity') or item.get('type') or 'info'
    title = item.get('title') or item.get('friendlyName') or 'Notification'
    message = item.get('shortDescription') or item.get('message') or item.get('description') or ''
    item_type = item.get('type') or 'system'
    return {
        **item,
        'title': title,
        'message': message,
        'shortDescription': message,
        'severity': str(severity).lower(),
        'type': item_type,
        'seen': bool(item.get('seen', False)),
        'archived': bool(item.get('archived', False)),
        'priority': item.get('priority') or _severity_rank(str(severity)),
        'createdAt': item.get('createdAt') or item.get('dateAdded'),
        'source': item.get('source') or 'SMS Center',
        'link': item.get('link') or '/Notifications',
    }


def _all_notifications(current_user: Dict[str, Any]) -> List[Dict[str, Any]]:
    records = list_resource('Notifications', {'paginate': 'false'}, current_user) or []
    normalized = [_normalize_notification(item) for item in records if not item.get('archived')]
    return sorted(
        normalized,
        key=lambda item: (_severity_rank(item.get('severity')), str(item.get('createdAt') or '')),
    )


@router.get('/')
def notification_center(
    limit: int = Query(8, ge=1, le=50),
    include_read: bool = Query(True),
    current_user: Dict[str, Any] = Depends(get_current_user),
) -> Dict[str, Any]:
    items = _all_notifications(current_user)
    unread_items = [item for item in items if not item.get('seen')]
    visible = items if include_read else unread_items
    return {
        'total': len(items),
        'unread': len(unread_items),
        'items': visible[:limit],
        'latest': visible[:3],
        'summary': {
            'critical': len([item for item in unread_items if item.get('severity') == 'critical']),
            'warning': len([item for item in unread_items if item.get('severity') == 'warning']),
            'info': len([item for item in unread_items if item.get('severity') == 'info']),
        },
    }


@router.post('/{notification_id}/read')
def mark_read(notification_id: str, current_user: Dict[str, Any] = Depends(get_current_user)) -> Dict[str, Any]:
    item = get_resource('Notifications', notification_id)
    if not item:
        raise HTTPException(status_code=404, detail='Notification not found')
    updated = update_resource('Notifications', notification_id, {'seen': True}, current_user)
    return {'ok': True, 'item': _normalize_notification(updated or item)}


@router.post('/read-all')
def mark_all_read(current_user: Dict[str, Any] = Depends(get_current_user)) -> Dict[str, Any]:
    items = _all_notifications(current_user)
    count = 0
    for item in items:
        if not item.get('seen'):
            update_resource('Notifications', item['id'], {'seen': True}, current_user)
            count += 1
    return {'ok': True, 'updated': count}


@router.post('/{notification_id}/archive')
def archive_notification(notification_id: str, current_user: Dict[str, Any] = Depends(get_current_user)) -> Dict[str, Any]:
    item = get_resource('Notifications', notification_id)
    if not item:
        raise HTTPException(status_code=404, detail='Notification not found')
    update_resource('Notifications', notification_id, {'archived': True, 'seen': True}, current_user)
    return {'ok': True, 'archived': notification_id}


@router.delete('/{notification_id}')
def delete_notification(notification_id: str, current_user: Dict[str, Any] = Depends(get_current_user)) -> Dict[str, Any]:
    deleted = delete_resource('Notifications', notification_id)
    if not deleted:
        raise HTTPException(status_code=404, detail='Notification not found')
    return {'ok': True, 'deleted': notification_id}
