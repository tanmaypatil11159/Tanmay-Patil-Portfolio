import { useEffect, useRef } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { animateSectionStagger } from '../../animations/sectionAnimations';
import { SectionHeader } from '../../components/common/SectionHeader';
import { projects } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { Project } from '../../types';
import { ProjectCard } from './ProjectCard';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
  onPlaceholderClick: (message: string) => void;
}

export function Projects({
  onSelectProject,
  onPlaceholderClick,
}: ProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      animateSectionStagger(el);
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  const [primaryProject, ...secondaryProjects] = projects;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative border-t border-line py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          title="Things I've Built."
          description="Selected full-stack and AI-driven projects. Preview visuals are concept mockups until live screenshots and links are plugged in."
        />

        <div className="space-y-6">
          {primaryProject && (
            <ProjectCard
              project={primaryProject}
              featuredWide
              onViewDetails={onSelectProject}
              onPlaceholderClick={onPlaceholderClick}
            />
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {secondaryProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onViewDetails={onSelectProject}
                onPlaceholderClick={onPlaceholderClick}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
