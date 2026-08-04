# job_indexing_model.py

from uuid import UUID,uuid4
from sqlalchemy import Float, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column,relationship
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from app.models.base import Base
from pgvector.sqlalchemy import Vector

class JobIndexing(Base):
    __tablename__ = "job_indexing"

    id: Mapped[UUID] = mapped_column(PG_UUID(as_uuid=True), primary_key=True, default=uuid4)
    job_id: Mapped[UUID] = mapped_column(PG_UUID(as_uuid=True), ForeignKey("job_profiles.id"), unique=True, nullable=False)

    job: Mapped["JobProfile"] = relationship(
        "JobProfile",
        back_populates="indexing"
    )

    user_profile_vector: Mapped[list[float]] = mapped_column(Vector(384))
    education_details_vector: Mapped[list[float]] = mapped_column(Vector(384))
    certifications_and_achievements_vector: Mapped[list[float]] = mapped_column(Vector(384))
    projects_vector: Mapped[list[float]] = mapped_column(Vector(384))
    research_vector: Mapped[list[float]] = mapped_column(Vector(384))
    experiences_vector: Mapped[list[float]] = mapped_column(Vector(384))
    languages_vector: Mapped[list[float]] = mapped_column(Vector(384))
    skills_vector: Mapped[list[float]] = mapped_column(Vector(384))
   

    user_profile_weight: Mapped[float] = mapped_column(Float)
    education_details_weight: Mapped[float] = mapped_column(Float)
    certifications_and_achievements_weight: Mapped[float] = mapped_column(Float)
    projects_weight: Mapped[float] = mapped_column(Float)
    research_weight: Mapped[float] = mapped_column(Float)
    experiences_weight: Mapped[float] = mapped_column(Float)
    languages_weight: Mapped[float] = mapped_column(Float)
    skills_weight: Mapped[float] = mapped_column(Float)
    