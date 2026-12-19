import { useEffect, useRef } from 'react';
import {
  Code2,
  GraduationCap,
  Sparkles,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { gsap } from '../../animations/gsapConfig';
import { animateSectionStagger } from '../../animations/sectionAnimations';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Badge } from '../../components/ui/Badge';
import { achievements } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { AchievementItem } from '../../types';

const ACHIEVEMENT_ICONS: Record<AchievementItem['iconKey'], LucideIcon> = {
  trophy: Trophy,
  code: Code2,
  graduation: GraduationCap,
  users: Users,
  sparkles: Sparkles,
};

export function Achievements() {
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
      id="achievements"
      ref={sectionRef}
      className="relative border-t border-line py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="Highlights"
          title="Milestones & Achievements"
          description="Structured sections ready for verified ratings, academic honors, and hackathon results — no invented scores or rankings."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {achievements.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.iconKey];
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <div
                key={item.id}
                data-stagger-item
                className={`group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong ${spanClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-elevated text-lime-electric transition-colors duration-300 group-hover:border-lime-electric/35">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>

                    <Badge variant={item.isPlaceholder ? 'muted' : 'accent'}>
                      {item.isPlaceholder ? 'Editable' : 'Verified'}
                    </Badge>
                  </div>

                  <p className="mt-5 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-6 border-t border-line pt-4 font-mono text-xs text-ink-muted">
                  {item.isPlaceholder ? (
                    <span>{item.placeholderValue}</span>
                  ) : (
                    <span className="text-lime-electric">{item.placeholderValue}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
