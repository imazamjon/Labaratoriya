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
  // Dev: the IlmLab server (ilmlab/server, port 8787) answers /api. The Host header is kept, so
  // http://admin.localhost:5173 and http://<markaz>.localhost:5173 reach the right tenant.
  server: { proxy: { '/api': { target: 'http://127.0.0.1:8787', changeOrigin: false } } },
  build: {
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 5000,
  },
})
