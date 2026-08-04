from app.schemas.ranking import RankingSchema
from langchain_core.prompts import ChatPromptTemplate
from app.services.llm_extraction import llm

ranking_prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
            You are an expert Technical Recruiter and ATS Configuration Specialist.
            Analyze the following Job Description and rank the importance of 8 specific candidate domains.

            You must assign a unique integer weight from 1 to 8 for each domain, where:
            8 = Absolutely Critical / Most Important for this role
            1 = Least Important / Merely a nice-to-have

            CRITICAL RULES:
            - Every number from 1 to 8 MUST be used exactly once. 
            - No ties are allowed.
            - Base your ranking strictly on the provided Job Description. For example:
                - If it's a Senior Engineering role,'experiences' should be near 8.
                - If it's a University Grad role, 'education_details' should be ranked much higher.
                - If it's a Research Science role, 'research' jump to the top.

            Here are the 8 domains and what they represent:
            - user_profile: The candidate's summary, objective, and basic info.
            - education_details: Degrees, universities, and relevant coursework.
            - certifications_and_achievements: Professional certs (like AWS, FRM, CBAP) and awards.
            - projects: Personal, academic, or open-source projects.
            - research: Research papers and published publications.
            - experiences: Professional work history, highlights, and volunteer work.
            - languages: Spoken and written languages.
            - skills: Technical skills, soft skills, and personal interests.""",
        ),
        ("user", "Here is the Job Description to evaluate:\n\n{job_description}"),
    ]
)

structured_ranking_llm = llm.with_structured_output(RankingSchema)

ranking_chain = ranking_prompt | structured_ranking_llm


async def getParamRanks(job_description_text: str) -> dict:
    """Ranks the 16 parameters. Assigns them weights (1-16) with 16 being the most
    important and 1 being the least important. The weights are assigned on the basis of
    how relevant/important that parameter is with respect to the job description"""
    weights = await ranking_chain.ainvoke({"job_description": job_description_text})
    return weights.model_dump()
