//LearningPage.tsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getLearningTasks,
  createLearningTask,
} from "../services/learningService";

import LearningHeader from "../components/LearningHeader";
import LearningCard from "../components/LearningCard";
import AddLearningModal from "../components/AddLearningModal";

import type { LearningTask } from "../types/learningTask";

export default function LearningPage() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState<LearningTask[]>([]);

  const [openModal, setOpenModal] = useState(false);

  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    const userId = localStorage.getItem("userId");

    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const response = await getLearningTasks(userId);

      setTasks(response);
    } catch (error) {
      console.error("Failed to load learning tasks", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  
  if (loading) {
    return (
      <div className="flex h-[70vh] flex-col items-center justify-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

        <p className="text-slate-400">Loading your learning roadmap...</p>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-7xl p-8">
        <LearningHeader onAdd={() => setOpenModal(true)} />

        {tasks.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-700 p-12 text-center">
            <h2 className="text-2xl font-semibold text-white">
              No Learning Tasks Yet
            </h2>

            <p className="mt-3 text-slate-400">
              Create your first learning roadmap.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tasks.map((task) => (
              <LearningCard
                key={task.id}
                task={task}
                onClick={() => navigate(`/dashboard/learning/${task.id}`)}
              />
            ))}
          </div>
        )}

        <AddLearningModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          onCreate={async (task) => {
            const userId = localStorage.getItem("userId");

            if (!userId) return;

            try {
              await createLearningTask(userId, task);

              await loadTasks();

              setOpenModal(false);
            } catch (error) {
              console.error("Failed to create learning task", error);
            }
          }}
        />
    </div>
  );
}
