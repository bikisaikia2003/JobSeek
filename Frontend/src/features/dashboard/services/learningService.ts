import type { LearningRoadmapResponse } from "../types/learning";

const BASE_URL = "http://localhost:8000";

export async function getNextSkills(
  userId: string
): Promise<LearningRoadmapResponse> {
  const response = await fetch(
    `${BASE_URL}/users/${userId}/next-skills`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch next skills");
  }

  return response.json();
}