
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { navItems, personalInfo } from '../../data';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLenis } from '../../hooks/useLenis';
import { useScrollState } from '../../hooks/useScrollState';
import type { SectionId } from '../../types';
import { cn } from '../../utils/cn';
import { scrollToSection } from '../../utils/scrollTo';
import { Logo } from '../common/Logo';

const OBSERVED_SECTIONS: SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

const RESUME_URL = '/resume/Tanmay_Patil_Resume.pdf';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isScrolled } = useScrollState(36);
  const activeSection = useActiveSection(OBSERVED_SECTIONS);
  const lenis = useLenis();

  useEffect(() => {
    if (!mobileOpen) return;

    lenis?.stop();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [mobileOpen, lenis]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    scrollToSection(href, lenis);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          isScrolled
            ? 'border-b border-line bg-obsidian/88 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
        >
          {/* Brand Monogram */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group inline-flex items-center focus-visible:rounded-lg"
            aria-label={`${personalInfo.name} — Back to top`}
          >
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={cn(
                      'relative inline-flex items-center px-3.5 py-2 text-sm font-medium transition-colors duration-200',
                      isActive
                        ? 'text-ink'
                        : 'text-ink-muted hover:text-ink',
                    )}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}

                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute right-3.5 bottom-0.5 left-3.5 h-[1.5px] rounded-full bg-lime-electric"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={RESUME_URL}
              download="Tanmay_Patil_Resume.pdf"
              className="hidden cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface/80 px-4 py-2 text-xs font-medium text-ink transition-all duration-300 hover:border-lime-electric/60 hover:bg-elevated hover:text-lime-electric sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface/90 text-ink transition-colors hover:border-line-strong md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-obsidian/98 backdrop-blur-lg md:hidden"
            data-lenis-prevent
          >
            <div className="flex h-18 items-center justify-between border-b border-line px-5">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="group"
                aria-label="Go to top"
              >
                <Logo showText />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line bg-surface text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex h-[calc(100vh-4.5rem)] flex-col justify-between px-6 py-10">
              <nav aria-label="Mobile navigation">
                <ul className="space-y-2">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.id;

                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.04 * idx,
                          duration: 0.3,
                        }}
                      >
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.href)}
                          className={cn(
                            'flex items-center justify-between border-b border-line py-4 font-display text-2xl font-medium transition-colors',
                            isActive
                              ? 'text-lime-electric'
                              : 'text-ink hover:text-lime-electric',
                          )}
                        >
                          <span>{item.label}</span>

                          <span className="font-mono text-xs text-ink-muted">
                            0{idx + 1}
                          </span>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <div className="space-y-4">
                <a
                  href={RESUME_URL}
                  download="Tanmay_Patil_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-lime-electric px-6 py-3.5 text-sm font-medium text-obsidian transition-colors hover:bg-[#d2ff4f]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <p className="text-center font-mono text-xs text-ink-muted">
                  {personalInfo.education.shortInstitution} ·{' '}
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
