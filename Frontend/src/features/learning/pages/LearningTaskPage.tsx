//LearningTaskPage.tsx

import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import AddLearningModal from "../components/AddLearningModal";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  ExternalLink,
  Plus,
  Target,
  SquarePlus,
  ListChecks,
  MoreVertical,
  Trash2,
  Pencil,
  Pin,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  getLearningTask,
  createSubtask,
  toggleSubtask,
  deleteSubtask,
  deleteLearningTask,
  toggleFavoriteTask,
  togglePinTask,
  updateLearningTask,
} from "../services/learningService";

import Button from "../../../components/ui/Button";

import SubTaskItem from "../components/SubTaskItem";
import type { LearningTask } from "../types/learningTask";

export default function LearningTaskPage() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [task, setTask] = useState<LearningTask | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [newSubtask, setNewSubtask] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  async function loadTask() {
    setError("");
    if (!id) {
      setLoading(false);
      setError("Task not found.");
      return;
    }
    try {
      setLoading(true);

      const response = await getLearningTask(id);

      setTask(response);
    } catch (error) {
      console.error(error);

      setError("Failed to load learning task.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTask();
  }, [id]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  async function handleToggleSubtask(subtaskId: string, completed: boolean) {
    try {
      await toggleSubtask(subtaskId, !completed);

      await loadTask();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleAddSubtask() {
    if (!task) return;

    if (!newSubtask.trim()) return;

    try {
      await createSubtask(task.id, {
        title: newSubtask,
      });

      setNewSubtask("");

      await loadTask();
    } catch (error) {
      console.error(error);
    }
  }
  async function handleDeleteSubtask(subtaskId: string) {
    const confirmed = window.confirm("Delete this subtask?");

    if (!confirmed) return;

    try {
      await deleteSubtask(subtaskId);

      await loadTask();
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDeleteTask() {
    if (!task) return;

    const confirmed = window.confirm("Delete this learning task?");

    if (!confirmed) return;

    try {
      await deleteLearningTask(task.id);

      navigate("/dashboard/learning");
    } catch (error) {
      console.error(error);

      alert("Failed to delete task.");
    }
  }

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <p className="text-slate-400">Loading learning task...</p>
      </div>
    );
  }
  if (error) {
    return <div className="p-8 text-red-400">{error}</div>;
  }
  if (!task) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-slate-400">
        Task not found.
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-5xl p-8">
      {/* Back Button */}

      <button
        onClick={() => navigate("/dashboard/learning")}
        className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white"
      >
        <ArrowLeft size={18} />
        Back to Learning
      </button>

      {/* Header */}

      <div className="relative overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl">
        <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <BookOpen size={28} className="text-blue-400" />

                <h1 className="text-3xl font-bold text-white">{task.skill}</h1>

                {task.is_pinned && (
                  <div
                    className="rounded-full bg-blue-500/20 p-2"
                    title="Pinned Task"
                  >
                    <Pin size={18} className="fill-blue-400 text-blue-400" />
                  </div>
                )}

                {task.is_favorite && (
                  <div
                    className="rounded-full bg-yellow-500/20 p-2"
                    title="Favorite Task"
                  >
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-6 text-slate-300">
                <div className="flex items-center gap-2">
                  <BookOpen size={18} />
                  {task?.platform}
                </div>

                <div className="flex items-center gap-2">
                  <Clock3 size={18} />
                  {task?.estimated_hours} Hours
                </div>

                <div className="flex items-center gap-2">
                  <Target size={18} />
                  {task?.priority} Priority
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <a href={task.course_link} target="_blank" rel="noreferrer">
                <Button>
                  Open Course
                  <ExternalLink size={16} className="ml-2" />
                </Button>
              </a>

              <div ref={menuRef} className="relative">
                <button
                  onClick={() => setShowMenu(!showMenu)}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-2 transition hover:border-slate-600 hover:bg-slate-700"
                >
                  <MoreVertical size={20} className="text-slate-300" />
                </button>

                {showMenu && (
                  <div className="absolute right-0 z-50 mt-3 w-56 overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
                    <button
                      onClick={() => {
                        setShowEditModal(true);
                        setShowMenu(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-slate-300 transition hover:bg-slate-800"
                    >
                      <Pencil size={18} />
                      Edit Task
                    </button>

                    <button
                      onClick={async () => {
                        if (!task) return;

                        try {
                          const updatedTask = await togglePinTask(task.id);

                          setTask(updatedTask);

                          setShowMenu(false);
                        } catch (error) {
                          console.error(error);
                        }
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-slate-300 transition hover:bg-slate-800"
                    >
                      <Pin size={18} />

                      {task.is_pinned ? "Unpin Task" : "Pin Task"}
                    </button>

                    <button
                      onClick={async () => {
                        if (!task) return;

                        const updatedTask = await toggleFavoriteTask(task.id);

                        setTask(updatedTask);

                        setShowMenu(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-slate-300 transition hover:bg-slate-800"
                    >
                      <Star size={18} />

                      {task.is_favorite
                        ? "Remove Favorite"
                        : "Mark as Favorite"}
                    </button>

                    <div className="border-t border-slate-700" />

                    <button
                      onClick={handleDeleteTask}
                      className="flex w-full items-center gap-3 px-4 py-3 text-red-400 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={18} />
                      Delete Task
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Progress */}

        <div className="mt-10">
          <div className="mb-3 flex justify-between">
            <span className="text-white font-medium">Progress</span>

            <span className="font-semibold text-emerald-400">
              {task?.progress}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-300"
              style={{
                width: `${task?.progress}%`,
              }}
            />
          </div>

          <p className="mt-3 text-sm text-slate-400">
            {task?.completed_lessons} of {task?.total_lessons} subtasks
            completed
          </p>
        </div>
      </div>

      {/* Checklist */}

      <div className="mt-8 rounded-3xl border border-slate-700 bg-slate-800 p-8">
        <div className="mb-6 flex items-center gap-3">
          <ListChecks size={28} className="text-emerald-400" />

          <h2 className="text-2xl font-bold text-white">Learning Checklist</h2>
        </div>

        <div className="space-y-4">
          {task?.subtasks.map((subtask) => (
            <SubTaskItem
              key={subtask.id}
              title={subtask.title}
              completed={subtask.completed}
              onToggle={() =>
                handleToggleSubtask(subtask.id, subtask.completed)
              }
              onDelete={() => handleDeleteSubtask(subtask.id)}
            />
          ))}
        </div>

        {/* Add New */}

        <div className="mt-8">
          <div className="mb-4 flex items-center gap-3">
            <SquarePlus size={24} className="text-blue-400" />

            <h3 className="text-lg font-semibold text-white">
              Add New Subtask
            </h3>
          </div>
          <div className="flex gap-4">
            <input
              value={newSubtask}
              onChange={(e) => setNewSubtask(e.target.value)}
              placeholder="Example: Docker Networking"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
            />

            <Button onClick={handleAddSubtask} disabled={!newSubtask.trim()}>
              <Plus size={18} />

              <span className="ml-2">Add</span>
            </Button>
          </div>
        </div>
      </div>
      <AddLearningModal
        open={showEditModal}
        mode="edit"
        initialValues={task}
        onClose={() => setShowEditModal(false)}
        onCreate={async (data) => {
          if (!task) return;

          try {
            const updatedTask = await updateLearningTask(task.id, data);

            setTask(updatedTask);

            setShowEditModal(false);
          } catch (error) {
            console.error(error);
          }
        }}
      />
    </div>
  );
}
