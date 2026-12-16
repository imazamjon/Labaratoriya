/**
 * Lesson progress in localStorage['zehnup-progress'] = { [lessonId]: { done, stepIndex, total, updatedAt } }.
 * Read by the design pages (Dashboard / SubjectPage). Never throws.
 */
import type { LessonId } from '../../contracts/types'
import { reportProgress } from '../../account/sync'

export const PROGRESS_KEY = 'zehnup-progress'

export interface LessonProgress { done: boolean; stepIndex: number; total: number; updatedAt: number }

export function readProgress(): Partial<Record<LessonId, LessonProgress>> {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return {}
    const data = JSON.parse(raw) as unknown
    return data && typeof data === 'object' ? (data as Partial<Record<LessonId, LessonProgress>>) : {}
  } catch {
    return {}
  }
}

/** Keeps the best result: a restarted lesson never lowers the saved progress. */
export function saveProgress(id: LessonId, stepIndex: number, total: number, done: boolean): void {
  try {
    const all = readProgress()
    const prev = all[id]
    all[id] = {
      done: done || !!prev?.done,
      stepIndex: Math.max(stepIndex, prev?.stepIndex ?? 0),
      total,
      updatedAt: Date.now(),
    }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all))
    reportProgress(id, all[id]!) // signed-in student → server (no-op otherwise)
  } catch { /* storage unavailable (private mode) */ }
}
