#saved_job_schema.py

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel
from typing import Literal
from app.schemas.job_profile_schema import JobProfileResponse



class SavedJobCreate(BaseModel):
    user_id: UUID

    # Manual Job
    job_id: UUID | None = None

    # JSearch Job
    external_job_id: str | None = None

    job_source: Literal["Manual", "JSearch"]


class SavedJobResponse(BaseModel):
    id: UUID

    user_id: UUID

    job_id: UUID | None = None
    external_job_id: str | None = None

    job_source: str

    saved_at: datetime

    
    job: JobProfileResponse | None = None

    model_config = {
        "from_attributes": True
    }

class SavedJobStatusResponse(BaseModel):
    saved: bool

class SavedJobDeleteResponse(BaseModel):
    deleted: bool