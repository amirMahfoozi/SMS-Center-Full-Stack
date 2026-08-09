from __future__ import annotations

from pathlib import Path
from typing import Dict

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from fastapi.responses import FileResponse

from app.core.config import UPLOAD_DIR
from app.dependencies.auth import get_current_user
from app.utils.ids import generate_id

router = APIRouter(tags=['files'])


@router.post('/File/upload')
async def upload_file(file: UploadFile = File(...), current_user: Dict = Depends(get_current_user)):
    suffix = Path(file.filename or '').suffix
    stored_name = f"{generate_id('file')}{suffix}"
    target = UPLOAD_DIR / stored_name
    content = await file.read()
    target.write_bytes(content)
    return {
        'ok': True,
        'fileName': file.filename,
        'storedName': stored_name,
        'url': f'/File/{stored_name}',
        'size': len(content),
    }


@router.get('/File/{stored_name}')
def download_file(stored_name: str, current_user: Dict = Depends(get_current_user)):
    target = UPLOAD_DIR / stored_name
    if not target.exists():
        raise HTTPException(status_code=404, detail='File not found')
    return FileResponse(target)
