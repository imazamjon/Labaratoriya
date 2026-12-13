import { useSyncExternalStore } from 'react'

/** Side-by-side lab layout only on landscape windows; portrait/near-square windows stack stage over panel. */
const QUERY = '(min-width: 1024px) and (min-aspect-ratio: 5/4)'

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

export function useWideLayout(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true)
}
