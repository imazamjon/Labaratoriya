/**
 * Public visit counter (Vercel Function).
 *   POST /api/visit → counts one visit, returns { count }
 *   GET  /api/visit → returns { count } without counting
 * Storage: Upstash Redis connected from the Vercel Marketplace. The integration sets
 * KV_REST_API_URL / KV_REST_API_TOKEN (or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN).
 * Only one number is stored: no IP, cookie or other visitor data.
 */
declare const process: { env: Record<string, string | undefined> }

const KEY = 'ilmlab:visits'
/** The public number starts from here (owner's choice): shown count = BASE + counted visits. */
const BASE = 1200

async function redis(command: (string | number)[]): Promise<number> {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) throw new Error('Redis is not configured')
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  })
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`)
  const data = (await res.json()) as { result?: unknown }
  const n = Number(data.result ?? 0)
  if (!Number.isFinite(n)) throw new Error('Bad Redis result')
  return BASE + n
}

function reply(count: number | null, cache: string): Response {
  return Response.json(count === null ? { error: 'unavailable' } : { count }, {
    status: count === null ? 503 : 200,
    headers: { 'Cache-Control': cache },
  })
}

export async function POST(): Promise<Response> {
  try {
    return reply(await redis(['INCR', KEY]), 'no-store')
  } catch {
    return reply(null, 'no-store')
  }
}

export async function GET(): Promise<Response> {
  try {
    return reply(await redis(['GET', KEY]), 'public, max-age=0, s-maxage=60, stale-while-revalidate=300')
  } catch {
    return reply(null, 'no-store')
  }
}
