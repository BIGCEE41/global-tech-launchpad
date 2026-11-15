"""Progress routes: mark lessons done, read dashboard progress.

Re-wired to Chauncey's exact schema (models/models.py): Enrollment has
id / user_id / course_id / progress (percent 0-100) — there is no
lessons_completed or completed column, and LearningPath has no slug or
lessons_total. lessons_total is counted from the lessons table and
lessons_completed is derived from progress, so the response shape stays
the same for callers. Paths are addressed by numeric id.
"""

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import Enrollment, LearningPath, User
from routes.auth import get_current_user

router = APIRouter()


class ProgressUpdate(BaseModel):
    # Preferred input: percent 0-100. lessons_completed is accepted too
    # (converted using the path's lesson count) for older callers.
    progress: int | None = None
    lessons_completed: int | None = None


class ProgressOut(BaseModel):
    path_id: int
    path_title: str
    lessons_completed: int
    lessons_total: int
    percent: int
    completed: bool


def _to_out(e: Enrollment) -> ProgressOut:
    total = len(e.path.lessons)
    done = round(e.progress / 100 * total) if total else 0
    return ProgressOut(
        path_id=e.path.id,
        path_title=e.path.title,
        lessons_completed=done,
        lessons_total=total,
        percent=e.progress,
        completed=e.progress >= 100,
    )


@router.get("", response_model=list[ProgressOut])
def my_progress(db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    enrollments = db.query(Enrollment).filter(Enrollment.user_id == user.id).all()
    return [_to_out(e) for e in enrollments]


@router.post("/{path_id}", response_model=ProgressOut)
def update_progress(
    path_id: int,
    payload: ProgressUpdate,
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
    if not enrollment:
        raise HTTPException(status_code=404, detail="Not enrolled in this path")
    if payload.progress is not None:
        enrollment.progress = max(0, min(100, payload.progress))
    elif payload.lessons_completed is not None:
        total = len(path.lessons) or 1
        done = max(0, min(payload.lessons_completed, total))
        enrollment.progress = round(done / total * 100)
    else:
        raise HTTPException(
            status_code=400,
            detail="Provide progress (0-100) or lessons_completed",
        )
    db.commit()
    db.refresh(enrollment)
    return _to_out(enrollment)
