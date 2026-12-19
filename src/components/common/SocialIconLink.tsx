import type { ComponentType, SVGProps } from 'react';
import { Code2, Mail } from 'lucide-react';
import type { SocialLink, SocialPlatform } from '../../types';
import { cn } from '../../utils/cn';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const ICON_MAP: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: Code2,
  email: Mail,
};

interface SocialIconLinkProps {
  link: SocialLink;
  onPlaceholderClick: (message: string) => void;
  showLabel?: boolean;
  className?: string;
}

export function SocialIconLink({
  link,
  onPlaceholderClick,
  showLabel = false,
  className,
}: SocialIconLinkProps) {
  const Icon = ICON_MAP[link.id];
  const isExternal = link.id !== 'email';

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (link.isPlaceholder) {
      event.preventDefault();
      onPlaceholderClick(
        `${link.label} link is a placeholder. Update it in src/data/socialLinks.ts.`,
      );
    }
  };

  return (
    <a
      href={link.url}
      target={isExternal && !link.isPlaceholder ? '_blank' : undefined}
      rel={isExternal && !link.isPlaceholder ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      aria-label={`${link.label}${link.isPlaceholder ? ' (placeholder URL)' : ''}`}
      title={link.isPlaceholder ? `${link.label} — placeholder (update in src/data/socialLinks.ts)` : link.label}
      className={cn(
        'group inline-flex items-center gap-2 rounded-lg border border-line bg-surface/70 px-3 py-2.5 text-sm text-ink-secondary transition-all duration-300 hover:border-line-strong hover:bg-elevated hover:text-ink',
        className,
      )}
    >
      <Icon
        className="h-4 w-4 transition-colors duration-300 group-hover:text-lime-electric"
        aria-hidden="true"
      />
      {showLabel && <span className="font-medium">{link.label}</span>}
    </a>
  );
}
