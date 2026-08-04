import json
import traceback
from sentence_transformers import SentenceTransformer

def load_json(file_path: str):
    """
    Reads a JSON file and returns the parsed object.

    Args:
        file_path (str): Path to the JSON file.

    Returns:
        dict | list: Parsed JSON object.
    """
    with open(file_path, "r", encoding="utf-8") as file:
        return json.load(file)
    
    
def format_user_profile(user_profile_data: dict) -> str:
    """
    Converts the user_profile dictionary (basics, summary, profiles) 
    into a natural language string for vector embeddings.
    """
    basics = user_profile_data.get("basics", {})
    summary = user_profile_data.get("summary", {})
    profiles = user_profile_data.get("profiles", [])

    parts = []

    # 1. Introduction (Name and Title)
    name = basics.get("name")
    label = basics.get("label") or summary.get("professionalTitle")
    if name:
        intro = f"The candidate's name is {name}"
        if label:
            intro += f" and they work as a {label}."
        else:
            intro += "."
        parts.append(intro)
    elif label:
        parts.append(f"The candidate is a {label}.")

    # 2. Location
    loc = basics.get("location", {})
    loc_parts = [loc.get("city"), loc.get("region"), loc.get("country")]
    loc_str = ", ".join([p for p in loc_parts if p])
    if loc_str:
        parts.append(f"They are based in {loc_str}.")

    # 3. Experience & Summary
    yoe = summary.get("yearsOfExperience")
    if yoe is not None:
        parts.append(f"They have {yoe} years of professional experience.")

    exec_summary = summary.get("executiveSummary")
    if exec_summary:
        parts.append(exec_summary)

    objective = summary.get("coreObjective")
    if objective:
        parts.append(f"Their core objective is: {objective}")

    # 4. Contact Information
    contacts = []
    email = basics.get("email")
    phone = basics.get("phone")
    website = basics.get("website")
    
    if email: 
        contacts.append(email)
    if phone: 
        contacts.append(phone)
    if website: 
        contacts.append(f"Website: {website}")

    if contacts:
        parts.append(f"Contact information: {', '.join(contacts)}.")

    # 5. Professional Profiles
    if profiles:
        prof_strings = []
        for p in profiles:
            net = p.get("network")
            url = p.get("url")
            if net and url:
                prof_strings.append(f"{net} ({url})")
            elif url:
                prof_strings.append(url)
        
        if prof_strings:
            parts.append(f"Professional profiles: {', '.join(prof_strings)}.")

    # Join all the non-empty parts together with a space
    return " ".join(parts)


def format_education_details(education_details_data: dict) -> str:
    """
    Converts the education_details dictionary (education, course_work) 
    into a natural language string for vector embeddings.
    """
    education_list = education_details_data.get("education", [])
    coursework_list = education_details_data.get("course_work", [])
    
    parts = []

    # 1. Process Formal Education
    if education_list:
        parts.append("Education History:")
        for edu in education_list:
            edu_str = ""
            degree = edu.get("degree")
            field = edu.get("field")
            institution = edu.get("institution")
            location = edu.get("location")
            
            # Build the main degree sentence
            if degree and field and institution:
                edu_str += f"Earned a {degree} in {field} from {institution}"
            elif degree and institution:
                edu_str += f"Earned a {degree} from {institution}"
            elif field and institution:
                edu_str += f"Studied {field} at {institution}"
            elif institution:
                edu_str += f"Attended {institution}"
                
            if location and edu_str:
                edu_str += f" in {location}."
            elif edu_str:
                edu_str += "."

            # Add Dates
            start = edu.get("startDate")
            end = edu.get("endDate")
            if start and end:
                edu_str += f" Attended from {start} to {end}."
            elif end:
                edu_str += f" Graduated or completed in {end}."
                
            # Add CGPA
            cgpa = edu.get("cgpa")
            if cgpa:
                edu_str += f" Achieved a CGPA of {cgpa}."
                
            if edu_str:
                parts.append(edu_str.strip())

    # 2. Process Coursework
    if coursework_list:
        parts.append("Relevant Coursework:")
        for course in coursework_list:
            course_str = ""
            title = course.get("title")
            code = course.get("code")
            institution = course.get("institution")
            
            # Build the course sentence
            if title:
                course_str += f"Completed {title}"
                if code:
                    course_str += f" ({code})"
                if institution:
                    course_str += f" at {institution}."
                else:
                    course_str += "."
            
            # Add Skills Applied
            skills = course.get("skillsApplied", [])
            if skills:
                # Filter out empty strings just in case
                valid_skills = [s for s in skills if s]
                if valid_skills:
                    course_str += f" Applied skills include: {', '.join(valid_skills)}."
                    
            if course_str:
                parts.append(course_str.strip())

    # Join everything with a space
    return " ".join(parts)

def format_certifications_and_achievements(cert_data: dict) -> str:
    """
    Converts the certifications and achievements/awards dictionary 
    into a natural language string for vector embeddings.
    """
    certifications = cert_data.get("certifications", [])
    # Check for "awards" or "achievements" depending on how the LLM outputs it
    awards = cert_data.get("awards") or cert_data.get("achievements", [])
    
    parts = []

    # Process Certifications
    if certifications:
        parts.append("Certifications:")
        for cert in certifications:
            cert_str = ""
            name = cert.get("name")
            issuer = cert.get("issuer")
            date = cert.get("date")
            url = cert.get("url")
            
            if name:
                cert_str += f"Earned the {name} certification"
                if issuer:
                    cert_str += f" issued by {issuer}"
                if date:
                    cert_str += f" in {date}"
                
                cert_str += "."
                
                if url:
                    cert_str += f" Verification link: {url}"
                    
                parts.append(cert_str.strip())

    # 2. Process Awards and Achievements
    if awards:
        parts.append("Awards and Achievements:")
        for award in awards:
            award_str = ""
            title = award.get("title")
            awarder = award.get("awarder")
            date = award.get("date")
            summary = award.get("summary")
            
            if title:
                award_str += f"Received the '{title}'"
                # Sometimes it might just be an achievement without a formal awarder
                if awarder:
                    award_str += f" from {awarder}"
                if date:
                    award_str += f" in {date}"
                
                award_str += "."
                
                if summary:
                    award_str += f" {summary.strip()}"
                    # Ensure it ends with a period if it doesn't already
                    if not award_str.endswith("."):
                        award_str += "."
                        
                parts.append(award_str.strip())

    # Join everything with a space
    return " ".join(parts)

def format_projects(project_data: dict) -> str:
    """
    Converts the projects dictionary into a natural language string
    suitable for vector embeddings.
    """
    project_list = project_data.get("projects", [])
    main_str = "Project Details: "

    if project_list:
        for project in project_list:
            title = project.get("title")
            desc = project.get("description")
            technologies = project.get("technologies", [])
            url = project.get("url")

            if title:
                main_str += f'Worked on the project titled "{title}". '

                if desc:
                    main_str += f"{desc} "

                if technologies:
                    main_str += (
                        "Technologies used in the project: "
                        + ", ".join(technologies)
                        + ". "
                    )

                if url:
                    main_str += f"Link to project: {url}. "

    return main_str.strip()

def format_research_and_publications(research_data: dict) -> str:
    """
    Converts the research and publications dictionary 
    into a natural language string for vector embeddings.
    """
    research_list = research_data.get("research", [])
    publications_list = research_data.get("publications", [])
    
    parts = []

    # 1. Process Research Work
    if research_list:
        parts.append("Research Work:")
        for res in research_list:
            res_str = ""
            title = res.get("title")
            area = res.get("area")
            supervisor = res.get("supervisor")
            institution = res.get("institution")
            start = res.get("startDate")
            end = res.get("endDate")
            description = res.get("description")
            
            # Build the main research sentence
            if title:
                res_str += f"Conducted research titled '{title}'"
                if area:
                    res_str += f" focusing on {area}"
                if institution:
                    res_str += f" at {institution}"
                if supervisor:
                    res_str += f" under the supervision of {supervisor}"
                
                res_str += "."
            elif area or institution: # Fallback if there is no official title
                if area:
                    res_str += f"Conducted research in {area}"
                    if institution:
                        res_str += f" at {institution}"
                else:
                    res_str += f"Conducted research at {institution}"
                
                if supervisor:
                    res_str += f" under the supervision of {supervisor}"
                res_str += "."

            # Add Dates
            if start and end:
                res_str += f" Project duration: {start} to {end}."
            elif start:
                res_str += f" Project started in {start}."
            elif end:
                res_str += f" Project completed in {end}."
                
            # Add Description
            if description:
                res_str += f" {description.strip()}"
                if not res_str.endswith("."):
                    res_str += "."
                    
            if res_str:
                parts.append(res_str.strip())

    # 2. Process Publications
    if publications_list:
        parts.append("Publications:")
        for pub in publications_list:
            pub_str = ""
            title = pub.get("title")
            publisher = pub.get("publisher")
            date = pub.get("releaseDate")
            url = pub.get("url")
            summary = pub.get("summary")
            
            if title:
                pub_str += f"Authored the publication '{title}'"
                if publisher:
                    pub_str += f" published in/by {publisher}"
                if date:
                    pub_str += f" in {date}"
                
                pub_str += "."
                
                if summary:
                    pub_str += f" {summary.strip()}"
                    if not pub_str.endswith("."):
                        pub_str += "."
                        
                if url:
                    pub_str += f" Link to publication: {url}"
                    
                parts.append(pub_str.strip())

    # Join everything with a space
    return " ".join(parts)

def format_experiences(experiences_data: dict) -> str:
    """
    Converts the experiences dictionary (experience, references, volunteer) 
    into a natural language string for vector embeddings.
    """
    experience_list = experiences_data.get("experience", [])
    volunteer_list = experiences_data.get("volunteer", [])
    references_list = experiences_data.get("references", [])
    
    parts = []

    # 1. Process Professional Experience
    if experience_list:
        parts.append("Professional Experience:")
        for exp in experience_list:
            exp_str = ""
            company = exp.get("company")
            position = exp.get("position")
            location = exp.get("location")
            start = exp.get("startDate")
            end = exp.get("endDate")
            
            # Build the main job title sentence
            if position and company:
                exp_str += f"Worked as a {position} at {company}"
            elif position:
                exp_str += f"Worked as a {position}"
            elif company:
                exp_str += f"Worked at {company}"
                
            if location and exp_str:
                exp_str += f" in {location}"
                
            # Add Dates
            if start and end:
                if exp_str: 
                    exp_str += f" from {start} to {end}."
                else: 
                    exp_str += f"Worked from {start} to {end}."
            elif start:
                if exp_str: 
                    exp_str += f" starting from {start}."
                else: 
                    exp_str += f"Started working in {start}."
            elif end:
                if exp_str: 
                    exp_str += f" ending in {end}."
                else: 
                    exp_str += f"Worked until {end}."
            elif exp_str:
                exp_str += "."

            # Add Highlights
            highlights = exp.get("highlights", [])
            if highlights:
                valid_highlights = [h.strip() for h in highlights if h and isinstance(h, str)]
                if valid_highlights:
                    # Join the bullet points into a continuous paragraph
                    highlights_text = " ".join(valid_highlights)
                    exp_str += f" Key highlights: {highlights_text}"
                    if not exp_str.endswith("."):
                        exp_str += "."
                        
            if exp_str:
                parts.append(exp_str.strip())

    # 2. Process Volunteer Work
    if volunteer_list:
        parts.append("Volunteer Work:")
        for vol in volunteer_list:
            vol_str = ""
            org = vol.get("organization")
            role = vol.get("role")
            start = vol.get("startDate")
            end = vol.get("endDate")
            
            # Build the volunteer sentence
            if role and org:
                vol_str += f"Volunteered as a {role} for {org}"
            elif role:
                vol_str += f"Volunteered as a {role}"
            elif org:
                vol_str += f"Volunteered for {org}"
                
            # Add Dates
            if start and end:
                if vol_str: 
                    vol_str += f" from {start} to {end}."
                else: 
                    vol_str += f"Volunteered from {start} to {end}."
            elif start:
                if vol_str: 
                    vol_str += f" starting in {start}."
            elif end:
                if vol_str: 
                    vol_str += f" ending in {end}."
            elif vol_str:
                vol_str += "."
                
            # Add Highlights
            highlights = vol.get("highlights", [])
            if highlights:
                valid_highlights = [h.strip() for h in highlights if h and isinstance(h, str)]
                if valid_highlights:
                    highlights_text = " ".join(valid_highlights)
                    vol_str += f" {highlights_text}"
                    if not vol_str.endswith("."):
                        vol_str += "."
                        
            if vol_str:
                parts.append(vol_str.strip())

    # 3. Process References
    if references_list:
        parts.append("References:")
        for ref in references_list:
            ref_str = ""
            name = ref.get("name")
            designation = ref.get("designation")
            contact = ref.get("contact")
            
            if name:
                ref_str += f"{name}"
                if designation:
                    ref_str += f", {designation}"
                ref_str += "."
            elif designation:
                ref_str += f"Reference designation: {designation}."
                
            if contact:
                ref_str += f" Contact info: {contact}."
                
            if ref_str:
                parts.append(ref_str.strip())

    # Join everything with a space
    return " ".join(parts)

def format_languages(language_data: dict) -> str:
    """
    Converts the languages dictionary into a natural language string
    suitable for vector embeddings.
    """
    language_list = language_data.get("languages", [])
    main_str = "Languages Known and their fluency level: "

    if language_list:
        for language in language_list:
            name = language.get("language")
            fluency = language.get("fluency")

            if name:
                if fluency:
                    main_str += f"{name} - {fluency}, "
                else:
                    main_str += f"{name} - beginner, "

    main_str = main_str.rstrip(", ") + "."
    return main_str
                

def format_skills_and_interests(skills_data: dict) -> str:
    """
    Converts the skills and interests dictionary 
    into a natural language string for vector embeddings.
    """
    skills_list = skills_data.get("skills", [])
    interests_list = skills_data.get("interests", [])
    
    parts = []

    # 1. Process Skills
    if skills_list:
        parts.append("Technical and Professional Skills:")
        for skill in skills_list:
            skill_str = ""
            name = skill.get("name")
            level = skill.get("level")
            keywords = skill.get("keywords", [])
            
            if name:
                skill_str += f"Possesses {name} skills"
                if level:
                    skill_str += f" at an {level} level."
                else:
                    skill_str += "."
                    
                if keywords:
                    # Filter empty keywords
                    valid_keywords = [k for k in keywords if k]
                    if valid_keywords:
                        skill_str += f" Key areas include: {', '.join(valid_keywords)}."
                        
                parts.append(skill_str.strip())

    # 2. Process Interests
    if interests_list:
        parts.append("Personal Interests and Hobbies:")
        
        interest_names = []
        for interest in interests_list:
            name = interest.get("name")
            keywords = interest.get("keywords", [])
            
            if name:
                interest_str = name
                if keywords:
                    valid_keywords = [k for k in keywords if k]
                    if valid_keywords:
                        interest_str += f" (focusing on {', '.join(valid_keywords)})"
                interest_names.append(interest_str)
                
        if interest_names:
            parts.append(f"Interested in: {', '.join(interest_names)}.")

    # Join everything with a space
    return " ".join(parts)


def getStrings(json_data: dict) -> list[str]:
    """
    Returns the list of 8 strings
    """
    main_list = []
    main_list.append(format_user_profile(json_data))
    main_list.append(format_education_details(json_data))
    main_list.append(format_certifications_and_achievements(json_data))
    main_list.append(format_projects(json_data))
    main_list.append(format_research_and_publications(json_data))
    main_list.append(format_experiences(json_data))
    main_list.append(format_languages(json_data))
    main_list.append(format_skills_and_interests(json_data))
    
    return main_list

# loading the model at the global level
print("Loading fine-tuned MiniLM model for ATS matching... (This might take a moment on first run)")
try:
    embedding_model = SentenceTransformer('anass1209/resume-job-matcher-all-MiniLM-L6-v2')
except Exception as e:
    print(f"Failed to load the SentenceTransformer model. Error: {e}")
    embedding_model = None
    
def generateJobVectors(domain_strings: list[str]) -> list[list[float]]:
    """
    Takes a list of 8 domain strings and converts them into 8 high-dimensional 
    vector embeddings using the fine-tuned MiniLM model.
    """
    if not embedding_model:
        raise RuntimeError("Failed to load embedding model during startup")
    if not domain_strings:
        return []
    
    try:
        # encode() automatically batches the list of strings for maximum performance.
        # It returns a numpy matrix by default.
        embeddings_matrix = embedding_model.encode(domain_strings)
        
        # since we want to save these vectors to postgres (pgvector), so we need to 
        # convert the numpy array to list
        embeddings_list = embeddings_matrix.tolist()
        return embeddings_list
    
    except Exception as e:
        print("!!! Error generating embeddings !!!")
        traceback.print_exc()
        raise ValueError(f"Failed to generate vector embeddings: {str(e)}")