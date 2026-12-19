import { useEffect, useRef } from 'react';
import { Briefcase, Calendar, MapPin, Users } from 'lucide-react';
import { gsap } from '../../animations/gsapConfig';
import { animateSectionStagger } from '../../animations/sectionAnimations';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Badge } from '../../components/ui/Badge';
import { experiences } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function Experience() {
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

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-line py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Timeline"
          title="Experience & Leadership"
          description="Industry exposure and technical leadership roles. Unverified internship details remain clearly marked as editable placeholders."
        />

        {/* Vertical Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-line md:left-6"
          />

          <div className="space-y-10">
            {experiences.map((item) => {
              const Icon = item.type === 'Internship' ? Briefcase : Users;
              return (
                <div
                  key={item.id}
                  data-stagger-item
                  className="relative pl-12 md:pl-18"
                >
                  {/* Node Marker */}
                  <div
                    aria-hidden="true"
                    className="absolute top-1.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-line-strong bg-obsidian text-lime-electric md:left-2"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </div>

                  {/* Card */}
                  <article className="rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong sm:p-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs text-lime-electric">
                            {item.index}
                          </span>
                          <Badge variant={item.type === 'Leadership' ? 'accent' : 'muted'}>
                            {item.type}
                          </Badge>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                          {item.organization}
                        </h3>
                        <p className="mt-0.5 text-base font-medium text-ink-secondary">
                          {item.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 font-mono text-[11px] text-ink-muted sm:flex-col sm:items-end sm:gap-1.5">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                          <span>{item.period}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                          <span>{item.location}</span>
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {item.contributions.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-electric/80"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                      {item.technologies.map((tech) => (
                        <Badge key={tech} variant={item.isPeriodPlaceholder ? 'muted' : 'default'}>
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {item.verificationNote && (
                      <p className="mt-4 font-mono text-[11px] text-ink-muted">
                        * {item.verificationNote}
                      </p>
                    )}
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
