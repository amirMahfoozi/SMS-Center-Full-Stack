from __future__ import annotations

from typing import Any, Dict, List

from fastapi import APIRouter, Depends, HTTPException, Request

from app.dependencies.auth import get_current_user
from app.services.resource_service import (
    BLOCKED_RESOURCE_NAMES,
    create_many,
    create_resource,
    delete_many,
    delete_resource,
    get_resource,
    list_resource,
    normalize_resource,
    update_resource,
)

router = APIRouter(tags=['generic resources'])


def _blocked(resource: str) -> bool:
    return normalize_resource(resource).lower() in BLOCKED_RESOURCE_NAMES


@router.delete('/{resource}/ids')
def delete_many_endpoint(resource: str, request: Request, current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    ids_param = request.query_params.getlist('ids')
    if not ids_param:
        ids_csv = request.query_params.get('ids', '')
        ids_param = [item for item in ids_csv.split(',') if item]
    count = delete_many(resource, ids_param)
    return {'ok': True, 'deleted': count}


@router.post('/{resource}/array')
def create_array_endpoint(resource: str, payload: List[Dict[str, Any]], current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    return create_many(resource, payload, current_user)


@router.get('/{resource}/{record_id}')
def get_one_endpoint(resource: str, record_id: str, current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    item = get_resource(resource, record_id)
    if not item:
        raise HTTPException(status_code=404, detail='Not found')
    return item


@router.patch('/{resource}/{record_id}')
def patch_endpoint(resource: str, record_id: str, payload: Dict[str, Any], current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    item = update_resource(resource, record_id, payload, current_user)
    if not item:
        raise HTTPException(status_code=404, detail='Not found')
    return item


@router.put('/{resource}/{record_id}')
def put_endpoint(resource: str, record_id: str, payload: Dict[str, Any], current_user: Dict = Depends(get_current_user)):
    return patch_endpoint(resource, record_id, payload, current_user)


@router.delete('/{resource}/{record_id}')
def delete_endpoint(resource: str, record_id: str, current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    deleted = delete_resource(resource, record_id)
    if not deleted:
        raise HTTPException(status_code=404, detail='Not found')
    return {'ok': True, 'message': 'Deleted'}


@router.get('/{resource}')
def list_endpoint(resource: str, request: Request, current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    result = list_resource(resource, dict(request.query_params), current_user)
    if result is None:
        raise HTTPException(status_code=404, detail='Not found')
    return result


@router.post('/{resource}')
def create_endpoint(resource: str, payload: Dict[str, Any], current_user: Dict = Depends(get_current_user)):
    if _blocked(resource):
        raise HTTPException(status_code=404, detail='Not found')
    return create_resource(resource, payload, current_user)
