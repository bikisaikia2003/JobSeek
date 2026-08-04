#learning_task_model.py

from sqlalchemy import UUID, String, DateTime, ForeignKey, Integer, Boolean
from sqlalchemy.orm import Mapped, mapped_column,relationship
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from uuid import UUID, uuid4
from datetime import datetime
from app.models.base import Base

class LearningTask(Base):
    __tablename__ = "learning_tasks"

    id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        primary_key=True,
        default=uuid4,
    )

    user_id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        ForeignKey(
            "users.id",
            ondelete="CASCADE",
        ),
        nullable=False,
    )

    skill: Mapped[str] = mapped_column(String, nullable=False)

    platform: Mapped[str] = mapped_column(String, nullable=False)

    course_link: Mapped[str] = mapped_column(String)

    estimated_hours: Mapped[int] = mapped_column(Integer)

    priority: Mapped[str] = mapped_column(String)

    is_pinned: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
    )

    
    is_favorite: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
    )

    
    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
    )

    user: Mapped["User"] = relationship(
        "User",
        back_populates="learning_tasks",
    )

    subtasks: Mapped[list["LearningSubtask"]] = relationship(
        "LearningSubtask",
        back_populates="task",
        cascade="all, delete-orphan",
    )