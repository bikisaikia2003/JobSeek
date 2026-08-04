//job.ts

export interface RecommendedJob {
  job_id: string;
  job_title: string;
  location: string;
  salary: number;
  job_type: string;
  match_percentage: number;
}

export interface JobProfile {
  id: string;
  ONETTTaxonomy: string | null;
  JobpostingDate: string | null;
  YOE: number | null;
  Salary: number | null;
  salary_currency: string | null;
  type: string | null;
  Jobdetails: string | null;
  Role_Name: string | null;
  Location: string | null;
  IdealCV: unknown;
  [key: string]: unknown;
}

export interface JobFeedback {
  summary: string;
  strengths: string[];
  gaps: string[];
  recommended_skills: string[];
  recommended_certifications: string[];
  recommended_actions: string[];
}

export interface JobFeedbackResponse {
  message: string;
  feedback: JobFeedback;
}

export interface JSearchJob {
  job_id: string;
  job_title: string;
  employer_name: string | null;
  employer_logo: string | null;
  employer_website: string | null;
  job_publisher: string | null;
  job_employment_type: string | null;
  job_employment_types: string[] | null;
  job_apply_link: string | null;
  job_apply_is_direct: boolean | null;
  job_description: string | null;
  job_is_remote: boolean | null;
  job_posted_at: string | null;
  job_posted_at_datetime_utc: string | null;
  job_location: string | null;
  job_city: string | null;
  job_state: string | null;
  job_country: string | null;
  job_benefits_strings: string[] | null;
  job_salary: number | null;
  job_salary_string: string | null;
  job_min_salary: number | null;
  job_max_salary: number | null;
  job_salary_currency: string | null;
  job_salary_period: string | null;
  job_highlights: Record<string, string[]> | null;
}

export interface JSearchResponse {
  status: string;
  data: {
    jobs: JSearchJob[];
  };
}
