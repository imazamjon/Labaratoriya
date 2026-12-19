/**
 * Lab store (zustand). One store for the active lesson; `init(lesson)` rebuilds it.
 * Actions are small transactions (Work) so only changed items get new identities.
 */
import { create } from 'zustand'
import { reportQuiz } from '../../account/sync'
import type { AnchorName, EquipmentKind, Lesson, PPE, Point, SubstanceId } from '../../contracts/types'
import { equipment } from '../equipment/registry'
import { sound } from '../../anim'
import { addInto, DEFAULT_MOLL, liquidMl, molFromSpec, phaseOf, reagentLabel, sub } from './chemistry'
import {
  acceptsFor, anchorLocal, anchorOccupied, anchorWorld, BENCH_Y, childPosition, clampToStage, def, dist,
  HAND_TOOLS, isDescendant, isVessel, PPE_KINDS, restY, SAMPLE_VESSELS, setView, SNAP_DIST, STAGE_W, view,
} from './geometry'
import { stopLoops, tick as runTick } from './physics'
import { clampRot, dropperAlign, findHeldPour, findPour, igniterAimDeg, POUR_DWELL_MS, POUR_DWELL_SLOP, POUR_TOOLS, ROTATABLE } from './pose'
import { autoIgniteAtBurner, igniterMissHint, releaseTongs, useItem, type UseOpts } from './tools'
import { isGasBurner } from './burners'
import { gateLesson, isSafetyOff, ppeComplete } from './ppe'
import type { Contents, ItemFlags, ItemPhys, LabItem, LabState, UndoKey, UndoSnapshot } from './types'
import { Work } from './work'

export const ROOM_C = 22

export function zeroPhys(): ItemPhys {
  return { boiling: 0, steam: 0, bubbling: 0, condensation: 0, cloud: 0, slosh: 0, sloshV: 0, heatW: 0, hot: 0 }
}

function baseState(): LabState {
  return {
    undoStack: [], redoStack: [],
    heatingWarning: null, crackedVessel: null, spill: null, reactionNote: null, lesson: null, items: {}, stackCounter: 0, ppe: [], time: 0, timeSpeed: 1, paused: false,
    selectedId: null, inspectId: null, hoverId: null, dragId: null, carryId: null,
    journal: [], toasts: [], fx: [], drips: {}, pourCount: null,
    stepIndex: 0, stepDone: [], stepSimulationStart: 0, stepSince: 0, lastStepAt: 0, observationStep: null, hintOpen: false,
    processedStations: [], inspected: [], reactionsDone: [], added: {}, quizAnswers: {}, quizPassed: false, completed: false,
    soundOn: sound.enabled, ruleAt: {}, gasNoFlame: {}, narrated: [], nextId: 1, ppeHint: 0,
  }
}

function layoutAttached(items: Record<string, LabItem>): void {
  // parents first: repeat until positions settle (chains are short)
  for (let pass = 0; pass < 4; pass++) {
    for (const it of Object.values(items)) {
      if (!it.attachedTo) continue
      const p = items[it.attachedTo.id]
      if (!p) { it.attachedTo = undefined; continue }
      const pos = childPosition(p, it.attachedTo.anchor, it.kind)
      it.x = pos.x
      it.y = pos.y
    }
  }
}

function buildItems(lesson: Lesson): Record<string, LabItem> {
  const items: Record<string, LabItem> = {}
  lesson.bench.forEach((b, i) => {
    if (!equipment[b.kind]) return
    const contents: Contents = {}
    for (const c of b.contents ?? []) addInto(contents, molFromSpec(c))
    const flags: ItemFlags = {}
    if (b.label) flags.label = b.label
    if (b.kind === 'reagentBottle' && b.contents?.length) {
      const main = b.contents.find(c => c.substance !== 'water') ?? b.contents[0]
      flags.reagent = main.substance
      // indicators etc. (non-aqueous, non-water) get their localized name at render time (Stage)
      if (!flags.label && ['aqueous', 'water'].includes(phaseOf(main.substance))) flags.label = reagentLabel(main.substance, main.molL)
    }
    if (b.kind === 'bunsenBurner') { flags.airHole = 0; flags.intensity = 1 }
    if (b.kind === 'microBurner') flags.intensity = 1
    if (b.kind === 'spiritLamp') flags.intensity = 1
    if (b.kind === 'thermometer') flags.reading = ROOM_C
    if (b.kind === 'tongs') flags.open = true
    if (b.kind === 'washBottle' && !b.contents?.length) contents.water = 250 / 18.015
    items[b.id] = { id: b.id, kind: b.kind, x: b.x, y: b.y, attachedTo: b.attachedTo, contents, tempC: ROOM_C, flags, phys: zeroPhys(), stack: i }
  })
  for (const it of Object.values(items)) {
    if (it.attachedTo && (!items[it.attachedTo.id] || it.attachedTo.id === it.id)) it.attachedTo = undefined
    if (it.attachedTo) continue
    const ry = restY(it.kind)
    if (!HAND_TOOLS.includes(it.kind) || it.y > ry || ry - it.y < 90) it.y = ry
    const c = clampToStage(it.kind, it)
    it.x = c.x
  }
  layoutAttached(items)
  return items
}

let dragOrigin: Point | null = null

// ── undo history ──────────────────────────────────────────────────────────
// Snapshots are taken right before the first change of a user action (copy-on-write: a snapshot just keeps
// references to the old records). Physics ticks never push. Consecutive changes of one group merge into one step.
const UNDO_LIMIT = 100
/** burst groups (held button, wheel) merge while calls keep coming closer than this */
const BURST_MS = 800
const UNDO_KEYS: UndoKey[] = [
  'items', 'ppe', 'stackCounter', 'stepIndex', 'stepDone', 'processedStations', 'completed',
  'crackedVessel', 'heatingWarning', 'spill', 'added', 'reactionsDone', 'narrated', 'gasNoFlame',
]
type GroupSpec = { mode: 'gesture' | 'burst'; key: string; end?: boolean }
/** user actions that are one undo step across many calls (drag: pick → moves → drop; held button / wheel: burst) */
const UNDO_GROUPS: Partial<Record<'pickUp' | 'dragTo' | 'drop' | 'rotateItem' | 'use', (id: string) => GroupSpec>> = {
  pickUp: id => ({ mode: 'gesture', key: 'drag:' + id }),
  dragTo: id => ({ mode: 'gesture', key: 'drag:' + id }),
  drop: id => ({ mode: 'gesture', key: 'drag:' + id, end: true }),
  rotateItem: id => ({ mode: 'burst', key: 'rot:' + id }),
  use: id => ({ mode: 'burst', key: 'use:' + id }),
}
/** group of the user action running now (set by withUndoGroups); null = discrete action */
let group: { key: string; mode: GroupSpec['mode'] } | null = null
/** drag gesture still in progress: every move merges into its first snapshot until drop */
let openGesture: string | null = null
let lastGroupKey: string | null = null
let lastGroupAt = 0
/** true while the physics tick runs: its time-driven changes are not user actions */
let ticking = false

function snapshotOf(s: LabState): UndoSnapshot {
  const out = {} as Record<UndoKey, unknown>
  for (const k of UNDO_KEYS) out[k] = s[k]
  return out as UndoSnapshot
}

function resetUndoGroups(): void {
  group = null
  openGesture = null
  lastGroupKey = null
  lastGroupAt = 0
}

/** Patch that pushes the pre-action snapshot, or {} when this change continues the group already recorded. */
function undoPatch(s: LabState): Partial<LabState> {
  const now = performance.now()
  const g = group
  if (g) {
    const merge = g.key === openGesture || (g.mode === 'burst' && g.key === lastGroupKey && now - lastGroupAt < BURST_MS)
    lastGroupAt = now
    if (merge) return {}
  }
  lastGroupKey = g?.key ?? null
  openGesture = g?.mode === 'gesture' ? g.key : null
  lastGroupAt = now
  return { undoStack: [...s.undoStack, snapshotOf(s)].slice(-UNDO_LIMIT), redoStack: [] }
}

/** Store setter that records an undo snapshot whenever an undoable field really changes (not during ticks). */
function recordingSet(rawSet: (p: Partial<LabState>) => void, get: () => LabState) {
  return (p: Partial<LabState>) => {
    const s = get()
    if (!ticking && UNDO_KEYS.some(k => k in p && p[k] !== s[k])) rawSet({ ...p, ...undoPatch(s) })
    else rawSet(p)
  }
}

/** Wraps the grouped actions so each call runs with its group (see UNDO_GROUPS). */
function withUndoGroups<T extends object>(store: T): T {
  const out = store as unknown as Record<string, (...a: unknown[]) => unknown>
  for (const name of Object.keys(UNDO_GROUPS) as (keyof typeof UNDO_GROUPS)[]) {
    const spec = UNDO_GROUPS[name]
    const fn = out[name]
    if (!spec || !fn) continue
    out[name] = (...args: unknown[]) => {
      const g = spec(args[0] as string)
      group = { key: g.key, mode: g.mode }
      try { return fn(...args) } finally {
        group = null
        if (g.end) openGesture = null
      }
    }
  }
  return store
}

/** Best compatible anchor for `it` near its current position. */
export function findSnap(items: Record<string, LabItem>, it: LabItem, exclude: string[] = []): { parent: LabItem; anchor: AnchorName; pos: Point } | null {
  let best: { parent: LabItem; anchor: AnchorName; pos: Point } | null = null
  let bestD = Infinity
  const tip = anchorWorld(it, 'tip')
  const mouth = anchorWorld(it, 'mouth')
  for (const P of Object.values(items)) {
    if (P.id === it.id || exclude.includes(P.id) || isDescendant(items, P.id, it.id)) continue
    if (P.flags.worn) continue
    for (const acc of acceptsFor(P.kind)) {
      if (!acc.kinds.includes(it.kind)) continue
      if (anchorOccupied(items, P.id, acc.anchor, it.id)) continue
      const pos = childPosition(P, acc.anchor, it.kind)
      const target = anchorWorld(P, acc.anchor)
      let d: number
      let limit = SNAP_DIST
      if (acc.anchor === 'mouth' && target) {
        const probe = tip ?? { x: it.x + def(it.kind).size.w / 2, y: it.y + def(it.kind).size.h }
        const base = anchorWorld(P, 'base') ?? target
        const inside = Math.abs(probe.x - target.x) < def(P.kind).size.w * 0.45 && probe.y >= target.y - 8 && probe.y <= base.y
        d = inside ? 0 : dist(probe, target)
        limit = 60
      } else if (acc.anchor === 'nozzle' && target && mouth) {
        d = dist(mouth, target)
        limit = 60
      } else {
        d = dist(pos, it)
        if (acc.anchor === 'clamp') limit = 55
      }
      if (d < limit && d < bestD) { bestD = d; best = { parent: P, anchor: acc.anchor, pos } }
    }
  }
  return best
}

/** Free bench spot inside the visible area, searched from the right edge leftwards. */
function freeSpot(items: Record<string, LabItem>, w: number): number {
  const taken = Object.values(items)
    .filter(i => !i.attachedTo)
    .map(i => {
      const s = def(i.kind).size
      return [i.x - 12, i.x + s.w + 12] as const
    })
  const x0 = view.x + 20
  const x1 = view.x + view.w - w - 20
  for (let x = x1; x >= x0; x -= 10) if (!taken.some(([a, b]) => x < b && x + w > a)) return x
  return x1
}

/** Horizontal/vertical extent of the initial layout (Stage fits its viewBox to it). */
export function contentExtent(items: Record<string, LabItem>): { x0: number; x1: number; y0: number } {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity
  for (const it of Object.values(items)) {
    const s = def(it.kind).size
    x0 = Math.min(x0, it.x)
    x1 = Math.max(x1, it.x + s.w)
    y0 = Math.min(y0, it.y - (HEATERS_SET.has(it.kind) ? 40 : 0))
  }
  if (!Number.isFinite(x0)) return { x0: 0, x1: 1200, y0: 300 }
  // a little room on the right for bottles taken from the reagent shelf
  return { x0: Math.max(-100, x0 - 20), x1: x1 + 90, y0: Math.min(y0 - 40, 440) }
}
const HEATERS_SET = new Set<EquipmentKind>(['bunsenBurner', 'microBurner', 'spiritLamp'])

export interface LabActions {
  init(lesson: Lesson): void
  reset(): void
  dispose(): void
  tick(dt: number): void
  setTimeSpeed(v: 1 | 5 | 20): void
  togglePause(): void
  setSound(on: boolean): void
  setHover(id: string | null): void
  openInspector(id: string | null): void
  select(id: string | null): void
  pickUp(id: string): string | null
  dragTo(id: string, x: number, y: number): void
  drop(id: string, opts?: { overPpe?: boolean }): void
  use(id: string, opts?: UseOpts): void
  wear(p: PPE): void
  takeOff(p: PPE): void
  spawnReagent(s: SubstanceId): void
  answer(qid: string, idx: number): void
  resetQuiz(): void
  showHint(): void
  dismissToast(id: number): void
  setCarry(id: string | null): void
  /** turn a rotatable tool (tongs; a vessel held by tongs turns its tongs) by `deltaDeg` (clockwise +) */
  rotateItem(id: string, deltaDeg: number): void
  /** igniter only: straighten it (true) so it stops leaning toward the flame, or let it lean again (false) */
  setIgniterStraight(id: string, straight: boolean): void
  /** undo the last user action (Ctrl+Z, ↶ button, mouse back button) */
  undo(): void
  /** re-apply the last undone action (Ctrl+Shift+Z / Ctrl+Y) */
  redo(): void
}

export type LabStore = LabState & LabActions

export const useLab = create<LabStore>()((rawSet, get) => {
  const set = recordingSet(rawSet, get)

  /** Restores the previous (undo) or the undone (redo) snapshot; physics values are kept as they are now. */
  const stepHistory = (dir: 'undo' | 'redo') => {
    const s = get()
    const from = dir === 'undo' ? s.undoStack : s.redoStack
    const snap = from[from.length - 1]
    if (!snap || !s.lesson) return
    const cur = snapshotOf(s)
    const now = performance.now()
    const items = snap.items
    const alive = (id: string | null) => (id && items[id] ? id : null)
    const stepChanged = snap.stepIndex !== s.stepIndex
    const w = new Work(s)
    w.log('info', dir === 'undo' ? 'log.undo' : 'log.redo')
    resetUndoGroups()
    w.commit(rawSet, {
      ...snap,
      undoStack: dir === 'undo' ? s.undoStack.slice(0, -1) : [...s.undoStack, cur].slice(-UNDO_LIMIT),
      redoStack: dir === 'undo' ? [...s.redoStack, cur].slice(-UNDO_LIMIT) : s.redoStack.slice(0, -1),
      selectedId: alive(s.selectedId),
      inspectId: alive(s.inspectId),
      hoverId: alive(s.hoverId),
      dragId: null,
      carryId: null,
      reactionNote: null,
      pourCount: s.pourCount ? { ...s.pourCount, active: false } : null,
      ...(stepChanged ? { stepSince: now, stepSimulationStart: now, observationStep: null, hintOpen: false } : {}),
    })
  }

  return withUndoGroups<LabStore>({
  ...baseState(),

  init(lesson0) {
    // generic PPE gate: first step = goggles + gloves + lab coat, missing PPE items put on the bench
    const lesson = gateLesson(lesson0)
    stopLoops()
    setView({ x: 0, y: 0, w: STAGE_W, h: 900 })
    const now = performance.now()
    resetUndoGroups() // a new lesson starts with an empty history (no revival of earlier snapshots)
    rawSet({
      ...baseState(),
      lesson,
      items: buildItems(lesson),
      stackCounter: lesson.bench.length,
      stepDone: lesson.steps.map(() => false),
      stepSince: now,
      lastStepAt: now,
      soundOn: sound.enabled,
    })
  },

  reset() {
    const l = get().lesson
    if (l) get().init(l)
  },

  dispose() {
    stopLoops()
  },

  tick(dt) {
    const s0 = get()
    const w = new Work(s0)
    ticking = true
    try {
      // the held item is dragged by the pointer (dragId) or carried from the keyboard (carryId): both can arm a pour
      const held = s0.dragId ?? s0.carryId
      if (held) armPour(w, held)
      runTick(w, dt)
      w.commit(set)
    } finally {
      ticking = false
    }
  },

  undo() { stepHistory('undo') },
  redo() { stepHistory('redo') },

  setTimeSpeed(v) { set({ timeSpeed: v }) },
  togglePause() { set({ paused: !get().paused }) },
  setSound(on) {
    sound.setEnabled(on)
    if (!on) stopLoops()
    set({ soundOn: on })
  },

  setHover(id) { if (get().hoverId !== id) set({ hoverId: id }) },

  openInspector(id) {
    const s = get()
    if (s.inspectId === id) return
    const patch: Partial<LabState> = { inspectId: id }
    const it = id ? s.items[id] : null
    if (it && !s.inspected.includes(it.kind)) patch.inspected = [...s.inspected, it.kind]
    set(patch)
  },

  select(id) { if (get().selectedId !== id) set({ selectedId: id }) },

  setCarry(id) { set({ carryId: id }) },

  setIgniterStraight(id, straight) {
    const s = get()
    const it = s.items[id]
    if (!it || it.kind !== 'igniter' || !!it.flags.straight === straight) return
    const w = new Work(s)
    w.mut(id).flags.straight = straight || undefined
    w.commit(set)
  },

  rotateItem(id, deltaDeg) {
    const s = get()
    const tid = rotTargetOf(s, id)
    if (!tid) return
    const it = s.items[tid]
    const next = clampRot((it.rot ?? 0) + deltaDeg, it.kind)
    if (next === (it.rot ?? 0)) return
    const w = new Work(s)
    const m = w.mut(tid)
    m.rot = next || undefined
    w.relayout(tid)
    if (m.flags.holding && w.items[m.flags.holding]) {
      const v = w.mut(m.flags.holding)
      if (liquidMl(v.contents) > 0.05) v.phys.sloshV = Math.max(-4, Math.min(4, v.phys.sloshV + deltaDeg * 0.04))
    }
    syncHeldPour(w, tid)
    w.commit(set)
  },

  pickUp(id) {
    const s = get()
    let it = s.items[id]
    if (!it || !def(it.kind).draggable || it.flags.worn) return null
    if (it.flags.heldBy === 'tongs') {
      const holder = Object.values(s.items).find(t => t.kind === 'tongs' && t.flags.holding === it.id)
      if (holder) it = holder
    }
    const w = new Work(s)
    // PPE gate: nothing but PPE (and tongs that already hold something) can be picked up without goggles + gloves + coat
    if (!(PPE_KINDS as readonly string[]).includes(it.kind) && !(it.kind === 'tongs' && it.flags.holding) && ppeBlocked(w)) {
      w.commit(set)
      return null
    }
    // nitrile gloves are NOT heat protection (content request): > 50 °C only with tongs
    if (isVessel(it.kind) && it.kind !== 'dropper' && it.tempC > 50) {
      w.log('danger', 'warn.hot', { t: Math.round(it.tempC) })
      sound.play('warning')
      w.commit(set)
      return null
    }
    const m = w.mut(it.id)
    m.attachedTo = undefined
    if (SAMPLE_VESSELS.includes(m.kind) || m.kind === 'reagentBottle') m.flags.heldBy = 'hand'
    m.stack = s.stackCounter + 1
    dragOrigin = { x: m.x, y: m.y }
    w.commit(set, { stackCounter: s.stackCounter + 1, dragId: it.id, selectedId: it.id })
    return it.id
  },

  dragTo(id, x, y) {
    const s = get()
    const it = s.items[id]
    if (!it) return
    const w = new Work(s)
    const p = clampToStage(it.kind, { x, y })
    const m = w.mut(id)
    const x0 = m.x
    m.x = p.x
    m.y = p.y
    // an igniter moved away from every open flame loses its straightened override (it leans again when brought back)
    if (m.kind === 'igniter' && m.flags.straight && igniterAimDeg(w.items, m) === 0) m.flags.straight = undefined
    // hand poses: bottles tilt over a vessel (spout pulled above its mouth), dropper tip aligned over the mouth
    if (POUR_TOOLS.includes(m.kind)) {
      const cur = m.flags.pour
      const f = findPour(w.items, m, cur?.target, cur?.dir)
      if (f && cur && f.target === cur.target) {
        // already pouring: follow the mouth
        m.x += f.dx
        m.y += f.dy
        if (cur.dir !== f.dir) m.flags.pour = { target: f.target, dir: f.dir }
      } else if (f) {
        // over a new target: tip only after holding still (tick → armPour), never while just passing by
        if (cur) m.flags.pour = undefined
        const arm = m.flags.pourArm
        if (!arm || arm.target !== f.target || Math.hypot(arm.x - x, arm.y - y) > POUR_DWELL_SLOP) {
          m.flags.pourArm = { target: f.target, dir: f.dir, since: Date.now(), x, y }
        }
      } else {
        if (cur) m.flags.pour = undefined
        if (m.flags.pourArm) m.flags.pourArm = undefined
      }
    } else if (m.kind === 'dropper' || m.kind === 'syringe') {
      const a = dropperAlign(w.items, m)
      if (a) m.x += a.dx
    }
    const dx = m.x - x0
    if (liquidMl(m.contents) > 0.05) m.phys.sloshV = Math.max(-4, Math.min(4, m.phys.sloshV - dx * 0.012))
    if (m.flags.holding && w.items[m.flags.holding]) {
      const v = w.mut(m.flags.holding)
      v.phys.sloshV = Math.max(-4, Math.min(4, v.phys.sloshV - dx * 0.012))
    }
    w.relayout(id)
    if (m.flags.holding) syncHeldPour(w, id)
    // igniter tip entering an open burner's outlet zone lights it automatically (no button)
    if (m.kind === 'igniter') autoIgniteAtBurner(w, m)
    w.commit(set)
  },

  drop(id, opts = {}) {
    const s = get()
    const it = s.items[id]
    if (!it) { set({ dragId: null, carryId: null }); return }
    const w = new Work(s)
    const m = w.mut(id)
    if (m.flags.heldBy === 'hand') m.flags.heldBy = undefined
    if (m.flags.pour) m.flags.pour = undefined // the hand puts the bottle down upright
    if (m.flags.pourArm) m.flags.pourArm = undefined
    const kind = m.kind
    const size = def(kind).size

    if (opts.overPpe && (PPE_KINDS as readonly string[]).includes(kind)) {
      if (dragOrigin) { m.x = dragOrigin.x; m.y = dragOrigin.y }
      wearInto(w, kind as PPE)
      w.commit(set, { dragId: null, carryId: null })
      return
    }

    if (kind === 'tongs') {
      dropTongs(w, m.id)
      w.commit(set, { dragId: null, carryId: null })
      return
    }

    const snap = findSnap(w.items, m)
    const baseY = anchorWorld(m, 'base')?.y ?? m.y + size.h
    if (snap) {
      m.attachedTo = { id: snap.parent.id, anchor: snap.anchor }
      m.x = snap.pos.x
      m.y = snap.pos.y
      sound.play('clink', { volume: isVessel(kind) ? 0.6 : 0.35 })
      w.log('info', 'log.placed', { a: kind, b: snap.parent.kind }, undefined, false)
    } else if (HAND_TOOLS.includes(kind) && baseY < BENCH_Y - 80) {
      // the hand keeps holding the tool where it was released
    } else {
      m.y = restY(kind)
      const c = clampToStage(kind, m)
      m.x = c.x
      if (isVessel(kind)) sound.play('clink', { volume: 0.45 })
    }
    if (liquidMl(m.contents) > 0.05) m.phys.sloshV += 0.8
    w.relayout(id)
    if (m.kind === 'igniter') {
      autoIgniteAtBurner(w, m)
      // released beside an unlit lamp / burner instead of at its wick / outlet: say where the tip must go
      if (!w.items[id].flags.on) igniterMissHint(w, w.items[id])
    }
    w.commit(set, { dragId: null, carryId: null })
  },

  use(id, opts) {
    const s = get()
    const it = s.items[id]
    if (!it) return
    const w = new Work(s)
    if (!(PPE_KINDS as readonly string[]).includes(it.kind) && !isSafetyOff(it, opts?.zone) && ppeBlocked(w)) {
      w.commit(set)
      return
    }
    const goal = s.lesson?.steps[s.stepIndex]?.goal
    if (goal?.type === 'process' && goal.station === id && !s.processedStations.includes(id)) {
      if (s.lesson?.id==='potassium-sulfate' && id==='beaker') {
        const sample=w.mut(id)
        sample.contents.potassiumSulfate=liquidMl(sample.contents)*.18/174.26
      }
      if (s.lesson?.id === 'beet-sugar' && id === 'beet') {
        const sample = w.mut(id)
        sample.contents.sucrose = 8 / 342.3
      }
      w.patch.processedStations = [...s.processedStations, id]
    }
    if ((PPE_KINDS as readonly string[]).includes(it.kind)) {
      if (it.flags.worn) takeOffInto(w, it.kind as PPE)
      else wearInto(w, it.kind as PPE)
    } else useItem(w, id, opts)
    w.commit(set)
  },

  wear(p) { const w = new Work(get()); wearInto(w, p); w.commit(set) },
  takeOff(p) { const w = new Work(get()); takeOffInto(w, p); w.commit(set) },

  spawnReagent(subId) {
    const s = get()
    const w = new Work(s)
    if (ppeBlocked(w)) { w.commit(set); return }
    const lesson = s.lesson
    const molL = lesson?.bench.flatMap(b => b.contents ?? []).find(c => c.substance === subId && c.molL)?.molL ?? DEFAULT_MOLL[subId]
    const sel = s.selectedId ? s.items[s.selectedId] : null
    if (sel?.kind === 'dropper') {
      const m = w.mut(sel.id)
      const c: Contents = {}
      addInto(c, molFromSpec({ substance: subId, ml: 1, molL }))
      m.contents = c
      m.tempC = ROOM_C
      sound.play('pour', { volume: 0.35, pitch: 1.4 })
      w.log('info', 'log.dropperFilled', { f: sub(subId).formula })
      if (sub(subId).hazards.includes('corrosive') && !s.ppe.includes('gloves')) w.warn('gloves', 'warn.noGlovesCorrosive')
      w.commit(set)
      return
    }
    const existing = Object.values(s.items).find(i => i.kind === 'reagentBottle' && i.flags.reagent === subId)
    if (existing) {
      w.log('info', 'log.bottleHere', { f: sub(subId).formula })
      w.commit(set, { selectedId: existing.id })
      return
    }
    const id = `bottle-${subId}-${w.nextId++}`
    const kind: EquipmentKind = 'reagentBottle'
    const contents: Contents = {}
    const ph = phaseOf(subId)
    if (ph === 'gas') { w.log('info', 'hint.gasFromCylinder'); w.commit(set); return }
    addInto(contents, molFromSpec(ph === 'solid' ? { substance: subId, g: 20 } : { substance: subId, ml: 50, molL }))
    const x = freeSpot(w.items, def(kind).size.w)
    w.addItem({
      id, kind, x, y: restY(kind), contents, tempC: ROOM_C,
      flags: { label: ph === 'aqueous' || ph === 'water' ? reagentLabel(subId, molL) : undefined, reagent: subId },
      phys: zeroPhys(), stack: s.stackCounter + 1,
    })
    sound.play('clink', { volume: 0.5 })
    w.log('info', 'log.bottlePlaced', { f: sub(subId).formula }, undefined, false)
    w.commit(set, { stackCounter: s.stackCounter + 1, selectedId: id })
  },

  answer(qid, idx) {
    const s = get()
    if (!s.lesson || s.quizAnswers[qid] !== undefined) return
    const quizAnswers = { ...s.quizAnswers, [qid]: idx }
    const q = s.lesson.quiz
    const patch: Partial<LabState> = { quizAnswers }
    const right = q.filter(x => quizAnswers[x.id] === x.correct).length
    if (q.every(x => quizAnswers[x.id] !== undefined)) {
      reportQuiz(s.lesson.id, right, q.length) // signed-in student → server (no-op otherwise)
      if (right >= Math.ceil(q.length * 0.8)) {
        patch.quizPassed = true
        sound.play('success')
      } else sound.play('warning')
    } else sound.play(q.find(x => x.id === qid)?.correct === idx ? 'click' : 'warning', { volume: 0.5 })
    set(patch)
  },

  resetQuiz() { set({ quizAnswers: {} }) },
  showHint() { set({ hintOpen: true }) },
  dismissToast(id) { set({ toasts: get().toasts.filter(t => t.id !== id) }) },
  })
})

function wearInto(w: Work, p: PPE): void {
  const ppe = w.get('ppe')
  if (ppe.includes(p)) return
  w.patch.ppe = [...ppe, p]
  for (const it of Object.values(w.items)) if (it.kind === p) w.mut(it.id).flags.worn = true
  sound.play('click', { pitch: 1.1 })
  w.log('ok', 'log.wear', { a: p })
}

const PPE_BLOCK_MS = 2500
let ppeBlockAt = 0

/** PPE gate for equipment/reagent actions: true (+ warning toast, PPE slot pulse) when not all PPE is worn. */
function ppeBlocked(w: Work): boolean {
  if (!w.s.lesson || ppeComplete(w.get('ppe'))) return false
  w.patch.ppeHint = w.get('ppeHint') + 1
  const now = performance.now()
  if (now - ppeBlockAt > PPE_BLOCK_MS) {
    ppeBlockAt = now
    w.log('warn', 'warn.ppeFirst')
    sound.play('warning')
  }
  return true
}

function takeOffInto(w: Work, p: PPE): void {
  const ppe = w.get('ppe')
  if (!ppe.includes(p)) return
  w.patch.ppe = ppe.filter(x => x !== p)
  for (const it of Object.values(w.items)) if (it.kind === p) w.mut(it.id).flags.worn = false
  sound.play('click', { pitch: 0.9 })
  w.log('info', 'log.takeOff', { a: p }, undefined, false)
  // taking PPE off mid-lesson pauses progress (checkSteps) — progress itself is kept
  if (w.s.lesson && !w.get('completed') && w.get('stepDone')[0]) {
    w.patch.ppeHint = w.get('ppeHint') + 1
    w.warn('ppe-paused', 'warn.ppePaused')
  }
}

function dropTongs(w: Work, tid: string): void {
  const t = w.mut(tid)
  const size = def('tongs').size
  if (t.flags.holding && w.items[t.flags.holding]) {
    const v = w.items[t.flags.holding]
    const snap = findSnap(w.items, v, [tid])
    const vBase = anchorWorld(v, 'base')?.y ?? v.y + def(v.kind).size.h
    let placed = false
    if (snap) {
      const vm = w.mut(v.id)
      vm.attachedTo = { id: snap.parent.id, anchor: snap.anchor }
      vm.x = snap.pos.x
      vm.y = snap.pos.y
      placed = true
    } else if (vBase > BENCH_Y - 50) {
      const vm = w.mut(v.id)
      vm.attachedTo = undefined
      vm.y = restY(v.kind)
      placed = true
    }
    if (placed) {
      const vm = w.mut(v.id)
      vm.flags.heldBy = undefined
      vm.flags.pour = undefined
      vm.rot = undefined
      if (liquidMl(vm.contents) > 0.05) vm.phys.sloshV += 0.8
      w.relayout(v.id)
      t.flags.holding = undefined
      t.flags.open = true
      t.rot = undefined
      // put the tongs down next to the vessel
      t.x = Math.min(STAGE_W - size.w - 10, vm.x + def(v.kind).size.w + 14)
      t.y = restY('tongs')
      sound.play('clink', { volume: 0.5 })
      w.log('info', 'log.tongsRelease', { a: v.kind }, undefined, false)
    }
    return
  }
  // try to grab a vessel with the jaws
  const tip = anchorWorld(t, 'tip')
  if (tip) {
    let best: LabItem | null = null
    let bestD = 60
    for (const v of Object.values(w.items)) {
      if (!SAMPLE_VESSELS.includes(v.kind) || v.flags.heldBy === 'tongs') continue
      const g = anchorWorld(v, 'grip')
      if (!g) continue
      const d = dist(g, tip)
      if (d < bestD) { bestD = d; best = v }
    }
    if (best) {
      const g = anchorWorld(best, 'grip')!
      // the hand straightens the tongs to grip a standing vessel
      t.rot = undefined
      const tipL = anchorLocal('tongs', 'tip')!
      t.x = g.x - tipL.x
      t.y = g.y - tipL.y
      t.flags.holding = best.id
      t.flags.open = false
      const vm = w.mut(best.id)
      vm.attachedTo = { id: tid, anchor: 'tip' }
      vm.flags.heldBy = 'tongs'
      w.relayout(tid)
      sound.play('clink', { volume: 0.4, pitch: 1.4 })
      w.log('ok', 'log.tongsGrab', { a: best.kind }, undefined, false)
      return
    }
  }
  const baseY = anchorWorld(t, 'base')?.y ?? t.y + size.h
  if (baseY >= BENCH_Y - 80) { t.y = restY('tongs'); t.rot = undefined }
}

/** Item that rotates when `id` is turned: the tongs themselves, or the tongs holding `id`. */
function rotTargetOf(s: LabState, id: string | null): string | null {
  if (!id) return null
  const it = s.items[id]
  if (!it || it.flags.worn) return null
  if (ROTATABLE.includes(it.kind)) return it.id
  if (it.flags.heldBy === 'tongs') {
    const holder = Object.values(s.items).find(t => t.flags.holding === it.id && ROTATABLE.includes(t.kind))
    if (holder) return holder.id
  }
  return null
}

/** Rotatable item for the current selection / drag / keyboard carry, or null (→ the wheel zooms instead). */
export function rotationTarget(s: LabState): string | null {
  return rotTargetOf(s, s.dragId) ?? rotTargetOf(s, s.carryId) ?? rotTargetOf(s, s.selectedId)
}

/** Stage wheel contract: true → the wheel turns the selected tool (tongs); false → the wheel zooms the stage. */
export function wheelRotatesSelection(s: LabState): boolean {
  return rotationTarget(s) !== null
}

/** A carried pourer held still over the same target for POUR_DWELL_MS tips over and starts pouring. */
function armPour(w: Work, id: string): void {
  const it = w.items[id]
  const arm = it?.flags.pourArm
  if (!it || !arm || it.flags.pour || Date.now() - arm.since < POUR_DWELL_MS) return
  const f = findPour(w.items, it)
  const m = w.mut(id)
  m.flags.pourArm = undefined
  if (!f || f.target !== arm.target) return
  m.x += f.dx
  m.y += f.dy
  m.flags.pour = { target: f.target, dir: f.dir }
  if (liquidMl(m.contents) > 0.05) sound.play('pour', { volume: 0.45 })
  w.relayout(id)
}

/** A vessel held by turned tongs pours into the vessel under its mouth once tipped past HELD_POUR_DEG. */
function syncHeldPour(w: Work, tongsId: string): void {
  const vid = w.items[tongsId]?.flags.holding
  if (!vid || !w.items[vid]) return
  const v = w.items[vid]
  const f = findHeldPour(w.items, v)
  const cur = v.flags.pour
  if (f) {
    if (cur?.target === f.target && cur.dir === f.dir) return
    const m = w.mut(vid)
    if (!cur && liquidMl(m.contents) > 0.05) sound.play('pour', { volume: 0.45 })
    m.flags.pour = f
  } else if (cur) w.mut(vid).flags.pour = undefined
}

export const ITEM_ORDER = (a: LabItem, b: LabItem) => def(a.kind).z - def(b.kind).z || a.stack - b.stack

export { STAGE_W, BENCH_Y }
export { REQUIRED_PPE, ppeComplete, missingPpe, gateLesson } from './ppe'
