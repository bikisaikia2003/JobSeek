
import type { SkillCategory } from "../components/SkillsSection";
/**
 * Response after uploading a resume.
 */
export interface UploadResumeResponse {
  message: string;
  user_id: string;
}

/**
 * User basic information.
 */

export interface ParsedProfile {
  skills: SkillCategory[];
  education: any[];
  experience: any[];
  projects: any[];
  certifications: any[];
  basics: any;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;

  parsed_profile: ParsedProfile
}