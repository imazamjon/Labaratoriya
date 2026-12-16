// Student progress ↔ server. The labs keep writing localStorage['zehnup-progress'] as before;
// they also call reportProgress / reportQuiz, which batch the changes to PUT /api/progress while a student is signed in.
import { api, type RemoteProgress } from './api'

const PROGRESS_KEY = 'zehnup-progress'

interface Item { done?: boolean; stepIndex?: number; total?: number; quizRight?: number; quizTotal?: number }

let enabled = false
let queue: Record<string, Item> = {}
let timer: ReturnType<typeof setTimeout> | undefined

export function setSyncEnabled(on: boolean) {
  enabled = on
  if (!on) {
    queue = {}
    if (timer) clearTimeout(timer)
  }
}

function localEntry(key: string): Item {
  try {
    const map = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? '{}') as Record<string, Item>
    const e = map[key]
    return e ? { done: e.done, stepIndex: e.stepIndex, total: e.total } : {}
  } catch {
    return {}
  }
}

function schedule(delay = 1200) {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => void flush(), delay)
}

async function flush() {
  if (!enabled) return
  const items = queue
  queue = {}
  if (!Object.keys(items).length) return
  try {
    await api('/progress', { method: 'PUT', body: { items } })
  } catch {
    // keep what failed (newer changes win) and try again later
    queue = { ...items, ...Object.fromEntries(Object.entries(queue).map(([k, v]) => [k, { ...items[k], ...v }])) }
    schedule(10_000)
  }
}

/** Called by every lab after it saves progress locally. */
export function reportProgress(key: string, p: { done: boolean; stepIndex: number; total: number }) {
  if (!enabled) return
  queue[key] = { ...queue[key], ...p }
  schedule()
}

/** Homework checked: right answers of the scored tasks. Saved as progress key `hw:<key>` (the server keeps the best). */
export function reportHomework(key: string, right: number, total: number) {
  if (!enabled) return
  queue[`hw:${key}`] = { done: true, stepIndex: total, total, quizRight: right, quizTotal: total }
  schedule(300)
}

/** Chemistry quiz finished: right answers out of all questions (first attempt counts on the server as the best). */
export function reportQuiz(key: string, right: number, total: number) {
  if (!enabled) return
  queue[key] = { ...localEntry(key), ...queue[key], quizRight: right, quizTotal: total }
  schedule(300)
}

/** Leaving the page: send what is left without waiting. */
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => {
    if (!enabled || !Object.keys(queue).length) return
    try {
      void fetch('/api/progress', {
        method: 'PUT', keepalive: true, credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: queue }),
      })
      queue = {}
    } catch { /* ignore */ }
  })
}

/** Signed-in student: the server copy replaces this browser's progress (shared computers in a classroom). */
export async function pullProgress() {
  const { progress } = await api<{ progress: Record<string, RemoteProgress> }>('/progress')
  const map: Record<string, { done: boolean; stepIndex: number; total: number; updatedAt: number }> = {}
  for (const [k, v] of Object.entries(progress)) {
    map[k] = { done: v.done, stepIndex: v.stepIndex, total: v.total, updatedAt: typeof v.updatedAt === 'number' ? v.updatedAt : Date.parse(String(v.updatedAt)) || 0 }
  }
  writeLocal(map)
}

/** Sign-out on a shared computer: forget this student's local lab data. */
export function clearLocalStudentData() {
  try {
    const drop: string[] = []
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k && k.startsWith('zehnup-') && k !== 'zehnup-lang') drop.push(k)
    }
    drop.forEach(k => localStorage.removeItem(k))
  } catch { /* storage unavailable */ }
  notify()
}

function writeLocal(map: object) {
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(map)) } catch { /* storage unavailable */ }
  notify()
}

/** useProgress() listens to `storage` events; same-tab writes do not fire one, so send it ourselves. */
function notify() {
  try { window.dispatchEvent(new StorageEvent('storage', { key: PROGRESS_KEY })) } catch { /* old browser */ }
}
