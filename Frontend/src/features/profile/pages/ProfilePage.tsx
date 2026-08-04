import {
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  Github,
  Linkedin,
} from "lucide-react";

import { useState, useEffect } from "react";

import type { UserProfile } from "../types/profile";
import EducationSection from "../components/EducationSection";
import type { Education } from "../components/EducationSection";
import type { Experience } from "../components/ExperienceSection";
import ExperienceSection from "../components/ExperienceSection";
import SkillsSection from "../components/SkillsSection";
import ProjectsSection from "../components/ProjectsSection";
import CertificationsSection from "../components/CertificationsSection";
import { updateProfile } from "../services/profileService";
import type { SkillCategory } from "../components/SkillsSection";

interface ProfilePageProps {
  profile: UserProfile | null;
  onProfileUpdated?: (profile: UserProfile) => void;
}

export default function ProfilePage({ profile, onProfileUpdated }: ProfilePageProps) {
  const [editedProfile, setEditedProfile] = useState<UserProfile | null>(
    profile,
  );
  useEffect(() => {
    setEditedProfile(profile);
  }, [profile]);

  // Nothing uploaded yet
  if (!editedProfile) {
    return (
      <div className="rounded-2xl border border-slate-700 bg-slate-800 p-12 text-center">
        <h2 className="text-2xl font-bold text-white">No Resume Uploaded</h2>

        <p className="mt-4 text-slate-400">
          Upload your resume from the dashboard to automatically generate your
          profile.
        </p>
      </div>
    );
  }

  async function handleSave() {
    if (!editedProfile) return;

    const userId = localStorage.getItem("userId");

    if (!userId) {
      alert("Usr Id is not found");
      return;
    }
    try {
      await updateProfile(userId, {
        username: editedProfile.username,
        email: editedProfile.email,
        parsed_profile: editedProfile.parsed_profile,
      });

      onProfileUpdated?.(editedProfile);

      alert("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update profile.");
    }
  }

  // Easier access
  const parsed = editedProfile?.parsed_profile as any;
  const basics = parsed?.basics ?? {};

  const github = parsed?.profiles?.find(
    (profile: any) => profile.network.toLowerCase() === "github",
  );

  const linkedin = parsed?.profiles?.find(
    (profile: any) => profile.network.toLowerCase() === "linkedin",
  );

  function handleProfileLinkChange(network: string, value: string) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const currentProfiles = [...(((prev.parsed_profile as any).profiles ?? []) as any[])];
      const existingIndex = currentProfiles.findIndex(
        (item) => item.network?.toLowerCase() === network.toLowerCase(),
      );

      if (existingIndex >= 0) {
        currentProfiles[existingIndex] = {
          ...currentProfiles[existingIndex],
          url: value,
        };
      } else {
        currentProfiles.push({ network, url: value });
      }

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          profiles: currentProfiles,
        } as any,
      };
    });
  }

  function handleEducationChange(
    index: number,
    field: keyof Education,
    value: string,
  ) {
    setEditedProfile((prev) => {
      if (!prev) return;

      const updatedEducation = [...(prev.parsed_profile as any).education];
      updatedEducation[index] = {
        ...updatedEducation[index],
        [field]: value,
      };

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          education: updatedEducation,
        },
      };
    });
  }

  function handleAddSkillCategory() {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedSkills = [
        ...((prev.parsed_profile as any).skills ?? []),
        {
          name: "",
          level: "",
          keywords: [],
        },
      ];

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          skills: updatedSkills,
        },
      };
    });
  }

  function handleAddCertification() {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedCertifications = [
        ...((prev.parsed_profile as any).certifications ?? []),
        {
          name: "",
          issuer: "",
          date: "",
          url: "",
        },
      ];

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          certifications: updatedCertifications,
        },
      };
    });
  }

  function handleCertificationChange(
    index: number,
    field: keyof Certification,
    value: string,
  ) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedCertifications = [
        ...(prev.parsed_profile as any).certifications,
      ];

      updatedCertifications[index] = {
        ...updatedCertifications[index],
        [field]: value,
      };

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          certifications: updatedCertifications,
        },
      };
    });
  }

  function handleSkillCategoryChange(index: number, value: string) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedSkills = [...(prev.parsed_profile as any).skills];

      updatedSkills[index] = {
        ...updatedSkills[index],
        name: value,
      };

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          skills: updatedSkills,
        },
      };
    });
  }

  function handleSkillKeywordChange(
    categoryIndex: number,
    keywordIndex: number,
    value: string,
  ) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedSkills = [...(prev.parsed_profile as any).skills];

      updatedSkills[categoryIndex].keywords = [
        ...updatedSkills[categoryIndex].keywords,
      ];

      updatedSkills[categoryIndex].keywords[keywordIndex] = value;

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          skills: updatedSkills,
        },
      };
    });
  }

  function handleAddKeyword(categoryIndex: number) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedSkills = [...(prev.parsed_profile as any).skills];

      updatedSkills[categoryIndex].keywords = [
        ...updatedSkills[categoryIndex].keywords,
        "",
      ];

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          skills: updatedSkills,
        },
      };
    });
  }

  function handleProjectChange(
    index: number,
    field: keyof Project,
    value: string,
  ) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedProjects = [...(prev.parsed_profile as any).projects];

      updatedProjects[index] = {
        ...updatedProjects[index],
        [field]: value,
      };

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          projects: updatedProjects,
        },
      };
    });
  }

  function handleAddProject() {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedProjects = [
        ...((prev.parsed_profile as any).projects ?? []),

        {
          title: "",
          description: "",
          technologies: [],
          startDate: "",
          endDate: "",
          url: "",
        },
      ];

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          projects: updatedProjects,
        },
      };
    });
  }

  function handleTechnologyChange(
    projectIndex: number,
    techIndex: number,
    value: string,
  ) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedProjects = [...(prev.parsed_profile as any).projects];

      updatedProjects[projectIndex].technologies = [
        ...updatedProjects[projectIndex].technologies,
      ];

      updatedProjects[projectIndex].technologies[techIndex] = value;

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          projects: updatedProjects,
        },
      };
    });
  }
  function handleAddTechnology(projectIndex: number) {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedProjects = [...(prev.parsed_profile as any).projects];

      updatedProjects[projectIndex].technologies = [
        ...updatedProjects[projectIndex].technologies,
        "",
      ];

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          projects: updatedProjects,
        },
      };
    });
  }

  function handleAddExperience() {
    setEditedProfile((prev) => {
      if (!prev) return prev;

      const updatedExperience = [
        ...((prev.parsed_profile as any).experience ?? []),

        {
          company: "",
          position: "",
          location: "",
          startDate: "",
          endDate: "",
          highlights: [],
        },
      ];

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          experience: updatedExperience,
        },
      };
    });
  }

  function handleExperienceChange(
    index: number,
    field: keyof Experience,
    value: string,
  ) {
    setEditedProfile((prev) => {
      if (!prev) return;

      const updatedExperience = [...(prev.parsed_profile as any).experience];
      updatedExperience[index] = {
        ...updatedExperience[index],
        [field]: value,
      };

      return {
        ...prev,
        parsed_profile: {
          ...prev.parsed_profile,
          experience: updatedExperience,
        },
      };
    });
  }

  return (
    <div className="space-y-8">
      {/* ========================= */}
      {/* PAGE HEADER */}
      {/* ========================= */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">My Profile</h1>

          <p className="mt-2 text-slate-400">
            Review and edit the information extracted from your resume.
          </p>
        </div>

        <button
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          onClick={handleSave}
        >
          Save Changes
        </button>
      </div>

      {/* ========================= */}
      {/* PERSONAL INFO */}
      {/* ========================= */}

      <div className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
        <div className="flex items-center gap-3 mb-8">
          <User className="text-blue-400" size={24} />

          <h2 className="text-xl font-semibold text-white">
            Personal Information
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <ProfileField
            icon={<User size={18} />}
            label="Full Name"
            value={basics.name}
            onChange={(value) => {
              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      name: value,
                    },
                  },
                };
              });
            }}
          />

          {/* Email */}
          <ProfileField
            icon={<Mail size={18} />}
            label="Email"
            value={basics.email}
            onChange={(value) => {
              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      email: value,
                    },
                  },
                };
              });
            }}
          />

          {/* Phone */}
          <ProfileField
            icon={<Phone size={18} />}
            label="Phone"
            value={basics.phone}
            onChange={(value) => {
              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      phone: value,
                    },
                  },
                };
              });
            }}
          />

          {/* Role */}
          <ProfileField
            icon={<User size={18} />}
            label="Current Role"
            value={basics.label}
            onChange={(value) => {
              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      label: value,
                    },
                  },
                };
              });
            }}
          />

          {/* Website */}
          <ProfileField
            icon={<Globe size={18} />}
            label="Website"
            value={basics.website}
            onChange={(value) => {
              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      website: value,
                    },
                  },
                };
              });
            }}
          />

          {/* City */}
          <ProfileField
            icon={<MapPin size={18} />}
            label="City"
            value={basics.location?.city}
            onChange={(value) => {
              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      location: {
                        ...(prev.parsed_profile as any).basics.location,
                        city: value,
                      },
                    },
                  },
                };
              });
            }}
          />

          {/* Github */}
          <ProfileField
            icon={<Github size={18} />}
            label="Github"
            value={github?.url}
            onChange={(value) => handleProfileLinkChange("GitHub", value)}
          />

          {/* LinkedIn */}
          <ProfileField
            icon={<Linkedin size={18} />}
            label="LinkedIn"
            value={linkedin?.url}
            onChange={(value) => handleProfileLinkChange("LinkedIn", value)}
          />

          <select
            value={basics.careerLevel ?? "Professional"}
            onChange={(e) => {
              const value = e.target.value;

              setEditedProfile((prev) => {
                if (!prev) return prev;

                return {
                  ...prev,
                  parsed_profile: {
                    ...prev.parsed_profile,
                    basics: {
                      ...(prev.parsed_profile as any).basics,
                      careerLevel: value,
                    },
                  },
                };
              });
            }}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-white"
          >
            <option>Student</option>
            <option>Fresher</option>
            <option>Professional</option>
            <option>Senior Professional</option>
            <option>Manager</option>
            <option>Freelancer</option>
            <option>Open to Work</option>
          </select>
        </div>
      </div>

      <EducationSection
        education={parsed?.education}
        onEducationChange={handleEducationChange}
      />
      <ExperienceSection
        experience={parsed?.experience}
        onExperienceChange={handleExperienceChange}
        onAddExperience={handleAddExperience}
      />
      <SkillsSection
        skills={parsed.skills}
        onSkillCategoryChange={handleSkillCategoryChange}
        onSkillKeywordChange={handleSkillKeywordChange}
        onAddSkillCategory={handleAddSkillCategory}
        onAddKeyword={handleAddKeyword}
      />
      <ProjectsSection
        projects={parsed.projects}
        onProjectChange={handleProjectChange}
        onTechnologyChange={handleTechnologyChange}
        onAddProject={handleAddProject}
        onAddTechnology={handleAddTechnology}
      />
      <CertificationsSection
        certifications={parsed.certifications}
        onCertificationChange={handleCertificationChange}
        onAddCertification={handleAddCertification}
      />
      {/* ========================= */}
      {/* RAW JSON */}
      {/* Remove later */}
      {/* ========================= */}
      <div className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
        <h2 className="text-xl font-semibold text-white mb-5">
          Parsed Resume (Debug)
        </h2>

        <pre className="overflow-x-auto rounded-xl bg-slate-900 p-5 text-sm text-green-400">
          {JSON.stringify(parsed, null, 2)}
        </pre>
      </div>
    </div>
  );
}

/* ===================================== */
/* Small reusable field */
/* ===================================== */

interface ProfileFieldProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onChange?: (value: string) => void;
}

function ProfileField({ icon, label, value, onChange }: ProfileFieldProps) {
  return (
    <div>
      <label className="mb-2 flex items-center gap-2 text-sm text-slate-400">
        {icon}
        {label}
      </label>

      <input
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white outline-none"
      />
    </div>
  );
}
