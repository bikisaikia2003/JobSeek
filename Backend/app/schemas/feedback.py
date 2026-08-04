from pydantic import BaseModel, Field

class FeedbackSchema(BaseModel):
    # a general summary of the user's match with the job
    summary: str 
    
    # Areas where the user already matches the job description well enough
    strengths: list[str]
    
    # Areas where the user needs to improve to become more fit for the job
    gaps: list[str]
    
    # a list of skills that the user can/should acquire to make himself
    # more fit for the job. We will recommend courses based on this in the future.
    recommended_skills: list[str] 
    
    # a list of certifications that the user can/should acquire to make himself 
    # more fit for the job. Can recommend courses based on this also
    recommended_certifications: list[str]
    
    # A list of actions the user can take to improve his overall fit. This can be some
    # recommendations given by the llm (e.g. Practice designing scalable backend architectures)
    recommended_actions: list[str]
    
    
    
    