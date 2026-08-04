import type { ReactNode } from "react";
import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";

import type { UserProfile } from "../../profile/types/profile";

interface DashboardLayoutProps {
  children: ReactNode;
  profile: UserProfile | null;
  onResumeSelect?: (file: File) => void;
  activePage: "home" | "profile" | "skills" | "portfolios" | "learning";
  onPageChange: (
    page: "home" | "profile" | "skills" | "portfolios" | "learning",
  ) => void;
  onLogout: () => void;
}

export default function DashboardLayout({
  children,
  profile,
  onPageChange,
  activePage,
  onResumeSelect,
  onLogout,
}: DashboardLayoutProps) {
  // SavedJobsPage.tsx

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      <DashboardHeader />

      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar
          profile={profile}
          onResumeSelect={onResumeSelect}
          activePage={activePage}
          onPageChange={onPageChange}
          onLogout={onLogout}
        />

        <main className="flex-1 overflow-y-auto bg-slate-900 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
