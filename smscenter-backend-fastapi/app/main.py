from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import CORS_ORIGINS
from app.db.schema import init_schema
from app.db.seeds import seed_database
from app.routers import analytics, auth, files, generic, notifications, system


def create_app() -> FastAPI:
    application = FastAPI(
        title='SMS Center Backend',
        description='Clean FastAPI backend for the Angular SMS Center platform.',
        version='1.0.0',
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=['*'],
        allow_headers=['*'],
    )

    @application.on_event('startup')
    def startup() -> None:
        init_schema()
        seed_database()

    # Explicit routes must be registered before the generic catch-all router.
    application.include_router(system.router)
    application.include_router(auth.router)
    application.include_router(files.router)
    application.include_router(analytics.router)
    application.include_router(notifications.router)
    application.include_router(generic.router)

    return application


app = create_app()
