//DashboardSidebar.tsx

import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Map,
  Grid2x2,
  Compass,
  FileText,
  Globe,
  Bookmark,
  GraduationCap,
  Upload,
  LogOut,
  User,
} from "lucide-react";

import type { UserProfile } from "../../profile/types/profile";

interface DashboardSidebarProps {
  profile: UserProfile | null;
  onResumeSelect?: (file: File) => void;

  activePage:
    | "home"
    | "profile"
    | "skills"
    | "portfolios"
    | "learning"
    | "saved-roles";
  onPageChange: (
    page:
      | "home"
      | "profile"
      | "skills"
      | "portfolios"
      | "learning"
      | "saved-roles",
  ) => void;

  onLogout?: () => void;
}

const menuItems = [
  {
    key: "home",
    icon: Home,
    title: "Home",
    subtitle: "Overview",
  },
  {
    key: "profile",
    icon: User,
    title: "Profile",
    subtitle: "Resume Details",
  },
  {
    key: "skills",
    icon: Grid2x2,
    title: "My Skills",
    subtitle: "Edit & Verify",
  },
  {
    key: "learning",
    icon: GraduationCap,
    title: "Learning",
    subtitle: "Your roadmap",
  },
  {
    key: "cvs",
    icon: FileText,
    title: "My CVs",
    subtitle: "",
  },
  {
    key: "portfolios",
    icon: Globe,
    title: "Portfolios",
    subtitle: "",
  },
  {
    key: "saved-roles",
    icon: Bookmark,
    title: "Saved Roles",
    subtitle: "",
  },
];

export default function DashboardSidebar({
  profile,
  onResumeSelect,
  activePage,
  onPageChange,
  onLogout,
}: DashboardSidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const careerLevel =
    (profile?.parsed_profile as any)?.basics?.careerLevel ?? "Professional";

  // Open file picker
  function handleImportClick() {
    fileInputRef.current?.click();
  }

  // User selected a resume
  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    onResumeSelect?.(file);
  }

  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">
      {/* Profile Card */}
      <div className="m-5 rounded-2xl border border-slate-700 bg-slate-800 p-6">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 flex items-center justify-center text-3xl font-bold text-white">
            {profile?.username[0] ?? ""}
          </div>

          <h2 className="mt-4 text-white text-lg font-semibold">
            {profile?.username ?? "Demo User"}
          </h2>

          <p className="text-slate-400 text-sm">
            {profile?.parsed_profile &&
            typeof profile.parsed_profile === "object" &&
            "basics" in profile.parsed_profile
              ? ((profile.parsed_profile as any).basics?.label ??
                "Upload Resume")
              : "Upload Resume"}
          </p>

          <div
            onClick={() => onPageChange("profile")}
            className="mt-3 cursor-pointer rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-400 transition hover:bg-blue-500/30"
          >
            {careerLevel}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-6">
          {/* <div className="flex justify-between text-sm text-slate-300">
            <span>Career Readiness</span>
            <span>65%</span>
          </div> */}

          {/* <div className="mt-2 h-2 rounded-full bg-slate-700 overflow-hidden">
            <div className="h-full w-[65%] bg-gradient-to-r from-blue-500 to-emerald-500" />
          </div> */}

          <p className="mt-3 text-xs text-slate-400 text-center">
            Great progress! Keep learning to reach 100%.
          </p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Import Resume */}
      <div className="px-5">
        <button
          onClick={handleImportClick}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-emerald-500 py-3 text-white font-medium hover:opacity-90 transition"
        >
          <Upload size={18} />
          Upload Resume
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 mt-8 px-4 overflow-y-auto">
        <p className="px-3 mb-4 text-xs uppercase tracking-wider text-slate-500">
          Quick Access
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                onClick={() => {
                  switch (item.key) {
                    case "home":
                      navigate("/dashboard");
                      break;

                    case "profile":
                      navigate("/dashboard?view=profile");
                      break;

                    case "skills":
                      navigate("/dashboard?view=skills");
                      break;

                    case "portfolios":
                      navigate("/dashboard?view=portfolios");
                      break;

                    case "saved-roles":
                      navigate("/dashboard?view=saved-roles");
                      break;

                    case "learning":
                      navigate("/dashboard/learning");
                      break;
                  }
                }}
                className={`w-full flex items-center gap-4 rounded-xl px-4 py-3 transition
                ${
                  activePage === item.key
                    ? "bg-blue-500/15 border border-blue-500/30"
                    : "hover:bg-slate-800"
                }`}
              >
                <Icon
                  size={20}
                  className={
                    activePage === item.key ? "text-blue-400" : "text-slate-400"
                  }
                />

                <div className="text-left">
                  <p
                    className={`text-sm font-medium ${
                      activePage === item.key ? "text-white" : "text-slate-300"
                    }`}
                  >
                    {item.title}
                  </p>

                  <p className="text-xs text-slate-500">{item.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Logout */}
      <div className="border-t border-slate-800 p-5">
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-500 py-3 text-red-400 hover:bg-red-500 hover:text-white transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
