#user_indexing_schema.py

from uuid import UUID

from pydantic import BaseModel
from typing import List

class UserIndexingCreate(BaseModel):
    user_id: UUID
    
    user_profile_vector: list[float]
    education_details_vector: list[float]
    certifications_and_achievements_vector: list[float]
    projects_vector: list[float]
    research_vector: list[float]
    experiences_vector: list[float]
    languages_vector: list[float]
    skills_vector: list[float]

class UserIndexingResponse(BaseModel):
    id: UUID
    user_id: UUID
    user_profile_vector: list[float]
    education_details_vector: list[float]
    certifications_and_achievements_vector: list[float]
    projects_vector: list[float]
    research_vector: list[float]
    experiences_vector: list[float]
    languages_vector: list[float]
    skills_vector: list[float]

    model_config = {
        "from_attributes": True
    }

class UserIndexingActionResponse(BaseModel):
    message: str
    indexing_id: UUID

    model_config = {
        "from_attributes": True
    }