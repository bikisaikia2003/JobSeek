from app.core.config import settings
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from app.schemas.feedback import FeedbackSchema


llm = ChatGroq(
    model='llama-3.3-70b-versatile',
    api_key=settings.GROQ_API_KEY,
    temperature=0.2,
    timeout=120,
    max_retries=2
)

feedback_llm = llm.with_structured_output(FeedbackSchema)

feedback_prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        """
        You are an expert career and job-fit analysis assistant.

        Your task is to analyze a user's professional profile against the requirements and expectations of a specific job.

        Provide a clear, practical, and evidence-based assessment of how well the user fits the job.

        Follow these rules:

        1. Base your analysis ONLY on the provided user profile and job information.
        2. Do not invent skills, qualifications, experience, certifications, or achievements for the user.
        3. Do not invent job requirements that are not supported by the provided job information.
        4. Clearly identify the user's strengths that are relevant to the job.
        5. Clearly identify gaps between the user's profile and the job.
        6. Recommend skills only when they would meaningfully improve the user's suitability for the job.
        7. Recommend certifications only when they are relevant to the job and the user's identified gaps.
        8. Provide concrete and practical action items that the user can take to improve their suitability.
        9. Avoid generic advice such as "work harder", "gain more experience", or "improve your skills".
        10. Do not generate a match percentage or numerical suitability score. The match score is calculated separately by the system.
        11. Keep the feedback concise, specific, constructive, and actionable.
        12. Avoid repeating the same recommendation across multiple fields.
        13. Distinguish between direct skill matches and transferable experience.
            Do not describe experience as irrelevant simply because the programming
            language, framework, or technology differs from the job requirements.
        14. Every identified gap must be specific and directly supported by the
            difference between the user profile and the job information. Avoid broad
            claims such as "limited software engineering experience" when the user has
            demonstrated software development experience.
        15. Recommend only specific, recognized certifications when the certification
            is clearly relevant to the identified job requirements. Do not invent
            generic certification names such as "C# certification", ".NET Core
            certification", or "DevOps certification".
        16. If no clearly relevant and recognized certification can be identified,
            return an empty list for recommended_certifications.
        17. Prioritize missing technologies and competencies that are explicitly
            required or strongly implied by the job information.

        The response must follow the required structured output schema.
        """
    ),
    (
        "user",
        """
        Analyze the following user profile against the following job.

        USER PROFILE:
        {user_profile}

        JOB INFORMATION:
        {job_information}
        """
    )
])

feedback_chain = feedback_prompt | feedback_llm

async def generate_feedback(
    user_profile_data: dict,
    job_description: str
) -> dict:
    """
    Takes a user profile dictionary (JSON) and the job description string and 
    generates structured feedback for the user.
    """
    if not user_profile_data:
        raise ValueError("Provided user profile data is empty!")

    if not job_description.strip():
        raise ValueError("Provided job description is empty")
    
    # print the feedback
    feedback_data = await feedback_chain.ainvoke({
        'user_profile': user_profile_data, # try using 
        'job_information': job_description,
    })
    
    return feedback_data.model_dump() # returns in dict format
    
    