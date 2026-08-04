//jobService.ts

import axios from "axios";
import type {
  JSearchResponse,
  JobFeedbackResponse,
  JobProfile,
  RecommendedJob,
} from "../types/job";

const BASE_URL = "http://localhost:8000";

export async function getRecommendedJobs(
  userId: string,
): Promise<RecommendedJob[]> {

  const response = await axios.get(
    `${BASE_URL}/users/${userId}/matching-jobs`
  );

  return response.data;
}

export async function getJob(jobId: string): Promise<JobProfile> {
  const response = await axios.get(`${BASE_URL}/jobs/${jobId}`);

  return response.data;
}

export async function getJobFeedback(
  userId: string,
  jobId: string,
): Promise<JobFeedbackResponse> {
  try {
    const response = await axios.get(
      `${BASE_URL}/users/${userId}/${jobId}/feedback`,
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && typeof error.response?.data?.detail === "string") {
      throw new Error(error.response.data.detail);
    }

    throw error;
  }
}

export async function searchJSearchJobs(
  query: string,
  page: number,
): Promise<JSearchResponse> {
  const response = await axios.get(`${BASE_URL}/jobs/find`, {
    params: { query, page },
  });

  return response.data;
}
