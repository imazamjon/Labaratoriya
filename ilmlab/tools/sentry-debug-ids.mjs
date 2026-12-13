// Sentry source maps for the single-file build (owner: coder).
//
// The app's JS is inlined into dist/index.html, so browsers report error positions as
// line/column of index.html. This plugin
//   1. builds a hidden source map and keeps it out of dist/ (the source is not published),
//   2. prepends Sentry's debug-ID registration snippet to the JS, so the SDK tags each error
//      frame with this build's debug ID,
//   3. after inlining, writes .sentry-sourcemaps/<chunk>.js + .map whose positions are shifted
//      to where the script sits inside index.html.
// Upload them with: npm run sentry:sourcemaps (see that script in package.json).
//
// The debug ID is a hash of the JS, so the same sources and env vars give the same ID on
// Vercel's build machine and locally: maps uploaded from a local build match the deployment.
import { createHash } from 'node:crypto'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

function debugIdFor(code) {
  const h = createHash('sha256').update(code).digest('hex')
  const variant = ((parseInt(h[16], 16) & 3) | 8).toString(16)
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-${variant}${h.slice(17, 20)}-${h.slice(20, 32)}`
}

// Sentry's runtime registration: maps this script's stack location to its debug ID.
function registration(id) {
  return `!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="${id}",e._sentryDebugIdIdentifier="sentry-dbid-${id}")}catch(e){}}();`
}

/** @param {{ outDir: string }} options */
export function sentryDebugIds({ outDir }) {
  /** @type {{ name: string, id: string, code: string, map: Record<string, unknown> }[]} */
  let pending = []
  return {
    name: 'ilmlab:sentry-debug-ids',
    apply: 'build',
    config: () => ({ build: { sourcemap: 'hidden' } }),
    // order 'post': after Vite's own generateBundle edits (preload markers), and still before
    // vite-plugin-singlefile inlines the chunk (it is enforce: 'post', so its handler comes later)
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        pending = []
        for (const chunk of Object.values(bundle)) {
          if (chunk.type !== 'chunk' || !chunk.map) continue
          const id = debugIdFor(chunk.code)
          const m = chunk.map
          chunk.code = `${registration(id)}\n${chunk.code}`
          pending.push({
            name: chunk.fileName.replace(/\.[mc]?js$/, ''),
            id,
            code: chunk.code,
            // the snippet line has no mappings
            map: { version: 3, sources: m.sources, sourcesContent: m.sourcesContent, names: m.names, mappings: `;${m.mappings}` },
          })
          // keep the source map out of the deployed files
          delete bundle[`${chunk.fileName}.map`]
        }
      },
    },
    writeBundle(options, bundle) {
      rmSync(outDir, { recursive: true, force: true })
      if (!pending.length) return
      const html = Object.values(bundle).find((f) => f.type === 'asset' && /\.html?$/.test(f.fileName))
      const source = html && String(html.source)
      mkdirSync(outDir, { recursive: true })
      for (const p of pending) {
        const at = source ? source.indexOf(p.code.trim()) : -1
        if (at < 0) {
          this.warn(`sentry: ${p.name} not found inlined in the HTML; no source map written`)
          continue
        }
        const before = source.slice(0, at)
        const line = before.split('\n').length - 1
        const column = at - (before.lastIndexOf('\n') + 1)
        // same text at the same line/column as inside index.html
        const js = `${'\n'.repeat(line)}${' '.repeat(column)}${p.code}\n//# debugId=${p.id}\n//# sourceMappingURL=${p.name}.js.map\n`
        // source paths relative to the project, e.g. src/main.tsx
        const outputDir = resolve(options.dir ?? 'dist')
        const sources = p.map.sources.map((s) => relative(process.cwd(), resolve(outputDir, s)).replaceAll('\\', '/'))
        const map = { ...p.map, sources, file: `${p.name}.js`, mappings: ';'.repeat(line) + p.map.mappings, debugId: p.id, debug_id: p.id }
        writeFileSync(join(outDir, `${p.name}.js`), js)
        writeFileSync(join(outDir, `${p.name}.js.map`), JSON.stringify(map))
        this.info(`sentry: debug ID ${p.id} -> ${outDir}`)
      }
    },
  }
}
