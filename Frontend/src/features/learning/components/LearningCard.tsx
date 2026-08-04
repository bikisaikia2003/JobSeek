// //LearningCard.tsx

import {
  BookOpen,
  ExternalLink,
  Clock3,
  Star,
  Pin,
} from "lucide-react";

import type { LearningTask } from "../types/learningTask";

interface Props {
  task: LearningTask;
  onClick: () => void;
}

export default function LearningCard({ task, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-3xl border border-slate-700 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10">
            <BookOpen className="text-blue-400" size={26} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-white">
                {task.skill}
              </h2>

              {task.is_pinned && (
                <span
                  title="Pinned"
                  className="rounded-full bg-blue-500/15 p-1.5"
                >
                  <Pin
                    size={14}
                    className="fill-blue-400 text-blue-400"
                  />
                </span>
              )}

              {task.is_favorite && (
                <span
                  title="Favorite"
                  className="rounded-full bg-yellow-500/15 p-1.5"
                >
                  <Star
                    size={14}
                    className="fill-yellow-400 text-yellow-400"
                  />
                </span>
              )}
            </div>

            <p className="mt-2 text-sm text-slate-400">
              {task.platform}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            task.priority === "High"
              ? "bg-red-500/10 text-red-400"
              : task.priority === "Medium"
              ? "bg-yellow-500/10 text-yellow-400"
              : "bg-emerald-500/10 text-emerald-400"
          }`}
        >
          {task.priority}
        </span>
      </div>

      {/* Progress */}
      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-slate-400">
            {task.completed_lessons} / {task.total_lessons} Lessons
          </span>

          <span className="font-semibold text-emerald-400">
            {task.progress}%
          </span>
        </div>

        <div className="h-2.5 overflow-hidden rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-500"
            style={{
              width: `${task.progress}%`,
            }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-7 flex items-center justify-between border-t border-slate-700 pt-5">
        <div className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-2 text-sm text-slate-300">
          <Clock3 size={15} />
          {task.estimated_hours} hrs
        </div>

        <a
          href={task.course_link}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 font-medium text-blue-400 transition group-hover:text-blue-300"
        >
          Open Course
          <ExternalLink size={16} />
        </a>
      </div>
    </div>
  );
}