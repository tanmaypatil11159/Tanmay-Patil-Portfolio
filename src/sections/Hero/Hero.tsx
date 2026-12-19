import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { gsap } from '../../animations/gsapConfig';
import { animateHeroEntrance } from '../../animations/sectionAnimations';
import { MagneticButton } from '../../components/common/MagneticButton';
import { SocialIconLink } from '../../components/common/SocialIconLink';
import { personalInfo, socialLinks } from '../../data';
import { useLenis } from '../../hooks/useLenis';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { scrollToSection } from '../../utils/scrollTo';
import { HeroVisual } from './HeroVisual';

interface HeroProps {
  onResumeClick: () => void;
  onPlaceholderClick: (message: string) => void;
}

export function Hero({ onResumeClick, onPlaceholderClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      animateHeroEntrance(el);
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip pt-20 pb-0"
    >
      {/* Subtle architectural backdrop */}
      <div
        data-hero-parallax
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-vignette" />

      {/* Centered Full-Page Typographic Hero */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 py-14 text-center sm:px-8 lg:px-10">
        {/* Minimal Context Label */}
        <div
          data-hero-fade
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.18em] text-ink-secondary uppercase"
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-lime-electric animate-pulse-subtle"
            aria-hidden="true"
          />
          <span>{personalInfo.education.shortInstitution} · Computer Engineering</span>
        </div>

        {/* Full-Width Minimal Typing Introduction */}
        <HeroVisual />

        <p
          data-hero-fade
          className="mt-7 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
        >
          {personalInfo.heroDescription}
        </p>

        {/* Primary & Secondary CTAs */}
        <div
          data-hero-fade
          className="mt-10 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          <MagneticButton>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects', lenis);
              }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-lime-electric px-7 py-3.5 text-sm font-semibold text-obsidian transition-colors duration-300 hover:bg-[#d2ff4f]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </MagneticButton>

          <MagneticButton>
            <button
              type="button"
              onClick={onResumeClick}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-line-strong bg-surface/85 px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-ink/40 hover:bg-elevated"
            >
              <Download
                className="h-4 w-4 text-ink-secondary transition-colors duration-300 group-hover:text-lime-electric"
                aria-hidden="true"
              />
              <span>Download Resume</span>
            </button>
          </MagneticButton>
        </div>

        {/* Social Links */}
        <div
          data-hero-fade
          className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
        >
          {socialLinks.map((link) => (
            <SocialIconLink
              key={link.id}
              link={link}
              onPlaceholderClick={onPlaceholderClick}
              showLabel
              className="rounded-full px-3.5 py-2 text-xs"
            />
          ))}
        </div>
      </div>

      {/* Bottom Scroll Indicator + Identity Strip */}
      <div className="relative z-10 mt-auto">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-6 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => scrollToSection('#about', lenis)}
            className="group inline-flex cursor-pointer items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase transition-colors hover:text-ink"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-colors group-hover:border-lime-electric/50">
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-lime-electric"
                aria-hidden="true"
              />
            </span>
            <span>Scroll to explore</span>
          </button>

          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            {personalInfo.location}
          </span>
        </div>

        {/* Subtle Role Marquee Strip */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-line bg-surface/50 py-3.5"
        >
          <div className="flex w-max items-center gap-8 animate-marquee-slow whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-ink-muted uppercase">
            {[...personalInfo.roles, ...personalInfo.goals, ...personalInfo.roles, ...personalInfo.goals].map(
              (label, idx) => (
                <span key={`${label}-${idx}`} className="inline-flex items-center gap-8">
                  <span>{label}</span>
                  <span className="h-1 w-1 rounded-full bg-lime-electric/70" />
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
