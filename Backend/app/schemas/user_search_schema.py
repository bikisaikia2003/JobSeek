#user_search_schema.py

from pydantic import BaseModel, EmailStr, Field, ConfigDict
from uuid import UUID
from datetime import datetime
from app.models.auth_model import UserRole

class UserSearchRequest(BaseModel):
    user_id: UUID
    limit: int = 10

class UserSearchResponse(BaseModel):
    user_id: str
    score: float
    
# used in admin route
class UserResponse(BaseModel):
    id: UUID
    email: str
    role: UserRole
    created_at: datetime
    updated_at: datetime
    
    model_config = ConfigDict(from_attributes=True)