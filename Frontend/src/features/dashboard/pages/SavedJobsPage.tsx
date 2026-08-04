import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BookmarkCheck,
  Briefcase,
  MapPin,
  IndianRupee,
  Loader2,
  Trash2,
} from "lucide-react";

import {
  getSavedJobs,
  removeSavedJob,
  type SavedJob,
} from "../services/savedJobService";

export default function SavedJobsPage() {
  const [jobs, setJobs] = useState<SavedJob[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSavedJobs();
  }, []);

  async function fetchSavedJobs() {
    const userId = localStorage.getItem("userId");

    if (!userId) return;

    try {
      const data = await getSavedJobs(userId);
      setJobs(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleRemove(job: SavedJob) {
    try {
      await removeSavedJob({
        user_id: job.user_id,
        job_id: job.job_id,
        external_job_id: job.external_job_id,
        job_source: job.job_source,
      });

      setJobs((prev) => prev.filter((j) => j.id !== job.id));
    } catch (err) {
      console.error(err);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3">
              <BookmarkCheck className="h-6 w-6 text-blue-400" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">Saved Jobs</h1>

              <p className="mt-1 text-slate-400">
                Keep track of opportunities you've bookmarked.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 px-6 py-4 mt-5">
          <p className="text-sm text-slate-400">Total Saved</p>

          <p className="text-3xl font-bold text-blue-400">{jobs.length}</p>
        </div>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center shadow-sm">
          <BookmarkCheck className="mx-auto mb-4 h-12 w-12 text-gray-400" />
          <h2 className="text-xl font-semibold">No saved jobs yet</h2>

          <p className="mt-2 text-gray-500">
            Start bookmarking jobs to view them here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {jobs.map((saved) => {
            const job = saved.job;

            return (
              <div
                key={saved.id}
                className="group rounded-3xl border border-slate-700  bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900  shadow-xl
                      p-7
                      transition-all
                      duration-300
                      hover:-translate-y-1
                    hover:border-blue-500
                      hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-3">
                    <h2 className="text-xl text-amber-100 font-semibold">
                      {job?.Role_Name}
                    </h2>

                    <p className="text-lg text-blue-600">{job?.EmployerName}</p>

                    <div className="flex flex-wrap gap-5 text-gray-600">
                      <div className="flex text-blue-200 items-center gap-2">
                        <MapPin size={18} />
                        {job?.Location}
                      </div>

                      <div className="flex text-blue-200 items-center gap-2">
                        <Briefcase size={18} />
                        {job?.EmploymentType}
                      </div>

                      <div className="flex text-blue-200 items-center gap-2">
                        <IndianRupee size={18} />

                        {job?.Salary
                          ? `${job.Salary.toLocaleString()}`
                          : "Not disclosed"}
                      </div>
                    </div>

                    <p className="text-sm text-gray-400">
                      <div className="mt-5 flex items-center gap-2 text-sm text-emerald-400">
                        <BookmarkCheck size={16} />
                        Saved On
                        <span className="text-slate-300">
                          {new Date(saved.saved_at).toLocaleDateString()}
                        </span>
                      </div>
                    </p>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Link
                      to={
                        saved.job_source === "Manual"
                          ? `/jobdetails/${saved.job_id}`
                          : `/jobs/${saved.job_id}`
                      }
                      className="rounded-xl bg-blue-600 px-6 py-3 text-center font-medium text-white transition hover:bg-blue-500"
                    >
                      View Details
                    </Link>

                    <button
                      onClick={() => handleRemove(saved)}
                      className="flex items-center justify-center rounded-xl border border-red-500 px-6 py-3 font-medium text-red-400 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
