import { ArrowUp } from 'lucide-react';
import { footerQuickLinks, personalInfo, socialLinks } from '../../data';
import { useLenis } from '../../hooks/useLenis';
import { scrollToSection } from '../../utils/scrollTo';
import { Logo } from '../common/Logo';
import { SocialIconLink } from '../common/SocialIconLink';

interface FooterProps {
  onPlaceholderClick: (message: string) => void;
}

export function Footer({ onPlaceholderClick }: FooterProps) {
  const lenis = useLenis();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-obsidian">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('top', lenis);
              }}
              className="group inline-flex"
              aria-label="Back to top"
            >
              <Logo showText />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-secondary">
              {personalInfo.tagline}
            </p>
            <p className="mt-3 font-mono text-xs text-ink-muted">
              {personalInfo.education.institution}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4">
            <h3 className="mb-4 font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerQuickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href, lenis);
                    }}
                    className="text-sm text-ink-secondary transition-colors duration-200 hover:text-lime-electric"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to top */}
          <div className="flex flex-col md:col-span-3 md:items-end">
            <h3 className="mb-4 font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
              Connect
            </h3>
            <div className="flex flex-wrap gap-2 md:justify-end">
              {socialLinks.map((link) => (
                <SocialIconLink
                  key={link.id}
                  link={link}
                  onPlaceholderClick={onPlaceholderClick}
                  className="p-2.5"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('top', lenis)}
              className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-all duration-300 hover:border-lime-electric/50 hover:text-ink"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-lime-electric"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{personalInfo.footerCredit}</p>
          <p>
            &copy; {currentYear} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
