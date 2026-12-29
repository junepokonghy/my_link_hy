import type { ProjectItem } from "@/data/profile";
import { ArrowUpRightIcon } from "./Icons";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      className="ph-card ph-card-link ph-focus group flex h-full flex-col p-5"
    >
      <div className="flex items-center justify-between gap-2 text-[12px] font-semibold text-mute uppercase">
        <span>{project.role}</span>
        <span className="font-mono font-medium">{project.year}</span>
      </div>

      <div className="mt-2.5 flex items-start justify-between gap-2">
        <h3 className="text-[17px] leading-[1.4] font-bold text-ink">
          {project.title}
        </h3>
        <ArrowUpRightIcon className="mt-0.5 h-4 w-4 shrink-0 text-mute transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
      </div>

      <p className="mt-2 flex-1 text-[14px] leading-[1.6] text-body">
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-xs bg-surface-soft px-2 py-0.5 font-mono text-[12px] font-medium text-ink"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-4 text-[13px] font-semibold text-link-teal">
        자세히 보기 →
      </div>
    </a>
  );
}
