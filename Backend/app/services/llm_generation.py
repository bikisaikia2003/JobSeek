#llm_generation.py

import sys
from langchain_core.prompts import ChatPromptTemplate
from app.core.config import settings
from langchain_groq import ChatGroq

# initializing the llm
generative_llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=settings.GROQ_API_KEY,
    temperature=0.4, # gives a little bit of creativity to the model
    timeout=120,
    max_retries=1
)

# Since I need the output as raw text, I won't use any structured output here
job_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """You are an expert technical recruiter. Your task is to analyze the provided Job Description (JD) 
        and generate a comprehensive, ideal candidate resume text that perfectly matches the requirements.

        Guidelines for generation:
        - Synthesize realistic professional experience, skills, and highlights that precisely target the keywords in the JD.
        - Create quantitative achievements (e.g., 'Improved latency by 20%', 'Reduced database costs by 15%') where appropriate.
        - CRITICAL: DO NOT use placeholders like '[Company Name]', '[Month, Year]', '[University]', or '[Your Name]'.
          Invent highly realistic, concrete mock values instead.
        - CRITICAL: Do not use any Markdown formatting. Use plain text with standard spacing.
        
        - MANDATORY SECTIONS & FIELDS: You MUST generate content for EVERY SINGLE ONE of the following sections, ensuring maximum detail:
          1. Header / Contact Info: You MUST invent a full Name, Email, Phone Number, City, State, Country.
          2. Profiles / Links: You MUST invent at least two realistic professional links (e.g., a LinkedIn URL and a GitHub/Portfolio URL), explicitly stating the platform name and the URL.
          3. Summary: You MUST write a professional summary paragraph. The text MUST explicitly state the candidate's professional title, their exact total years of experience, and a clear career objective.
          4. Skills: You MUST explicitly state a proficiency level (e.g., 'Beginner', 'Intermediate', 'Advanced', or 'Expert') next to every skill category.
          5. Experience
          6. Education: You MUST invent a CGPA for each degree.
          7. Coursework: You MUST invent 2 to 3 highly relevant advanced university courses, explicitly including the course title, course code (e.g., 'CS410'), the institution name, and the specific skills applied in each.
          8. Projects: You MUST invent a realistic project URL or repository link for each project.
          9. Research: You MUST invent a mock Supervisor name.
          10. Publications: You MUST invent a mock publication URL.
          11. Volunteer
          12. Achievements
          13. Certifications: You MUST invent a mock verification URL for each certificate.
          14. Languages
          15. Interests
          16. References: You MUST invent 2 realistic references (including Name, Designation, and Contact Info).
        
        - For niche sections (Research, Publications, Volunteer, Achievements), invent highly realistic, professional mock data that logically aligns with the candidate's seniority and the JD's industry.
        - Format the final output cleanly using standard text headings."""
    ),
    (
        "user",
        "Here is the Job Description: \n\n {job_description}"
    )
])

# creating the chain
jd_generation_chain = job_prompt | generative_llm

async def JD2IdealCandidate(job_description_text: str) -> str:
    """
    Reads a job description file, processes it through Gemini,
    and returns a string representing the ideal candidate resume.
    """
    
    if not job_description_text.strip():
        raise ValueError("The job description file is empty")
    
    print("Analyzing job description and generating Ideal cv...please wait...")
    try:
        response = await jd_generation_chain.ainvoke({
            "job_description":job_description_text
        })
        return response.content
    except Exception as e:
        print(f"[Error] Failed to generate Ideal CV: {str(e)}", file=sys.stderr)
        raise RuntimeError("Generative pipeline failed.") from e
    
    