#job_profile_schema.py

from uuid import UUID
from datetime import datetime
from enum import Enum
from pydantic import BaseModel
from typing import Optional, Literal


# Defining Pydantic Enums to match the SQLAlchemy Enums
class SalaryCurrencyEnum(str, Enum):
    inr = "inr"
    usd = "usd"
    euro = "euro"
    yen = "yen"
    pound = "pound"

class JobTypeEnum(str, Enum):
    Remote = "Remote"
    Hybrid = "Hybrid"
    Onsite = "Onsite"
    
# > | None = None < is just for demo purpose, to make the other fields optional. 
# Remove them when required.
# class JobProfileCreate(BaseModel):
#     ONETTTaxonomy: str | None = None
#     JobpostingDate: datetime | None = None
#     YOE: int | None = None
#     Salary: int | None = None
#     salary_currency: SalaryCurrencyEnum | None = None
#     type: JobTypeEnum = JobTypeEnum.Onsite
#     Jobdetails: str # jd_text
#     Role_Name: str | None = None
#     Location: str | None = None

class JobProfileCreate(BaseModel):
    ExternalJobID: str | None = None
    Source: Literal["JSearch", "Manual"] = "JSearch"

    EmployerName: str | None = None
    EmployerWebsite: str | None = None
    LogoURL: str | None = None

    JobPublisher: str | None = None
    EmploymentType: str | None = None

    City: str | None = None
    State: str | None = None
    Country: str | None = None

    Latitude: float | None = None
    Longitude: float | None = None

    ApplyLink: str | None = None
    
    
# class JobProfileUpdate(BaseModel):
#     ONETTTaxonomy: str | None = None
#     JobpostingDate: datetime | None = None
#     YOE: int | None = None
#     Salary: int | None = None
#     salary_currency: SalaryCurrencyEnum | None = None
#     type: JobTypeEnum | None = None
#     Jobdetails: str | None = None
#     Role_Name: str | None = None
#     Location: str | None = None

class JobProfileUpdate(BaseModel):
    ExternalJobID: str | None = None
    Source: Literal["JSearch", "Manual"] | None = None

    EmployerName: str | None = None
    EmployerWebsite: str | None = None
    LogoURL: str | None = None

    JobPublisher: str | None = None
    EmploymentType: str | None = None

    City: str | None = None
    State: str | None = None
    Country: str | None = None

    Latitude: float | None = None
    Longitude: float | None = None

    ApplyLink: str | None = None
    
    

class ExtractedJobDetails(BaseModel):
    ONETTTaxonomy: Optional[str] = None
    YOE: Optional[float] = None
    Salary: Optional[float] = None
    salary_currency: Optional[SalaryCurrencyEnum] = None
    type: Optional[JobTypeEnum] = None
    Role_Name: Optional[str] = None
    Location: Optional[str] = None


# class JobProfileResponse(BaseModel):
#     id: UUID

#     ONETTTaxonomy: str
#     JobpostingDate: datetime
#     YOE: int
#     Salary: int
#     salary_currency: str
#     type: str
#     Jobdetails: str
#     Role_Name: str
#     Location: str
#     IdealCV: dict

#     model_config = {
#         "from_attributes": True
#     }

# class JobProfileResponse(BaseModel):
#     ExternalJobID: str
#     Source: str

#     EmployerName: str | None
#     EmployerWebsite: str | None
#     LogoURL: str | None

#     JobPublisher: str | None
#     EmploymentType: str | None

#     City: str | None
#     State: str | None
#     Country: str | None

#     Latitude: float | None
#     Longitude: float | None

#     ApplyLink: str | None
    
#     model_config = {
#         "from_attributes": True
#     }

class JobProfileResponse(BaseModel):
    id: UUID

    external_job_id: str | None = None
    source: str | None = None

    EmployerName: str | None = None
    EmployerWebsite: str | None = None
    LogoURL: str | None = None

    publisher: str | None = None

    EmploymentType: str | None = None

    Role_Name: str | None = None
    Jobdetails: str | None = None

    ONETTTaxonomy: str | None = None
    JobpostingDate: datetime | None = None

    type: str | None = None
    YOE: float | None = None

    Salary: int | None = None
    salary_currency: str | None = None

    Location: str | None = None

    City: str | None = None
    State: str | None = None
    Country: str | None = None

    Latitude: float | None = None
    Longitude: float | None = None

    ApplyLink: str | None = None

    IdealCV: dict | None = None

    model_config = {
        "from_attributes": True
    }
class JobActionResponse(BaseModel):
    message: str
    job_id: UUID

    model_config = {
        "from_attributes": True
    }
