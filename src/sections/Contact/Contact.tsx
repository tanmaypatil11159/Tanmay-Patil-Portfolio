import { useEffect, useRef, useState, type ComponentType, type FormEvent, type SVGProps } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Mail,
  Send,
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

const CONTACT_ICON_MAP: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: Code2,
  email: Mail,
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function Contact({ onPlaceholderClick }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const isFormspreeConfigured = Boolean(personalInfo.formspreeEndpoint.trim());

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
    }

    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onPlaceholderClick(`Copy manually: ${personalInfo.email}`);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isFormspreeConfigured) {
      setStatus('error');
      setErrorMessage(
        'Form submission is not configured yet. Set VITE_FORMSPREE_ENDPOINT in your .env file to enable live submissions, or reach out directly via email.',
      );
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(personalInfo.formspreeEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMessage(
        'Unable to send your message right now. Please try again or email directly.',
      );
    }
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
            {/* Email Highlight Card */}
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
                      <Check className="h-3.5 w-3.5 text-lime-electric" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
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
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Social Links List */}
            <div data-stagger-item className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {socialLinks
                .filter((link) => link.id !== 'email')
                .map((link) => {
                  const Icon = CONTACT_ICON_MAP[link.id];
                  return (
                    <a
                      key={link.id}
                      href={link.url}
                      target={link.isPlaceholder ? undefined : '_blank'}
                      rel={link.isPlaceholder ? undefined : 'noopener noreferrer'}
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

          {/* Right: Contact Form (Formspree-backed, no fake submit) */}
          <div data-stagger-item className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
              noValidate={false}
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Send a Message
                </h3>
                <span className="font-mono text-[11px] text-ink-muted">
                  {isFormspreeConfigured ? 'Powered by Formspree' : 'Formspree not configured'}
                </span>
              </div>

              {!isFormspreeConfigured && (
                <div className="mb-6 flex items-start gap-3 rounded-xl border border-line-strong bg-obsidian p-4 text-xs leading-relaxed text-ink-secondary">
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric"
                    aria-hidden="true"
                  />
                  <p>
                    No fake submission flow is enabled. To activate this form, add{' '}
                    <code className="rounded bg-elevated px-1 py-0.5 font-mono text-[11px] text-lime-electric">
                      VITE_FORMSPREE_ENDPOINT
                    </code>{' '}
                    to your environment variables.
                  </p>
                </div>
              )}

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

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-lime-electric/30 bg-lime-electric/10 px-4 py-3 text-sm text-lime-electric"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Message sent successfully. Thanks for reaching out!</span>
                </div>
              )}

              {status === 'error' && errorMessage && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-lime-electric px-6 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-[#d2ff4f] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <Send
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
