import type { RecentActivity } from "../types/RecentActivity";

const BASE_URL = "http://localhost:8000";

export async function getRecentActivities(
  userId: string,
): Promise<RecentActivity[]> {
  const response = await fetch(
    `${BASE_URL}/activities/users/${userId}`,
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}