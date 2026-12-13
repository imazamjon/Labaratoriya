/**
 * Read-only access to lesson progress written by the lab (coder):
 *   localStorage['zehnup-progress'] = { [lessonId]: { done, stepIndex, total, updatedAt } }
 * Missing / invalid JSON → empty map. Never throws.
 */
import { useEffect, useState } from 'react'

export interface LessonProgress {
  done: boolean
  /** Index of the current step (0-based) — equals the number of completed steps. */
  stepIndex: number
  total: number
  updatedAt: number
}
export type ProgressMap = Record<string, LessonProgress>

export const PROGRESS_KEY = 'zehnup-progress'

function isProgress(v: unknown): v is LessonProgress {
  if (!v || typeof v !== 'object') return false
  const o = v as Record<string, unknown>
  return typeof o.stepIndex === 'number' && typeof o.total === 'number' && Number.isFinite(o.stepIndex) && Number.isFinite(o.total)
}

export function readProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const out: ProgressMap = {}
    for (const [id, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (!isProgress(v)) continue
      const o = v as unknown as Record<string, unknown>
      out[id] = {
        done: o.done === true,
        stepIndex: Math.max(0, Math.floor(v.stepIndex)),
        total: Math.max(0, Math.floor(v.total)),
        updatedAt: typeof o.updatedAt === 'number' ? o.updatedAt : 0,
      }
    }
    return out
  } catch {
    return {}
  }
}

/** 0..1 completion of one lesson. */
export function lessonFraction(p?: LessonProgress): number {
  if (!p) return 0
  if (p.done) return 1
  if (p.total <= 0) return 0
  return Math.min(1, Math.max(0, p.stepIndex / p.total))
}

export type LessonStatus = 'new' | 'inProgress' | 'done'
export function lessonStatus(p?: LessonProgress): LessonStatus {
  if (!p) return 'new'
  if (p.done) return 'done'
  return p.stepIndex > 0 ? 'inProgress' : 'new'
}

/** Progress map that refreshes when another tab/page updates it (storage event, focus, visibility). */
export function useProgress(): ProgressMap {
  const [map, setMap] = useState<ProgressMap>(readProgress)
  useEffect(() => {
    const refresh = () => setMap(readProgress())
    const onStorage = (e: StorageEvent) => { if (e.key === null || e.key === PROGRESS_KEY) refresh() }
    window.addEventListener('storage', onStorage)
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener('focus', refresh)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])
  return map
}
