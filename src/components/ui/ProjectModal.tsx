import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { GitHubIcon } from '../common/BrandIcons';
import type { Project } from '../../types';
import { useLenis } from '../../hooks/useLenis';
import { Badge } from './Badge';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPlaceholderClick: (message: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onPlaceholderClick,
}: ProjectModalProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!project) return;

    lenis?.stop();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [project, onClose, lenis]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    isPlaceholder: boolean,
  ) => {
    if (isPlaceholder) {
      event.preventDefault();
      onPlaceholderClick(
        `${project?.title} ${label} link is a placeholder. Update it in src/data/projects.ts.`,
      );
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-line-strong bg-surface shadow-2xl"
          >
            {/* Header Image */}
            <div className="relative aspect-16/9 w-full overflow-hidden border-b border-line bg-obsidian">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-surface/90 via-transparent to-black/30" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-obsidian/80 text-ink transition-colors hover:border-lime-electric/50 hover:text-lime-electric"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {project.isImageIllustrative && (
                <span className="absolute bottom-3 left-4 rounded-full border border-line-strong bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-ink-muted uppercase">
                  Concept preview — replace in src/assets/
                </span>
              )}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                <span className="text-lime-electric">{project.index}</span>
                <span>/</span>
                <span className="uppercase tracking-[0.14em]">{project.category}</span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl font-semibold text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{project.subtitle}</p>

              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                {project.longDescription}
              </p>

              {/* Key Features */}
              <div className="mt-7">
                <h4 className="mb-3 font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
                  Core Capabilities
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-7">
                <h4 className="mb-3 font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <a
                  href={project.github.url}
                  target={project.github.isPlaceholder ? undefined : '_blank'}
                  rel={project.github.isPlaceholder ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleLinkClick(e, 'GitHub', project.github.isPlaceholder)
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-elevated px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/40"
                >
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{project.github.label ?? 'GitHub'}</span>
                </a>

                <a
                  href={project.liveDemo.url}
                  target={project.liveDemo.isPlaceholder ? undefined : '_blank'}
                  rel={project.liveDemo.isPlaceholder ? undefined : 'noopener noreferrer'}
                  onClick={(e) =>
                    handleLinkClick(e, 'Live Demo', project.liveDemo.isPlaceholder)
                  }
                  className="group inline-flex items-center gap-2 rounded-full bg-lime-electric px-5 py-2.5 text-sm font-medium text-obsidian transition-colors hover:bg-[#d2ff4f]"
                >
                  <span>{project.liveDemo.label ?? 'Live Demo'}</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
