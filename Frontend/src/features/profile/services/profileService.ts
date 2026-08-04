import type { UploadResumeResponse, UserProfile } from "../types/profile";

const BASE_URL = "http://localhost:8000";

export interface UpdateProfileResponse {
  message: string;
  user_id: string;
}

type UpdateProfilePayload = {
  username: string;
  email: string;
  parsed_profile: UserProfile["parsed_profile"];
};

/**
 * Upload a resume PDF.
 */
export async function uploadResume(
  userId: string,
  file: File,
): Promise<UploadResumeResponse> {
  const formData = new FormData();

  formData.append("user_id", userId);
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/users/`, {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

/**
 * Get user profile.
 */
export async function getUserProfile(userId: string): Promise<UserProfile> {
  const response = await fetch(`${BASE_URL}/users/${userId}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.detail);
  }

  return result;
}

export async function updateProfile(
  userId: string,
  profile: UpdateProfilePayload,
): Promise<UpdateProfileResponse> {
  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: profile.username,
      email: profile.email,
      parsed_profile: profile.parsed_profile,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update profile.");
  }

  return await response.json();
}
