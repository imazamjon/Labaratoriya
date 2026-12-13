import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { loadVisitCount } from './stats/visits'
import { startAnalytics } from './stats/analytics'
import { rootErrorOptions, startErrorTracking } from './stats/sentry'

// Sentry error reports (deployed site only, needs VITE_SENTRY_DSN) — first, so it sees errors from everything below.
startErrorTracking()

// Private Vercel Web Analytics (deployed site only).
startAnalytics()

// Count this visit once per tab session, whichever page is opened first (fails silently offline / from file://).
void loadVisitCount()

createRoot(document.getElementById('root')!, rootErrorOptions).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
