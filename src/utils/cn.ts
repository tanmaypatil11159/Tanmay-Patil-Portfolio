/**
 * Minimal className join utility without unnecessary runtime dependencies.
 */
export function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(' ');
}
