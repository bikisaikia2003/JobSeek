//AddLearningModal.tsx

// import { useState, useEffect } from "react";

// import Button from "../../../components/ui/Button";

// import type { LearningTask } from "../types/learningTask";

// import type { CreateLearningTaskRequest } from "../services/learningService";

// interface Props {
//   open: boolean;
//   mode?: "create" | "edit";
//   initialValues?: LearningTask;
//   onClose: () => void;
//   onCreate: (task: CreateLearningTaskRequest) => void | Promise<void>;
// }

// export default function AddLearningModal({
//   open,
//   mode = "create",
//   initialValues,
//   onClose,
//   onCreate,
// }: Props) {
//   const [platform, setPlatform] = useState("");
//   const [skill, setSkill] = useState("");

//   const [courseLink, setCourseLink] = useState("");

//   const [estimatedHours, setEstimatedHours] = useState(0);

//   const [priority, setPriority] = useState<"High" | "Medium" | "Low">("Medium");

//   useEffect(() => {
//     if (mode === "edit" && initialValues) {
//       setSkill(initialValues.skill);
//       setPlatform(initialValues.platform);
//       setCourseLink(initialValues.course_link);
//       setEstimatedHours(initialValues.estimated_hours);
//       setPriority(initialValues.priority);
//     } else {
//       setSkill("");
//       setPlatform("");
//       setCourseLink("");
//       setEstimatedHours(0);
//       setPriority("Medium");
//     }
//   }, [mode, initialValues]);

//   if (!open) return null;

//   function handleSubmit() {
//     onCreate({
//       skill,
//       platform,
//       course_link: courseLink,
//       estimated_hours: estimatedHours,
//       priority,
//     });

//     setSkill("");
//     setPlatform("");
//     setCourseLink("");
//     setEstimatedHours(0);
//     setPriority("Medium");

//     onClose();
//   }

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
//       <div className="w-full max-w-xl rounded-2xl bg-slate-900 border border-slate-700 p-8">
//         <h2 className="text-2xl font-bold text-white mb-8">
//           Add Learning Task
//         </h2>

//         <div className="space-y-5">
//           <input
//             placeholder="Skill"
//             value={skill}
//             onChange={(e) => setSkill(e.target.value)}
//             className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white"
//           />

//           <input
//             placeholder="Platform"
//             value={platform}
//             onChange={(e) => setPlatform(e.target.value)}
//             className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white"
//           />

//           <input
//             placeholder="Course Link"
//             value={courseLink}
//             onChange={(e) => setCourseLink(e.target.value)}
//             className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white"
//           />

//           <input
//             type="number"
//             placeholder="Estimated Hours"
//             value={estimatedHours}
//             onChange={(e) => setEstimatedHours(Number(e.target.value))}
//             className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white"
//           />

//           <select
//             value={priority}
//             onChange={(e) =>
//               setPriority(e.target.value as "High" | "Medium" | "Low")
//             }
//             className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-3 text-white"
//           >
//             <option>High</option>
//             <option>Medium</option>
//             <option>Low</option>
//           </select>
//         </div>

//         <div className="mt-8 flex justify-end gap-4">
//           <Button variant="secondary" onClick={onClose}>
//             Cancel
//           </Button>

//           <Button onClick={handleSubmit}>Create Task</Button>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import {
  BookOpen,
  Clock3,
  Flag,
  Link as LinkIcon,
  ListTodo,
  GraduationCap,
} from "lucide-react";

import Button from "../../../components/ui/Button";

import type { LearningTask } from "../types/learningTask";
import type { CreateLearningTaskRequest } from "../services/learningService";

interface Props {
  open: boolean;
  mode?: "create" | "edit";
  initialValues?: LearningTask;
  onClose: () => void;
  onCreate: (task: CreateLearningTaskRequest) => void | Promise<void>;
}

export default function AddLearningModal({
  open,
  mode = "create",
  initialValues,
  onClose,
  onCreate,
}: Props) {
  const [platform, setPlatform] = useState("");
  const [skill, setSkill] = useState("");
  const [courseLink, setCourseLink] = useState("");
  const [estimatedHours, setEstimatedHours] = useState(0);
  const [priority, setPriority] =
    useState<"High" | "Medium" | "Low">("Medium");

  const [subtasks, setSubtasks] = useState(["", ""]);

  useEffect(() => {
    if (mode === "edit" && initialValues) {
      setSkill(initialValues.skill);
      setPlatform(initialValues.platform);
      setCourseLink(initialValues.course_link);
      setEstimatedHours(initialValues.estimated_hours);
      setPriority(initialValues.priority);

      setSubtasks(["", ""]);
    } else {
      setSkill("");
      setPlatform("");
      setCourseLink("");
      setEstimatedHours(0);
      setPriority("Medium");
      setSubtasks(["", ""]);
    }
  }, [mode, initialValues]);

  if (!open) return null;

  const isValid =
    skill.trim() &&
    platform.trim() &&
    estimatedHours > 0;

  function handleSubmit() {
    onCreate({
      skill,
      platform,
      course_link: courseLink,
      estimated_hours: estimatedHours,
      priority,

      // Add this to your backend request type
      subtasks: subtasks.filter((s) => s.trim() !== ""),
    });

    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl">

        {/* Header */}

        <div className="border-b border-slate-700 p-8">
          <h2 className="text-3xl font-bold text-white">
            {mode === "edit"
              ? "Edit Learning Plan"
              : "Create Learning Plan"}
          </h2>

          <p className="mt-2 text-slate-400">
            Organize your next learning goal and break it into smaller
            milestones.
          </p>
        </div>

        {/* Body */}

        <div className="space-y-6 p-8">

          {/* Skill */}

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
              <BookOpen size={16} />
              Skill
            </label>

            <input
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              placeholder="e.g. React.js, Docker, System Design"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Platform */}

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
              <GraduationCap size={16} />
              Learning Platform
            </label>

            <input
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              placeholder="e.g. Udemy, Coursera, YouTube"
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Course Link */}

          <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
              <LinkIcon size={16} />
              Course / Resource Link
            </label>

            <input
              value={courseLink}
              onChange={(e) => setCourseLink(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
            />
          </div>

          {/* Hours + Priority */}

          <div className="grid grid-cols-2 gap-5">

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <Clock3 size={16} />
                Estimated Hours
              </label>

              <input
                type="number"
                value={estimatedHours}
                onChange={(e) =>
                  setEstimatedHours(Number(e.target.value))
                }
                placeholder="e.g. 20"
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <Flag size={16} />
                Priority
              </label>

              <select
                value={priority}
                onChange={(e) =>
                  setPriority(
                    e.target.value as "High" | "Medium" | "Low"
                  )
                }
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
              >
                <option value="High">🔴 High</option>
                <option value="Medium">🟡 Medium</option>
                <option value="Low">🟢 Low</option>
              </select>
            </div>
          </div>

          {/* Subtasks */}

          <div>
            <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
              <ListTodo size={16} />
              Learning Milestones
            </label>

            <div className="space-y-3">

              {subtasks.map((subtask, index) => (
                <input
                  key={index}
                  value={subtask}
                  onChange={(e) => {
                    const updated = [...subtasks];
                    updated[index] = e.target.value;
                    setSubtasks(updated);
                  }}
                  placeholder={
                    index === 0
                      ? "e.g. Learn React Hooks"
                      : "e.g. Build a Todo Application"
                  }
                  className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />
              ))}

            </div>

            <p className="mt-2 text-sm text-slate-500">
              Break your learning plan into two manageable milestones.
            </p>
          </div>
        </div>

        {/* Footer */}

        <div className="flex justify-end gap-4 border-t border-slate-700 p-6">

          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={!isValid}
          >
            {mode === "edit"
              ? "Save Changes"
              : "Create Learning Plan"}
          </Button>

        </div>
      </div>
    </div>
  );
}
