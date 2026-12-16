// Entry: `node src/index.ts` (Node ≥ 22.18 runs TypeScript directly).
// Serves the API under /api and the built app (../dist/index.html) for every other path, on every host.
//
// Environment:
//   PORT                 default 8787
//   ILMLAB_BASE_DOMAIN   default "localhost"   (production: "ilmlab.uz" → admin.ilmlab.uz, <markaz>.ilmlab.uz)
//   ILMLAB_PUBLIC_PORT   dev only, default 5173 (center links point at the Vite dev server)
//   ILMLAB_DB            default ./data/ilmlab.db
//   ILMLAB_ADMIN_LOGIN / ILMLAB_ADMIN_PASSWORD   first super admin (created once if no super admin exists)
import { serve } from '@hono/node-server'
import { readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import { openDb } from './db.ts'
import { createApp } from './app.ts'
import { seedQuestions } from './exams.ts'
import { generatePassword, hashPassword } from './security.ts'

const here = dirname(fileURLToPath(import.meta.url))
const port = Number(process.env.PORT ?? 8787)
const baseDomain = (process.env.ILMLAB_BASE_DOMAIN ?? 'localhost').toLowerCase()
const production = baseDomain !== 'localhost'
const dbFile = process.env.ILMLAB_DB ?? resolve(here, '../data/ilmlab.db')

const db = openDb(dbFile)

// First super admin.
const hasSuper = db.prepare("SELECT 1 FROM users WHERE role = 'super' LIMIT 1").get()
if (!hasSuper) {
  const login = (process.env.ILMLAB_ADMIN_LOGIN ?? 'admin').toLowerCase()
  const password = process.env.ILMLAB_ADMIN_PASSWORD ?? generatePassword(12)
  db.prepare("INSERT INTO users (org_id, role, login, password_hash, name) VALUES (NULL, 'super', ?, ?, 'Super admin')").run(login, hashPassword(password))
  console.log(`[ilmlab] super admin created → login: ${login}${process.env.ILMLAB_ADMIN_PASSWORD ? '' : `  password: ${password}  (shown once)`}`)
}

const app = createApp({
  db,
  baseDomain,
  publicScheme: production ? 'https://' : 'http://',
  // In development the Vite dev server (5173) proxies /api here, so center links point at Vite.
  publicPort: production ? '' : `:${process.env.ILMLAB_PUBLIC_PORT ?? '5173'}`,
  secureCookies: production,
})

// IlmLab's shared question bank (exported from the lessons by tools/export-question-bank.mjs)
console.log(`[ilmlab] question bank: ${seedQuestions(db, new URL('../seed/questions.json', import.meta.url))} shared questions`)

// The single-file build: one index.html for every route and host (HashRouter inside).
const distIndex = resolve(here, '../../dist/index.html')
// Kept in memory; re-read only when a new build replaces the file.
let page = { mtime: 0, html: '' }
app.get('*', c => {
  try {
    const mtime = statSync(distIndex).mtimeMs
    if (mtime !== page.mtime) page = { mtime, html: readFileSync(distIndex, 'utf8') }
  } catch {
    return c.text('Build the app first: npm run build (in ilmlab/)', 503)
  }
  c.header('Cache-Control', 'no-cache')
  return c.html(page.html)
})

serve({ fetch: app.fetch, port, hostname: '127.0.0.1' }, info => {
  console.log(`[ilmlab] API on http://127.0.0.1:${info.port}  base domain: ${baseDomain}`)
  console.log(`[ilmlab] admin panel: ${production ? `https://admin.${baseDomain}` : `http://admin.localhost:${process.env.ILMLAB_PUBLIC_PORT ?? '5173'}`}`)
})
