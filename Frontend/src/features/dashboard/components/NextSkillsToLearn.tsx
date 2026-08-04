import {
  ArrowRight,
  BookOpen,
  TrendingUp,
  Briefcase,
} from "lucide-react";

import Button from "../../../components/ui/Button";
import type { LearningSkill } from "../types/learning";

interface Props {
  skills: LearningSkill[];
  totalRecommendedJobs: number;
}

export default function NextSkillsToLearn({
  skills,
  totalRecommendedJobs,
}: Props) {
  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-800 p-6">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold text-white">
            Next Skills to Learn
          </h2>

          <p className="mt-2 text-slate-400">
            These skills appear most frequently across your recommended jobs.
          </p>
        </div>

        <Button
          size="sm"
          className="group min-w-40 whitespace-nowrap border border-blue-400/70 bg-blue-600 px-5 shadow-[0_4px_14px_rgba(37,99,235,0.28)] hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-500 hover:shadow-[0_8px_20px_rgba(37,99,235,0.42)] focus:ring-blue-300"
        >
          View Roadmap
          <ArrowRight
            size={16}
            className="ml-2 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Button>

      </div>

      {/* Empty State */}

      {skills.length === 0 && (
        <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6 text-center text-slate-400">
          No learning recommendations available.
        </div>
      )}

      {/* Skills */}

      <div className="mt-8 space-y-5">

        {skills.slice(0, 5).map((skill) => {
          const percentage =
            totalRecommendedJobs > 0
              ? Math.round((skill.frequency / totalRecommendedJobs) * 100)
              : 0;

          return (

            <div
              key={skill.skill}
              className="rounded-2xl border border-slate-700 bg-slate-900 p-5 transition hover:border-blue-500"
            >

              {/* Top */}

              <div className="flex justify-between">

                <div>

                  <div className="flex items-center gap-3">

                    <BookOpen
                      size={20}
                      className="text-blue-400"
                    />

                    <h3 className="text-lg font-semibold text-white">
                      {skill.skill}
                    </h3>

                  </div>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">

                    <Briefcase size={15} />

                    Required in{" "}
                    <span className="font-semibold text-white">
                      {percentage}%
                    </span> of the recommended jobs

                  </div>

                </div>

                {/* Priority Badge */}

                <span
                  className={`
                  ${
                    skill.priority === "High"
                      ? " text-red-400"
                      : skill.priority === "Medium"
                      ? " text-yellow-400"
                      : " text-green-400"
                  }`}
                >
                  {skill.priority}
                </span>

              </div>

              {/* Progress */}

              <div className="mt-5">

                <div className="mb-2 flex justify-between text-sm">

                  <span className="text-slate-400">
                    Career Importance
                  </span>

                  <div className="flex items-center gap-1 text-emerald-400">

                    <TrendingUp size={15} />

                    {percentage}%

                  </div>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-700">

                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />

                </div>

              </div>

              {/* Required By */}

              <div className="mt-5">

                <p className="mb-2 text-sm text-slate-400">
                  Required By
                </p>

                <div className="flex flex-wrap gap-2">

                  {skill.required_by.map((role) => (

                    <span
                      key={role}
                      className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-200"
                    >
                      {role}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          );
        })}

      </div>

    </section>
  );
}
