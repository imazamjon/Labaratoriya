/**
 * ZehnUp — shared animation clock (owner: animator).
 *
 * ONE requestAnimationFrame loop for every effect on the page. Components subscribe a
 * callback `(t, dt) => void` (t = clock time in seconds, dt = frame delta in seconds, clamped).
 * The loop only runs while there is at least one subscriber and the tab is visible
 * (`document.hidden` pauses it; time does not advance while paused, so nothing jumps).
 *
 * Hooks:
 *  - useFrame(draw, animate)   heavy effects: draw() mutates SVG attributes via refs, no re-render.
 *  - useAnimTime(active)       light consumers: re-renders every frame with the current time.
 *  - usePrefersReducedMotion() `prefers-reduced-motion: reduce` (+ dev override for the playground).
 */
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'

export type FrameCallback = (t: number, dt: number) => void

const subscribers = new Set<FrameCallback>()
let rafId = 0
let lastNow = 0
let clockTime = 0
let running = false

const hasWindow = typeof window !== 'undefined'
const isHidden = () => typeof document !== 'undefined' && document.hidden

function frame(now: number) {
  const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000))
  lastNow = now
  clockTime += dt
  // Copy so that (un)subscribing inside a callback is safe.
  for (const cb of Array.from(subscribers)) {
    try { cb(clockTime, dt) } catch (err) { console.error('[anim/clock] frame callback failed', err) }
  }
  if (running) rafId = requestAnimationFrame(frame)
}

function start() {
  if (running || !hasWindow || subscribers.size === 0 || isHidden()) return
  running = true
  lastNow = performance.now()
  rafId = requestAnimationFrame(frame)
}

function stop() {
  if (!running) return
  running = false
  cancelAnimationFrame(rafId)
  rafId = 0
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop()
    else start()
  })
}

/** Subscribe to the shared frame loop. Returns the unsubscribe function. */
export function subscribe(cb: FrameCallback): () => void {
  subscribers.add(cb)
  start()
  return () => {
    subscribers.delete(cb)
    if (subscribers.size === 0) stop()
  }
}

/** Current clock time in seconds (advances only while the loop runs). */
export function getTime(): number {
  return clockTime
}

/** Number of active subscribers (diagnostics for the playground). */
export function subscriberCount(): number {
  return subscribers.size
}

/**
 * Run `draw(t, dt)` on every shared frame while `animate` is true. `draw` is also called once
 * synchronously after every render (dt = 0), so prop changes show immediately and a static
 * frame exists when animation is off (reduced motion). The latest `draw` closure is always used.
 */
export function useFrame(draw: FrameCallback, animate: boolean, staticTime?: number) {
  const ref = useRef(draw)
  useLayoutEffect(() => {
    ref.current = draw
    ref.current(animate || staticTime === undefined ? clockTime : staticTime, 0)
  })
  useEffect(() => {
    if (!animate) return
    return subscribe((t, dt) => ref.current(t, dt))
  }, [animate])
}

/** Re-renders every frame with the clock time (seconds). Use for light components only. */
export function useAnimTime(active = true): number {
  const [t, setT] = useState(clockTime)
  useEffect(() => {
    if (!active) return
    return subscribe(time => setT(time))
  }, [active])
  return t
}

// ───────────────────────── reduced motion ─────────────────────────
const QUERY = '(prefers-reduced-motion: reduce)'
let override: boolean | null = null
const rmListeners = new Set<() => void>()
const mql = hasWindow && typeof window.matchMedia === 'function' ? window.matchMedia(QUERY) : null
mql?.addEventListener?.('change', () => rmListeners.forEach(l => l()))

function rmSubscribe(l: () => void) {
  rmListeners.add(l)
  return () => { rmListeners.delete(l) }
}

/** True when the user prefers reduced motion (or the dev override forces it). */
export function prefersReducedMotion(): boolean {
  if (override !== null) return override
  return mql?.matches ?? false
}

/** Dev/testing: force reduced motion on (true) / off (false), or follow the system (null). */
export function setReducedMotionOverride(value: boolean | null) {
  override = value
  rmListeners.forEach(l => l())
}

export function getReducedMotionOverride(): boolean | null {
  return override
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(rmSubscribe, prefersReducedMotion, () => false)
}
