#user_profile_schema.py

from pydantic import BaseModel, EmailStr
from typing import Dict, Any,Optional

from uuid import UUID

class UserProfileCreate(BaseModel):
    username: str
    email: EmailStr
    parsed_profile: Dict[str, Any]

class UserProfileUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    parsed_profile: Optional[Dict[str,Any]] = None 

class UserProfileResponse(BaseModel):
    username: str
    email: EmailStr
    parsed_profile: Dict[str, Any]

    model_config = {
        "from_attributes": True
    }

class UserActionResponse(BaseModel):
    message: str
    user_id: UUID

    model_config = {
        "from_attributes": True
    }