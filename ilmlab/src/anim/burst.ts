/**
 * Helpers for one-shot (trigger-driven) effects: Drip, PopFlash, Sparks (owner: animator).
 * They subscribe to the shared clock ONLY while a burst is playing, so idle instances cost nothing.
 */
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { subscribe } from './clock'

/**
 * `draw(t, dt)` runs every frame while it returns true; the returned `kick()` (re)starts it.
 * Unsubscribes automatically when draw returns false and on unmount.
 */
export function useBurst(draw: (t: number, dt: number) => boolean): () => void {
  const drawRef = useRef(draw)
  useLayoutEffect(() => { drawRef.current = draw })
  const unsub = useRef<null | (() => void)>(null)
  useEffect(() => () => { unsub.current?.(); unsub.current = null }, [])
  return useCallback(() => {
    if (unsub.current) return
    unsub.current = subscribe((t, dt) => {
      if (!drawRef.current(t, dt)) { unsub.current?.(); unsub.current = null }
    })
  }, [])
}

/**
 * Calls `fire(steps)` when `trigger` increases (steps = how much it increased since last time).
 * Never fires on mount, and ignores resets to a lower value.
 */
export function useOnIncrement(trigger: number, fire: (steps: number) => void) {
  const prev = useRef(trigger)
  const fireRef = useRef(fire)
  useLayoutEffect(() => { fireRef.current = fire })
  useEffect(() => {
    const p = prev.current
    prev.current = trigger
    if (Number.isFinite(trigger) && Number.isFinite(p) && trigger > p) fireRef.current(Math.round(trigger - p))
  }, [trigger])
}
