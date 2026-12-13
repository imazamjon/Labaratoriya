import { useId } from 'react'

/** React useId() sanitised for use inside SVG url(#id) references. */
export function useSvgId(prefix: string): string {
  return prefix + '-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}
