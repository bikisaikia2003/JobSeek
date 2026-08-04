import type { UserProfile } from "../../profile/types/profile";
import type { LearningSkill } from "../types/learning";
import type { RecommendedJob } from "../types/job";

export interface DashboardData {
  profile: UserProfile | null;
  recommendedJobs: RecommendedJob[];
  nextSkills: LearningSkill[];
}

const dashboardCache = new Map<string, DashboardData>();
const dashboardRequests = new Map<string, Promise<DashboardData>>();

export function getDashboardData(userId: string | null): DashboardData | null {
  return userId ? dashboardCache.get(userId) ?? null : null;
}

export function updateDashboardData(
  userId: string,
  data: Partial<DashboardData>,
) {
  const current = dashboardCache.get(userId) ?? {
    profile: null,
    recommendedJobs: [],
    nextSkills: [],
  };

  dashboardCache.set(userId, { ...current, ...data });
}

export function loadDashboardData(
  userId: string,
  loader: () => Promise<DashboardData>,
): Promise<DashboardData> {
  const cachedData = dashboardCache.get(userId);
  if (cachedData) return Promise.resolve(cachedData);

  const pendingRequest = dashboardRequests.get(userId);
  if (pendingRequest) return pendingRequest;

  let request: Promise<DashboardData>;
  request = loader()
    .then((data) => {
      if (dashboardRequests.get(userId) === request) {
        dashboardCache.set(userId, data);
      }
      return data;
    })
    .finally(() => {
      if (dashboardRequests.get(userId) === request) {
        dashboardRequests.delete(userId);
      }
    });

  dashboardRequests.set(userId, request);
  return request;
}

export function clearDashboardData(userId: string | null) {
  if (userId) {
    dashboardCache.delete(userId);
    dashboardRequests.delete(userId);
  }
}
