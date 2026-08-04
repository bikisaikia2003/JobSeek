//savedJobService.ts

import axios from "axios";

const BASE_URL = "http://localhost:8000";

export interface SaveJobRequest {
  user_id: string;
  job_source: "Manual" | "JSearch";
  job_id?: string | null;
  external_job_id?: string | null;
}

export interface SavedJob {
  id: string;
  user_id: string;
  job_id: string | null;
  external_job_id: string | null;
  job_source: "Manual" | "JSearch";
  saved_at: string;
}

export interface SavedJobStatusResponse {
  saved: boolean;
}

export interface DeleteSavedJobResponse {
  deleted: boolean;
}

export interface JobProfile {
  id: string;

  Role_Name: string | null;
  EmployerName: string | null;
  EmploymentType: string | null;

  Salary: number | null;
  salary_currency: string | null;

  Location: string | null;

  LogoURL: string | null;

  ApplyLink: string | null;
}

export interface SavedJob {
  id: string;
  user_id: string;

  job_id: string | null;
  external_job_id: string | null;

  job_source: "Manual" | "JSearch";

  saved_at: string;

  job: JobProfile | null;
}

//Save Job
export async function saveJob(
  data: SaveJobRequest,
): Promise<SavedJob> {
  try {
    const response = await axios.post(
      `${BASE_URL}/saved-jobs`,
      data,
    );

    return response.data;
  } catch (error) {
    if (
      axios.isAxiosError(error) &&
      typeof error.response?.data?.detail === "string"
    ) {
      throw new Error(error.response.data.detail);
    }

    throw error;
  }
}

//Check Saved Status
export async function isJobSaved(
  params: SaveJobRequest,
): Promise<SavedJobStatusResponse> {
  const response = await axios.get(
    `${BASE_URL}/saved-jobs/status`,
    {
      params,
    },
  );

  return response.data;
}

//Get All Saved Jobs
export async function getSavedJobs(
  userId: string,
): Promise<SavedJob[]> {
  const response = await axios.get(
    `${BASE_URL}/saved-jobs/${userId}`,
  );

  return response.data;
}

// Remove Saved Job
export async function removeSavedJob(
  params: SaveJobRequest,
): Promise<DeleteSavedJobResponse> {
  const response = await axios.delete(
    `${BASE_URL}/saved-jobs`,
    {
      params,
    },
  );

  return response.data;
}