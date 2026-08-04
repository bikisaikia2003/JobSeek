import { FormEvent, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  SlidersHorizontal,
  Wifi,
} from "lucide-react";

import { searchJSearchJobs } from "../services/jobService";
import type { JSearchJob } from "../types/job";
import {
  getJobSearchState,
  saveJobSearchState,
  type RemoteFilter,
} from "../services/jobSearchCache";

export default function JobsPage() {
  const navigate = useNavigate();
  const cachedSearchState = getJobSearchState();
  const [query, setQuery] = useState(cachedSearchState?.query ?? "");
  const [submittedQuery, setSubmittedQuery] = useState(
    cachedSearchState?.submittedQuery ?? "",
  );
  const [location, setLocation] = useState(cachedSearchState?.location ?? "");
  const [employmentType, setEmploymentType] = useState(
    cachedSearchState?.employmentType ?? "all",
  );
  const [remote, setRemote] = useState<RemoteFilter>(
    cachedSearchState?.remote ?? "all",
  );
  const [jobs, setJobs] = useState<JSearchJob[]>(cachedSearchState?.jobs ?? []);
  const [page, setPage] = useState(cachedSearchState?.page ?? 1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const filteredJobs = useMemo(
    () =>
      jobs.filter((job) => {
        const typeMatches =
          employmentType === "all" ||
          job.job_employment_type?.toLowerCase() === employmentType;
        const remoteMatches =
          remote === "all" ||
          (remote === "remote" ? job.job_is_remote : !job.job_is_remote);
        return typeMatches && remoteMatches;
      }),
    [employmentType, jobs, remote],
  );

  useEffect(() => {
    saveJobSearchState({
      query,
      submittedQuery,
      location,
      employmentType,
      remote,
      jobs,
      page,
    });
  }, [employmentType, jobs, location, page, query, remote, submittedQuery]);

  async function loadJobs(searchQuery: string, nextPage: number) {
    try {
      setLoading(true);
      setError("");
      const response = await searchJSearchJobs(searchQuery, nextPage);
      setJobs(response.data.jobs ?? []);
      setPage(nextPage);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to search jobs right now.",
      );
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuery = query.trim();
    if (!trimmedQuery) {
      setError("Enter a job title or keywords to search.");
      return;
    }

    const searchQuery = location.trim()
      ? `${trimmedQuery} in ${location.trim()}`
      : trimmedQuery;
    setSubmittedQuery(searchQuery);
    loadJobs(searchQuery, 1);
  }

  function openJob(job: JSearchJob) {
    saveJobSearchState({
      query,
      submittedQuery,
      location,
      employmentType,
      remote,
      jobs,
      page,
    });
    sessionStorage.setItem(`jsearch-job-${job.job_id}`, JSON.stringify(job));
    navigate(`/jobs/${encodeURIComponent(job.job_id)}`, { state: { job } });
  }

  return (
    <div className="mx-auto max-w-7xl p-6 md:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
              Job search
            </p>
            <h1 className="mt-2 text-3xl font-bold text-white">
              Find your next opportunity
            </h1>
            <p className="mt-2 text-slate-400">
              Search live JSearch listings and narrow the results to roles that
              fit you.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="mt-8 rounded-2xl border border-slate-700 bg-slate-800 p-4 shadow-xl shadow-slate-950/20"
        >
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(190px,0.35fr)_auto]">
            <label className="flex h-12 items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-400/30">
              <Search size={19} className="shrink-0 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="e.g. Python developer"
                className="min-w-0 flex-1 bg-transparent pl-3 text-white outline-none placeholder:text-slate-500"
              />
            </label>
            <label className="flex h-12 items-center rounded-xl border border-slate-700 bg-slate-900 px-4 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-400/30">
              <MapPin size={19} className="shrink-0 text-slate-400" />
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="Location (optional)"
                className="min-w-0 flex-1 bg-transparent pl-3 text-white outline-none placeholder:text-slate-500"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-blue-400/70 bg-blue-600 px-6 font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)] transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Search size={18} /> {loading ? "Searching..." : "Search jobs"}
            </button>
          </div>
        </form>

        <div className="mt-6 grid gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="h-fit rounded-2xl border border-slate-700 bg-slate-800 p-5">
            <div className="flex items-center gap-2 text-white">
              <SlidersHorizontal size={18} className="text-blue-400" />
              <h2 className="font-semibold">Filters</h2>
            </div>
            <label className="mt-5 block text-sm text-slate-300">
              Employment type
              <select
                value={employmentType}
                onChange={(event) => setEmploymentType(event.target.value)}
                className="mt-2 h-10 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 text-white outline-none focus:border-blue-400"
              >
                <option value="all">All types</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contractor">Contract</option>
                <option value="intern">Internship</option>
              </select>
            </label>
            <fieldset className="mt-5">
              <legend className="text-sm text-slate-300">Workplace</legend>
              <div className="mt-2 space-y-2">
                {(["all", "remote", "on-site"] as RemoteFilter[]).map(
                  (option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center gap-2 text-sm capitalize text-slate-300"
                    >
                      <input
                        type="radio"
                        name="remote"
                        value={option}
                        checked={remote === option}
                        onChange={() => setRemote(option)}
                        className="accent-blue-500"
                      />
                      {option === "on-site" ? "On-site" : option}
                    </label>
                  ),
                )}
              </div>
            </fieldset>
          </aside>

          <section>
            {error && (
              <div className="rounded-xl border border-red-500/50 bg-red-500/10 p-4 text-red-300">
                {error}
              </div>
            )}
            {!submittedQuery && !loading && <EmptyState />}
            {submittedQuery && !loading && !error && (
              <>
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-slate-400">
                    <span className="font-semibold text-white">
                      {filteredJobs.length}
                    </span>{" "}
                    results for “{submittedQuery}”
                  </p>
                  {jobs.length !== filteredJobs.length && (
                    <p className="text-sm text-slate-500">
                      Filters hide {jobs.length - filteredJobs.length} results
                    </p>
                  )}
                </div>
                {filteredJobs.length === 0 ? (
                  <EmptyState message="No roles match the selected filters." />
                ) : (
                  <div className="space-y-4">
                    {filteredJobs.map((job) => (
                      <JobCard key={job.job_id} job={job} onOpen={openJob} />
                    ))}
                  </div>
                )}
                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    disabled={page === 1 || loading}
                    onClick={() => loadJobs(submittedQuery, page - 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => loadJobs(submittedQuery, page + 1)}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
    </div>
  );
}

function JobCard({
  job,
  onOpen,
}: {
  job: JSearchJob;
  onOpen: (job: JSearchJob) => void;
}) {
  const salary =
    job.job_salary_string ||
    (job.job_min_salary || job.job_max_salary
      ? `${job.job_salary_currency ?? ""} ${job.job_min_salary ?? ""}${job.job_max_salary ? ` – ${job.job_max_salary}` : ""}`.trim()
      : "Salary not listed");
  return (
    <article className="rounded-2xl border border-slate-700 bg-slate-800 p-6 transition hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10">
      <div
        className="flex flex-col gap-4 sm:flex-row sm:justify-between"
        style={{ alignItems: "center" }}
      >
        <div className="min-w-0">
          <button
            type="button"
            onClick={() => onOpen(job)}
            className="text-left text-xl font-semibold text-white transition hover:text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            {job.job_title}
          </button>
          <div
            className="mt-3 flex flex-wrap items-center text-sm text-slate-400"
            style={{ columnGap: "2rem", rowGap: "0.75rem" }}
          >
            <span className="flex items-center gap-2">
              <Building2 size={16} className="shrink-0" />
              {job.employer_name || "Company not listed"}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={16} className="shrink-0" />
              {job.job_location || "Location not listed"}
            </span>
            {job.job_is_remote && (
              <span className="flex items-center gap-2 text-emerald-400">
                <Wifi size={16} className="shrink-0" />
                Remote
              </span>
            )}
          </div>
        </div>
        <span
          className="shrink-0 rounded-lg border border-blue-400/20 bg-blue-500/10 text-xs font-medium text-blue-300"
          style={{
            alignSelf: "center",
            lineHeight: "1rem",
            marginLeft: "auto",
            padding: "0.25rem 0.75rem",
            whiteSpace: "nowrap",
          }}
        >
          {job.job_employment_type || "Type not listed"}
        </span>
      </div>
      <div
        className="flex flex-col gap-4 border-t border-slate-700 sm:flex-row sm:items-center"
        style={{
          alignItems: "center",
          marginTop: "2.5rem",
          paddingTop: "2rem",
        }}
      >
        <div
          className="flex flex-wrap items-center text-sm"
          style={{ columnGap: "2.5rem", rowGap: "0.5rem" }}
        >
          <span className="font-medium text-emerald-400">{salary}</span>
          {job.job_posted_at && (
            <span
              className="border-l border-slate-700 text-slate-400"
              style={{ paddingLeft: "2.5rem" }}
            >
              Posted {job.job_posted_at}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => onOpen(job)}
          className="inline-flex items-center gap-2 self-start rounded-lg border border-blue-400/70 bg-blue-600 font-medium text-white shadow-[0_3px_10px_rgba(37,99,235,0.22)] transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500 hover:shadow-[0_6px_16px_rgba(37,99,235,0.35)] focus:outline-none focus:ring-2 focus:ring-blue-300 sm:self-auto"
          style={{
            fontSize: "0.75rem",
            lineHeight: "1rem",
            marginLeft: "auto",
            padding: "0.375rem 0.75rem",
          }}
        >
          View details <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}

function EmptyState({
  message = "Search by job title, skill, or keywords to see current job recommendations.",
}: {
  message?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-800/50 p-10 text-center">
      <BriefcaseBusiness className="mx-auto text-blue-400" size={30} />
      <p className="mt-4 text-slate-300">{message}</p>
    </div>
  );
}
