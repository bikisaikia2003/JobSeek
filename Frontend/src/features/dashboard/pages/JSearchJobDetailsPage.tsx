// //JSearchJobDetailsPage.tsx

// import { useState } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import type { JSearchJob } from "../types/job";

// import {
//   ArrowLeft,
//   Building2,
//   ExternalLink,
//   MapPin,
//   Wifi,
//   Bookmark,
//   BookmarkCheck,
// } from "lucide-react";

// function getStoredJob(jobId: string | undefined): JSearchJob | null {
//   if (!jobId) return null;
//   try {
//     const item = sessionStorage.getItem(`jsearch-job-${jobId}`);
//     return item ? (JSON.parse(item) as JSearchJob) : null;
//   } catch {
//     return null;
//   }
// }

// export default function JSearchJobDetailsPage() {
//   const navigate = useNavigate();
//   const { jobId } = useParams<{ jobId: string }>();
//   const location = useLocation();
//   const job =
//     (location.state as { job?: JSearchJob } | null)?.job ?? getStoredJob(jobId);

//   const [saved, setSaved] = useState(false);

//   if (!job) {
//     return (
//       <div className="mx-auto max-w-4xl p-6 md:p-10">
//         <div className="rounded-2xl border border-slate-700 bg-slate-800 p-6 text-slate-300">
//           This job is no longer available in this browser session.
//           <button
//             type="button"
//             onClick={() => navigate("/jobs")}
//             className="mt-4 flex items-center gap-2 text-blue-300 hover:text-blue-100"
//           >
//             <ArrowLeft size={16} /> Back to job search
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const salary =
//     job.job_salary_string ||
//     (job.job_min_salary || job.job_max_salary
//       ? `${job.job_salary_currency ?? ""} ${job.job_min_salary ?? ""}${job.job_max_salary ? ` – ${job.job_max_salary}` : ""}`.trim()
//       : "Salary not listed");
//   const highlights = Object.entries(job.job_highlights ?? {}).filter(
//     ([, values]) => values?.length,
//   );

//   return (
//     <div className="mx-auto max-w-5xl p-6 md:p-10">
//       <button
//         type="button"
//         onClick={() => navigate("/jobs")}
//         className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-400 hover:text-white"
//       >
//         <ArrowLeft size={16} /> Back to job search
//       </button>
//       <article className="rounded-3xl border border-slate-700 bg-slate-800 p-6 md:p-8">
//         <div className="flex flex-col gap-6 border-b border-slate-700 pb-6 sm:flex-row sm:justify-between">
//           <div>
//             <p className="text-sm text-blue-400">
//               {job.job_employment_type || "Job opportunity"}
//             </p>
//             <h1 className="mt-2 text-3xl font-bold text-white">
//               {job.job_title}
//             </h1>
//             <div className="mt-4 flex flex-wrap gap-4 text-slate-300">
//               <span className="flex items-center gap-2">
//                 <Building2 size={17} className="text-blue-400" />
//                 {job.employer_name || "Company not listed"}
//               </span>
//               <span className="flex items-center gap-2">
//                 <MapPin size={17} className="text-blue-400" />
//                 {job.job_location || "Location not listed"}
//               </span>
//               {job.job_is_remote && (
//                 <span className="flex items-center gap-2 text-emerald-400">
//                   <Wifi size={17} />
//                   Remote
//                 </span>
//               )}
//             </div>
//           </div>
//           <div className="flex flex-col items-end gap-4">
//             <div className="h-fit rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-5 py-3 text-emerald-300">
//               <p className="text-xs uppercase tracking-wider text-slate-400">
//                 Compensation
//               </p>

//               <p className="mt-1 font-semibold">{salary}</p>

//               {job.job_salary_period && (
//                 <p className="mt-1 text-xs text-slate-400">
//                   per {job.job_salary_period}
//                 </p>
//               )}
//             </div>

//             <button
//               type="button"
//               onClick={() => setSaved(!saved)}
//               className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 transition ${
//                 saved
//                   ? "border border-yellow-400 bg-yellow-500/10 text-yellow-300"
//                   : "border border-slate-600 bg-slate-900 text-slate-300 hover:border-blue-400"
//               }`}
//             >
//               {saved ? (
//                 <>
//                   <BookmarkCheck size={18} />
//                   Saved
//                 </>
//               ) : (
//                 <>
//                   <Bookmark size={18} />
//                   Save Role
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//         <div className="mt-6 grid gap-4 sm:grid-cols-3">
//           <Info label="Posted" value={job.job_posted_at || "Not listed"} />
//           <Info label="Source" value={job.job_publisher || "Not listed"} />
//           <Info
//             label="Apply type"
//             value={
//               job.job_apply_is_direct
//                 ? "Direct application"
//                 : "External application"
//             }
//           />
//         </div>
//         <section className="mt-8">
//           <h2 className="text-xl font-semibold text-white">Job description</h2>
//           <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
//             <p className="whitespace-pre-wrap leading-7 text-slate-300">
//               {job.job_description ||
//                 "No description was provided for this listing."}
//             </p>
//           </div>
//         </section>
//         {job.job_benefits_strings?.length ? (
//           <section className="mt-8">
//             <h2 className="text-xl font-semibold text-white">Benefits</h2>
//             <div className="mt-4 flex flex-wrap gap-2">
//               {job.job_benefits_strings.map((benefit) => (
//                 <span
//                   key={benefit}
//                   className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-200"
//                 >
//                   {benefit}
//                 </span>
//               ))}
//             </div>
//           </section>
//         ) : null}
//         {highlights.length ? (
//           <section className="mt-8">
//             <h2 className="text-xl font-semibold text-white">Highlights</h2>
//             <div className="mt-4 grid gap-4 md:grid-cols-2">
//               {highlights.map(([title, values]) => (
//                 <div
//                   key={title}
//                   className="rounded-xl border border-slate-700 bg-slate-900 p-4"
//                 >
//                   <h3 className="font-medium capitalize text-white">
//                     {title.replaceAll("_", " ")}
//                   </h3>
//                   <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
//                     {values.map((value) => (
//                       <li key={value}>{value}</li>
//                     ))}
//                   </ul>
//                 </div>
//               ))}
//             </div>
//           </section>
//         ) : null}
//         {job.job_apply_link && (
//           <a
//             href={job.job_apply_link}
//             target="_blank"
//             rel="noreferrer"
//             className="mt-8 inline-flex items-center gap-2 rounded-xl border border-blue-400/70 bg-blue-600 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500"
//           >
//             Apply for this job <ExternalLink size={17} />
//           </a>
//         )}
//       </article>
//     </div>
//   );
// }

// function Info({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
//       <p className="text-sm text-slate-400">{label}</p>
//       <p className="mt-2 font-medium text-white">{value}</p>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import type { JSearchJob } from "../types/job";

import {
  ArrowLeft,
  Building2,
  ExternalLink,
  MapPin,
  Wifi,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";

import {
  saveJob,
  removeSavedJob,
  isJobSaved,
} from "../services/savedJobService";

function getStoredJob(jobId: string | undefined): JSearchJob | null {
  if (!jobId) return null;

  try {
    const item = sessionStorage.getItem(`jsearch-job-${jobId}`);
    return item ? (JSON.parse(item) as JSearchJob) : null;
  } catch {
    return null;
  }
}

export default function JSearchJobDetailsPage() {
  const navigate = useNavigate();
  const { jobId } = useParams<{ jobId: string }>();
  const location = useLocation();

  const job =
    (location.state as { job?: JSearchJob } | null)?.job ??
    getStoredJob(jobId);

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function checkSavedStatus() {
      const userId = localStorage.getItem("userId");

      if (!userId || !jobId) return;

      try {
        const response = await isJobSaved({
          user_id: userId,
          external_job_id: jobId,
          job_source: "JSearch",
        });

        setSaved(response.saved);
      } catch (error) {
        console.error(error);
      }
    }

    checkSavedStatus();
  }, [jobId]);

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
          external_job_id: jobId,
          job_source: "JSearch",
        });

        setSaved(false);
      } else {
        await saveJob({
          user_id: userId,
          external_job_id: jobId,
          job_source: "JSearch",
        });

        setSaved(true);
      }
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to save this job."
      );
    } finally {
      setSaving(false);
    }
  }

  if (!job) {
    return (
      <div className="mx-auto max-w-4xl p-6 md:p-10">
        <div className="rounded-2xl border border-slate-700 bg-slate-800 p-6 text-slate-300">
          This job is no longer available in this browser session.

          <button
            type="button"
            onClick={() => navigate("/jobs")}
            className="mt-4 flex items-center gap-2 text-blue-300 hover:text-blue-100"
          >
            <ArrowLeft size={16} />
            Back to job search
          </button>
        </div>
      </div>
    );
  }

  const salary =
    job.job_salary_string ||
    (job.job_min_salary || job.job_max_salary
      ? `${job.job_salary_currency ?? ""} ${job.job_min_salary ?? ""}${
          job.job_max_salary ? ` – ${job.job_max_salary}` : ""
        }`.trim()
      : "Salary not listed");

  const highlights = Object.entries(job.job_highlights ?? {}).filter(
    ([, values]) => values?.length,
  );

  return (
    <div className="mx-auto max-w-5xl p-6 md:p-10">
      <button
        type="button"
        onClick={() => navigate("/jobs")}
        className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-400 hover:text-white"
      >
        <ArrowLeft size={16} />
        Back to job search
      </button>

      <article className="rounded-3xl border border-slate-700 bg-slate-800 p-6 md:p-8">
        <div className="flex flex-col gap-6 border-b border-slate-700 pb-6 sm:flex-row sm:justify-between">
          <div>
            <p className="text-sm text-blue-400">
              {job.job_employment_type || "Job opportunity"}
            </p>

            <h1 className="mt-2 text-3xl font-bold text-white">
              {job.job_title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-4 text-slate-300">
              <span className="flex items-center gap-2">
                <Building2 size={17} className="text-blue-400" />
                {job.employer_name || "Company not listed"}
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={17} className="text-blue-400" />
                {job.job_location || "Location not listed"}
              </span>

              {job.job_is_remote && (
                <span className="flex items-center gap-2 text-emerald-400">
                  <Wifi size={17} />
                  Remote
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-4">
            <div className="h-fit rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-5 py-3 text-emerald-300">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Compensation
              </p>

              <p className="mt-1 font-semibold">{salary}</p>

              {job.job_salary_period && (
                <p className="mt-1 text-xs text-slate-400">
                  per {job.job_salary_period}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleSaveJob}
              disabled={saving}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 transition ${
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
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <Info label="Posted" value={job.job_posted_at || "Not listed"} />
          <Info label="Source" value={job.job_publisher || "Not listed"} />
          <Info
            label="Apply type"
            value={
              job.job_apply_is_direct
                ? "Direct application"
                : "External application"
            }
          />
        </div>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-white">
            Job description
          </h2>

          <div className="mt-4 rounded-2xl border border-slate-700 bg-slate-900 p-5">
            <p className="whitespace-pre-wrap leading-7 text-slate-300">
              {job.job_description ||
                "No description was provided for this listing."}
            </p>
          </div>
        </section>

        {job.job_benefits_strings?.length ? (
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-white">
              Benefits
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {job.job_benefits_strings.map((benefit) => (
                <span
                  key={benefit}
                  className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-200"
                >
                  {benefit}
                </span>
              ))}
            </div>
          </section>
        ) : null}

        {highlights.length ? (
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-white">
              Highlights
            </h2>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {highlights.map(([title, values]) => (
                <div
                  key={title}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-4"
                >
                  <h3 className="font-medium capitalize text-white">
                    {title.replaceAll("_", " ")}
                  </h3>

                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-300">
                    {values.map((value) => (
                      <li key={value}>{value}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {job.job_apply_link && (
          <a
            href={job.job_apply_link}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-blue-400/70 bg-blue-600 px-5 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500"
          >
            Apply for this job
            <ExternalLink size={17} />
          </a>
        )}
      </article>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900 p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 font-medium text-white">{value}</p>
    </div>
  );
}