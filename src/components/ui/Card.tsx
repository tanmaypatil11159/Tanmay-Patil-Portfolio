import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong',
        className,
      )}
    >
      {children}
    </div>
  );
}
