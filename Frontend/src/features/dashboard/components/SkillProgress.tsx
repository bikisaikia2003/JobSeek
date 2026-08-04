//SkillProgress.tsx

import { ArrowRight, Code2} from "lucide-react";
import { useEffect, useState } from "react";

import { getLearningTasks } from "../../learning/services/learningService";

import Button from "../../../components/ui/Button";
import type { LearningTask } from "../../learning/types/learningTask";

export default function SkillProgress() {
  const [tasks, setTasks] = useState<LearningTask[]>([]);
  useEffect(() => {
    async function loadTasks() {
      const userId = localStorage.getItem("userId");

      if (!userId) return;

      try {
        const response = await getLearningTasks(userId);

        setTasks(response);
      } catch (error) {
        console.error(error);
      }
    }

    loadTasks();
  }, []);
  return (
    <section className="rounded-3xl border border-slate-700 bg-slate-800 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Skill Progress</h2>

          <p className="mt-2 text-slate-400">
            Track your progress across your core skills.
          </p>
        </div>

        <Button size="sm">
          View Skills
          <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>

      {/* Skills */}

      <div className="mt-8 space-y-6">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="rounded-2xl border border-slate-700 bg-slate-900 p-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                  <Code2 size={18} />
                </div>

                <div>
                  <h3 className="font-semibold text-white">{task.skill}</h3>

                  <p className="text-sm text-slate-400">{task.platform}</p>
                </div>
              </div>

              <span className="text-lg font-bold text-white">
                {task.progress}%
              </span>
            </div>

            {/* Lessons */}
            <div className="mt-3 flex justify-between text-sm text-slate-400">
              <span>
                {task.completed_lessons} / {task.total_lessons} Lessons
              </span>

              <span>{task.estimated_hours} Hours</span>
            </div>

            {/* Progress */}
            <div className="mt-4">
              <div className="h-3 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400"
                  style={{
                    width: `${task.progress}%`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
