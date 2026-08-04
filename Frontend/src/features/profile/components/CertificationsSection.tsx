import { Award, Calendar, ExternalLink, Building2 } from "lucide-react";

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url: string;
}

interface CertificationsSectionProps {
  certifications?: Certification[];

  onCertificationChange?: (
    index: number,
    field: keyof Certification,
    value: string
  ) => void;

  onAddCertification?: () => void;
}

export default function CertificationsSection({
  certifications = [],
  onCertificationChange,
  onAddCertification,
}: CertificationsSectionProps) {
  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800 p-8">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <Award size={24} className="text-yellow-400" />

        <div>
          <h2 className="text-xl font-semibold text-white">
            Certifications
          </h2>

          <p className="text-sm text-slate-400">
            Certifications extracted from your resume.
          </p>
        </div>
      </div>

      <button
        onClick={onAddCertification}
        className="mb-5 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        + Add Certification
      </button>

      {/* Empty */}
      {certifications.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-600 p-10 text-center">
          <Award
            size={40}
            className="mx-auto mb-4 text-slate-500"
          />

          <p className="text-slate-400">
            No certifications found.
          </p>
        </div>
      )}

      {/* Cards */}
      <div className="grid gap-6">
        {certifications.map((certification, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-700 bg-slate-900 p-6"
          >
            <CertificationField
              icon={<Award size={16} />}
              label="Certification Name"
              value={certification.name}
              onChange={(value) =>
                onCertificationChange?.(
                  index,
                  "name",
                  value
                )
              }
            />

            <div className="mt-4">
              <CertificationField
                icon={<Building2 size={16} />}
                label="Issuer"
                value={certification.issuer}
                onChange={(value) =>
                  onCertificationChange?.(
                    index,
                    "issuer",
                    value
                  )
                }
              />
            </div>

            <div className="mt-4">
              <CertificationField
                icon={<Calendar size={16} />}
                label="Date"
                value={certification.date}
                onChange={(value) =>
                  onCertificationChange?.(
                    index,
                    "date",
                    value
                  )
                }
              />
            </div>

            <div className="mt-4">
              <CertificationField
                icon={<ExternalLink size={16} />}
                label="Certificate URL"
                value={certification.url}
                onChange={(value) =>
                  onCertificationChange?.(
                    index,
                    "url",
                    value
                  )
                }
              />
            </div>

            {certification.url && (
              <div className="mt-4">
                <a
                  href={certification.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  Open Certificate
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

interface CertificationFieldProps {
  icon?: React.ReactNode;
  label?: string;
  value?: string;
  onChange?: (value: string) => void;
}

function CertificationField({
  icon,
  label,
  value,
  onChange,
}: CertificationFieldProps) {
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