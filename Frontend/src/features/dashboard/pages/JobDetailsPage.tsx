//JobDetailsPage.tsx

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  CalendarDays,
  CircleDollarSign,
  FileText,
  MapPin,
  Network,
  NotebookTabs,
  Clock3,
  LoaderCircle,
  Sparkles,
  CheckCircle2,
  CircleAlert,
  Lightbulb,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";

import { getJob, getJobFeedback } from "../services/jobService";
import {
  saveJob,
  removeSavedJob,
  isJobSaved,
} from "../services/savedJobService";
import type { JobFeedback, JobProfile } from "../types/job";

const knownFields = new Set([
  "id",
  "ONETTTaxonomy",
  "JobpostingDate",
  "YOE",
  "Salary",
  "salary_currency",
  "type",
  "Jobdetails",
  "Role_Name",
  "Location",
  "IdealCV",
]);

function formatValue(value: unknown) {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }

  return typeof value === "object"
    ? JSON.stringify(value, null, 2)
    : String(value);
}

function formatDate(value: string | null) {
  if (!value) return "Not provided";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString();
}

export default function JobDetailsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<JobProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState<JobFeedback | null>(null);
  const [feedbackLoading, setFeedbackLoading] = useState(false);
  const [feedbackError, setFeedbackError] = useState("");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!jobId) {
      setError("A job ID is required to view job details.");
      setLoading(false);
      return;
    }

    async function loadJob() {
      try {
        setLoading(true);
        setError("");
        setJob(await getJob(jobId));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load this job.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadJob();
  }, [jobId]);

  useEffect(() => {
    async function checkSavedStatus() {
      const userId = localStorage.getItem("userId");

      if (!userId || !jobId) return;

      try {
        const response = await isJobSaved({
          user_id: userId,
          job_id: jobId,
          job_source: "Manual",
        });

        setSaved(response.saved);
      } catch (error) {
        console.error(error);
      }
    }

    checkSavedStatus();
  }, [jobId]);

  async function handleViewFeedback() {
    const userId = localStorage.getItem("userId");
    if (!userId || !jobId) {
      setFeedbackError("Please log in to view personalized feedback.");
      return;
    }

    try {
      setFeedbackLoading(true);
      setFeedbackError("");
      const response = await getJobFeedback(userId, jobId);
      setFeedback(response.feedback);
    } catch (err) {
      setFeedbackError(
        err instanceof Error
          ? err.message
          : "Unable to generate feedback right now.",
      );
    } finally {
      setFeedbackLoading(false);
    }
  }

  async function handleSaveJob() {
    const userId = localStorage.getItem("userId");

    if (!userId || !jobId) {
      alert("Please login first.");
      return;
    }

    try {
      setSaving(true);

      if (saved) {
        await removeSavedJob({
          user_id: userId,
          job_id: jobId,
          job_source: "Manual",
        });

        setSaved(false);
      } else {
        await saveJob({
          user_id: userId,
          job_id: jobId,
          job_source: "Manual",
        });

        setSaved(true);
      }
    } catch (error) {
      console.error(error);

      alert(error instanceof Error ? error.message : "Unable to save the job.");
    } finally {
      setSaving(false);
    }
  }

  

  if (loading) {
    return (
      <main className="min-h-full bg-slate-950 p-6 text-slate-300 md:p-10">
        <div className="mx-auto max-w-6xl" aria-busy="true" aria-live="polite">
          <div className="flex items-center gap-3 text-blue-300">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10">
              <LoaderCircle size={21} className="animate-spin" />
            </span>
            <div>
              <p className="font-medium text-white">Loading job details</p>
              <p className="text-sm text-slate-400">
                Preparing the role information for you.
              </p>
            </div>
          </div>

          <div className="mt-8 animate-pulse rounded-3xl border border-slate-700 bg-slate-800 p-6 md:p-8">
            <div className="flex items-start justify-between gap-6 border-b border-slate-700 pb-6">
              <div className="space-y-4">
                <div className="h-4 w-28 rounded bg-blue-500/20" />
                <div className="h-9 w-72 max-w-full rounded bg-slate-700" />
                <div className="h-4 w-48 rounded bg-slate-700" />
              </div>
              <div className="h-20 w-44 rounded-xl bg-emerald-500/10" />
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-24 rounded-xl border border-slate-700 bg-slate-900"
                />
              ))}
            </div>
            <div className="mt-8 space-y-3">
              <div className="h-6 w-44 rounded bg-slate-700" />
              <div className="h-40 rounded-2xl border border-slate-700 bg-slate-900" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !job) {
    return (
      <main className="min-h-screen bg-slate-950 p-6">
        <div className="mx-auto max-w-4xl rounded-2xl border border-red-500/50 bg-red-500/10 p-6 text-red-300">
          <p>{error || "Job details could not be found."}</p>
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-blue-300"
          >
            <ArrowLeft size={16} /> Back to dashboard
          </button>
        </div>
      </main>
    );
  }

  const additionalDetails = Object.entries(job).filter(
    ([key]) => !knownFields.has(key),
  );
  const salary =
    job.Salary === null
      ? "Not provided"
      : `${job.salary_currency?.toUpperCase() ?? ""} ${job.Salary.toLocaleString()}`.trim();

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-6xl">
        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          <ArrowLeft size={16} /> Back to dashboard
        </button>

        <section className="rounded-3xl border border-slate-700 bg-slate-800 p-6 md:p-8">
          <div className="flex flex-col gap-6 border-b border-slate-700 pb-6 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-3 text-blue-400">
                <Briefcase size={24} />
                <span className="text-sm font-medium uppercase tracking-wider">
                  Job details
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-bold text-white">
                {job.Role_Name || "Untitled role"}
              </h1>
              <div className="mt-4 flex flex-wrap gap-4 text-slate-300">
                <span className="flex items-center gap-2">
                  <MapPin size={17} className="text-blue-400" />
                  {formatValue(job.Location)}
                </span>
                <span className="flex items-center gap-2">
                  <Network size={17} className="text-blue-400" />
                  {formatValue(job.type)}
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-5 py-3 text-emerald-300">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Compensation
              </p>
              <p className="mt-1 text-xl font-bold">{salary}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSaveJob}
            disabled={saving}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 mt-3 transition ${
              saved
                ? "border border-yellow-400 bg-yellow-500/10 text-yellow-300"
                : "border border-slate-600 bg-slate-900 text-slate-300 hover:border-blue-400"
            }`}
          >
            {saved ? (
              <>
                <BookmarkCheck size={18} />
                {saving ? "Saving..." : "Saved"}
              </>
            ) : (
              <>
                <Bookmark size={18} />
                {saving ? "Saving..." : "Save Role"}
              </>
            )}
          </button>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DetailCard
              icon={<Clock3 size={18} />}
              label="Experience"
              value={job.YOE === null ? "Not provided" : `${job.YOE} years`}
            />
            <DetailCard
              icon={<CalendarDays size={18} />}
              label="Posted"
              value={formatDate(job.JobpostingDate)}
            />
            <DetailCard
              icon={<NotebookTabs size={18} />}
              label="Taxonomy"
              value={formatValue(job.ONETTTaxonomy)}
            />
            <DetailCard
              icon={<CircleDollarSign size={18} />}
              label="Currency"
              value={formatValue(job.salary_currency?.toUpperCase())}
            />
          </div>

          <DetailSection title="Job description" icon={<FileText size={20} />}>
            <p className="whitespace-pre-wrap leading-7 text-slate-300">
              {formatValue(job.Jobdetails)}
            </p>
          </DetailSection>

          <section className="mt-6">
            {!feedback && (
              <button
                type="button"
                onClick={handleViewFeedback}
                disabled={feedbackLoading}
                className="inline-flex items-center gap-2 rounded-xl border border-blue-400/70 bg-blue-600 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500 disabled:cursor-wait disabled:opacity-70"
              >
                {feedbackLoading ? (
                  <LoaderCircle size={18} className="animate-spin" />
                ) : (
                  <Sparkles size={18} />
                )}
                {feedbackLoading
                  ? "Generating feedback..."
                  : "View detailed feedback"}
              </button>
            )}
            {feedbackError && (
              <p className="mt-3 text-sm text-red-300">{feedbackError}</p>
            )}
          </section>

          {feedback && <FeedbackDetails feedback={feedback} />}

          {additionalDetails.length > 0 && (
            <DetailSection
              title="Additional details"
              icon={<FileText size={20} />}
            >
              <dl className="grid gap-4 md:grid-cols-2">
                {additionalDetails.map(([key, value]) => (
                  <div
                    key={key}
                    className="rounded-xl border border-slate-700 bg-slate-900 p-4"
                  >
                    <dt className="text-sm font-medium text-slate-400">
                      {key}
                    </dt>
                    <dd className="mt-2 whitespace-pre-wrap text-slate-200">
                      {formatValue(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </DetailSection>
          )}
        </section>
      </div>
    </main>
  );
}

function FeedbackDetails({ feedback }: { feedback: JobFeedback }) {
  const sections = [
    {
      title: "Your strengths",
      items: feedback.strengths,
      icon: <CheckCircle2 size={19} className="text-emerald-400" />,
    },
    {
      title: "Areas to improve",
      items: feedback.gaps,
      icon: <CircleAlert size={19} className="text-amber-400" />,
    },
    {
      title: "Recommended skills",
      items: feedback.recommended_skills,
      icon: <Sparkles size={19} className="text-blue-400" />,
    },
    {
      title: "Recommended certifications",
      items: feedback.recommended_certifications,
      icon: <CheckCircle2 size={19} className="text-violet-400" />,
    },
    {
      title: "Suggested actions",
      items: feedback.recommended_actions,
      icon: <Lightbulb size={19} className="text-cyan-400" />,
    },
  ];

  return (
    <section className="mt-8 rounded-2xl border border-blue-400/30 bg-blue-500/5 p-5 md:p-6">
      <div className="flex items-center gap-2 text-blue-300">
        <Sparkles size={21} />
        <h2 className="text-xl font-semibold text-white">Detailed feedback</h2>
      </div>
      <p className="mt-4 leading-7 text-slate-300">{feedback.summary}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <div
            key={section.title}
            className="rounded-xl border border-slate-700 bg-slate-900 p-4"
          >
            <h3 className="flex items-center gap-2 font-medium text-white">
              {section.icon}
              {section.title}
            </h3>
            {section.items.length > 0 ? (
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
                {section.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-slate-400">
                No recommendations listed.
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function DetailCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
      <div className="flex items-center gap-2 text-blue-400">
        {icon}
        <span className="text-sm text-slate-400">{label}</span>
      </div>
      <p className="mt-3 font-medium text-white">{value}</p>
    </div>
  );
}

function DetailSection({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
        {icon}
        {title}
      </h2>
      <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
        {children}
      </div>
    </section>
  );
}
