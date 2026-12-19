import type { CSSProperties } from 'react';
import type { SkillItem } from '../../types';
import { cn } from '../../utils/cn';

interface SkillCardProps {
  skill: SkillItem;
}

/**
 * Uniform fixed-dimension white technology card (108px x 98px).
 * Pure-CSS hover & keyboard-focus interactions using cubic-bezier(0.22, 1, 0.36, 1):
 * - Card lift (-4px), shadow & border: 350ms
 * - Logo scale (1 -> 1.08): 350ms
 * - Logo monochrome (#333333) -> official brand color: 400ms
 * - Technology name remains unchanged.
 */
export function SkillCard({ skill }: SkillCardProps) {
  const Logo = skill.logo;
  const brandVarStyle = {
    '--brand-color': skill.color,
  } as CSSProperties;

  return (
    <div
      tabIndex={0}
      role="listitem"
      aria-label={skill.name}
      style={brandVarStyle}
      className={cn(
        'group/card box-border flex h-[98px] w-[108px] shrink-0 flex-col items-center justify-between rounded-[15px] border border-[#E5E7EB] bg-white p-[12px] text-center transform-gpu',
        'shadow-[0_1px_4px_rgba(0,0,0,0.08)]',
        'transition-[transform,box-shadow,border-color] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        'hover:-translate-y-[4px] hover:border-[#B8C0CC] hover:shadow-[0_12px_26px_rgba(0,0,0,0.28),0_2px_6px_rgba(0,0,0,0.12)]',
        'focus-visible:-translate-y-[4px] focus-visible:border-[#B8C0CC] focus-visible:shadow-[0_12px_26px_rgba(0,0,0,0.28),0_2px_6px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-electric',
        'motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0',
      )}
    >
      {/* Fixed Logo Area: 42px height, centered 36x36px logo */}
      <div className="relative flex h-[42px] w-full shrink-0 items-center justify-center">
        <div
          className={cn(
            'relative flex h-[36px] w-[36px] shrink-0 items-center justify-center transform-gpu',
            'transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            'group-hover/card:scale-[1.08] group-focus-visible/card:scale-[1.08]',
            'motion-reduce:transition-none motion-reduce:group-hover/card:scale-100 motion-reduce:group-focus-visible/card:scale-100',
          )}
        >
          {skill.logoBacking && (
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-[2px] rounded-[2px] opacity-0',
                'transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                'group-hover/card:opacity-100 group-focus-visible/card:opacity-100',
                'motion-reduce:transition-none',
              )}
              style={{ backgroundColor: skill.logoBacking }}
            />
          )}

          {skill.isMultiColor ? (
            <Logo className="h-[36px] w-[36px] object-contain" />
          ) : (
            <Logo
              className={cn(
                'relative h-[36px] w-[36px] object-contain text-[#333333]',
                'transition-[color,filter] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
                'group-hover/card:text-[var(--brand-color)] group-focus-visible/card:text-[var(--brand-color)]',
                skill.needsContrastShadow &&
                  'group-hover/card:[filter:drop-shadow(0_0_1px_rgba(17,17,17,0.85))] group-focus-visible/card:[filter:drop-shadow(0_0_1px_rgba(17,17,17,0.85))]',
                'motion-reduce:transition-none',
              )}
            />
          )}
        </div>
      </div>

      {/* Fixed Name Area: 28px height, centered 14px medium text (unchanged on hover) */}
      <div className="-mx-[6px] flex h-[28px] w-[calc(100%+12px)] shrink-0 items-center justify-center overflow-hidden">
        <span className="line-clamp-2 w-full text-center font-sans text-[14px] font-medium leading-[14px] tracking-[-0.015em] text-[#333333]">
          {skill.name}
        </span>
      </div>
    </div>
  );
}
