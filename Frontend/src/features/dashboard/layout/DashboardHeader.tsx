import { Bell, Globe, MessageCircleMore, Search, Send } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  { title: "Home", path: "/dashboard" },
  { title: "Skills", path: "/dashboard?view=skills" },
  { title: "Journey" },
  { title: "Learning", path: "/dashboard/learning" },
  { title: "Explore" },
  { title: "Jobs", path: "/jobs" },
  { title: "Trends" },
];

export default function DashboardHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const dashboardView = new URLSearchParams(location.search).get("view");

  function isActive(item: (typeof menuItems)[number]) {
    if (item.title === "Home") {
      return location.pathname === "/dashboard" && !dashboardView;
    }
    if (item.title === "Skills") {
      return location.pathname === "/dashboard" && dashboardView === "skills";
    }
    if (item.title === "Learning") return location.pathname.startsWith("/dashboard/learning");
    if (item.title === "Jobs") return location.pathname.startsWith("/jobs");
    return false;
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-900 px-6">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-cyan-500">
            <Send className="h-5 w-5 text-cyan-500" />
          </div>
          <h2 className="text-2xl font-bold text-white">SkillNavigate</h2>
        </div>

        <div className="relative hidden lg:block">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-80 rounded-lg border border-slate-700 bg-slate-800 py-2 pl-10 pr-4 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <nav className="hidden items-center gap-6 xl:flex">
        {menuItems.map((item) => (
          <button
            key={item.title}
            type="button"
            disabled={!item.path}
            onClick={() => item.path && navigate(item.path)}
            className={`transition-colors ${
              isActive(item) ? "text-blue-400" : "text-slate-300 hover:text-white"
            } disabled:cursor-default disabled:opacity-60`}
          >
            {item.title}
          </button>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 transition-colors hover:bg-slate-700">
          <MessageCircleMore size={18} className="text-slate-300" />
        </button>
        <button className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 transition-colors hover:bg-slate-700">
          <Globe size={16} className="text-slate-300" />
          <span className="text-sm text-white">India</span>
        </button>
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 transition-colors hover:bg-slate-700">
          <Bell size={18} className="text-slate-300" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 font-semibold text-white">
          B
        </button>
      </div>
    </header>
  );
}
