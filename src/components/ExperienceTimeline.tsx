import { cn } from "@/lib/utils";
import type { Experience } from "@/types";
import { ArrowRight } from "@/components/icons";

interface ExperienceTimelineProps {
  experiences: Experience[];
  totalDuration?: string;
}

export function ExperienceTimeline({
  experiences,
  totalDuration,
}: ExperienceTimelineProps) {
  return (
    <section className="mt-8">
      <div className="flex items-center gap-2 mb-4">
        <h2 className="text-xl font-sans font-semibold text-text-primary">
          Experience
        </h2>
        {totalDuration && (
          <span className="text-xs bg-gray-100 text-text-tertiary rounded-full px-2 py-0.5">
            {totalDuration}
          </span>
        )}
      </div>

      <div className="border-l-2 border-gray-200 ml-2">
        {experiences.map((exp, i) => (
          <div
            key={exp.id}
            className={cn(
              "relative pl-6",
              i === experiences.length - 1 ? "pb-0" : "pb-6",
            )}
          >
            <span
              className={cn(
                "absolute left-[-9px] top-1 w-4 h-4 rounded-full border-2 border-white",
                exp.current ? "bg-brand" : "bg-gray-300",
              )}
            />

            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-sans font-semibold text-text-primary">
                  {exp.company}
                </span>
                {exp.current && (
                  <span className="inline-block w-2 h-2 rounded-full bg-brand" />
                )}
              </div>
              <p className="text-sm font-sans text-text-secondary">{exp.role}</p>
              <p className="text-xs text-text-tertiary mt-1">
                {exp.startDate} - {exp.current ? "Present" : exp.endDate} &bull;{" "}
                {exp.duration}
              </p>
              {exp.location && (
                <p className="text-xs text-text-tertiary">{exp.location}</p>
              )}
              {exp.description && (
                <p className="text-sm text-text-secondary mt-2">
                  {exp.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="text-brand text-sm font-semibold inline-flex items-center gap-1 hover:underline mt-4"
      >
        Show All
        <ArrowRight width={14} height={14} />
      </button>
    </section>
  );
}
