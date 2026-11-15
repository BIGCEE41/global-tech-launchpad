"""Admin routes: stats + user/path management (admin users only).

Re-wired to Chauncey's exact schema (models/models.py):
- Admin check is User.role == "admin" (there is no is_admin column).
- User has first_name / last_name, not name; plan is not stored on the
  user — it is derived from the latest Payment.plan ("free" if none).
- Payment has amount / plan / stripe_id only: no amount_cents, status or
  currency. Revenue is the sum of all recorded payment amounts (there is
  no status column to distinguish paid vs pending).
"""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from database import get_db
from models import Certificate, Enrollment, LearningPath, Payment, User
from routes.auth import get_current_user

router = APIRouter()


def require_admin(user: User = Depends(get_current_user)) -> User:
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return user


def _current_plan(db: Session, user_id: int) -> str:
    """Plan from the user's latest payment; 'free' when there is none."""
    latest = (
        db.query(Payment)
        .filter(Payment.user_id == user_id)
        .order_by(Payment.id.desc())
        .first()
    )
    return latest.plan if latest else "free"


@router.get("/stats")
def stats(db: Session = Depends(get_db), admin: User = Depends(require_admin)):
    total_revenue_cents = db.query(func.coalesce(func.sum(Payment.amount), 0)).scalar()
    pro_users = (
        db.query(func.count(func.distinct(Payment.user_id)))
        .filter(Payment.plan == "pro")
        .scalar()
    )
    return {
        "users": db.query(func.count(User.id)).scalar(),
        "pro_users": pro_users,
        "enrollments": db.query(func.count(Enrollment.id)).scalar(),
        "certificates_issued": db.query(func.count(Certificate.id)).scalar(),
        "revenue_cents": total_revenue_cents,
        "paths": db.query(func.count(LearningPath.id)).scalar(),
    }


@router.get("/users")
def list_users(db: Session = Depends(get_db), admin: User = Depends(require_admin)):
    users = db.query(User).order_by(User.created_at.desc()).limit(100).all()
    return [
        {
            "id": u.id,
            "email": u.email,
            "first_name": u.first_name,
            "last_name": u.last_name,
            "role": u.role,
            "plan": _current_plan(db, u.id),
        }
        for u in users
    ]


@router.post("/users/{user_id}/make-admin")
def make_admin(user_id: int, db: Session = Depends(get_db), admin: User = Depends(require_admin)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.role = "admin"
    db.commit()
    return {"ok": True, "user_id": user.id, "role": "admin"}
