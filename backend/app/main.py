import json
import os
import secrets
import shutil
from pathlib import Path
from typing import Any
from fastapi import Depends, FastAPI, File, Form, HTTPException, UploadFile, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

from .auth import create_session, require_admin, require_super_admin, revoke_session
from .database import (
    DB_ENGINE,
    UPLOADS_DIR,
    get_conn,
    get_store_dict,
    hash_password,
    init_db,
    log_activity,
    utc_now_str,
    verify_password,
)

app = FastAPI(
    title="LAX360 Partner & Franchise Program API",
    version="1.0.0",
    description="Production backend API for the LAX360 Partner & Franchise Program website and Admin Console.",
)

cors_origins_raw = os.environ.get("LAX360_CORS_ORIGINS", "*")
cors_origins = [o.strip() for o in cors_origins_raw.split(",") if o.strip()] or ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()


# ---------------------------------------------------------------------------
# Pydantic Schemas
# ---------------------------------------------------------------------------
class LoginRequest(BaseModel):
    email: str
    passcode: str


class PasscodeUpdateRequest(BaseModel):
    newPasscode: str = Field(..., min_length=6)


class AdminUserCreateRequest(BaseModel):
    email: str
    fullName: str
    role: str = "editor"
    passcode: str = Field(..., min_length=6)


class EnquiryCreateRequest(BaseModel):
    fullName: str
    email: str
    phone: str
    city: str = ""
    state: str = ""
    model: str = "authorized"
    division: str = "software-it"
    occupation: str = ""
    organizationName: str = ""
    source: str = "Website"
    notes: str = ""


class EnquiryPatchRequest(BaseModel):
    status: str | None = None
    notes: str | None = None
    assignedBranch: str | None = None


class StorePayload(BaseModel):
    value: Any


# ---------------------------------------------------------------------------
# Helper Formatters
# ---------------------------------------------------------------------------
def format_enquiry(row) -> dict:
    return {
        "id": row["id"],
        "fullName": row["full_name"],
        "email": row["email"],
        "phone": row["phone"],
        "city": row["city"],
        "state": row["state"],
        "model": row["model"],
        "division": row["division"],
        "occupation": row["occupation"],
        "organizationName": row["organization_name"],
        "source": row["source"],
        "status": row["status"],
        "assignedBranch": row["assigned_branch"],
        "notes": row["notes"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
    }


def format_media(row) -> dict:
    return {
        "id": row["id"],
        "key": row["key"],
        "title": row["title"],
        "filename": row["filename"],
        "src": f"/api/media/file/{row['filename']}",
        "pageTag": row["page_tag"],
        "sectionTag": row["section_tag"],
        "alt": row["alt"],
        "aspectRatio": row["aspect_ratio"],
        "sourceType": "Uploaded to Python Backend",
        "createdAt": row["created_at"],
    }


def format_activity(row) -> dict:
    return {
        "id": f"ACT-{row['id']}",
        "actorEmail": row["actor_email"],
        "area": row["area"],
        "action": row["action"],
        "timestamp": row["created_at"],
    }


# ---------------------------------------------------------------------------
# Health & Public Endpoints
# ---------------------------------------------------------------------------
@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "lax360-partner-backend",
        "database": DB_ENGINE,
        "timestamp": utc_now_str(),
    }


@app.get("/api/public/config")
def get_public_config():
    with get_conn() as conn:
        store = get_store_dict(conn)
        media_rows = conn.execute("SELECT * FROM media_files ORDER BY created_at DESC").fetchall()
    return {
        "store": store,
        "uploadedMedia": [format_media(r) for r in media_rows],
    }


@app.post("/api/enquiries", status_code=status.HTTP_201_CREATED)
def submit_public_enquiry(payload: EnquiryCreateRequest):
    enq_id = f"ENQ-{secrets.randbelow(8900) + 1050}"
    now = utc_now_str()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO enquiries (
                id, full_name, email, phone, city, state, model, division,
                occupation, organization_name, source, status, assigned_branch,
                notes, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', 'Unassigned', ?, ?, ?)
            """,
            (
                enq_id,
                payload.fullName.strip(),
                payload.email.strip(),
                payload.phone.strip(),
                payload.city.strip(),
                payload.state.strip(),
                payload.model,
                payload.division,
                payload.occupation.strip(),
                payload.organizationName.strip(),
                payload.source,
                payload.notes.strip(),
                now,
                now,
            ),
        )
        log_activity(conn, "public-visitor", "Enquiries", f"New enquiry submitted by {payload.fullName.strip()} ({enq_id})")
        row = conn.execute("SELECT * FROM enquiries WHERE id = ?", (enq_id,)).fetchone()
    return {"enquiry": format_enquiry(row)}


@app.get("/api/media/file/{filename}")
def serve_uploaded_media(filename: str):
    safe_name = Path(filename).name
    target = UPLOADS_DIR / safe_name
    if not target.exists() or not target.is_file():
        raise HTTPException(status_code=404, detail="Media file not found.")
    return FileResponse(str(target))


# ---------------------------------------------------------------------------
# Admin Authentication Endpoints
# ---------------------------------------------------------------------------
@app.post("/api/admin/login")
def admin_login(payload: LoginRequest):
    email = payload.email.strip().lower()
    with get_conn() as conn:
        user = conn.execute("SELECT * FROM admin_users WHERE email = ?", (email,)).fetchone()
        if not user or not verify_password(payload.passcode, user["password_hash"], user["salt"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid administrator email or passcode.",
            )
        log_activity(conn, email, "Auth", "Signed in to Admin Console")

    session = create_session(user["id"], user["email"], user["role"])
    return {
        "token": session["token"],
        "expiresAt": session["expiresAt"],
        "user": {
            "id": user["id"],
            "email": user["email"],
            "fullName": user["full_name"],
            "role": user["role"],
        },
    }


@app.post("/api/admin/logout")
def admin_logout(admin: dict = Depends(require_admin)):
    revoke_session(admin["token"])
    return {"ok": True}


@app.get("/api/admin/me")
def admin_me(admin: dict = Depends(require_admin)):
    return {
        "user": {
            "id": admin["userId"],
            "email": admin["email"],
            "fullName": admin["fullName"],
            "role": admin["role"],
        }
    }


@app.post("/api/admin/passcode")
def update_admin_passcode(payload: PasscodeUpdateRequest, admin: dict = Depends(require_admin)):
    pw_hash, salt = hash_password(payload.newPasscode.strip())
    with get_conn() as conn:
        conn.execute(
            "UPDATE admin_users SET password_hash = ?, salt = ? WHERE id = ?",
            (pw_hash, salt, admin["userId"]),
        )
        log_activity(conn, admin["email"], "Security", "Updated administrator passcode")
    return {"ok": True}


# ---------------------------------------------------------------------------
# Protected Admin Bootstrap & CMS Store Endpoints
# ---------------------------------------------------------------------------
@app.get("/api/admin/bootstrap")
def admin_bootstrap(admin: dict = Depends(require_admin)):
    with get_conn() as conn:
        store = get_store_dict(conn)
        enquiries = conn.execute("SELECT * FROM enquiries ORDER BY created_at DESC").fetchall()
        media_rows = conn.execute("SELECT * FROM media_files ORDER BY created_at DESC").fetchall()
        activities = conn.execute("SELECT * FROM activity_logs ORDER BY id DESC LIMIT 30").fetchall()
        users = conn.execute(
            "SELECT id, email, full_name, role, created_at FROM admin_users ORDER BY id ASC"
        ).fetchall()

    return {
        "store": store,
        "enquiries": [format_enquiry(r) for r in enquiries],
        "uploadedMedia": [format_media(r) for r in media_rows],
        "activityLog": [format_activity(r) for r in activities],
        "adminUsers": [
            {
                "id": u["id"],
                "email": u["email"],
                "fullName": u["full_name"],
                "role": u["role"],
                "createdAt": u["created_at"],
            }
            for u in users
        ],
    }


@app.put("/api/admin/store/{section_key}")
def update_store_section(
    section_key: str,
    payload: StorePayload,
    admin: dict = Depends(require_admin),
):
    now = utc_now_str()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO site_store (key, value_json, updated_at)
            VALUES (?, ?, ?)
            ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at
            """,
            (section_key, json.dumps(payload.value), now),
        )
        log_activity(conn, admin["email"], section_key, f"Updated {section_key} configuration")
    return {"ok": True, "key": section_key, "updatedAt": now}


@app.post("/api/admin/store/import")
def import_store_bulk(payload: dict, admin: dict = Depends(require_super_admin)):
    now = utc_now_str()
    with get_conn() as conn:
        for key, val in payload.items():
            conn.execute(
                """
                INSERT INTO site_store (key, value_json, updated_at)
                VALUES (?, ?, ?)
                ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at
                """,
                (key, json.dumps(val), now),
            )
        log_activity(conn, admin["email"], "Backup", "Imported full JSON configuration")
    return {"ok": True}


@app.post("/api/admin/store/reset")
def reset_store_db(admin: dict = Depends(require_super_admin)):
    with get_conn() as conn:
        conn.execute("DELETE FROM site_store")
        log_activity(conn, admin["email"], "System", "Reset CMS configuration to defaults")
    return {"ok": True}


# ---------------------------------------------------------------------------
# Protected Enquiries Endpoints
# ---------------------------------------------------------------------------
@app.get("/api/admin/enquiries")
def list_enquiries(admin: dict = Depends(require_admin)):
    with get_conn() as conn:
        rows = conn.execute("SELECT * FROM enquiries ORDER BY created_at DESC").fetchall()
    return {"enquiries": [format_enquiry(r) for r in rows]}


@app.patch("/api/admin/enquiries/{enq_id}")
def patch_enquiry(
    enq_id: str,
    payload: EnquiryPatchRequest,
    admin: dict = Depends(require_admin),
):
    with get_conn() as conn:
        existing = conn.execute("SELECT * FROM enquiries WHERE id = ?", (enq_id,)).fetchone()
        if not existing:
            raise HTTPException(status_code=404, detail="Enquiry not found.")
        next_status = payload.status if payload.status is not None else existing["status"]
        next_notes = payload.notes if payload.notes is not None else existing["notes"]
        next_branch = (
            payload.assignedBranch if payload.assignedBranch is not None else existing["assigned_branch"]
        )
        now = utc_now_str()
        conn.execute(
            """
            UPDATE enquiries
            SET status = ?, notes = ?, assigned_branch = ?, updated_at = ?
            WHERE id = ?
            """,
            (next_status, next_notes, next_branch, now, enq_id),
        )
        log_activity(conn, admin["email"], "Enquiries", f"Updated {enq_id} ({next_status})")
        updated = conn.execute("SELECT * FROM enquiries WHERE id = ?", (enq_id,)).fetchone()
    return {"enquiry": format_enquiry(updated)}


@app.delete("/api/admin/enquiries/{enq_id}")
def remove_enquiry(enq_id: str, admin: dict = Depends(require_admin)):
    with get_conn() as conn:
        conn.execute("DELETE FROM enquiries WHERE id = ?", (enq_id,))
        log_activity(conn, admin["email"], "Enquiries", f"Deleted enquiry {enq_id}")
    return {"ok": True}


# ---------------------------------------------------------------------------
# Protected Permanent Media Upload Endpoints
# ---------------------------------------------------------------------------
@app.post("/api/admin/media/upload")
async def upload_media_files(
    files: list[UploadFile] = File(...),
    pageTag: str = Form("Service Categories"),
    sectionTag: str = Form("Uploaded Asset"),
    admin: dict = Depends(require_admin),
):
    uploaded = []
    now = utc_now_str()
    with get_conn() as conn:
        for file in files:
            ext = Path(file.filename or "image.png").suffix.lower() or ".png"
            unique_name = f"lax360-{secrets.token_hex(6)}{ext}"
            dest = UPLOADS_DIR / unique_name
            with dest.open("wb") as out_f:
                shutil.copyfileobj(file.file, out_f)

            med_id = f"MED-{secrets.token_hex(4).upper()}"
            med_key = f"custom-{secrets.token_hex(4)}"
            title = Path(file.filename or unique_name).stem
            conn.execute(
                """
                INSERT INTO media_files (
                    id, key, title, filename, content_type, page_tag, section_tag, alt, aspect_ratio, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, '16:10', ?)
                """,
                (
                    med_id,
                    med_key,
                    title,
                    unique_name,
                    file.content_type or "image/png",
                    pageTag,
                    sectionTag,
                    title,
                    now,
                ),
            )
            row = conn.execute("SELECT * FROM media_files WHERE id = ?", (med_id,)).fetchone()
            uploaded.append(format_media(row))

        log_activity(conn, admin["email"], "Media Library", f"Uploaded {len(uploaded)} file(s)")
    return {"uploaded": uploaded}


@app.delete("/api/admin/media/{med_id}")
def delete_media_file(med_id: str, admin: dict = Depends(require_admin)):
    with get_conn() as conn:
        row = conn.execute("SELECT filename FROM media_files WHERE id = ?", (med_id,)).fetchone()
        if row:
            target = UPLOADS_DIR / Path(row["filename"]).name
            if target.exists():
                target.unlink()
            conn.execute("DELETE FROM media_files WHERE id = ?", (med_id,))
            log_activity(conn, admin["email"], "Media Library", f"Deleted media {med_id}")
    return {"ok": True}


# ---------------------------------------------------------------------------
# Role-Based Admin User Management (Super Admin Only)
# ---------------------------------------------------------------------------
@app.post("/api/admin/users")
def create_admin_user(payload: AdminUserCreateRequest, admin: dict = Depends(require_super_admin)):
    email = payload.email.strip().lower()
    pw_hash, salt = hash_password(payload.passcode.strip())
    with get_conn() as conn:
        exists = conn.execute("SELECT id FROM admin_users WHERE email = ?", (email,)).fetchone()
        if exists:
            raise HTTPException(status_code=400, detail="Admin email already exists.")
        conn.execute(
            """
            INSERT INTO admin_users (email, full_name, role, password_hash, salt, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (email, payload.fullName.strip(), payload.role, pw_hash, salt, utc_now_str()),
        )
        log_activity(conn, admin["email"], "Admin Users", f"Created {payload.role} user {email}")
    return {"ok": True}


@app.delete("/api/admin/users/{user_id}")
def delete_admin_user(user_id: int, admin: dict = Depends(require_super_admin)):
    if user_id == admin["userId"]:
        raise HTTPException(status_code=400, detail="Cannot delete your own active account.")
    with get_conn() as conn:
        conn.execute("DELETE FROM admin_users WHERE id = ?", (user_id,))
        log_activity(conn, admin["email"], "Admin Users", f"Removed admin user #{user_id}")
    return {"ok": True}
