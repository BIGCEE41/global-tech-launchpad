"""Learning-path routes: catalog + enroll.

Re-wired to Chauncey's exact schema (models/models.py): LearningPath has
id / title / description / category / level / price (cents, 0 = free) and
lessons live in the lessons table (Lesson.course_id). There is no slug,
tagline, language, lessons_total or is_published column any more, so paths
are addressed by numeric id and lessons_total is counted from the lessons
relationship. Enrollments use course_id + progress (0-100).
"""

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from models import Enrollment, LearningPath, User
from routes.auth import get_current_user

router = APIRouter()

# v1.0 catalog — matches apps/web/components/CareerPaths.tsx.
# (title, description, category, level, price in cents; 0 = free)
SEED_PATHS = [
    ("Python from Zero", "Your first language. Variables, loops, functions and your first real programs.", "Software Development", "Beginner", 0),
    ("SQL Foundations", "Query real databases: SELECT, JOINs, aggregation and the bonus every analyst needs.", "Data", "Beginner", 0),
    ("AI Prompt Engineering", "Write prompts that work, build AI workflows, and review AI output like a pro.", "AI Engineering", "All levels", 0),
    ("Web Development", "HTML, CSS, JavaScript and React — ship your first live site, step by step.", "Software Development", "Beginner", 0),
    ("Data Foundations", "Spreadsheets to Python to dashboards: read data, clean it, and tell its story.", "Data", "Intermediate", 0),
    ("Career Prep", "Résumé, LinkedIn, portfolio and interview practice — the last mile to hired.", "Career", "All levels", 0),
]


class PathOut(BaseModel):
    id: int
    title: str
    description: str | None
    category: str | None
    level: str | None
    price: int
    lessons_total: int

    class Config:
        from_attributes = True


def _to_out(path: LearningPath) -> PathOut:
    return PathOut(
        id=path.id,
        title=path.title,
        description=path.description,
        category=path.category,
        level=path.level,
        price=path.price or 0,
        lessons_total=len(path.lessons),
    )


def _seed(db: Session) -> None:
    if db.query(LearningPath).count() == 0:
        for title, description, category, level, price in SEED_PATHS:
            db.add(LearningPath(title=title, description=description, category=category, level=level, price=price))
        db.commit()


@router.get("", response_model=list[PathOut])
def list_paths(db: Session = Depends(get_db)):
    _seed(db)
    return [_to_out(p) for p in db.query(LearningPath).all()]


@router.get("/{path_id}", response_model=PathOut)
def get_path(path_id: int, db: Session = Depends(get_db)):
    _seed(db)
    path = db.query(LearningPath).filter(LearningPath.id == path_id).first()
    if not path:
        raise HTTPException(status_code=404, detail="Path not found")
    return _to_out(path)


@router.post("/{path_id}/enroll")
def enroll(path_id: int, db: Session = Depends(get_db), user: User = Depends(get_current_user)):
    _seed(db)
    path = db.query(LearningPath).filter(LearningPath.id == path_id).first()
    if not path:
        raise HTTPException(status_code=404, detail="Path not found")
    existing = (
        db.query(Enrollment)
        .filter(Enrollment.user_id == user.id, Enrollment.course_id == path.id)
        .first()
    )
    if existing:
        return {"enrolled": True, "already": True, "path_id": path.id, "path_title": path.title}
    db.add(Enrollment(user_id=user.id, course_id=path.id, progress=0))
    db.commit()
    return {"enrolled": True, "already": False, "path_id": path.id, "path_title": path.title}
