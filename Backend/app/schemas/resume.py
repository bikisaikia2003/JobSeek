from pydantic import BaseModel, Field


class Location(BaseModel):
    city: str = ""
    region: str = ""
    country: str = ""


class Profile(BaseModel):
    network: str = ""
    username: str = ""
    url: str = ""


class Basics(BaseModel):
    name: str = ""
    label: str = ""
    email: str = ""
    phone: str = ""
    website: str = ""
    location: Location = Field(default_factory=Location)


class Summary(BaseModel):
    professionalTitle: str = ""
    executiveSummary: str = ""
    yearsOfExperience: float = 0
    coreObjective: str = ""


class Skill(BaseModel):
    name: str = ""
    level: str = ""
    keywords: list[str] = Field(default_factory=list)


class Education(BaseModel):
    institution: str = ""
    degree: str = ""
    field: str = ""
    location: str = ""
    startDate: str = ""
    endDate: str = ""
    cgpa: str = ""


class Experience(BaseModel):
    company: str = ""
    position: str = ""
    location: str = ""
    startDate: str = ""
    endDate: str = ""
    highlights: list[str] = Field(default_factory=list)


class Project(BaseModel):
    title: str = ""
    description: str = ""
    technologies: list[str] = Field(default_factory=list)
    startDate: str = ""
    endDate: str = ""
    url: str = ""


class Research(BaseModel):
    title: str = ""
    area: str = ""
    supervisor: str = ""
    institution: str = ""
    startDate: str = ""
    endDate: str = ""
    description: str = ""


class Publication(BaseModel):
    title: str = ""
    publisher: str = ""
    releaseDate: str = ""
    url: str = ""
    summary: str = ""


class Volunteer(BaseModel):
    organization: str = ""
    role: str = ""
    startDate: str = ""
    endDate: str = ""
    highlights: list[str] = Field(default_factory=list)


class Award(BaseModel):
    title: str = ""
    date: str = ""
    awarder: str = ""
    summary: str = ""


class Certification(BaseModel):
    name: str = ""
    issuer: str = ""
    date: str = ""
    url: str = ""


class Language(BaseModel):
    language: str = ""
    fluency: str = ""


class Interest(BaseModel):
    name: str = ""
    keywords: list[str] = Field(default_factory=list)


class Reference(BaseModel):
    name: str = ""
    designation: str = ""
    contact: str = ""


class Coursework(BaseModel):
    title: str = ""
    code: str = ""
    institution: str = ""
    skillsApplied: list[str] = Field(default_factory=list)


class Achievement(BaseModel):
    title: str = ""
    date: str = ""
    domain: str = ""
    summary: str = ""


# ===========================
# Root Resume Schema
# ===========================

class ResumeSchema(BaseModel):
    basics: Basics = Field(default_factory=Basics)
    summary: Summary = Field(default_factory=Summary)
    profiles: list[Profile] = Field(default_factory=list)
    skills: list[Skill] = Field(default_factory=list)
    education: list[Education] = Field(default_factory=list)
    course_work: list[Coursework] = Field(default_factory=list)
    experience: list[Experience] = Field(default_factory=list)
    projects: list[Project] = Field(default_factory=list)
    research: list[Research] = Field(default_factory=list)
    publications: list[Publication] = Field(default_factory=list)
    volunteer: list[Volunteer] = Field(default_factory=list)
    awards: list[Award] = Field(default_factory=list)
    certifications: list[Certification] = Field(default_factory=list)
    languages: list[Language] = Field(default_factory=list)
    interests: list[Interest] = Field(default_factory=list)
    references: list[Reference] = Field(default_factory=list)


# ===========================
# Vector Schema
# ===========================

class UserProfile(BaseModel):
    basics: Basics = Field(default_factory=Basics)
    summary: Summary = Field(default_factory=Summary)
    profiles: list[Profile] = Field(default_factory=list)


class EducationDetails(BaseModel):
    education: list[Education] = Field(default_factory=list)
    coursework: list[Coursework] = Field(default_factory=list)


class CertificationsAndAchievements(BaseModel):
    certifications: list[Certification] = Field(default_factory=list)
    achievements: list[Achievement] = Field(default_factory=list)


class ResearchWork(BaseModel):
    research: list[Research] = Field(default_factory=list)
    publications: list[Publication] = Field(default_factory=list)


class Experiences(BaseModel):
    experience: list[Experience] = Field(default_factory=list)
    references: list[Reference] = Field(default_factory=list)
    volunteer: list[Volunteer] = Field(default_factory=list)


class Skills(BaseModel):
    skills: list[Skill] = Field(default_factory=list)
    interests: list[Interest] = Field(default_factory=list)


class VectorSchema(BaseModel):
    user_profile: UserProfile = Field(default_factory=UserProfile)
    education_details: EducationDetails = Field(default_factory=EducationDetails)
    certifications_and_achievements: CertificationsAndAchievements = Field(default_factory=CertificationsAndAchievements)
    projects: list[Project] = Field(default_factory=list)
    research: ResearchWork = Field(default_factory=ResearchWork)
    experiences: Experiences = Field(default_factory=Experiences)
    languages: list[Language] = Field(default_factory=list)
    skills: Skills = Field(default_factory=Skills)
