from __future__ import annotations

from app.db.connection import db_session


def init_schema() -> None:
    with db_session() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                firstName TEXT NOT NULL DEFAULT '',
                lastName TEXT NOT NULL DEFAULT '',
                email TEXT NOT NULL UNIQUE,
                userName TEXT NOT NULL UNIQUE,
                passwordHash TEXT NOT NULL,
                roleIds TEXT NOT NULL DEFAULT '[]',
                active INTEGER NOT NULL DEFAULT 1,
                createdAt TEXT NOT NULL,
                updatedAt TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS resource_records (
                resource TEXT NOT NULL,
                id TEXT NOT NULL,
                data TEXT NOT NULL,
                createdAt TEXT NOT NULL,
                updatedAt TEXT NOT NULL,
                PRIMARY KEY (resource, id)
            );

            CREATE TABLE IF NOT EXISTS menu_model (
                id TEXT PRIMARY KEY,
                data TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS entity_definitions (
                name TEXT PRIMARY KEY,
                data TEXT NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_resource_records_resource
                ON resource_records(resource);
            """
        )
