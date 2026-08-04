import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

export interface Education {
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  cgpa: string;
}

interface EducationSectionProps {
  education?: Education[];
  onEducationChange?: (
    index: number,
    field: keyof Education,
    value: string,
  ) => void;
}

export default function EducationSection({
  education = [],
  onEducationChange,
}: EducationSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <GraduationCap className="text-blue-400" size={24} />

        <div>
          <h2 className="text-xl font-semibold text-white">Education</h2>

          <p className="text-slate-400 text-sm">
            Academic qualifications extracted from your resume.
          </p>
        </div>
      </div>

      {/* Empty */}
      {education.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-600 p-10 text-center">
          <GraduationCap size={40} className="mx-auto mb-4 text-slate-500" />

          <p className="text-slate-400">No education information found.</p>
        </div>
      )}

      {/* Cards */}
      <div className="space-y-5">
        {education.map((edu, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-700 bg-slate-900 p-6"
          >
            {/* Top */}
            <div className="flex justify-between items-start">
              <div>
                <EducationField
                  icon={<GraduationCap size={16} />}
                  label="Institution"
                  value={edu.institution}
                  onChange={(value) =>
                    onEducationChange?.(index, "institution", value)
                  }
                />
              </div>
              <div>
                <EducationField
                  icon={<Award size={16} />}
                  label="Degree"
                  value={edu.degree}
                  onChange={(value) =>
                    onEducationChange?.(index, "degree", value)
                  }
                />
              </div>

              {edu.cgpa && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2">
                  <EducationField
                    icon={<Award size={16} className="text-emerald-400" />}
                    label="CGPA"
                    value={edu.cgpa}
                    onChange={(value) =>
                      onEducationChange?.(index, "cgpa", value)
                    }
                  />
                </div>
              )}
            </div>

            {/* Bottom */}
            <div className="mt-6 flex flex-wrap gap-8 text-sm text-slate-400">
              {(edu.startDate || edu.endDate) && (
                <div className="flex items-center gap-2">
                  <EducationField
                    icon={<Calendar size={16} />}
                    label="Start Date"
                    value={edu.startDate}
                    onChange={(value) =>
                      onEducationChange?.(index, "startDate", value)
                    }
                  />
                  <EducationField
                    icon={<Calendar size={16} />}
                    label="End Date"
                    value={edu.endDate}
                    onChange={(value) =>
                      onEducationChange?.(index, "endDate", value)
                    }
                  />
                </div>
              )}

              { (
                <div className="flex items-center gap-2">
                  <EducationField
                    icon={<MapPin size={16} />}
                    label="location"
                    value={edu.location}
                    onChange={(value) =>
                      onEducationChange?.(index, "location", value)
                    }
                  />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface EducationFieldProps {
  icon: React.ReactNode;
  label: string;
  value?: string;
  onChange?: (value: string) => void;
}

function EducationField({ icon, label, value, onChange }: EducationFieldProps) {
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
