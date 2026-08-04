#check_models.py

from app.models.base import Base
from SkillNavigateMVP.app.models.job_indexing_model import JobEmbeddings
from app.models.job_profile_model import JobProfile
from SkillNavigateMVP.app.models.user_indexing_model import UserEmbeddings
from app.models.user_profile_model import UserProfile

print(Base.metadata.tables.keys())