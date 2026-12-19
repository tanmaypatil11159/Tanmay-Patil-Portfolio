import type Lenis from 'lenis';

/**
 * Smoothly scrolls to a section ID or top of page using Lenis when available,
 * falling back to native smooth scrolling for reduced-motion or uninitialized states.
 */
export function scrollToSection(
  targetId: string,
  lenis?: Lenis | null,
  offset = -72,
): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (targetId === 'top' || targetId === '#top') {
    if (lenis && !prefersReduced) {
      lenis.scrollTo(0, { duration: 1.05 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
    return;
  }

  const normalizedId = targetId.replace(/^#/, '');
  const element = document.getElementById(normalizedId);
  if (!element) return;

  if (lenis && !prefersReduced) {
    lenis.scrollTo(element, { offset, duration: 1.1 });
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReduced ? 'auto' : 'smooth' });
  }
}
