"""Certificate routes: issue on 100% completion, verify by code.

Re-wired to Chauncey's exact schema (models/models.py): Certificate has
id / user_id / course_id / certificate_url / issued_at — there is no code
or path_id column. The public code is derived deterministically from the
row id (GTL-CERT-0001 style, the legacy format the live app verifies), so
verify-by-code still works without a stored code. Enrollment completion
is progress == 100 (there is no completed flag any more).
"""

import re

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import Certificate, Enrollment, LearningPath, User
from routes.auth import get_current_user

router = APIRouter()


class CertificateOut(BaseModel):
    code: str
    path_id: int
    path_title: str
    user_email: str
    issued_at: str

    class Config:
        from_attributes = True


def _code_for(cert: Certificate) -> str:
    """Public verification code, derived from the row id (no code column)."""
    return f"GTL-CERT-{cert.id:04d}"


def _parse_code(code: str) -> int | None:
    """Accept GTL-CERT-0001, LPAI-2026-000001 style codes, or a bare id.

    The trailing digit run is the certificate row id in every format.
    """
    match = re.search(r"(\d+)\s*$", code.strip())
    if not match:
        return None
    return int(match.group(1))


def _issue(db: Session, user: User, path: LearningPath) -> Certificate:
    existing = (
        db.query(Certificate)
        .filter(Certificate.user_id == user.id, Certificate.course_id == path.id)
        .first()
    )
    if existing:
        return existing
    cert = Certificate(user_id=user.id, course_id=path.id, certificate_url="")
    db.add(cert)
    db.flush()  # assigns cert.id so the code/URL can be built from it
    cert.certificate_url = f"/certificates/verify/{_code_for(cert)}"
    db.commit()
    db.refresh(cert)
    return cert


def _to_out(cert: Certificate, db: Session) -> CertificateOut:
    path = db.query(LearningPath).filter(LearningPath.id == cert.course_id).first()
    user = db.query(User).filter(User.id == cert.user_id).first()
    return CertificateOut(
        code=_code_for(cert),
        path_id=cert.course_id,
        path_title=path.title if path else "",
        user_email=user.email if user else "",
        issued_at=str(cert.issued_at),
    )


@router.post("/{path_id}", response_model=CertificateOut)
def issue_certificate(
    path_id: int,
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user),
):
    path = db.query(LearningPath).filter(LearningPath.id == path_id).first()
    if not path:
        raise HTTPException(status_code=404, detail="Path not found")
    enrollment = (
        db.query(Enrollment)
        .filter(Enrollment.user_id == user.id, Enrollment.course_id == path.id)
        .first()
    )
    if not enrollment or enrollment.progress < 100:
        raise HTTPException(
            status_code=400,
            detail="Complete all lessons in this path before claiming a certificate",
        )
    cert = _issue(db, user, path)
    return _to_out(cert, db)


@router.get("/verify/{code}", response_model=CertificateOut)
def verify_certificate(code: str, db: Session = Depends(get_db)):
    cert_id = _parse_code(code)
    if cert_id is None:
        raise HTTPException(status_code=404, detail="Certificate not found")
    cert = db.query(Certificate).filter(Certificate.id == cert_id).first()
    if not cert:
        raise HTTPException(status_code=404, detail="Certificate not found")
    return _to_out(cert, db)
