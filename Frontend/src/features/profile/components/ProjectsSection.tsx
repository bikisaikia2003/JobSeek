import { FolderGit2, ExternalLink, Calendar, Wrench } from "lucide-react";

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate: string;
  url: string;
}

interface ProjectsSectionProps {
  projects?: Project[];
  onProjectChange?: (
    index: number,
    field: keyof Project,
    value: string,
  ) => void;
  onTechnologyChange?: (
    projectIndex: number,
    techIndex: number,
    value: string,
  ) => void;

  onAddProject?: () => void;
  onAddTechnology?: (projectIndex: number) => void;
}

export default function ProjectsSection({
  projects = [],
  onProjectChange,
  onTechnologyChange,
  onAddTechnology,
  onAddProject,
}: ProjectsSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <FolderGit2 size={24} className="text-blue-400" />

        <div>
          <h2 className="text-xl font-semibold text-white">Projects</h2>

          <p className="text-sm text-slate-400">
            Personal and professional projects extracted from your resume.
          </p>
        </div>
      </div>

      <button
        onClick={onAddProject}
        className="mb-5 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        + Add Project
      </button>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-600 p-10 text-center">
          <FolderGit2 size={40} className="mx-auto mb-4 text-slate-500" />

          <p className="text-slate-400">No projects found.</p>
        </div>
      )}

      {/* Projects */}
      <div className="grid gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition-all hover:border-blue-500 hover:shadow-lg"
          >
            {/* Top */}
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  <ProjectField
                    label="Title"
                    value={project.title}
                    onChange={(value) =>
                      onProjectChange?.(index, "title", value)
                    }
                  />
                </h3>

                <p className="mt-3 leading-7 text-slate-300">
                  <ProjectField
                    label="Description"
                    value={project.description}
                    onChange={(value) =>
                      onProjectChange?.(index, "description", value)
                    }
                  />
                </p>
              </div>

              {(
                <ProjectField
                  label="Project URL"
                  value={project.url}
                  onChange={(value) => onProjectChange?.(index, "url", value)}
                />
              )}
            </div>

            {/* Dates */}
            {(project.startDate || project.endDate) && (
              <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                <ProjectField
                  label="Start Date"
                  value={project.startDate}
                  onChange={(value) =>
                    onProjectChange?.(index, "startDate", value)
                  }
                />

                <ProjectField
                  label="End Date"
                  value={project.endDate}
                  onChange={(value) =>
                    onProjectChange?.(index, "endDate", value)
                  }
                />
              </div>
            )}

            {/* Technologies */}
            {(
              <div className="mt-6">
                <div className="mb-3 flex items-center gap-2">
                  <Wrench size={16} className="text-emerald-400" />

                  <h4 className="text-sm font-medium text-white">
                    Technologies
                  </h4>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.technologies.map((tech, techIndex) => (
                    <ProjectField
                      key={techIndex}
                      label={`Technology ${techIndex + 1}`}
                      value={tech}
                      onChange={(value) =>
                        onTechnologyChange?.(index, techIndex, value)
                      }
                    />
                  ))}

                  <button
                    onClick={() => onAddTechnology?.(index)}
                    className="mt-3 rounded-lg bg-slate-700 px-3 py-2 text-white hover:bg-slate-600"
                  >
                    + Add Technology
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

interface ProjectFieldProps {
  icon?: React.ReactNode;
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
}

function ProjectField({ icon, label, value, onChange }: ProjectFieldProps) {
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
