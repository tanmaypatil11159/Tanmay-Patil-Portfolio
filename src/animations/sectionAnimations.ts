import { EASE_EDITORIAL, EASE_OUT_EXPO, gsap } from './gsapConfig';

/**
 * Staggered entrance animation for the hero section.
 * Uses gsap.context()-safe selectors scoped to the hero container.
 */
export function animateHeroEntrance(container: HTMLElement): void {
  const tl = gsap.timeline({ defaults: { ease: EASE_OUT_EXPO } });

  tl.fromTo(
    container.querySelectorAll('[data-hero-line]'),
    { yPercent: 110, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 1.05,
      stagger: 0.1,
      clearProps: 'transform',
    },
    0.05,
  )
    .fromTo(
      container.querySelectorAll('[data-hero-fade]'),
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.08,
        ease: EASE_EDITORIAL,
        clearProps: 'transform',
      },
      0.28,
    )
    .fromTo(
      container.querySelectorAll('[data-hero-visual]'),
      { scale: 0.96, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.1,
        ease: EASE_EDITORIAL,
        clearProps: 'transform',
      },
      0.2,
    );

  // Subtle scroll-linked parallax on the hero backdrop grid
  const backdrop = container.querySelector('[data-hero-parallax]');
  if (backdrop) {
    gsap.to(backdrop, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      },
    });
  }
}

/**
 * ScrollTrigger-based staggered reveal for elements marked with [data-stagger-item].
 */
export function animateSectionStagger(container: HTMLElement): void {
  const items = container.querySelectorAll('[data-stagger-item]');
  if (items.length === 0) return;

  gsap.fromTo(
    items,
    { y: 28, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.075,
      ease: EASE_EDITORIAL,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: container,
        start: 'top 88%',
        once: true,
      },
    },
  );
}

/**
 * Reveals an individual element when scrolled into view.
 */
export function animateRevealElement(
  element: HTMLElement,
  options?: { y?: number; delay?: number; duration?: number },
): void {
  const { y = 26, delay = 0, duration = 0.8 } = options ?? {};
  gsap.fromTo(
    element,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease: EASE_EDITORIAL,
      clearProps: 'transform',
      scrollTrigger: {
        trigger: element,
        start: 'top 90%',
        once: true,
      },
    },
  );
}
