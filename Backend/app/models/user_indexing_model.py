#user_indexing_model.py

from uuid import UUID,uuid4
from sqlalchemy import  ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from app.models.base import Base
from pgvector.sqlalchemy import Vector

class UserIndexing(Base):
    __tablename__ = "user_indexing"

    id: Mapped[UUID] = mapped_column(PG_UUID(as_uuid=True), primary_key=True, default=uuid4)

    user_id: Mapped[UUID] = mapped_column(PG_UUID(as_uuid=True), ForeignKey("user_profiles.id",ondelete="CASCADE"), unique=True, nullable=False)

    user: Mapped["UserProfile"] = relationship(
        "UserProfile",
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
    