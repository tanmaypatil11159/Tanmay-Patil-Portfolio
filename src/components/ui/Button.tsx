import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' && 'px-4 py-2 text-xs',
        size === 'md' && 'px-5 py-2.5 text-sm',
        size === 'lg' && 'px-7 py-3.5 text-sm',
        variant === 'primary' &&
          'bg-lime-electric text-obsidian hover:bg-[#d2ff4f] active:scale-[0.98]',
        variant === 'secondary' &&
          'border border-line-strong bg-surface text-ink hover:border-ink/40 hover:bg-elevated active:scale-[0.98]',
        variant === 'ghost' &&
          'text-ink-secondary hover:text-ink',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
