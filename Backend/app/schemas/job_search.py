from typing import Optional

from pydantic import BaseModel


from typing import Optional

from pydantic import BaseModel


class JSearchJobImport(BaseModel):
    # Source Information
    job_id: str

    # Job Information
    job_title: str
    job_description: str

    # Employer Information
    employer_name: Optional[str] = None
    employer_website: Optional[str] = None
    employer_logo: Optional[str] = None

    # Publishing Information
    job_publisher: Optional[str] = None
    job_employment_type: Optional[str] = None

    # Location
    job_location: Optional[str] = None
    job_city: Optional[str] = None
    job_state: Optional[str] = None
    job_country: Optional[str] = None

    job_latitude: Optional[float] = None
    job_longitude: Optional[float] = None

    # Remote
    job_is_remote: Optional[bool] = False

    # Dates
    job_posted_at_datetime_utc: Optional[str] = None

    # Salary
    job_salary: Optional[int] = None
    job_min_salary: Optional[int] = None
    job_max_salary: Optional[int] = None
    job_salary_period: Optional[str] = None

    # Application
    job_apply_link: Optional[str] = None