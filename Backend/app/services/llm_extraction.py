#llm_extraction.py
from app.core.config import settings
from app.schemas.resume import ResumeSchema
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from app.schemas.job_profile_schema import ExtractedJobDetails
    
# Initialize Groq with 0 temperature for strict extraction
llm = ChatGroq(
    model = "llama-3.3-70b-versatile",
    api_key=settings.GROQ_API_KEY,
    temperature=0, # output is predictable (best for direct extractions)
    timeout=120,      # Force it to crash if it takes longer than 30 seconds
    max_retries=1
)

# bind the llm to the schema that I have defined in schemas/resume.py
extractor_llm = llm.with_structured_output(ResumeSchema)

prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """You are an expert data extraction agent. Your job is to extract resume data 
        from the provided raw text and map it to the required schema. 
        If a specific piece of information is missing from the text, return an empty string ('') 
        for text fields or an empty list ([]) for array fields. Do not invent or guess information."""
    ),
    ("user", "Here is the raw resume text to parse:\n\n{resume_text}") # dynamic prompting
])

extraction_chain = prompt | extractor_llm

async def text2Schema(raw_resume_text: str) -> dict:
    
    if not raw_resume_text.strip():
        raise ValueError("The provided raw resume text is empty.")

    print("Extracting data from file! Please wait....")

    extracted_json = await extraction_chain.ainvoke({
        "resume_text": raw_resume_text # passing the actual text to the prompt using dynamic prompting
    })

    print("\n--- Extraction Complete ---")
    
    return extracted_json.model_dump()

#---------------------------------------------------

job_details_finder_llm = llm.with_structured_output(ExtractedJobDetails)

job_details_finder_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """
        You are a professional Job Description Analyzer.
        Extract structured job information from the provided job description.
        
        Rules:
        - Only extract information explicitly stated or strongly implied.
        - Do not invent missing information.
        - If a value cannot be determined, return null.
        - YOE should represent the minimum required years of experience.
        - Salary should be a numeric value.
        - salary_currency should use lowercase ISO-style currency codes such as usd, inr, eur.
        - type must be one of: Onsite, Remote, Hybrid.
        - Role_Name should contain the job title.
        - Location should contain the stated job location.
        - ONETTTaxonomy should contain the closest matching O*NET occupation title.
        """
    ),
    (
        "user",
        "Here is the job description:\n\n {job_description}"
    )
])

job_details_finding_chain = job_details_finder_prompt | job_details_finder_llm

async def extractJobDetails(job_description: str) -> ExtractedJobDetails:
    if not job_description.strip():
        raise ValueError("The provided jd text is empty.")
    
    result = await job_details_finding_chain.ainvoke({
        'job_description':job_description
    })
    
    return result
    

