
import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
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
  onPlaceholderClick: (message: string) => void;
}

export function Hero({ onPlaceholderClick }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const glowOneRef = useRef<HTMLDivElement>(null);
  const glowTwoRef = useRef<HTMLDivElement>(null);

  const prefersReduced = usePrefersReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    const spotlight = spotlightRef.current;
    const glowOne = glowOneRef.current;
    const glowTwo = glowTwoRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        animateHeroEntrance(section);
      }
    }, section);

    if (prefersReduced || !grid || !spotlight || !glowOne || !glowTwo) {
      return () => ctx.revert();
    }

    // Smooth grid movement
    const moveGridX = gsap.quickTo(grid, 'x', {
      duration: 0.8,
      ease: 'power3.out',
    });

    const moveGridY = gsap.quickTo(grid, 'y', {
      duration: 0.8,
      ease: 'power3.out',
    });

    const moveGlowOneX = gsap.quickTo(glowOne, 'x', {
      duration: 1.2,
      ease: 'power3.out',
    });

    const moveGlowOneY = gsap.quickTo(glowOne, 'y', {
      duration: 1.2,
      ease: 'power3.out',
    });

    const moveGlowTwoX = gsap.quickTo(glowTwo, 'x', {
      duration: 1.5,
      ease: 'power3.out',
    });

    const moveGlowTwoY = gsap.quickTo(glowTwo, 'y', {
      duration: 1.5,
      ease: 'power3.out',
    });

    // Animate grid background
    gsap.to(grid, {
      backgroundPosition:
        '45px 45px, 45px 45px, 90px 90px, 90px 90px',
      duration: 16,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Ambient glow animation
    gsap.to(glowOne, {
      scale: 1.2,
      opacity: 0.65,
      duration: 5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    gsap.to(glowTwo, {
      scale: 1.25,
      opacity: 0.55,
      duration: 7,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Mouse interaction
    const handlePointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const normalizedX = (x - rect.width / 2) / (rect.width / 2);
      const normalizedY = (y - rect.height / 2) / (rect.height / 2);

      moveGridX(-normalizedX * 14);
      moveGridY(-normalizedY * 14);

      moveGlowOneX(normalizedX * 55);
      moveGlowOneY(normalizedY * 45);

      moveGlowTwoX(-normalizedX * 45);
      moveGlowTwoY(-normalizedY * 35);

      gsap.to(spotlight, {
        x,
        y,
        opacity: 1,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    };

    const handlePointerLeave = () => {
      moveGridX(0);
      moveGridY(0);

      moveGlowOneX(0);
      moveGlowOneY(0);
      moveGlowTwoX(0);
      moveGlowTwoY(0);

      gsap.to(spotlight, {
        opacity: 0,
        duration: 0.5,
      });
    };

    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('pointerleave', handlePointerLeave);
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden pt-20 pb-0"
    >
      {/* INTERACTIVE BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* HORIZONTAL + VERTICAL GRID LINES */}
        <div
          ref={gridRef}
          className="absolute -inset-20 opacity-100"
          style={{
            backgroundImage: `
              linear-gradient(
                to bottom,
                rgba(190, 255, 70, 0.30) 1px,
                transparent 1px
              ),
              linear-gradient(
                to right,
                rgba(0, 220, 255, 0.25) 1px,
                transparent 1px
              ),
              linear-gradient(
                to bottom,
                rgba(140, 80, 255, 0.13) 1px,
                transparent 1px
              ),
              linear-gradient(
                to right,
                rgba(140, 80, 255, 0.13) 1px,
                transparent 1px
              )
            `,
            backgroundSize: `
              45px 45px,
              45px 45px,
              225px 225px,
              225px 225px
            `,
            backgroundPosition: '0 0',
          }}
        />

        {/* LIME GLOW */}
        <div
          ref={glowOneRef}
          className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-lime-electric/10 blur-[120px]"
        />

        {/* CYAN GLOW */}
        <div
          ref={glowTwoRef}
          className="absolute -right-40 bottom-10 h-[450px] w-[450px] rounded-full bg-cyan-400/10 blur-[130px]"
        />

        {/* CURSOR FOLLOWING SPOTLIGHT */}
        <div
          ref={spotlightRef}
          className="absolute left-0 top-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
          style={{
            background:
              'radial-gradient(circle, rgba(190,255,70,0.16) 0%, rgba(0,220,255,0.10) 28%, rgba(140,80,255,0.08) 48%, transparent 70%)',
          }}
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-obsidian/10 to-obsidian/75" />
      </div>

      {/* VIGNETTE */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hero-vignette"
      />

      {/* MAIN HERO CONTENT */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-5 py-14 text-center sm:px-8 lg:px-10">
        <HeroVisual />

        <p
          data-hero-fade
          className="mt-7 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg"
        >
          {personalInfo.heroDescription}
        </p>

        {/* CTA BUTTONS */}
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
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href="/resume/Tanmay_Patil_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-line-strong bg-surface/85 px-6 py-3.5 text-sm font-medium text-ink transition-all duration-300 hover:border-ink/40 hover:bg-elevated"
              aria-label="View resume in a new tab"
            >
              <span>View Resume</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </MagneticButton>
        </div>

        {/* SOCIAL LINKS */}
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

      {/* BOTTOM SECTION */}
      <div className="relative z-10 mt-auto">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-6 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => scrollToSection('#about', lenis)}
            className="group inline-flex cursor-pointer items-center gap-2.5 font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase transition-colors hover:text-ink"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line transition-colors group-hover:border-lime-electric/50">
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-lime-electric" />
            </span>
            <span>Scroll to explore</span>
          </button>

          <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
            {personalInfo.location}
          </span>
        </div>

        {/* ROLE MARQUEE */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-line bg-surface/50 py-3.5"
        >
          <div className="flex w-max animate-marquee-slow items-center gap-8 whitespace-nowrap font-mono text-[11px] tracking-[0.2em] text-ink-muted uppercase">
            {[
              ...personalInfo.roles,
              ...personalInfo.goals,
              ...personalInfo.roles,
              ...personalInfo.goals,
            ].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-8"
              >
                <span>{label}</span>
                <span className="h-1 w-1 rounded-full bg-lime-electric/70" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
