//learningService.ts

import type { LearningTask, LearningSubtask } from "../types/learningTask";

const BASE_URL = "http://localhost:8000";

// -----------------------------
// Request Types
// -----------------------------

export interface CreateLearningTaskRequest {
  skill: string;
  platform: string;
  course_link: string;
  estimated_hours: number;
  priority: "High" | "Medium" | "Low";
  subtasks: string[];
}

export interface CreateSubtaskRequest {
  title: string;
}

export interface ToggleSubtaskRequest {
  completed: boolean;
}

// -----------------------------
// Get All Tasks
// -----------------------------

export async function getLearningTasks(
  userId: string,
): Promise<LearningTask[]> {
  const response = await fetch(`${BASE_URL}/learning/users/${userId}/tasks`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

// -----------------------------
// Get One Task
// -----------------------------

export async function getLearningTask(taskId: string): Promise<LearningTask> {
  const response = await fetch(`${BASE_URL}/learning/tasks/${taskId}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

// -----------------------------
// Create Task
// -----------------------------

export async function createLearningTask(
  userId: string,
  payload: CreateLearningTaskRequest,
): Promise<LearningTask> {
  const response = await fetch(`${BASE_URL}/learning/users/${userId}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

// -----------------------------
// Delete Task
// -----------------------------

export async function deleteLearningTask(taskId: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/learning/tasks/${taskId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.detail);
  }
}

// -----------------------------
// Create Subtask
// -----------------------------

export async function createSubtask(
  taskId: string,
  payload: CreateSubtaskRequest,
): Promise<LearningSubtask> {
  const response = await fetch(
    `${BASE_URL}/learning/tasks/${taskId}/subtasks`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

// -----------------------------
// Toggle Subtask
// -----------------------------

export async function toggleSubtask(
  subtaskId: string,
  completed: boolean,
): Promise<LearningSubtask> {
  const response = await fetch(`${BASE_URL}/learning/subtasks/${subtaskId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      completed,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

// -----------------------------
// Delete Subtask
// -----------------------------

export async function deleteSubtask(subtaskId: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/learning/subtasks/${subtaskId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const result = await response.json();

    throw new Error(result.detail);
  }
}

//Update the task
export async function updateLearningTask(
  taskId: string,
  payload: CreateLearningTaskRequest,
): Promise<LearningTask> {
  const response = await fetch(`${BASE_URL}/learning/tasks/${taskId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

//change the status of a task as faourite
export async function toggleFavoriteTask(
  taskId: string,
): Promise<LearningTask> {
  const response = await fetch(
    `${BASE_URL}/learning/tasks/${taskId}/favorite`,
    {
      method: "PATCH",
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

//change the status of a task as pin
export async function togglePinTask(taskId: string): Promise<LearningTask> {
  const response = await fetch(`${BASE_URL}/learning/tasks/${taskId}/pin`, {
    method: "PATCH",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}
