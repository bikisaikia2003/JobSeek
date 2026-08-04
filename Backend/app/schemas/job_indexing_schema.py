#job_indexing_schema.py

from uuid import UUID

from pydantic import BaseModel
from typing import Dict, Any

class JobIndexingCreate(BaseModel):
    job_id: UUID
    
    user_profile_vector: list[float]
    education_details_vector: list[float]
    certifications_and_achievements_vector: list[float]
    projects_vector: list[float]
    research_vector: list[float]
    experiences_vector: list[float]
    languages_vector: list[float]
    skills_vector: list[float]

    user_profile_weight: float
    education_details_weight: float
    certifications_and_achievements_weight: float
    projects_weight: float
    research_weight: float
    experiences_weight: float
    languages_weight: float
    skills_weight: float

class JobIndexingResponse(BaseModel):
    id: UUID
    job_id: UUID
    
    user_profile_vector: list[float]
    education_details_vector: list[float]
    certifications_and_achievements_vector: list[float]
    projects_vector: list[float]
    research_vector: list[float]
    experiences_vector: list[float]
    languages_vector: list[float]
    skills_vector: list[float]

    user_profile_weight: float
    education_details_weight: float
    certifications_and_achievements_weight: float
    projects_weight: float
    research_weight: float
    experiences_weight: float
    languages_weight: float
    skills_weight: float
    
    model_config = {
        "from_attributes": True
    }
    
# class JobMatchResponse(BaseModel):
#     job_id: UUID
#     job_title: str
#     match_percentage: float

class JobMatchResponse(BaseModel):
    job_id: UUID
    job_title: str
    location: str | None = None
    salary: int | None = None
    job_type: str | None = None
    match_percentage: float
