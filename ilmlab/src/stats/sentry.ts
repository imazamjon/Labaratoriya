/**
 * Sentry: JavaScript errors and page-load / navigation performance from visitors' browsers,
 * sent to the owner's Sentry project (marico-99/ilmlab-frontend).
 * No session replay, no personal data (the SDK default: IP and user data are not sent).
 * Enabled only when the build has VITE_SENTRY_DSN (Vercel project environment variable)
 * and the page runs on the deployed site — not on localhost, not from file://.
 */
import { useEffect } from 'react'
import { createRoutesFromChildren, matchRoutes, Routes, useLocation, useNavigationType } from 'react-router-dom'
import * as Sentry from '@sentry/react'
import type { RootOptions } from 'react-dom/client'

const dsn = (import.meta.env.VITE_SENTRY_DSN as string | undefined)?.trim()

const enabled = !!dsn
  && typeof location !== 'undefined'
  && /^https?:$/.test(location.protocol)
  && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)

const production = typeof location !== 'undefined' && /(^|\.)ilmlab\.uz$/.test(location.hostname)

export function startErrorTracking(): void {
  if (!enabled) return
  Sentry.init({
    dsn,
    environment: production ? 'production' : 'preview',
    integrations: [
      // names each page load / navigation by its hash route, e.g. /chemistry/:lessonId
      Sentry.reactRouterV7BrowserTracingIntegration({ useEffect, useLocation, useNavigationType, createRoutesFromChildren, matchRoutes }),
    ],
    // performance: 10% of visits on the live site, every visit on preview deployments
    tracesSampleRate: production ? 0.1 : 1.0,
    // browser-extension and benign layout noise
    ignoreErrors: ['ResizeObserver loop limit exceeded', 'ResizeObserver loop completed with undelivered notifications'],
    denyUrls: [/^chrome-extension:\/\//, /^moz-extension:\/\//, /^safari-extension:\/\//],
  })
}

/** <Routes> that reports route names to Sentry tracing (plain <Routes> when Sentry is off). */
export const TrackedRoutes: typeof Routes = enabled ? Sentry.withSentryReactRouterV7Routing(Routes) : Routes

/** React 19 root error hooks: report render errors (caught by boundaries or not) to Sentry. */
export const rootErrorOptions: RootOptions = enabled
  ? {
      onUncaughtError: Sentry.reactErrorHandler(),
      onCaughtError: Sentry.reactErrorHandler(),
      onRecoverableError: Sentry.reactErrorHandler(),
    }
  : {}
