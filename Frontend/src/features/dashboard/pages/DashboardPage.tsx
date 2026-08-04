//DashboardPage.tsx

import { useSearchParams } from "react-router-dom";
import { useDashboard } from "../layout/DashboardShell";
import SavedJobsPage from "./SavedJobsPage";
import StatsCard from "../components/StatsCards";
import WelcomeBanner from "../components/WelcomeBanner";
import RecommendedRoles from "../components/RecommendedRoles";
import SkillProgress from "../components/SkillProgress";
import NextSkillsToLearn from "../components/NextSkillsToLearn";
import RecentActivity from "../components/RecentActivity";
import MySkills from "../components/MySkills";
import Portfolios from "../components/Portfolios";

import { BookOpen, Briefcase, Target, TrendingUp } from "lucide-react";
import ProfilePage from "../../profile/pages/ProfilePage";
import { getLearningTasks } from "../../learning/services/learningService";
//import type { LearningTask } from "../../learning/types/LearningTask";
import { useState, useEffect } from "react";
export default function DashboardPage() {
  const {
    profile,
    recommendedJobs,
    nextSkills,
    loading,
    error,
    updateProfileData,
    refreshProfile,
  } = useDashboard();
  const [searchParams] = useSearchParams();
  const requestedView = searchParams.get("view");
  const activePage =
    requestedView === "profile" ||
    requestedView === "skills" ||
    requestedView === "portfolios" ||
    requestedView === "saved-roles"
      ? requestedView
      : "home";

  //variable to store the total recomended jobs
  const jobMatched = recommendedJobs.length;

  //total skills from the user cv
  const skillsMapped =
    profile?.parsed_profile?.skills?.reduce(
      (total, category) => total + category.keywords.length,
      0,
    ) ?? 0;

  //skillmatch percentage calculator function
  const bestMatch =
    recommendedJobs.length > 0
      ? Math.round(recommendedJobs[0].match_percentage)
      : 0;

  //Total active courses
  const [activeCourses, setActiveCourses] = useState(0);

  useEffect(() => {
    async function loadLearningTasks() {
      const userId = localStorage.getItem("userId");

      if (!userId) return;

      try {
        const tasks = await getLearningTasks(userId);

        setActiveCourses(tasks.length);
      } catch (error) {
        console.error(error);
      }
    }

    loadLearningTasks();
  }, []);

  if (activePage === "skills") {
    return <MySkills skills={profile?.parsed_profile?.skills} />;
  }

  if (activePage === "portfolios") {
    return <Portfolios profile={profile} onResyncProfile={refreshProfile} />;
  }

  if (activePage === "saved-roles") {
    return <SavedJobsPage />;
  }

  return (
    <div className="p-6">
      {/* Loading */}
      {loading && (
        <div className="mb-6 rounded-xl bg-blue-500/10 border border-blue-500 p-4 text-blue-300">
          Processing your resume...
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-xl bg-red-500/10 border border-red-500 p-4 text-red-400">
          {error}
        </div>
      )}

      {/* Welcome */}
      <WelcomeBanner userName={profile?.username ?? "Guest"} />

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatsCard
          title="Skills Mapped"
          value={skillsMapped.toString()}
          subtitle=""
          icon={<Target className="text-white" size={22} />}
          iconBgColor="bg-blue-500"
        />
        {/* Skills match percentage with jobs */}
        <StatsCard
          title="Skill Match"
          value={`${bestMatch}%`}
          subtitle={
            bestMatch >= 80
              ? "Excellent Match"
              : bestMatch >= 60
                ? "Good Match"
                : "Needs Improvement"
          }
          icon={<TrendingUp className="text-white" size={22} />}
          iconBgColor="bg-emerald-500"
        />

        <StatsCard
          title="Total Active Courses"
          value={`${activeCourses}`}
          subtitle="Courses in your learning roadmap"
          icon={<BookOpen className="text-white" size={22} />}
          iconBgColor="bg-orange-500"
        />

        <StatsCard
          title="Jobs Matched"
          value={jobMatched.toString()}
          subtitle="Recommended Roles"
          icon={<Briefcase className="text-white" size={22} />}
          iconBgColor="bg-purple-500"
        />
      </div>

      {/* Main Grid */}
      {activePage === "home" && (
        <div className="mt-8 grid grid-cols-12 gap-6">
          <div className="col-span-12 xl:col-span-8 space-y-6">
            <RecommendedRoles jobs={recommendedJobs} />
            <NextSkillsToLearn
              skills={nextSkills}
              totalRecommendedJobs={recommendedJobs.length}
            />
          </div>

          <div className="col-span-12 xl:col-span-4 space-y-6">
            <SkillProgress />
            <RecentActivity />
          </div>
        </div>
      )}

      {activePage === "profile" && (
        <div className="mt-8">
          <ProfilePage profile={profile} onProfileUpdated={updateProfileData} />
        </div>
      )}
    </div>
  );
}
