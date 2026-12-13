/**
 * Vercel Web Analytics (private stats in the Vercel dashboard: visitors, pages, countries, devices).
 * Cookieless and anonymous. Runs only on the deployed site (http/https, not localhost),
 * so the offline single-file build (file://) and the dev server send nothing.
 * HashRouter: the URL path is always "/", so page views are sent by hand with the hash route as the path.
 */
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { inject, pageview } from '@vercel/analytics'

const enabled = typeof location !== 'undefined'
  && /^https?:$/.test(location.protocol)
  && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)

let started = false

export function startAnalytics(): void {
  if (!enabled || started) return
  started = true
  inject({ mode: 'production', framework: 'react', disableAutoTrack: true })
}

/** Sends one page view per hash route (#/chemistry/… → /chemistry/…). Render inside the router. */
export function PageViews(): null {
  const { pathname } = useLocation()
  useEffect(() => {
    if (enabled) pageview({ path: pathname })
  }, [pathname])
  return null
}
