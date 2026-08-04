import { Code2, Layers3, Sparkles } from "lucide-react";

import type { SkillCategory } from "../../profile/components/SkillsSection";

interface MySkillsProps {
  skills?: SkillCategory[];
}

function formatCategory(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function MySkills({ skills = [] }: MySkillsProps) {
  const categories = skills.map((category, index) => ({
    id: `${category.name}-${index}`,
    name: formatCategory(category.name.trim() || "Other Skills"),
    level: category.level,
    keywords: category.keywords.filter((keyword) => keyword.trim()),
  }));

  const totalSkills = categories.reduce(
    (total, category) => total + category.keywords.length,
    0,
  );

  return (
    <div className="mx-auto w-full max-w-6xl p-6 lg:p-8">
      <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-500/15 via-slate-800 to-slate-800 p-6 shadow-xl shadow-slate-950/20 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-400/10 px-3 py-1 text-sm font-medium text-blue-300">
              <Sparkles size={16} />
              CV skill summary
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Skills
            </h1>
            <p className="mt-3 max-w-xl text-slate-300">
              Your skills are organized from the information extracted from your
              CV.
            </p>
          </div>

          <div className="flex min-w-36 items-center gap-3 rounded-2xl border border-slate-700 bg-slate-900/70 px-5 py-4">
            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
              <Code2 size={23} />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{totalSkills}</p>
              <p className="text-sm text-slate-400">
                {totalSkills === 1 ? "skill in your CV" : "skills in your CV"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {categories.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-700 bg-slate-800 p-12 text-center">
          <Code2 className="mx-auto mb-4 text-slate-500" size={40} />
          <h2 className="text-lg font-semibold text-white">
            No skills found yet
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Upload a CV to see the skills extracted from it here.
          </p>
        </div>
      ) : (
        <section className="mt-6">
          <div className="mb-4 flex items-center gap-2 text-slate-300">
            <Layers3 size={19} className="text-blue-400" />
            <h2 className="text-lg font-semibold">Skills by category</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.id}
                className="rounded-2xl border border-slate-700 bg-slate-800 p-5 transition hover:-translate-y-0.5 hover:border-blue-500/60 hover:shadow-lg hover:shadow-slate-950/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {category.keywords.length}{" "}
                      {category.keywords.length === 1 ? "skill" : "skills"}
                    </p>
                  </div>
                  {category.level && (
                    <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300">
                      {category.level}
                    </span>
                  )}
                </div>

                {category.keywords.length > 0 ? (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.keywords.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-slate-600 bg-slate-900 px-3 py-1.5 text-sm text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-slate-500">
                    No individual skills listed.
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
