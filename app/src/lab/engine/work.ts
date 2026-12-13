/**
 * Work = a small copy-on-write transaction over LabState. Every action/tick builds one, mutates cloned items
 * through `mut(id)`, then `commit()` writes only what changed (unchanged items keep their identity, so React
 * re-renders only the items that really changed).
 */
import type { LocalizedText, ReactionId, SubstanceId } from '../../contracts/types'
import { sound } from '../../anim'
import { childPosition, childrenOf } from './geometry'
import type { FxEntry, JournalEntry, JournalKind, LabItem, LabState, ToastEntry } from './types'

export const RULE_COOLDOWN_MS = 9000

export class Work {
  items: Record<string, LabItem>
  private cloned = new Set<string>()
  structural = false
  journal: JournalEntry[] = []
  toasts: ToastEntry[] = []
  fx: FxEntry[] = []
  patch: Partial<LabState> = {}
  nextId: number
  private ruleAt: Record<string, number> | null = null
  readonly s: LabState

  constructor(s: LabState) {
    this.s = s
    this.items = { ...s.items }
    this.nextId = s.nextId
  }

  mut(id: string): LabItem {
    if (!this.cloned.has(id)) {
      const o = this.items[id]
      this.items[id] = { ...o, contents: { ...o.contents }, flags: { ...o.flags }, phys: { ...o.phys } }
      this.cloned.add(id)
    }
    return this.items[id]
  }

  addItem(it: LabItem): void {
    this.items[it.id] = it
    this.cloned.add(it.id)
    this.structural = true
  }

  get changed(): boolean {
    return this.structural || this.cloned.size > 0
  }

  /** Current value of a state field, including pending patches. */
  get<K extends keyof LabState>(k: K): LabState[K] {
    return (k in this.patch ? this.patch[k] : this.s[k]) as LabState[K]
  }

  log(kind: JournalKind, key?: string, vars?: Record<string, string | number>, text?: LocalizedText, toast = true): void {
    const e: JournalEntry = { id: this.nextId++, t: this.get('time'), kind, key, vars, text }
    this.journal.push(e)
    if (toast) this.toasts.push({ ...e, born: performance.now() })
  }

  /** Safety warning with per-rule cooldown (journal + toast + sound). Returns true if shown. */
  warn(rule: string, key: string, vars?: Record<string, string | number>, kind: JournalKind = 'warn'): boolean {
    const now = performance.now()
    const map = this.ruleAt ?? this.s.ruleAt
    if (map[rule] && now - map[rule] < RULE_COOLDOWN_MS) return false
    this.ruleAt = { ...map, [rule]: now }
    this.log(kind, key, vars)
    sound.play('warning')
    return true
  }

  fxAdd(type: FxEntry['type'], x: number, y: number): void {
    this.fx.push({ id: this.nextId++, type, x, y, born: performance.now() })
  }

  tally(vesselId: string, sub: SubstanceId, ml: number, drops: number): void {
    const added = this.get('added')
    const v = added[vesselId] ?? {}
    const prev = v[sub] ?? { ml: 0, drops: 0 }
    this.patch.added = { ...added, [vesselId]: { ...v, [sub]: { ml: prev.ml + ml, drops: prev.drops + drops } } }
  }

  markReaction(id: ReactionId): boolean {
    const done = this.get('reactionsDone')
    if (done.includes(id)) return false
    this.patch.reactionsDone = [...done, id]
    return true
  }

  /** Reaction is running now (ReactionPanel). Refreshes at most once a second per reaction to keep renders cheap. */
  noteReaction(id: ReactionId): void {
    const now = performance.now()
    const cur = this.get('reactionNote')
    if (cur && cur.id === id && now - cur.at < 1000) return
    this.patch.reactionNote = { id, at: now }
  }

  /** Recompute positions of everything attached (recursively) to `id`. */
  relayout(id: string, depth = 0): void {
    if (depth > 8) return
    const parent = this.items[id]
    if (!parent) return
    for (const c of childrenOf(this.items, id)) {
      if (!c.attachedTo) continue
      // attached children turn with their parent (tube held by rotated tongs, thermometer in that tube)
      const rot = parent.rot || undefined
      const p = childPosition(parent, c.attachedTo.anchor, c.kind, rot ?? 0)
      if (Math.abs(p.x - c.x) > 0.01 || Math.abs(p.y - c.y) > 0.01 || (c.rot || undefined) !== rot) {
        const m = this.mut(c.id)
        m.x = p.x
        m.y = p.y
        m.rot = rot
      }
      this.relayout(c.id, depth + 1)
    }
  }

  commit(set: (p: Partial<LabState>) => void, extra?: Partial<LabState>): void {
    const s = this.s
    const out: Partial<LabState> = { ...this.patch, ...extra }
    if (this.changed) out.items = this.items
    if (this.journal.length) out.journal = [...s.journal, ...this.journal].slice(-100)
    if (this.toasts.length) out.toasts = [...s.toasts, ...this.toasts].slice(-4)
    if (this.fx.length) out.fx = [...(out.fx ?? s.fx), ...this.fx]
    if (this.nextId !== s.nextId) out.nextId = this.nextId
    if (this.ruleAt) out.ruleAt = this.ruleAt
    if (Object.keys(out).length) set(out)
  }
}
