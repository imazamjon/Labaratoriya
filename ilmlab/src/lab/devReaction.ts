/**
 * Dev-only test mode for the reaction panel (off by default). When on, ReactionPanel shows a sample
 * NaOH + HCl neutralisation so the layout can be checked without performing the experiment.
 * Rendering only: it never touches the engine store or lesson logic.
 * Toggle: Ctrl+Shift+R (Cmd+Shift+R on macOS) on the lab page, or set localStorage 'zehnup-dev-reaction' to '1'.
 */
import { useSyncExternalStore } from 'react'

export const DEV_REACTION_KEY = 'zehnup-dev-reaction'
const CHANGE_EVENT = 'zehnup-dev-reaction-change'

export function isDevReaction(): boolean {
  try { return localStorage.getItem(DEV_REACTION_KEY) === '1' } catch { return false }
}

export function setDevReaction(on: boolean): void {
  try { localStorage.setItem(DEV_REACTION_KEY, on ? '1' : '0') } catch { /* storage unavailable */ }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function subscribe(cb: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, cb)
  return () => window.removeEventListener(CHANGE_EVENT, cb)
}

export function useDevReaction(): boolean {
  return useSyncExternalStore(subscribe, isDevReaction, () => false)
}
