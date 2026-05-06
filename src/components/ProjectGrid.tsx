import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={project.linkUrl}
      className={cn(
        "group block bg-white rounded-2xl border border-gray-200 overflow-hidden",
        "hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
      )}
    >
      <div className="relative w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200">
        {project.tags && project.tags.length > 0 && (
          <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-white/80 backdrop-blur-sm rounded-full px-2 py-0.5 text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-base font-sans font-semibold text-text-primary leading-snug">
          {project.title}
        </h3>
        <p className="text-sm text-text-tertiary mt-1">
          {project.subtitle}
        </p>
        <p className="text-sm text-text-secondary mt-2 line-clamp-3">
          {project.description}
        </p>
      </div>
    </Link>
  );
}

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <Link
        href="#"
        className="inline-flex items-center gap-1 text-brand text-sm font-semibold mt-4 hover:underline"
      >
        Show All
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
