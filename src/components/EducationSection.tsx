import type { Education } from "@/types";

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-sans font-semibold text-text-primary mb-4">
        Education
      </h2>

      <div className="flex flex-col gap-4">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="bg-white rounded-2xl border border-gray-200 p-5"
          >
            <p className="text-base font-sans font-semibold text-text-primary">
              {edu.institution}
            </p>
            <p className="text-sm text-text-secondary">
              {edu.degree}, {edu.field}
            </p>
            <p className="text-xs text-text-tertiary mt-1">{edu.year}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
