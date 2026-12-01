import { Link } from "@tanstack/react-router";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  index,
  className = "",
}: {
  project: Project;
  index: number;
  className?: string;
}) {
  const tall = project.coverOrientation === "portrait";
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      preload="viewport"
      className={`group block fade-up ${className}`}
      style={{ animationDelay: `${Math.min(index * 30, 90)}ms` }}
    >
      <div className={`overflow-hidden bg-muted ${tall ? "aspect-[4/5]" : "aspect-[3/2]"}`}>
        <img
          src={project.cover}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t pt-3">
        <h3 className="text-2xl md:text-3xl">{project.title}</h3>
        <span className="eyebrow shrink-0">
          {project.category} · {project.year}
        </span>
      </div>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{project.summary}</p>
    </Link>
  );
}
