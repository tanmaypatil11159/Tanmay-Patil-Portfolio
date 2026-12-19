
import { cn } from '../../utils/cn';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = false }: LogoProps) {
  return (
    <span
      className={cn(
        'group inline-flex items-center gap-3 select-none',
        className
      )}
    >
      {/* Minimal TP Monogram */}
      <svg
        viewBox="0 0 48 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Tanmay Patil logo"
        role="img"
        className="h-10 w-11 shrink-0 overflow-visible transition-transform duration-300 group-hover:scale-105"
      >
        {/* T */}
        <path
          d="M2 5H25V10H16V36H10.5V10H2V5Z"
          fill="currentColor"
          className="text-ink"
        />

        {/* P */}
        <path
          d="M23 5H34C41 5 45 8.8 45 15.5C45 22.2 41 26 34 26H29V36H23V5ZM29 10V21H33.5C37.2 21 39 19.2 39 15.5C39 11.8 37.2 10 33.5 10H29Z"
          fill="#C4F82A"
        />

        {/* Signature Accent */}
        <path
          d="M29 31H43"
          stroke="#C4F82A"
          strokeWidth="2"
          strokeLinecap="round"
          className="origin-left transition-all duration-300 group-hover:scale-x-125"
        />
      </svg>

      {/* Brand Name */}
      {showText && (
        <span className="flex flex-col justify-center leading-none">
          <span className="font-display text-sm font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-lime-electric">
            Tanmay Patil
          </span>

          <span className="mt-1.5 font-mono text-[9px] font-medium tracking-[0.2em] text-ink-muted uppercase">
            Developer
          </span>
        </span>
      )}
    </span>
  );
}
