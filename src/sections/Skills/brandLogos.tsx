import pythonSvg from '../../assets/logos/python.svg';
import playwrightSvg from '../../assets/logos/playwright.svg';
import canvaSvg from '../../assets/logos/canva.svg';
import type { SkillLogoProps } from '../../types';
import { cn } from '../../utils/cn';

interface DualLayerSvgLogoProps extends SkillLogoProps {
  src: string;
}

/**
 * Renders a multi-color official SVG logo that rests in solid #333333 monochrome
 * (using CSS alpha mask — zero distorting filters) and smoothly cross-fades (400ms)
 * to its untouched original full-color official SVG on card hover or keyboard focus.
 */
function DualLayerSvgLogo({ src, className, style }: DualLayerSvgLogoProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative inline-block h-[36px] w-[36px] shrink-0', className)}
      style={style}
    >
      {/* Resting monochrome (#333333) silhouette */}
      <span
        className={cn(
          'absolute inset-0 bg-[#333333] opacity-100',
          'transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
          'group-hover/card:opacity-0 group-focus-visible/card:opacity-0',
          'motion-reduce:transition-none',
        )}
        style={{
          maskImage: `url("${src}")`,
          WebkitMaskImage: `url("${src}")`,
          maskSize: 'contain',
          WebkitMaskSize: 'contain',
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
          maskPosition: 'center',
          WebkitMaskPosition: 'center',
        }}
      />
      {/* Official original full-color SVG revealed on hover / focus-visible */}
      <img
        src={src}
        alt=""
        loading="lazy"
        decoding="async"
        className={cn(
          'h-full w-full object-contain opacity-0',
          'transition-opacity duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
          'group-hover/card:opacity-100 group-focus-visible/card:opacity-100',
          'motion-reduce:transition-none',
        )}
      />
    </span>
  );
}

/**
 * Official dual-color Python logo (blue & yellow).
 * Source: devicon/icons/python/python-original.svg
 */
export function PythonLogo(props: SkillLogoProps) {
  return <DualLayerSvgLogo src={pythonSvg} {...props} />;
}

/**
 * Official SVG brand logo for Playwright (not available in react-icons/si).
 * Source: playwright.dev/img/playwright-logo.svg
 */
export function PlaywrightLogo(props: SkillLogoProps) {
  return <DualLayerSvgLogo src={playwrightSvg} {...props} />;
}

/**
 * Official SVG brand logo for Canva (not available in react-icons/si).
 * Source: devicon/icons/canva/canva-original.svg
 */
export function CanvaLogo(props: SkillLogoProps) {
  return <DualLayerSvgLogo src={canvaSvg} {...props} />;
}

/**
 * Official SVG brand logo for Google AI Studio (not available in react-icons/si).
 * Source: lobehub/lobe-icons static-svg/icons/aistudio.svg
 */
export function GoogleAIStudioLogo({ className, style }: SkillLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path d="M9.921 4.196H6.328A2.705 2.705 0 003.623 6.9v11.362a2.705 2.705 0 002.705 2.705h11.363a2.705 2.705 0 002.705-2.705v-4.756l1.623-1.113v5.87a4.329 4.329 0 01-4.328 4.328H6.328A4.329 4.329 0 012 18.263V6.901a4.328 4.328 0 014.328-4.329h4.545l-.952 1.624z" />
      <path d="M17.82 0c.145 0 .268.104.299.246a7 7 0 001.9 3.484 7 7 0 003.485 1.901c.142.031.246.154.246.3a.308.308 0 01-.246.298A7 7 0 0020.02 8.13a7 7 0 00-1.912 3.535.297.297 0 01-.288.238.297.297 0 01-.288-.238A7 7 0 0015.62 8.13a7 7 0 00-3.535-1.912.297.297 0 01-.238-.288c0-.14.1-.26.238-.288A7 7 0 0015.62 3.73 7.001 7.001 0 0017.521.246.308.308 0 0117.82 0z" />
    </svg>
  );
}
