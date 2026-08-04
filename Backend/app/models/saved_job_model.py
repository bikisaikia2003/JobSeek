#saved_job_model.py
from datetime import datetime
from uuid import UUID, uuid4

from sqlalchemy import DateTime, Enum, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import UniqueConstraint


from app.models.base import Base


class SavedJob(Base):
    __tablename__ = "saved_jobs"

    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "job_id",
            name="uq_saved_manual_job",
        ),
        UniqueConstraint(
            "user_id",
            "external_job_id",
            name="uq_saved_external_job",
        ),
    )

    # ------------------------------------------------------------
    # Primary Key

    id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        primary_key=True,
        default=uuid4,
    )

    # ------------------------------------------------------------
    # User who saved the job

    user_id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
    )

    # ------------------------------------------------------------
    # Internal Job (SkillNavigate database)

    job_id: Mapped[UUID | None] = mapped_column(
        PG_UUID(as_uuid=True),
        ForeignKey("job_profiles.id", ondelete="CASCADE"),
        nullable=True,
    )

    # ------------------------------------------------------------
    # External Job (JSearch)

    external_job_id: Mapped[str | None] = mapped_column(
        String(255),
        nullable=True,
    )

    # ------------------------------------------------------------
    # Job Source

    job_source: Mapped[str] = mapped_column(
        Enum(
            "Manual",
            "JSearch",
            name="saved_job_source_enum",
        ),
        nullable=False,
    )

    # ------------------------------------------------------------
    # Saved Time

    saved_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
    )

    # ------------------------------------------------------------
    # Relationships

    user = relationship(
        "User",
        back_populates="saved_jobs",
    )

    job = relationship(
        "JobProfile",
        back_populates="saved_by_users",
    )

    