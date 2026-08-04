#job_profile_model

from datetime import datetime
from typing import Optional
from uuid import UUID, uuid4

from sqlalchemy import JSON, DateTime, Enum, Float, Integer, String, Text
from sqlalchemy.dialects.postgresql import UUID as PG_UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base


# A NEWER FUTURE PROOF VERSION OF THE JOB_PROFILE TABLE
class JobProfile(Base):
    __tablename__ = "job_profiles"

    id: Mapped[UUID] = mapped_column(
        PG_UUID(as_uuid=True),
        primary_key=True,
        default=uuid4
    )

    # -------------------------------------------------------------------
    # External Source Information (JSearch)

    external_job_id: Mapped[str] = mapped_column(
        Text,
        unique=True,
        nullable=True
    )

    source: Mapped[str] = mapped_column(
        Enum(
            "JSearch",
            "Manual",
            name="job_source_enum"
        ),
        default="JSearch",
        nullable=True
    )

    publisher: Mapped[str] = mapped_column(
        String(200),
        nullable=True
    )

    # ------------------------------------------------------------------
    # Employer Information
    

    EmployerName: Mapped[str] = mapped_column(
        String(200),
        nullable=True
    )

    EmployerWebsite: Mapped[str] = mapped_column(
        String(500),
        nullable=True
    )

    LogoURL: Mapped[str] = mapped_column(
        String(500),
        nullable=True
    )

    #-----------------------------------------------------------------
    # Job Information
    
    Role_Name: Mapped[str] = mapped_column(
        String(150),
        nullable=True
    )

    Jobdetails: Mapped[str] = mapped_column(
        Text,
        nullable=True
    )

    ONETTTaxonomy: Mapped[str] = mapped_column(
        String(200),
        nullable=True
    )

    JobpostingDate: Mapped[datetime] = mapped_column(
        DateTime,
        nullable=True
    )

    EmploymentType: Mapped[str] = mapped_column(
        String(50),
        nullable=True
    )

    type: Mapped[str] = mapped_column(
        Enum(
            "Remote",
            "Hybrid",
            "Onsite",
            name="job_type_enum"
        ),
        default="Onsite",
        nullable=True
    )

    YOE: Mapped[float] = mapped_column(
        Float,
        nullable=True
    )

    # ---------------------------------------------------------
    # Salary
    
    Salary: Mapped[int] = mapped_column(
        Integer,
        nullable=True
    )

    salary_currency: Mapped[str] = mapped_column(
        Enum(
            "inr",
            "usd",
            "euro",
            "yen",
            "pound",
            name="salary_currency_enum"
        ),
        default="inr",
        nullable=False,
    )

    # ------------------------------------------------------------
    # Location

    Location: Mapped[str] = mapped_column(
        String(200),
        nullable=True
    )

    City: Mapped[str] = mapped_column(
        String(100),
        nullable=True
    )

    State: Mapped[str] = mapped_column(
        String(100),
        nullable=True
    )

    Country: Mapped[str] = mapped_column(
        String(100),
        nullable=True
    )

    Latitude: Mapped[float] = mapped_column(
        Float,
        nullable=True
    )

    Longitude: Mapped[float] = mapped_column(
        Float,
        nullable=True
    )

    # --------------------------------------------------------------------
    # Application
    
    ApplyLink: Mapped[str] = mapped_column(
        String(1000),
        nullable=True
    )

    #------------------------------------------------------------------------
    # AI Generated Fields   

    IdealCV: Mapped[dict] = mapped_column(
        JSON,
        nullable=False
    )

    # -------------------------------------------------------------------------
    # Relationships
    
    indexing: Mapped["JobIndexing"] = relationship(
        "JobIndexing",
        back_populates="job",
        uselist=False,
        cascade="all, delete-orphan"
    )

    saved_by_users: Mapped[list["SavedJob"]] = relationship(
        "SavedJob",
        back_populates="job",
        cascade="all, delete-orphan",
    )
    
