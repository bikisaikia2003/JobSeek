//RecommendedRoles.tsx

import {
  ArrowRight,
  Briefcase,
  MapPin,
  TrendingUp,
  Building2,
  IndianRupee,
  BadgeCheck,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Button from "../../../components/ui/Button";
import type { RecommendedJob } from "../types/job";

interface RecommendedRolesProps {
  jobs: RecommendedJob[];
}

export default function RecommendedRoles({ jobs }: RecommendedRolesProps) {
  const navigate = useNavigate();

  function openJobDetails(jobId: string) {
    navigate(`/jobdetails/${jobId}`);
  }

  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Recommended Roles</h2>

          <p className="mt-2 text-slate-400">
            Jobs that closely match your current profile.
          </p>
        </div>

        <Button size="sm">
          View All
          <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>

      {/* Roles */}
      <div className="mt-8 space-y-5">
        {jobs.map((job) => (
          <div
            key={job.job_id}
            className="group rounded-2xl border border-slate-700 bg-slate-900 p-6 transition-all duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10"
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Briefcase className="text-blue-400" size={20} />

                  <button
                    type="button"
                    onClick={() => openJobDetails(job.job_id)}
                    className="text-left text-lg font-semibold text-white transition-colors hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900"
                  >
                    {job.job_title}
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-400">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {job.location}
                  </div>

                  <div className="flex items-center gap-2">
                    <Building2 size={16} />
                    {job.job_type}
                  </div>
                </div>
              </div>

              {/* Match Badge */}
              <div className="rounded-xl bg-emerald-500/10 px-4 py-2 text-center">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-emerald-400" />

                  <span className="text-lg font-bold text-emerald-400">
                    {job.match_percentage.toFixed(1)}%
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-400">Match</p>
              </div>
            </div>

            {/* Divider */}
            <div className="my-5 border-t border-slate-700" />

            {/* Bottom */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-blue-400 font-semibold">
                <p>Compensation : </p>
                <IndianRupee size={18} />

                <span>
                  {job.salary != null
                    ? job.salary.toLocaleString()
                    : "Not Disclosed"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => openJobDetails(job.job_id)}
                className="flex items-center gap-2 rounded-lg border border-blue-400/60 bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-[0_3px_10px_rgba(37,99,235,0.22)] transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500 hover:shadow-[0_6px_16px_rgba(37,99,235,0.35)] focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 focus:ring-offset-slate-900"
              >
                <BadgeCheck size={16} />
                View Details
                <ExternalLink size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
