//RecentActivity.tsx

import { useEffect, useState } from "react";
import {
  History,
  BookOpen,
  CheckCircle2,
  Trash2,
  PlusCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getRecentActivities } from "../services/recentActivityService";
import type { RecentActivity } from "../types/RecentActivity";
function getActivityIcon(title: string) {
  if (title.includes("Created")) {
    return <BookOpen size={18} />;
  }

  if (title.includes("Added")) {
    return <PlusCircle size={18} />;
  }

  if (title.includes("Completed")) {
    return <CheckCircle2 size={18} />;
  }

  if (title.includes("Deleted")) {
    return <Trash2 size={18} />;
  }

  return <History size={18} />;
}

function getActivityColor(title: string) {
  if (title.includes("Created")) {
    return "from-blue-500 to-cyan-500";
  }

  if (title.includes("Added")) {
    return "from-purple-500 to-pink-500";
  }

  if (title.includes("Completed")) {
    return "from-emerald-500 to-green-500";
  }

  if (title.includes("Deleted")) {
    return "from-red-500 to-orange-500";
  }

  return "from-slate-500 to-slate-600";
}

function formatRelativeTime(date: string) {
  const now = new Date();
  const created = new Date(date);

  const seconds = Math.floor((now.getTime() - created.getTime()) / 1000);

  if (seconds < 60) return "Just now";

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;

  const days = Math.floor(hours / 24);

  if (days === 1) return "Yesterday";

  return `${days} days ago`;
}

export default function RecentActivity() {
  const navigate = useNavigate();

  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadActivities() {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const response = await getRecentActivities(userId);

      // Backend already returns only the first 5,
      // but slicing here is harmless.
      setActivities(response.slice(0, 5));
    } catch (error) {
      console.error("Failed to load activities", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadActivities();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-700 bg-slate-800 p-6">
        <h2 className="mb-6 text-xl font-bold text-white">Recent Activity</h2>

        <p className="text-slate-400">Loading activities...</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 shadow-xl">
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500">
          <History className="text-white" size={22} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">Recent Activity</h2>

          <p className="text-sm text-slate-400">
            Latest updates from your learning journey
          </p>
        </div>
      </div>

      {activities.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
          <History size={36} className="mx-auto mb-4 text-slate-500" />

          <p className="text-lg font-semibold text-white">No Recent Activity</p>

          <p className="mt-2 text-slate-400">
            Your learning activity will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {activities.map((activity) => (
            <button
              key={activity.id}
              onClick={() => navigate(activity.redirect_url)}
              className="group relative w-full overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
            >
              <div
                className={`absolute left-0 top-0 h-full w-0.5 (
                  activity.title,
                )}`}
              />

              <div className="flex items-start gap-4">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded 
                    bg-gradient-to-br ${getActivityColor(
                    activity.title,
                  )} text-white`}
                >
                  {getActivityIcon(activity.title)}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-white">
                      {activity.title}
                    </h3>

                    <span className="text-xs text-slate-500">
                      {formatRelativeTime(activity.created_at)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    {activity.subtitle}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
