import { useEffect, useRef } from 'react';
import { GraduationCap, MapPin, Target } from 'lucide-react';
import { gsap } from '../../animations/gsapConfig';
import { animateSectionStagger } from '../../animations/sectionAnimations';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Badge } from '../../components/ui/Badge';
import { personalInfo } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export function About() {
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
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow="About"
          title={personalInfo.aboutHeading}
          description="Focused on building practical, well-engineered software with strong fundamentals and thoughtful user experience."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Personal Introduction */}
          <div className="space-y-5 lg:col-span-7">
            {personalInfo.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                data-stagger-item
                className={
                  index === 0
                    ? 'text-lg leading-relaxed text-ink sm:text-xl'
                    : 'text-base leading-relaxed text-ink-secondary'
                }
              >
                {paragraph}
              </p>
            ))}

            <div data-stagger-item className="pt-4">
              <p className="mb-3 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
                Core Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {personalInfo.goals.map((goal) => (
                  <Badge key={goal} variant="default">
                    {goal}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Professional Highlights */}
          <div className="space-y-5 lg:col-span-5">
            {/* Education Card */}
            <div
              data-stagger-item
              className="rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-lime-electric/25 bg-lime-electric/10 text-lime-electric">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <Badge variant="muted">Education</Badge>
              </div>

              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {personalInfo.education.degree}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {personalInfo.education.institution}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-4 font-mono text-[11px] text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-lime-electric" aria-hidden="true" />
                  <span>{personalInfo.education.location}</span>
                </span>
              </div>
            </div>

            {/* Highlights Grid */}
            <div
              data-stagger-item
              className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2"
            >
              {personalInfo.aboutHighlights.map((item) => (
                <div
                  key={item.label}
                  className="bg-surface p-5 transition-colors duration-300 hover:bg-elevated"
                >
                  <p className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-sm font-medium text-ink">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Aspiring Role Callout */}
            <div
              data-stagger-item
              className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface/60 px-5 py-4"
            >
              <Target
                className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric"
                aria-hidden="true"
              />
              <p className="text-sm leading-relaxed text-ink-secondary">
                Aspiring Software Development Engineer interested in scalable
                systems, full-stack products, and AI-assisted workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
