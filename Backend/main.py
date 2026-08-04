#mian.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.database import engine
from app.models.base import Base
from dotenv import load_dotenv

from app.api.v1.jobs import router as job_router
from app.api.v1.users import router as user_router
from app.api.v1.auth import router as auth_router
from app.api.v1.learning import router as learning_router
from app.api.v1.admin import router as admin_router
from app.api.v1.recent_activity import router as recent_activity_router

from app.models.user_profile_model import UserProfile
from app.models.user_indexing_model import UserIndexing
from app.models.job_profile_model import JobProfile
from app.models.job_indexing_model import JobIndexing
from app.api.v1.saved_jobs import router as saved_jobs_router


load_dotenv()

app = FastAPI(
    title="Skill Navigate",
    version="1.0.0",
)

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(job_router)
app.include_router(user_router)
app.include_router(auth_router)
app.include_router(learning_router)
app.include_router(recent_activity_router)
app.include_router(admin_router)
app.include_router(saved_jobs_router)


@app.get("/")
async def root():
    return {
        "status": 200, # ok
        "message": "Portal API is running"
    }