import { cn } from '../../utils/cn';
import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'accent' | 'muted';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] tracking-wide transition-colors duration-200',
        variant === 'default' &&
          'border-line bg-elevated/80 text-ink-secondary hover:border-line-strong hover:text-ink',
        variant === 'accent' &&
          'border-lime-electric/25 bg-lime-electric/10 text-lime-electric',
        variant === 'muted' &&
          'border-line bg-transparent text-ink-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
