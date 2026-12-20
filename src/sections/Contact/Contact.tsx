
import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type SVGProps,
} from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Mail,
  Send,
  Clock3,
  AlertCircle,
} from 'lucide-react';
import { gsap } from '../../animations/gsapConfig';
import { animateSectionStagger } from '../../animations/sectionAnimations';
import { GitHubIcon, LinkedInIcon } from '../../components/common/BrandIcons';
import { SectionHeader } from '../../components/common/SectionHeader';
import { personalInfo, socialLinks } from '../../data';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import type { SocialPlatform } from '../../types';

interface ContactProps {
  onPlaceholderClick: (message: string) => void;
}

const CONTACT_ICON_MAP: Record<
  SocialPlatform,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: Code2,
  email: Mail,
};

export function Contact({ onPlaceholderClick }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReduced) return;

    const ctx = gsap.context(() => {
      animateSectionStagger(el);
    }, el);

    return () => ctx.revert();
  }, [prefersReduced]);

  const handleCopyEmail = async () => {
    if (personalInfo.isEmailPlaceholder) {
      onPlaceholderClick(
        'Email is currently a placeholder. Update personalInfo.email in src/data/personal.ts.',
      );
      return;
    }

    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onPlaceholderClick(`Copy manually: ${personalInfo.email}`);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connection feature is not active yet.
    // Do not send or store form data.
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative border-t border-line py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <SectionHeader
          index="06"
          eyebrow="Contact"
          title="Let's Build Something Together."
          description="Have an interesting idea or opportunity? Let's connect."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">

          {/* Left: Direct Channels */}
          <div className="space-y-5 lg:col-span-5">

            {/* Email Card */}
            <div
              data-stagger-item
              className="rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong"
            >
              <p className="font-mono text-[11px] tracking-[0.16em] text-ink-muted uppercase">
                Direct Email
              </p>

              <p className="mt-3 break-all font-display text-xl font-medium text-ink">
                {personalInfo.email}
              </p>

              {personalInfo.isEmailPlaceholder && (
                <p className="mt-1.5 font-mono text-[11px] text-ink-muted">
                  Placeholder — update in src/data/personal.ts
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-elevated px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-lime-electric/50 hover:text-lime-electric"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-lime-electric" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Code2 className="h-3.5 w-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${personalInfo.email}`}
                  onClick={(e) => {
                    if (personalInfo.isEmailPlaceholder) {
                      e.preventDefault();
                      onPlaceholderClick(
                        'Email address is a placeholder. Update personalInfo.email in src/data/personal.ts.',
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-lime-electric px-4 py-2 text-xs font-semibold text-obsidian transition-colors hover:bg-[#d2ff4f]"
                >
                  <span>Open Mail App</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div
              data-stagger-item
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
            >
              {socialLinks
                .filter((link) => link.id !== 'email')
                .map((link) => {
                  const Icon = CONTACT_ICON_MAP[link.id];

                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target={link.isPlaceholder ? undefined : '_blank'}
                      rel={
                        link.isPlaceholder
                          ? undefined
                          : 'noopener noreferrer'
                      }
                      onClick={(e) => {
                        if (link.isPlaceholder) {
                          e.preventDefault();
                          onPlaceholderClick(
                            `${link.label} link is a placeholder. Update it in src/data/socialLinks.ts.`,
                          );
                        }
                      }}
                      className="group flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-4 transition-all duration-300 hover:border-line-strong hover:bg-elevated"
                    >
                      <span className="flex items-center gap-3.5">
                        <Icon
                          className="h-4.5 w-4.5 text-ink-muted transition-colors group-hover:text-lime-electric"
                          aria-hidden="true"
                        />

                        <span>
                          <span className="block text-sm font-medium text-ink">
                            {link.label}
                          </span>

                          <span className="block font-mono text-[11px] text-ink-muted">
                            {link.handle}
                          </span>
                        </span>
                      </span>

                      <ArrowUpRight
                        className="h-4 w-4 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-lime-electric"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div data-stagger-item className="lg:col-span-7">

            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >

              {/* Form Heading */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Send a Message
                </h3>

                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 font-mono text-[10px] tracking-wider text-amber-400 uppercase">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                  Coming Soon
                </span>
              </div>

              {/* Development Notice */}
              <div className="mb-6 flex items-start gap-3 rounded-xl border border-line-strong bg-obsidian p-4 text-xs leading-relaxed text-ink-secondary">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric"
                  aria-hidden="true"
                />

                <p>
                  The contact form connection is currently under
                  development and will be available soon. You can
                  fill in the fields, but messages cannot be submitted
                  at this time. Feel free to contact me directly via email.
                </p>
              </div>

              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                  >
                    Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-line bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-lime-electric/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-line bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-lime-electric/60 focus:outline-none"
                  />
                </div>

              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project, role, or idea..."
                  className="w-full resize-none rounded-xl border border-line bg-obsidian px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 transition-colors focus:border-lime-electric/60 focus:outline-none"
                />
              </div>

              {/* Bottom Section */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">

                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <Clock3 className="h-3.5 w-3.5 text-lime-electric" />
                  <span>Connection integration in progress</span>
                </div>

                <button
                  type="submit"
                  disabled
                  title="Contact form connection is coming soon"
                  className="group inline-flex cursor-not-allowed items-center gap-2 rounded-full bg-lime-electric/50 px-6 py-3 text-sm font-semibold text-obsidian/70 opacity-70"
                >
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5" />
                </button>

              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
