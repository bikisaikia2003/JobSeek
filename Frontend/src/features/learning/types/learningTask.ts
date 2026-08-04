//learningTask.ts

export interface LearningSubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface LearningTask {
  id: string;

  skill: string;

  platform: string;

  course_link: string;

  estimated_hours: number;

  priority: "High" | "Medium" | "Low";

  is_pinned: boolean;

  is_favorite: boolean;

  created_at: string;

  progress: number;

  completed_lessons: number;

  total_lessons: number;

  subtasks: LearningSubtask[];
}