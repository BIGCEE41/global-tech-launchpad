"""SQLAlchemy models for Global Tech Launchpad."""

from sqlalchemy import (
    Column,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    func,
)
from sqlalchemy.orm import relationship

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String(255), nullable=False)
    last_name = Column(String(255), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    country = Column(String(128), nullable=True)
    role = Column(String(64), default="learner")  # learner | admin
    # MVP 1.0 registration fields (sent by the register form). NOTE: the
    # register route in routes/auth.py still references the pre-schema-change
    # fields (name / is_admin / plan) and needs the re-wire to the new
    # models before these two columns are actually populated on sign-up.
    experience_level = Column(String(32), nullable=True)  # Beginner | Intermediate | Advanced
    hours_per_week = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    enrollments = relationship("Enrollment", back_populates="user")
    certificates = relationship("Certificate", back_populates="user")
    payments = relationship("Payment", back_populates="user")
    projects = relationship("Project", back_populates="user")
    profile = relationship("Profile", back_populates="user", uselist=False)


class LearningPath(Base):
    __tablename__ = "learning_paths"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(128), nullable=True)
    level = Column(String(64), default="Beginner")
    price = Column(Integer, default=0)  # price in cents; 0 = free

    enrollments = relationship("Enrollment", back_populates="path")
    lessons = relationship("Lesson", back_populates="path")


class Lesson(Base):
    __tablename__ = "lessons"

    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey("learning_paths.id"), nullable=False)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=True)  # reading
    video_url = Column(String(512), nullable=True)
    quiz = Column(Text, nullable=True)  # quiz questions, one per line
    lab = Column(Text, nullable=True)  # hands-on lab instructions

    path = relationship("LearningPath", back_populates="lessons")


class Enrollment(Base):
    __tablename__ = "enrollments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    course_id = Column(Integer, ForeignKey("learning_paths.id"), nullable=False)
    progress = Column(Integer, default=0)  # percent completed, 0-100

    user = relationship("User", back_populates="enrollments")
    path = relationship("LearningPath", back_populates="enrollments")


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(255), nullable=False)
    status = Column(String(64), default="in_progress")
    github_url = Column(String(512), nullable=True)
    demo_url = Column(String(512), nullable=True)
    skills = Column(String(512), nullable=True)

    user = relationship("User", back_populates="projects")


class Certificate(Base):
    __tablename__ = "certificates"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    course_id = Column(Integer, ForeignKey("learning_paths.id"), nullable=False)
    certificate_url = Column(String(512), nullable=True)
    issued_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="certificates")


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    amount = Column(Integer, nullable=False)  # amount in cents
    plan = Column(String(32), default="pro")
    stripe_id = Column(String(255), nullable=True)

    user = relationship("User", back_populates="payments")


class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, unique=True)
    photo_url = Column(String(512), nullable=True)
    github_url = Column(String(512), nullable=True)
    linkedin_url = Column(String(512), nullable=True)

    user = relationship("User", back_populates="profile")


class SupportTicket(Base):
    __tablename__ = "support_tickets"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    subject = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    status = Column(String(32), default="open")  # open | in_progress | closed
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="support_tickets")


class WaitlistEntry(Base):
    __tablename__ = "waitlist"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), nullable=False, unique=True)
    goal = Column(String(64), nullable=True)  # AI Engineer / Cloud Engineer / Software Developer
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    email = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
