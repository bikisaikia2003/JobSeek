//router.tsx

import { createBrowserRouter } from "react-router-dom";

import HomePage from "../features/home/pages/HomePage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import LoginForm from "../features/auth/components/LoginForm";
import DashboardPage from "../features/dashboard/pages/DashboardPage";

import LearningPage from "../features/learning/pages/LearningPage";
import LearningTaskPage from "../features/learning/pages/LearningTaskPage";
import JobDetailsPage from "../features/dashboard/pages/JobDetailsPage";
import JobsPage from "../features/dashboard/pages/JobsPage";
import JSearchJobDetailsPage from "../features/dashboard/pages/JSearchJobDetailsPage";
import DashboardShell from "../features/dashboard/layout/DashboardShell";
import SavedJobsPage from "../features/dashboard/pages/SavedJobsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/login",
    element: <LoginForm />,
  },
  {
    element: <DashboardShell />,
    children: [
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/dashboard/learning", element: <LearningPage /> },
      { path: "/dashboard/learning/:id", element: <LearningTaskPage /> },
      { path: "/jobdetails/:jobId", element: <JobDetailsPage /> },
      { path: "/jobs", element: <JobsPage /> },
      { path: "/jobs/:jobId", element: <JSearchJobDetailsPage /> },
      { path: "/saved-jobs", element: <SavedJobsPage /> },
    ],
  },
]);
