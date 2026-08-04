#__init__.py

from app.models.auth_model import User
from app.models.user_profile_model import UserProfile
from app.models.user_indexing_model import UserIndexing
from app.models.job_profile_model import JobProfile
from app.models.job_indexing_model import JobIndexing
from app.models.saved_job_model import SavedJob

# NEW
from app.models.learning_task_model import LearningTask
from app.models.learning_subtask_model import LearningSubtask
from app.models.recent_activity_model import RecentActivity