import { cn } from '../../utils/cn';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

/**
 * Minimal geometric TP monogram crafted for the navbar and footer.
 */
export function Logo({ className, showText = false }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface transition-colors duration-300 group-hover:border-lime-electric/50">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          <path d="M2 5H12.5V8H8.7V19H5.6V8H2V5Z" fill="#F4F4F0" />
          <path
            d="M13.5 5H19C21.3 5 22.7 6.3 22.7 8.4C22.7 10.5 21.3 11.8 19 11.8H16.5V19H13.5V5ZM16.5 9.1H18.7C19.4 9.1 19.8 8.8 19.8 8.4C19.8 8 19.4 7.7 18.7 7.7H16.5V9.1Z"
            fill="#C4F82A"
          />
        </svg>
      </span>
      {showText && (
        <span className="font-display text-sm font-semibold tracking-tight text-ink">
          Tanmay Patil
        </span>
      )}
    </span>
  );
}
