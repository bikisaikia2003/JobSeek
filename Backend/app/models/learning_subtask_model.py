#learning_subtask_model.py

from uuid import UUID, uuid4

from sqlalchemy import String, Boolean, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID as PG_UUID

from app.models.base import Base


class LearningSubtask(Base):
    __tablename__ = "learning_subtasks"

    id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        primary_key=True,
        default=uuid4,
    )

    task_id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        ForeignKey(
            "learning_tasks.id",
            ondelete="CASCADE",
        ),
        nullable=False,
    )

    title: Mapped[str] = mapped_column(String)

    completed: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
    )

    task: Mapped["LearningTask"] = relationship(
        "LearningTask",
        back_populates="subtasks",
    )