/**
 * Toast store (framework-free). Call `toast(text, kind)` from anywhere — engine, handlers, effects.
 * Render one <Toaster/> somewhere in the tree (extra instances are ignored automatically).
 * Identical text+kind while still visible is merged (×2 counter) instead of stacking.
 */
export type ToastKind = 'ok' | 'info' | 'warn' | 'danger'

export interface ToastItem {
  id: number
  text: string
  kind: ToastKind
  /** How many times the same message was raised while visible. */
  count: number
  /** Timestamp of the last (re)show — drives the countdown bar. */
  shownAt: number
}

/** Auto-hide delay, ms. */
export const TOAST_DURATION = 4000
const MAX_VISIBLE = 4

interface State { items: ToastItem[]; owners: number[] }
let state: State = { items: [], owners: [] }
let seq = 0
let ownerSeq = 0
const listeners = new Set<() => void>()
const timers = new Map<number, ReturnType<typeof setTimeout>>()

function set(next: Partial<State>) {
  state = { ...state, ...next }
  listeners.forEach(l => l())
}

function schedule(id: number, ms = TOAST_DURATION) {
  const old = timers.get(id)
  if (old) clearTimeout(old)
  timers.set(id, setTimeout(() => dismissToast(id), ms))
}

/** Show a toast. Returns its id. */
export function toast(text: string, kind: ToastKind = 'info'): number {
  const now = Date.now()
  const same = state.items.find(t => t.text === text && t.kind === kind)
  if (same) {
    set({ items: state.items.map(t => (t.id === same.id ? { ...t, count: t.count + 1, shownAt: now } : t)) })
    schedule(same.id)
    return same.id
  }
  const id = ++seq
  const items = [...state.items, { id, text, kind, count: 1, shownAt: now }]
  const dropped = items.slice(0, Math.max(0, items.length - MAX_VISIBLE))
  dropped.forEach(t => { const tm = timers.get(t.id); if (tm) clearTimeout(tm); timers.delete(t.id) })
  set({ items: items.slice(-MAX_VISIBLE) })
  schedule(id)
  return id
}

export function dismissToast(id: number) {
  const tm = timers.get(id)
  if (tm) clearTimeout(tm)
  timers.delete(id)
  if (state.items.some(t => t.id === id)) set({ items: state.items.filter(t => t.id !== id) })
}

export function clearToasts() {
  timers.forEach(tm => clearTimeout(tm))
  timers.clear()
  set({ items: [] })
}

/** Pause auto-hide (pointer hover / keyboard focus inside the toast). */
export function pauseToast(id: number) {
  const tm = timers.get(id)
  if (tm) clearTimeout(tm)
  timers.delete(id)
}
export function resumeToast(id: number) {
  if (state.items.some(t => t.id === id)) {
    set({ items: state.items.map(t => (t.id === id ? { ...t, shownAt: Date.now() } : t)) })
    schedule(id)
  }
}

// ── internal API for <Toaster/> ──
export function subscribeToasts(l: () => void) {
  listeners.add(l)
  return () => { listeners.delete(l) }
}
export function getToastState(): State {
  return state
}
export function registerToaster(): number {
  const id = ++ownerSeq
  set({ owners: [...state.owners, id] })
  return id
}
export function unregisterToaster(id: number) {
  set({ owners: state.owners.filter(o => o !== id) })
}
