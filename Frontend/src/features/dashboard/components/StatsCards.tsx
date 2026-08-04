import type { ReactNode } from "react";

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: ReactNode;
  iconBgColor?: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  iconBgColor = "bg-blue-500",
}: StatsCardProps) {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800 p-6 transition-all duration-300 hover:border-blue-500 hover:shadow-lg">

      {/* Card Header */}
      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            {value}
          </h2>

        </div>

        {/* Icon */}
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconBgColor}`}
        >
          {icon}
        </div>

      </div>

      {/* Footer */}
      <p className="mt-6 text-sm text-slate-400">
        {subtitle}
      </p>

    </div>
  );
}