import { Code2, Sparkles } from "lucide-react";

export interface SkillCategory {
  name: string;
  level: string;
  keywords: string[];
}

interface SkillsSectionProps {
  skills?: SkillCategory[];

  onSkillCategoryChange?: (index: number, value: string) => void;

  onSkillKeywordChange?: (
    categoryIndex: number,
    keywordIndex: number,
    value: string,
  ) => void;

  onAddSkillCategory?: () => void;

  onAddKeyword?: (categoryIndex: number) => void;
}

function formatCategory(name: string) {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function SkillsSection({
  skills = [],
  onSkillCategoryChange,
  onSkillKeywordChange,
  onAddSkillCategory,
  onAddKeyword,
}: SkillsSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <Code2 size={24} className="text-blue-400" />

        <div>
          <h2 className="text-xl font-semibold text-white">Skills</h2>

          <p className="text-sm text-slate-400">
            Technical skills extracted from your resume.
          </p>
        </div>
      </div>

      <button
        onClick={onAddSkillCategory}
        className="mb-5 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        + Add Skill Category
      </button>

      {/* Empty State */}
      {skills.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-600 p-10 text-center">
          <Code2 size={40} className="mx-auto mb-4 text-slate-500" />

          <p className="text-slate-400">No skills found.</p>
        </div>
      )}

      {/* Skill Categories */}
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((category, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-700 bg-slate-900 p-6 transition hover:border-blue-500"
          >
            {/* Category */}
            <div className="mb-5 flex items-center justify-between">
              <SkillField
                label="Category"
                value={category.name}
                onChange={(value) => onSkillCategoryChange?.(index, value)}
              />
              {category.level && (
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                  {category.level}
                </span>
              )}
            </div>

            {/* Skills */}
            <div className="space-y-1">
              {category.keywords.map((keyword, keywordIndex) => (
                <SkillField
                  key={keywordIndex}
                  icon={<Sparkles size={16} />}
                  label={`Skill ${keywordIndex + 1}`}
                  value={keyword}
                  onChange={(value) =>
                    onSkillKeywordChange?.(index, keywordIndex, value)
                  }
                />
              ))}

              <button
                type="button"
                onClick={() => onAddKeyword?.(index)}
                className="rounded-lg bg-slate-700 px-3 py-2 text-white hover:bg-slate-600"
              >
                + Add Skill
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

interface SkillFieldProps {
  icon?: React.ReactNode;
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
}

function SkillField({ icon, label, value, onChange }: SkillFieldProps) {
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
