import type { SkillCategory as SkillCategoryType } from '../../types';
import { SkillCard } from './SkillCard';

interface SkillCategoryProps {
  category: SkillCategoryType;
}

/**
 * Reusable numbered category column with title, description, horizontal divider,
 * and uniform equal-dimension CSS Grid of SkillCards (3 per row where space permits).
 */
export function SkillCategory({ category }: SkillCategoryProps) {
  return (
    <div data-stagger-item className="flex min-w-0 flex-col">
      {/* Category Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-medium tracking-[0.16em] text-lime-electric">
              {category.index}
            </span>
            <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
              {category.title}
            </h3>
          </div>
          <p className="mt-1.5 min-h-[2.6em] text-[13px] leading-relaxed text-ink-secondary">
            {category.description}
          </p>
        </div>

        <span className="mt-1 shrink-0 font-mono text-[11px] tracking-[0.1em] text-ink-muted uppercase">
          {category.skills.length}
        </span>
      </div>

      {/* Horizontal Divider */}
      <div
        aria-hidden="true"
        className="mt-3.5 mb-5 h-px w-full bg-linear-to-r from-line-strong via-line to-transparent"
      />

      {/* Uniform Fixed-Size Card Grid: up to 3 exact 108x98px cards per row, 2 on narrow mobile */}
      <div
        role="list"
        aria-label={`${category.title} technologies`}
        className="grid max-w-[348px] grid-cols-[repeat(auto-fill,108px)] justify-start gap-3"
      >
        {category.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  );
}
