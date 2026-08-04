import {
  Briefcase,
  Calendar,
  MapPin,
  Building2,
  CheckCircle,
} from "lucide-react";

export interface Experience {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

interface ExperienceSectionProps {
  experience?: Experience[];
  onExperienceChange?: (
    index: number,
    field: keyof Experience,
    value: string,
  ) => void;

  onAddExperience?: () => void;
}

export default function ExperienceSection({
  experience = [],
  onExperienceChange,
  onAddExperience
}: ExperienceSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <Briefcase size={24} className="text-blue-400" />

        <div>
          <h2 className="text-xl font-semibold text-white">Experience</h2>

          <p className="text-sm text-slate-400">
            Professional experience extracted from your resume.
          </p>
        </div>
      </div>

      <button
        onClick={onAddExperience}
        className="rounded-lg mb-4 bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        + Add Experience
      </button>

      {/* Empty State */}
      {experience.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-600 p-10 text-center">
          <Briefcase size={40} className="mx-auto mb-4 text-slate-500" />

          <p className="text-slate-400">No work experience found.</p>
        </div>
      )}

      {/* Experience Cards */}
      <div className="space-y-6">
        {experience.map((job, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-700 bg-slate-900 p-6"
          >
            {/* Top */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <ExperienceField
                  icon={<Calendar size={16} />}
                  label="Role"
                  value={job.position}
                  onChange={(value) =>
                    onExperienceChange?.(index, "position", value)
                  }
                />

                <div className="mt-2 flex items-center gap-2 text-blue-400">
                  <ExperienceField
                    icon={<Building2 size={16} text-blue-400 />}
                    label="Company"
                    value={job.company}
                    onChange={(value) =>
                      onExperienceChange?.(index, "company", value)
                    }
                  />
                </div>
              </div>

              {/* Duration */}
              {
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <span>
                    <ExperienceField
                      icon={<Calendar size={16} text-blue-400 />}
                      label="Start Date"
                      value={job.startDate}
                      onChange={(value) =>
                        onExperienceChange?.(index, "startDate", value)
                      }
                    />

                    {" - "}

                    <ExperienceField
                      icon={<Calendar size={16} text-blue-400 />}
                      label="Start Date"
                      value={job.startDate}
                      onChange={(value) =>
                        onExperienceChange?.(index, "startDate", value)
                      }
                    />
                  </span>
                </div>
              }
            </div>

            {/* Location */}
            { (
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
                <ExperienceField
                  icon={<MapPin size={16} />}
                  label="Location"
                  value={job.location}
                  onChange={(value) =>
                    onExperienceChange?.(index, "location", value)
                  }
                />
              </div>
            )}

            {/* Responsibilities */}
            {job.highlights.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold text-white">
                  Responsibilities
                </h4>

                <ul className="space-y-3">
                  {job.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle
                        size={18}
                        className="mt-0.5 text-emerald-400 flex-shrink-0"
                      />

                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

interface ExperienceFieldProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onChange?: (value: string) => void;
}

function ExperienceField({
  icon,
  label,
  value,
  onChange,
}: ExperienceFieldProps) {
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
