import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import Button from "../../../components/ui/Button";

export default function CareerOverview() {
  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-800 p-6">

      {/* Section Header */}
      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Career Overview
          </h2>

          <p className="mt-2 text-slate-400">
            Track your progress towards your dream role.
          </p>

        </div>

        <Button size="sm">
          View Full Roadmap
        </Button>

      </div>

      {/* Overview Grid */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">

        {/* Left Card */}
        <div className="rounded-2xl bg-slate-900 p-6">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-slate-400">
                Current Target
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                Senior Backend Engineer
              </h3>

            </div>

            <Briefcase
              size={28}
              className="text-blue-400"
            />

          </div>

          {/* Progress */}
          <div className="mt-8">

            <div className="flex justify-between mb-2">

              <span className="text-slate-400">
                Profile Match
              </span>

              <span className="font-semibold text-white">
                82%
              </span>

            </div>

            <div className="h-3 rounded-full bg-slate-700 overflow-hidden">

              <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-blue-500 to-emerald-500" />

            </div>

          </div>

        </div>

        {/* Right Card */}
        <div className="rounded-2xl bg-slate-900 p-6">

          <div className="flex items-center gap-3">

            <Sparkles className="text-yellow-400" />

            <h3 className="text-xl font-semibold text-white">
              AI Suggestions
            </h3>

          </div>

          <div className="mt-6 space-y-4">

            <div className="flex items-start gap-3">

              <CheckCircle2
                size={20}
                className="text-emerald-400 mt-1"
              />

              <div>

                <p className="text-white">
                  Improve Docker skills
                </p>

                <p className="text-sm text-slate-400">
                  Complete one advanced Docker project.
                </p>

              </div>

            </div>

            <div className="flex items-start gap-3">

              <TrendingUp
                size={20}
                className="text-blue-400 mt-1"
              />

              <div>

                <p className="text-white">
                  Practice System Design
                </p>

                <p className="text-sm text-slate-400">
                  This will increase your profile match by 8%.
                </p>

              </div>

            </div>

          </div>

          <Button
            size="sm"
            className="mt-8"
          >
            View Suggestions

            <ArrowRight
              size={16}
              className="ml-2"
            />

          </Button>

        </div>

      </div>

    </section>
  );
}