import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface RotatingRoleProps {
  roles: string[];
  fullIdentity: string;
  intervalMs?: number;
}

const EASE_PREMIUM: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Displays one professional role at a time with a smooth masked vertical slide + opacity
 * transition cycling infinitely. Reserves fixed height & min-width to prevent layout shifts.
 */
export function RotatingRole({
  roles,
  fullIdentity,
  intervalMs = 2500,
}: RotatingRoleProps) {
  const prefersReduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced || roles.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % roles.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [prefersReduced, roles.length, intervalMs]);

  const currentRole = roles[activeIndex] ?? roles[0] ?? '';

  if (prefersReduced) {
    return (
      <p className="mt-6 font-mono text-xs font-medium tracking-[0.06em] text-lime-electric sm:text-[13px]">
        {fullIdentity}
      </p>
    );
  }

  return (
    <div
      data-hero-fade
      className="mt-6 flex h-[1.8em] items-center font-mono text-sm font-medium tracking-[0.05em] text-lime-electric sm:text-[15px]"
    >
      {/* Full static identity for assistive technologies */}
      <span className="sr-only">{fullIdentity}</span>

      {/* Fixed-height masked viewport preventing any horizontal or vertical layout shift */}
      <span
        aria-hidden="true"
        className="relative inline-flex h-full min-w-[22ch] items-center overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentRole}
            initial={{ y: '85%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '-85%', opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE_PREMIUM }}
            className="inline-block whitespace-nowrap will-change-transform"
          >
            {currentRole}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
