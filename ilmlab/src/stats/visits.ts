/**
 * Public visit counter client. One visit = one browser tab session (sessionStorage flag),
 * counted once on app start whichever page the visitor opens first.
 * Any failure (file://, offline, dev server without /api, storage not connected) → null, and the UI hides the counter.
 */
import { useEffect, useState } from 'react'
import { formatNumber, useLang } from '../i18n'
import type { Lang } from '../contracts/types'

const SESSION_KEY = 'ilmlab-visit-counted'
let pending: Promise<number | null> | null = null

export function loadVisitCount(): Promise<number | null> {
  if (pending) return pending
  if (typeof location === 'undefined' || !/^https?:$/.test(location.protocol)) return (pending = Promise.resolve(null))
  let counted = false
  try { counted = sessionStorage.getItem(SESSION_KEY) === '1' } catch { /* storage unavailable */ }
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 6000)
  pending = fetch('/api/visit', { method: counted ? 'GET' : 'POST', headers: { Accept: 'application/json' }, signal: ctrl.signal })
    .then(r => (r.ok && (r.headers.get('content-type') ?? '').includes('json') ? r.json() : null))
    .then((d: { count?: unknown } | null) => {
      const n = d?.count
      if (typeof n !== 'number' || !Number.isFinite(n) || n < 1) return null
      if (!counted) try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* ignore */ }
      return n
    })
    .catch(() => null)
    .finally(() => clearTimeout(timer))
  return pending
}

/** Rounds down to two leading digits and adds "+": 7 → 7, 45 → 40+, 987 → 980+, 1 234 → 1 200+, 12 345 → 12 000+. */
export function formatVisitCount(lang: Lang, n: number): string {
  if (n < 10) return formatNumber(lang, n, 0)
  const step = 10 ** Math.max(1, Math.floor(Math.log10(n)) - 1)
  const rounded = Math.floor(n / step) * step
  return formatNumber(lang, rounded, 0) + (rounded < n ? '+' : '')
}

/** Formatted visit count for the current language, or null while loading / when unavailable. */
export function useVisitCount(): string | null {
  const { lang } = useLang()
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => {
    let alive = true
    loadVisitCount().then(n => { if (alive) setCount(n) })
    return () => { alive = false }
  }, [])
  return count === null ? null : formatVisitCount(lang, count)
}
