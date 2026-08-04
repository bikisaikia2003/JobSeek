from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class RecentActivityCreate(BaseModel):
    user_id: UUID
    title: str
    subtitle: str
    redirect_url: str


class RecentActivityResponse(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    subtitle: str
    redirect_url: str
    created_at: datetime

    model_config = {
        "from_attributes": True
    }