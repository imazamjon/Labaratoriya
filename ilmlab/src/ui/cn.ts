/** Tiny className joiner: cn('a', cond && 'b', undefined) → 'a b'. */
export function cn(...parts: (string | false | null | undefined | 0)[]): string {
  return parts.filter(Boolean).join(' ')
}

/** Shared focus ring for interactive controls (keyboard only). */
export const focusRing =
  'outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-surface'
