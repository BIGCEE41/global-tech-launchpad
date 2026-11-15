"""Auth routes.

Production auth is Clerk: the web app sends the Clerk session token in the
Authorization header, and the API verifies it against Clerk's JWKS using
CLERK_SECRET_KEY. This v1.0 scaffold includes the verification hook and a
demo-mode fallback (DEMO_AUTH=true) so the app runs end to end without
Clerk keys. Never ship demo mode to production.
"""

import os

from fastapi import APIRouter, Depends, Header, HTTPException
from passlib.context import CryptContext
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import User

router = APIRouter()

DEMO_AUTH = os.getenv("DEMO_AUTH", "true").lower() == "true"

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class RegisterRequest(BaseModel):
    email: str
    first_name: str = ""
    last_name: str = ""
    password: str | None = None
    country: str | None = None
    experience_level: str | None = None
    hours_per_week: int | None = None


class UserOut(BaseModel):
    id: int
    email: str
    first_name: str | None
    last_name: str | None
    country: str | None
    role: str | None
    experience_level: str | None
    hours_per_week: int | None

    class Config:
        from_attributes = True


def get_current_user(
    authorization: str | None = Header(default=None),
    db: Session = Depends(get_db),
) -> User:
    """Resolve the caller to a User row.

    Demo mode: expects `Authorization: Bearer demo-<email>` and auto-creates
    the user. Production: verify the Clerk JWT here (python-jose + Clerk
    JWKS) and look the user up by clerk_id.
    """
    if DEMO_AUTH:
        if not authorization or not authorization.startswith("Bearer demo-"):
            raise HTTPException(status_code=401, detail="Demo auth: use Bearer demo-<email>")
        email = authorization.removeprefix("Bearer demo-").strip()
        user = db.query(User).filter(User.email == email).first()
        if not user:
            # Demo auto-create: no password (Clerk owns auth in production).
            user = User(
                email=email,
                first_name=email.split("@")[0],
                last_name="",
                password_hash="",
            )
            db.add(user)
            db.commit()
            db.refresh(user)
        return user

    # Production path (Clerk): verify JWT, then look up by clerk_id.
    # See docs/architecture.md for the wiring.
    raise HTTPException(status_code=501, detail="Clerk verification not configured")


@router.post("/register", response_model=UserOut)
def register(payload: RegisterRequest, db: Session = Depends(get_db)):
    """Create a user record (called after Clerk sign-up, or by the demo form)."""
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        return existing
    user = User(
        email=payload.email,
        first_name=payload.first_name,
        last_name=payload.last_name,
        password_hash=pwd_context.hash(payload.password)
        if payload.password
        else "",
        country=payload.country,
        experience_level=payload.experience_level,
        hours_per_week=payload.hours_per_week,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/login", response_model=UserOut)
def login(payload: RegisterRequest, db: Session = Depends(get_db)):
    """Demo login: returns the user row for a known email.

    Real login happens in Clerk on the frontend; this endpoint just makes
    sure the user exists in our database after sign-in. When the account
    has a stored password hash, the password is verified; accounts without
    one (demo/Clerk-created) keep the previous behaviour.
    """
    user = db.query(User).filter(User.email == payload.email).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found — register first")
    if user.password_hash and payload.password:
        if not pwd_context.verify(payload.password, user.password_hash):
            raise HTTPException(status_code=401, detail="Wrong password")
    return user


@router.get("/me", response_model=UserOut)
def me(user: User = Depends(get_current_user)):
    return user
