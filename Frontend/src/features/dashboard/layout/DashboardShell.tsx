import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import type { UserProfile } from "../../profile/types/profile";
import { getUserProfile, uploadResume } from "../../profile/services/profileService";
import { getNextSkills } from "../services/learningService";
import { getRecommendedJobs } from "../services/jobService";
import {
  clearDashboardData,
  getDashboardData,
  loadDashboardData,
  updateDashboardData,
} from "../services/dashboardCache";
import type { LearningSkill } from "../types/learning";
import type { RecommendedJob } from "../types/job";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";

type DashboardContextValue = {
  profile: UserProfile | null;
  recommendedJobs: RecommendedJob[];
  nextSkills: LearningSkill[];
  loading: boolean;
  error: string;
  updateProfileData: (profile: UserProfile) => void;
  refreshProfile: () => Promise<UserProfile | null>;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) throw new Error("useDashboard must be used inside DashboardShell");
  return context;
}

export default function DashboardShell() {
  const userId = localStorage.getItem("userId");
  const cachedData = getDashboardData(userId);
  const [profile, setProfile] = useState<UserProfile | null>(cachedData?.profile ?? null);
  const [recommendedJobs, setRecommendedJobs] = useState<RecommendedJob[]>(
    cachedData?.recommendedJobs ?? [],
  );
  const [nextSkills, setNextSkills] = useState<LearningSkill[]>(cachedData?.nextSkills ?? []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!userId || getDashboardData(userId)) return;

    async function loadDashboard() {
      try {
        setLoading(true);
        const data = await loadDashboardData(userId, async () => {
          const [profile, recommendedJobs, nextSkillsResponse] = await Promise.all([
            getUserProfile(userId),
            getRecommendedJobs(userId),
            getNextSkills(userId),
          ]);
          return { profile, recommendedJobs, nextSkills: nextSkillsResponse.skills };
        });

        setProfile(data.profile);
        setRecommendedJobs(data.recommendedJobs);
        setNextSkills(data.nextSkills);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, [userId]);

  const handleResumeUpload = useCallback(
    async (file: File) => {
      if (!userId) {
        setError("Please login first.");
        return;
      }

      try {
        setLoading(true);
        setError("");
        await uploadResume(userId, file);
        const [updatedProfile, updatedJobs, updatedSkills] = await Promise.all([
          getUserProfile(userId),
          getRecommendedJobs(userId),
          getNextSkills(userId),
        ]);
        setProfile(updatedProfile);
        setRecommendedJobs(updatedJobs);
        setNextSkills(updatedSkills.skills);
        updateDashboardData(userId, {
          profile: updatedProfile,
          recommendedJobs: updatedJobs,
          nextSkills: updatedSkills.skills,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    },
    [userId],
  );

  const updateProfileData = useCallback(
    (updatedProfile: UserProfile) => {
      setProfile(updatedProfile);
      if (userId) updateDashboardData(userId, { profile: updatedProfile });
    },
    [userId],
  );

  const refreshProfile = useCallback(async () => {
    if (!userId) return null;

    try {
      const updatedProfile = await getUserProfile(userId);
      updateProfileData(updatedProfile);
      return updatedProfile;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to refresh your profile.");
      return null;
    }
  }, [updateProfileData, userId]);

  const dashboardView = new URLSearchParams(location.search).get("view");
  const activePage =
    location.pathname === "/dashboard" &&
    (dashboardView === "profile" || dashboardView === "skills" || dashboardView === "portfolios")
      ? dashboardView
      : location.pathname.startsWith("/dashboard/learning")
        ? "learning"
        : "home";

  const contextValue = useMemo(
    () => ({ profile, recommendedJobs, nextSkills, loading, error, updateProfileData, refreshProfile }),
    [error, loading, nextSkills, profile, recommendedJobs, refreshProfile, updateProfileData],
  );

  return (
    <DashboardContext.Provider value={contextValue}>
      <div className="flex h-screen flex-col bg-slate-950">
        <DashboardHeader />
        <div className="flex flex-1 overflow-hidden">
          <DashboardSidebar
            profile={profile}
            activePage={activePage}
            onPageChange={(page) =>
              navigate(
                page === "home"
                  ? "/dashboard"
                  : page === "learning"
                    ? "/dashboard/learning"
                    : `/dashboard?view=${page}`,
              )
            }
            onResumeSelect={handleResumeUpload}
            onLogout={() => {
              clearDashboardData(userId);
              localStorage.removeItem("userId");
              navigate("/");
            }}
          />
          <main className="flex-1 overflow-y-auto bg-slate-900">
            <Outlet />
          </main>
        </div>
      </div>
    </DashboardContext.Provider>
  );
}
