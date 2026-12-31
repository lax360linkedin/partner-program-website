import secrets
from datetime import datetime, timedelta, timezone
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from .database import get_conn, utc_now_str

security = HTTPBearer(auto_error=False)


def create_session(user_id: int, email: str, role: str) -> dict:
    token = secrets.token_urlsafe(32)
    now = datetime.now(timezone.utc)
    expires = (now + timedelta(hours=24)).isoformat()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO admin_sessions (token, user_id, email, role, expires_at, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (token, user_id, email, role, expires, utc_now_str()),
        )
    return {"token": token, "expiresAt": expires}


def revoke_session(token: str) -> None:
    with get_conn() as conn:
        conn.execute("DELETE FROM admin_sessions WHERE token = ?", (token,))


def require_admin(
    creds: HTTPAuthorizationCredentials | None = Depends(security),
) -> dict:
    if creds is None or not creds.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Administrator authentication required.",
        )

    token = creds.credentials
    with get_conn() as conn:
        row = conn.execute(
            """
            SELECT s.token, s.user_id, s.email, s.role, s.expires_at, u.full_name
            FROM admin_sessions s
            JOIN admin_users u ON u.id = s.user_id
            WHERE s.token = ?
            """,
            (token,),
        ).fetchone()

    if not row:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired administrator session.",
        )

    try:
        exp = datetime.fromisoformat(row["expires_at"])
        if exp < datetime.now(timezone.utc):
            revoke_session(token)
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Session expired. Please sign in again.",
            )
    except ValueError:
        pass

    return {
        "token": row["token"],
        "userId": row["user_id"],
        "email": row["email"],
        "role": row["role"],
        "fullName": row["full_name"],
    }


def require_super_admin(admin: dict = Depends(require_admin)) -> dict:
    if admin.get("role") != "super_admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Super Admin role required for this operation.",
        )
    return admin
