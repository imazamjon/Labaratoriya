import type { Plugin } from 'vite'

/** Debug IDs + HTML-shifted source maps for Sentry (see sentry-debug-ids.mjs). */
export function sentryDebugIds(options: { outDir: string }): Plugin
