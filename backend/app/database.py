import hashlib
import hmac
import json
import os
import secrets
import socket
import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

DATA_DIR = BASE_DIR / "data"
UPLOADS_DIR = BASE_DIR / "uploads"
DATA_DIR.mkdir(parents=True, exist_ok=True)
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
USE_POSTGRES = DATABASE_URL.startswith("postgresql://") or DATABASE_URL.startswith("postgres://")
DB_ENGINE = "postgresql" if USE_POSTGRES else "sqlite"
DB_PATH = Path(os.environ.get("LAX360_DB_PATH", str(DATA_DIR / "lax360.db")))

if USE_POSTGRES:
    import psycopg
    from psycopg.rows import dict_row


def utc_now_str() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M")


def hash_password(password: str, salt: str | None = None) -> tuple[str, str]:
    if salt is None:
        salt = secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt.encode("utf-8"),
        120_000,
    ).hex()
    return digest, salt


def verify_password(password: str, expected_hash: str, salt: str) -> bool:
    candidate, _ = hash_password(password, salt)
    return hmac.compare_digest(candidate, expected_hash)


class _PgConnAdapter:
    """Thin adapter so `?` placeholders in SQL work identically on PostgreSQL and SQLite."""

    def __init__(self, raw_conn):
        self._conn = raw_conn

    def execute(self, sql: str, params=()):
        pg_sql = sql.replace("?", "%s")
        return self._conn.execute(pg_sql, params)

    def executemany(self, sql: str, seq_of_params):
        pg_sql = sql.replace("?", "%s")
        with self._conn.cursor() as cur:
            cur.executemany(pg_sql, seq_of_params)

    def cursor(self):
        return _PgCursorAdapter(self._conn.cursor())


class _PgCursorAdapter:
    def __init__(self, raw_cur):
        self._cur = raw_cur

    def execute(self, sql: str, params=()):
        return self._cur.execute(sql.replace("?", "%s"), params)

    def executemany(self, sql: str, seq_of_params):
        return self._cur.executemany(sql.replace("?", "%s"), seq_of_params)

    def fetchone(self):
        return self._cur.fetchone()

    def fetchall(self):
        return self._cur.fetchall()


def _connect_postgres():
    kwargs = {"row_factory": dict_row, "connect_timeout": 10}
    try:
        parsed = urlparse(DATABASE_URL)
        if parsed.hostname:
            ipv4_info = socket.getaddrinfo(parsed.hostname, parsed.port or 5432, socket.AF_INET, socket.SOCK_STREAM)
            if ipv4_info:
                kwargs["hostaddr"] = ipv4_info[0][4][0]
    except OSError:
        pass
    return psycopg.connect(DATABASE_URL, **kwargs)


@contextmanager
def get_conn():
    if USE_POSTGRES:
        raw = _connect_postgres()
        try:
            yield _PgConnAdapter(raw)
            raw.commit()
        except Exception:
            raw.rollback()
            raise
        finally:
            raw.close()
    else:
        conn = sqlite3.connect(str(DB_PATH), check_same_thread=False)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
            conn.commit()
        finally:
            conn.close()


def init_db() -> None:
    pk_auto = "SERIAL PRIMARY KEY" if USE_POSTGRES else "INTEGER PRIMARY KEY AUTOINCREMENT"
    with get_conn() as conn:
        cur = conn.cursor()

        cur.execute(
            f"""
            CREATE TABLE IF NOT EXISTS admin_users (
                id {pk_auto},
                email TEXT UNIQUE NOT NULL,
                full_name TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'editor',
                password_hash TEXT NOT NULL,
                salt TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS admin_sessions (
                token TEXT PRIMARY KEY,
                user_id INTEGER NOT NULL,
                email TEXT NOT NULL,
                role TEXT NOT NULL,
                expires_at TEXT NOT NULL,
                created_at TEXT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES admin_users(id) ON DELETE CASCADE
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS site_store (
                key TEXT PRIMARY KEY,
                value_json TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS enquiries (
                id TEXT PRIMARY KEY,
                full_name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                city TEXT DEFAULT '',
                state TEXT DEFAULT '',
                model TEXT NOT NULL DEFAULT 'authorized',
                division TEXT NOT NULL DEFAULT 'software-it',
                occupation TEXT DEFAULT '',
                organization_name TEXT DEFAULT '',
                source TEXT DEFAULT 'Website',
                status TEXT NOT NULL DEFAULT 'New',
                assigned_branch TEXT DEFAULT 'Unassigned',
                notes TEXT DEFAULT '',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )

        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS media_files (
                id TEXT PRIMARY KEY,
                key TEXT NOT NULL,
                title TEXT NOT NULL,
                filename TEXT NOT NULL,
                content_type TEXT NOT NULL,
                page_tag TEXT NOT NULL DEFAULT 'Service Categories',
                section_tag TEXT NOT NULL DEFAULT 'Uploaded Asset',
                alt TEXT DEFAULT '',
                aspect_ratio TEXT DEFAULT '16:10',
                created_at TEXT NOT NULL
            )
            """
        )

        cur.execute(
            f"""
            CREATE TABLE IF NOT EXISTS activity_logs (
                id {pk_auto},
                actor_email TEXT NOT NULL,
                area TEXT NOT NULL,
                action TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )

        # Seed default super_admin if no admin users exist
        cur.execute("SELECT COUNT(*) AS cnt FROM admin_users")
        if cur.fetchone()["cnt"] == 0:
            default_email = os.environ.get("LAX360_ADMIN_EMAIL", "admin@lax360.in").strip().lower()
            default_pass = os.environ.get("LAX360_ADMIN_PASSCODE", "LAX360@Admin2026")
            pw_hash, salt = hash_password(default_pass)
            cur.execute(
                """
                INSERT INTO admin_users (email, full_name, role, password_hash, salt, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
                """,
                (default_email, "LAX360 Super Admin", "super_admin", pw_hash, salt, utc_now_str()),
            )


def log_activity(conn, actor_email: str, area: str, action: str) -> None:
    conn.execute(
        "INSERT INTO activity_logs (actor_email, area, action, created_at) VALUES (?, ?, ?, ?)",
        (actor_email, area, action, utc_now_str()),
    )


def get_store_dict(conn) -> dict:
    rows = conn.execute("SELECT key, value_json FROM site_store").fetchall()
    out = {}
    for row in rows:
        try:
            out[row["key"]] = json.loads(row["value_json"])
        except json.JSONDecodeError:
            continue
    return out
