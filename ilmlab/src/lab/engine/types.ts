/**
 * Engine-internal types (owner: coder). Shared contracts live in src/contracts/*.
 * All amounts inside the engine are MOL. Display units (mL, g, mL gas) are derived in chemistry.ts.
 */
import type {
  AnchorName, EquipmentKind, Lesson, LocalizedText, PPE, ReactionId, SubstanceId,
} from '../../contracts/types'
import type { SpillInfo } from './spill'

export type Contents = Partial<Record<SubstanceId, number>>

export interface ItemFlags {
  /** burner/lamp lit, splint burning, igniter sparking */
  on?: boolean
  /** gas valve open (burner, cylinder) · tongs jaws open */
  open?: boolean
  intensity?: number
  /** bunsen collar 0..1 (0 yellow luminous, 1 blue) */
  airHole?: number
  /** this vessel is currently held (by the hand while dragging, or by tongs) */
  heldBy?: 'hand' | 'tongs'
  /** tongs: id of the vessel they grip */
  holding?: string
  /** splint: seconds of burning left */
  burnLeft?: number
  /** vessel: a gas mixture exploded in it — the leftover single gas is not re-tested (keeps that observation) */
  mixIgnited?: boolean
  /** igniter: seconds of visible spark left */
  sparkLeft?: number
  /** igniter: the user straightened it (visual override of the automatic lean; cleared when moved away from the flame) */
  straight?: boolean
  /** electrolyzer: coulombs passed so far (step goal 'charge') */
  chargeC?: number
  /** PPE item already worn */
  worn?: boolean
  /** printed label (bottle / tube) */
  sulfateCollectedMol?: number
  sugarCollectedMol?: number
  unattendedSeconds?: number
  saltOnFilterMol?: number
  label?: string
  /** thermometer reading °C */
  reading?: number
  /** reagent bottle: the substance it was spawned for (reagent shelf) */
  reagent?: SubstanceId
  /** bottle / wash bottle carried in pouring pose (tilted towards dir) over `target` */
  pour?: { target: string; dir: 1 | -1 }
  /** carried pourer held over a target, waiting POUR_DWELL_MS before it tips (x/y = pointer when armed) */
  pourArm?: { target: string; dir: 1 | -1; since: number; x: number; y: number }
}

/** Fast-changing physical state used for visuals (not chemistry). */
export interface ItemPhys {
  boiling: number        // 0..1
  steam: number          // 0..1
  bubbling: number       // 0..1
  condensation: number   // 0..1
  cloud: number          // 0..1 suspended precipitate
  slosh: number          // −1..1
  sloshV: number
  heatW: number          // heating power received this tick (W)
  hot: number            // tripod gauze glow 0..1
}

export interface LabItem {
  id: string
  kind: EquipmentKind
  /** top-left in stage units */
  x: number
  y: number
  attachedTo?: { id: string; anchor: AnchorName }
  contents: Contents
  tempC: number
  flags: ItemFlags
  phys: ItemPhys
  /** spawn/touch counter for stacking order inside the same z layer */
  stack: number
  /** rotation in degrees (clockwise, around the item's `grip` anchor); hand tools (tongs) + what they hold. undefined = upright */
  rot?: number
}

export type JournalKind = 'info' | 'ok' | 'warn' | 'danger'

export interface JournalEntry {
  id: number
  t: number                    // simulation time, s
  kind: JournalKind
  key?: string                 // i18n key (src/i18n/strings/lab.ts)
  vars?: Record<string, string | number>
  text?: LocalizedText         // content text (reaction observation …)
}

export interface ToastEntry extends JournalEntry {
  born: number                 // performance.now()
}

/** Short-lived stage effects positioned in stage coordinates. */
export interface FxEntry {
  id: number
  type: 'pop' | 'sparks' | 'flash'
  x: number
  y: number
  born: number                 // performance.now()
}

export interface AddedTally { ml: number; drops: number }

/** Live drop counter of the current pour (reagent bottle or tipped vessel → target). `trig` grows once per drop (Drip anim). */
export interface PourCount {
  src: string
  to: string
  ml: number
  drops: number
  trig: number
  /** true while the pour is flowing; false = finished (counter stays dimmed until the next pour) */
  active: boolean
  color: string
}

/** Fields restored by undo/redo (user actions only; time-driven physics is never reverted). */
export type UndoKey =
  | 'items' | 'ppe' | 'stackCounter' | 'stepIndex' | 'stepDone' | 'processedStations' | 'completed'
  | 'crackedVessel' | 'heatingWarning' | 'spill' | 'added' | 'reactionsDone' | 'narrated' | 'gasNoFlame'

export type UndoSnapshot = Pick<LabState, UndoKey>

export interface LabState {
  /** undo history: snapshots taken before each user action (capped; cleared by init) */
  undoStack: UndoSnapshot[]
  /** snapshots popped by undo, re-applied by redo */
  redoStack: UndoSnapshot[]
  heatingWarning: string | null
  crackedVessel: string | null
  /** what spilled from the broken vessel (SpillCard, bench puddle) */
  spill: SpillInfo | null
  /** last reaction that ran (ReactionPanel); `at` = performance.now() of the last update */
  reactionNote: { id: ReactionId; at: number } | null
  lesson: Lesson | null
  items: Record<string, LabItem>
  stackCounter: number
  ppe: PPE[]
  time: number
  timeSpeed: 1 | 5 | 20
  paused: boolean
  selectedId: string | null
  /** item whose inspector card is open */
  inspectId: string | null
  hoverId: string | null
  dragId: string | null
  /** keyboard: item picked up with Enter/arrows */
  carryId: string | null
  journal: JournalEntry[]
  toasts: ToastEntry[]
  fx: FxEntry[]
  /** per-dropper drip trigger counter (Drip anim) */
  drips: Record<string, { trigger: number; color: string; length: number }>
  /** drop counter of the latest pour (null until the first pour of the lesson) */
  pourCount: PourCount | null
  stepIndex: number
  stepDone: boolean[]
  /** real-time ms when the current step became active (hint timer) */
  stepSimulationStart: number
  stepSince: number
  /** real-time ms of the last step completion (cascade throttle) */
  lastStepAt: number
  /** index of the step whose observation is shown */
  observationStep: number | null
  hintOpen: boolean
  inspected: EquipmentKind[]
  reactionsDone: ReactionId[]
  /** per vessel per substance cumulative transferred amounts */
  added: Record<string, Partial<Record<SubstanceId, AddedTally>>>
  quizAnswers: Record<string, number>
  processedStations: string[]
  quizPassed: boolean
  completed: boolean
  soundOn: boolean
  /** rule id → real ms of last warning (cooldown) */
  ruleAt: Record<string, number>
  /** burner id → seconds gas open without flame */
  gasNoFlame: Record<string, number>
  /** vessel id + reaction id pairs already narrated in the journal */
  narrated: string[]
  nextId: number
  /** bumps when PPE slot should pulse (drag hint) */
  ppeHint: number
}
