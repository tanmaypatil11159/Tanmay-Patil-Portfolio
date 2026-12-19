import { cn } from '../../utils/cn';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'split';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  className,
  align = 'split',
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-14 md:mb-16 lg:mb-20',
        align === 'split'
          ? 'grid gap-6 md:grid-cols-12 md:items-end'
          : 'max-w-3xl',
        className,
      )}
    >
      <div className={cn(align === 'split' && 'md:col-span-7')}>
        <div
          data-stagger-item
          className="mb-4 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-ink-muted uppercase"
        >
          <span className="text-lime-electric">{index}</span>
          <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2
          data-stagger-item
          className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>
      </div>

      {description && (
        <p
          data-stagger-item
          className={cn(
            'text-base leading-relaxed text-ink-secondary',
            align === 'split' ? 'md:col-span-5 md:max-w-md md:justify-self-end' : 'mt-5',
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
