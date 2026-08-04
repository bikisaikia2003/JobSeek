import {
  Trash2,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  GripVertical,
} from "lucide-react";

interface Props {
  title: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

export default function SubTaskItem({
  title,
  completed,
  onToggle,
  onDelete,
}: Props) {
  return (
    <div
      className={`group flex items-center justify-between rounded-2xl border p-5 transition-all duration-300
      ${
        completed
          ? "border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-slate-800 shadow-lg shadow-emerald-500/10"
          : "border-slate-700 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/10"
      }`}
    >
      {/* Left */}
      <div className="flex flex-1 items-center gap-4">

        {/* Drag Handle */}
        <GripVertical
          size={18}
          className="text-slate-600 transition group-hover:text-slate-400"
        />

        {/* Toggle */}
        <button
          onClick={onToggle}
          className="transition hover:scale-110"
        >
          {completed ? (
            <CheckCircle2
              size={26}
              className="text-emerald-400"
            />
          ) : (
            <Circle
              size={26}
              className="text-slate-500 transition hover:text-blue-400"
            />
          )}
        </button>

        {/* Icon */}
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl
          ${
            completed
              ? "bg-emerald-500/20"
              : "bg-gradient-to-br from-blue-500/20 to-cyan-500/10"
          }`}
        >
          <ClipboardCheck
            size={20}
            className={
              completed
                ? "text-emerald-400"
                : "text-blue-400"
            }
          />
        </div>

        {/* Task */}
        <div className="flex-1">
          <p
            className={`text-base font-semibold transition
            ${
              completed
                ? "text-slate-400 line-through"
                : "text-white"
            }`}
          >
            {title}
          </p>

          <p
            className={`mt-1 text-sm
            ${
              completed
                ? "text-emerald-400"
                : "text-slate-500"
            }`}
          >
            {completed ? "Completed" : "Pending"}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {completed && (
          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-400">
            Done
          </span>
        )}

        <button
          onClick={onDelete}
          title="Delete"
          className="rounded-xl p-2 text-slate-500 transition-all duration-200 hover:scale-110 hover:bg-red-500/10 hover:text-red-400"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}