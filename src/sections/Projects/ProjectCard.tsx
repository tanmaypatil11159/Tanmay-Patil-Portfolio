import { ArrowUpRight, Eye } from 'lucide-react';
import { GitHubIcon } from '../../components/common/BrandIcons';
import { Badge } from '../../components/ui/Badge';
import type { Project } from '../../types';
import { cn } from '../../utils/cn';

interface ProjectCardProps {
  project: Project;
  featuredWide?: boolean;
  onViewDetails: (project: Project) => void;
  onPlaceholderClick: (message: string) => void;
}

export function ProjectCard({
  project,
  featuredWide = false,
  onViewDetails,
  onPlaceholderClick,
}: ProjectCardProps) {
  const handleExternalClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    isPlaceholder: boolean,
  ) => {
    if (isPlaceholder) {
      event.preventDefault();
      onPlaceholderClick(
        `${project.title} ${label} link is a placeholder. Update it in src/data/projects.ts.`,
      );
    }
  };

  return (
    <article
      data-stagger-item
      className={cn(
        'group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-500 hover:border-line-strong',
        featuredWide && 'lg:grid lg:grid-cols-12 lg:items-stretch',
      )}
    >
      {/* Image Container */}
      <button
        type="button"
        onClick={() => onViewDetails(project)}
        aria-label={`View details for ${project.title}`}
        className={cn(
          'relative block cursor-pointer overflow-hidden bg-obsidian text-left',
          featuredWide
            ? 'aspect-16/10 lg:col-span-7 lg:aspect-auto lg:min-h-[360px] lg:border-r lg:border-line'
            : 'aspect-16/10 border-b border-line',
        )}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-obsidian/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

        {/* Corner Index */}
        <span className="absolute top-4 left-4 rounded-full border border-line-strong bg-obsidian/85 px-3 py-1 font-mono text-[11px] text-lime-electric backdrop-blur-xs">
          {project.index}
        </span>

        {/* Hover Reveal Pill */}
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/90 px-3.5 py-1.5 font-mono text-[11px] text-ink opacity-0 translate-y-1.5 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Eye className="h-3.5 w-3.5 text-lime-electric" aria-hidden="true" />
          <span>View Details</span>
        </span>
      </button>

      {/* Content Container */}
      <div
        className={cn(
          'flex flex-1 flex-col justify-between p-6 sm:p-8',
          featuredWide && 'lg:col-span-5 lg:p-9',
        )}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
            <span>{project.category}</span>
            {project.isImageIllustrative && (
              <span className="text-[10px] text-ink-muted/80">Concept visual</span>
            )}
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-lime-electric sm:text-[1.65rem]">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-ink-muted">
            {project.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-line pt-5">
          <a
            href={project.github.url}
            target={project.github.isPlaceholder ? undefined : '_blank'}
            rel={project.github.isPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={(e) =>
              handleExternalClick(e, 'GitHub', project.github.isPlaceholder)
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-elevated/80 px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink/40"
          >
            <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          <a
            href={project.liveDemo.url}
            target={project.liveDemo.isPlaceholder ? undefined : '_blank'}
            rel={project.liveDemo.isPlaceholder ? undefined : 'noopener noreferrer'}
            onClick={(e) =>
              handleExternalClick(e, 'Live Demo', project.liveDemo.isPlaceholder)
            }
            className="group/btn inline-flex items-center gap-1.5 rounded-full bg-lime-electric px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-[#d2ff4f]"
          >
            <span>Live Demo</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="ml-auto inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-ink-secondary transition-colors hover:text-lime-electric"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
