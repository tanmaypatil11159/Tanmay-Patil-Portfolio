import { useEffect, useState } from 'react';
import { gsap } from '../../animations/gsapConfig';
import { personalInfo } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const TYPING_SPEED_PER_CHAR = 0.068;
const DELETING_SPEED_PER_CHAR = 0.036;
const HOLD_AFTER_TYPE_SEC = 1.65;
const HOLD_AFTER_DELETE_SEC = 0.28;

/**
 * Minimal full-width typographic developer introduction — pure text and a blinking cursor.
 * No cards, boxes, terminal windows, borders, backgrounds, or decorative chrome.
 *
 * Customize the rotating phrases via `personalInfo.introRoles` in `src/data/personal.ts`.
 */
export function HeroVisual() {
  const prefersReduced = usePrefersReducedMotion();
  const roles = personalInfo.introRoles;
  const [displayedText, setDisplayedText] = useState<string>(() =>
    prefersReduced ? (roles[0] ?? '') : '',
  );

  useEffect(() => {
    if (prefersReduced || roles.length === 0) {
      setDisplayedText(roles[0] ?? '');
      return;
    }

    let roleIndex = 0;
    let activeTween: gsap.core.Timeline | null = null;
    let isCancelled = false;

    const runCycle = () => {
      if (isCancelled) return;
      const phrase = roles[roleIndex] ?? '';
      const proxy = { count: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          roleIndex = (roleIndex + 1) % roles.length;
          runCycle();
        },
      });

      activeTween = tl;

      tl.to(proxy, {
        count: phrase.length,
        duration: Math.max(0.4, phrase.length * TYPING_SPEED_PER_CHAR),
        ease: 'none',
        onUpdate: () => {
          setDisplayedText(phrase.slice(0, Math.round(proxy.count)));
        },
      })
        .to({}, { duration: HOLD_AFTER_TYPE_SEC })
        .to(proxy, {
          count: 0,
          duration: Math.max(0.25, phrase.length * DELETING_SPEED_PER_CHAR),
          ease: 'none',
          onUpdate: () => {
            setDisplayedText(phrase.slice(0, Math.round(proxy.count)));
          },
        })
        .to({}, { duration: HOLD_AFTER_DELETE_SEC });
    };

    runCycle();

    return () => {
      isCancelled = true;
      activeTween?.kill();
    };
  }, [prefersReduced, roles]);

  return (
    <div data-hero-visual className="flex flex-col items-center text-center">
      {/* Primary Hero Headline (static off-white typography) */}
      <h1 className="font-display text-[clamp(2.5rem,7.2vw,5.75rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">
        Hi, I&apos;m {personalInfo.name}.
      </h1>

      {/* Screen-reader friendly static summary */}
      <span className="sr-only">{roles.join(', ')}</span>

      {/* Animated typing phrase + minimal blinking cursor (fixed min-height prevents layout shift) */}
      <p
        aria-hidden="true"
        className="mt-3 flex min-h-[1.3em] items-center justify-center font-display text-[clamp(1.65rem,4.6vw,3.5rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-[#B6F542]"
      >
        <span>{displayedText}</span>
        <span
          className="ml-1.5 inline-block h-[0.9em] w-[3.5px] bg-[#B6F542] animate-cursor-blink"
          aria-hidden="true"
        />
      </p>
    </div>
  );
}
