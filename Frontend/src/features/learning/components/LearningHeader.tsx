
import { GraduationCap, Plus } from "lucide-react";

import Button from "../../../components/ui/Button";

interface Props {
  onAdd: () => void;
}

export default function LearningHeader({ onAdd }: Props) {
  return (
    <div className="mb-10 flex flex-col gap-6 rounded-3xl border border-slate-700 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl md:flex-row md:items-center md:justify-between">
      {/* Left */}
      <div className="flex items-start gap-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15">
          <GraduationCap size={32} className="text-blue-400" />
        </div>

        <div>
          <h1 className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-4xl font-bold text-transparent">
            Learning Roadmap
          </h1>

          <p className="mt-3 max-w-xl text-slate-400">
            Organize your courses, track your progress, and build your skills
            one step at a time.
          </p>

         
        </div>
      </div>

      {/* Right */}
      <Button
        onClick={onAdd}
        className="flex items-center gap-2 rounded-xl px-6 py-3 shadow-lg transition hover:scale-105"
      >
        <Plus size={18} />
        Add Learning Task
      </Button>
    </div>
  );
}