import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { sentryDebugIds } from './tools/sentry-debug-ids.mjs'

// Single-file build: dist/index.html inlines all JS/CSS/images so it opens offline by double-click (file://).
export default defineConfig({
  base: './',
  // sentryDebugIds: hidden source maps for Sentry, written to .sentry-sourcemaps/ (not deployed)
  plugins: [react(), tailwindcss(), viteSingleFile(), sentryDebugIds({ outDir: '.sentry-sourcemaps' })],
  build: {
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 5000,
  },
})
