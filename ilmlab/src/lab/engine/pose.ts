/**
 * Hand poses while carrying a tool (user feedback):
 * - reagentBottle / washBottle tilt ~110° around their grip so the spout points down into the vessel below;
 *   the carried position is pulled ("magnet") so the tilted spout sits right above the target mouth.
 * - dropper stays vertical; its tip is pulled to be exactly above a nearby vessel mouth.
 * Pure geometry: used by the store (dragTo), physics (pour flow) and the Stage (rotation, stream).
 */
import type { EquipmentKind, Point } from '../../contracts/types'
import { anchorLocal, anchorWorld, burnerMouth, def, HEATERS, isDescendant, LIQUID_HOLDERS, localWorld, SAMPLE_VESSELS } from './geometry'
import { isGasBurner } from './burners'
import type { LabItem } from './types'

export const POUR_TOOLS: EquipmentKind[] = ['reagentBottle', 'washBottle', 'beaker', 'erlenmeyer', 'testTube', 'electrolyzer']
/** pour flow while tilted, mL per real second */
export const POUR_ML_S: Partial<Record<EquipmentKind, number>> = { reagentBottle: 0.25, washBottle: 3 }

/**
 * Pouring needs intent (user report: a beaker carried past another open vessel tipped over and emptied itself):
 * the carried vessel must be held still over the target for POUR_DWELL_MS before it tips, and it must be either
 * - lifted clear above the target's mouth (its base above the rim: pouring from a height, from the side), or
 * - held over the target, "ustma-ust" (user report: bringing one vessel over another no longer mixed them):
 *   its body above the target's mouth and its rim POUR_LIFT higher than the target's rim. A tube just lifted out of
 *   a rack, or a beaker parked beside another one, is not over the neighbour's mouth, so it does not tip.
 * Open vessels (no spout) poured from a height also need their rim right above the mouth; bottles keep the wider "magnet" window.
 */
export const POUR_DWELL_MS = 350
/** Pointer may wander this far (stage units) during the dwell. */
export const POUR_DWELL_SLOP = 14
/** How high above the target's mouth an open vessel's spout may hang and still pour (stage units). Dwell keeps passing-by safe. */
export const POUR_REACH_OPEN = 300
/** Sideways slack for an open vessel's spout over the mouth. Straight above, the lip sits ~60 px off centre, so this must cover that. */
export const POUR_REACH_X_OPEN = 75
/** Held over the target: its rim must be at least this much higher than the target's rim (stage units). */
export const POUR_LIFT = 24
/** Held over the target: the target's mouth may lie this far outside the carried body, sideways (stage units). */
export const POUR_OVER_SLACK = 10
/** The tilted spout may start this far below the target's rim: the hand then lifts it just above the mouth. */
const POUR_BELOW = 50
const OPEN_VESSELS: EquipmentKind[] = ['beaker', 'erlenmeyer', 'testTube', 'electrolyzer']
/** Vessels a carried bottle or vessel (or one tipped by tongs) pours into. */
export const POUR_TARGETS: EquipmentKind[] = [...SAMPLE_VESSELS, 'electrolyzer']

export function tiltDeg(kind: EquipmentKind): number {
  return kind === 'washBottle' ? 100 : 110
}

/** An igniter whose tip is within this distance of an open gas burner's outlet (or a spirit lamp wick) tilts toward it. */
export const IGNITER_AIM_RANGE = 120
export const IGNITER_AIM_DEG = 35
/** Largest lean (deg) when the igniter follows the cursor. */
export const IGNITER_FOLLOW_DEG = 50
/** Spirit lamp wick (local units, top of the wick holder). */
const LAMP_WICK_LOCAL: Point = { x: 45, y: 34 }

/** World point of a spirit lamp's wick, following the lamp's rotation. */
export function lampWickPoint(lamp: LabItem): Point {
  return localWorld(lamp, LAMP_WICK_LOCAL)
}

/**
 * Visual tilt (deg, + = clockwise around the grip) of an igniter near an open gas burner or a spirit lamp; 0 when none is near.
 * The nozzle leans toward the stage `pointer` (same space as items), clamped to ±IGNITER_FOLLOW_DEG;
 * without a pointer it leans toward the burner's gas point / the lamp wick.
 */
export function igniterAimDeg(items: Record<string, LabItem>, it: LabItem, pointer: Point | null = null): number {
  if (it.kind !== 'igniter') return 0
  const tip = anchorWorld(it, 'tip')
  const grip = anchorWorld(it, 'grip')
  if (!tip || !grip) return 0
  let best: Point | null = null
  let bestD = IGNITER_AIM_RANGE
  for (const k in items) {
    const h = items[k]
    let mouth: Point | null
    if (isGasBurner(h.kind)) {
      if (!h.flags.open) continue
      mouth = burnerMouth(h)
    } else if (h.kind === 'spiritLamp') {
      mouth = lampWickPoint(h)
    } else continue
    if (!mouth) continue
    const d = Math.hypot(mouth.x - tip.x, mouth.y - tip.y)
    if (d < bestD) { bestD = d; best = mouth }
  }
  if (!best) return 0
  const target = pointer ?? best
  const dx = target.x - grip.x
  const dy = target.y - grip.y
  if (Math.hypot(dx, dy) < 1) return best.x >= grip.x ? IGNITER_AIM_DEG : -IGNITER_AIM_DEG
  // the nozzle points up at rest: angle from "up", clockwise positive
  const deg = (Math.atan2(dx, -dy) * 180) / Math.PI
  return Math.max(-IGNITER_FOLLOW_DEG, Math.min(IGNITER_FOLLOW_DEG, deg))
}

function rot(p: Point, deg: number): Point {
  const a = (deg * Math.PI) / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c }
}

export function spoutLocal(kind: EquipmentKind): Point | undefined {
  return anchorLocal(kind, kind === 'washBottle' ? 'tip' : 'mouth')
}

/** World position of the spout when the item is tilted by dir × tiltDeg around its grip. */
export function spoutWorld(it: LabItem, dir: number): Point | null {
  const g = anchorLocal(it.kind, 'grip')
  const m = spoutLocal(it.kind)
  if (!g || !m) return null
  const r = rot({ x: m.x - g.x, y: m.y - g.y }, dir * tiltDeg(it.kind))
  return { x: it.x + g.x + r.x, y: it.y + g.y + r.y }
}

export interface PourFind { target: string; dir: 1 | -1; dx: number; dy: number }

/**
 * Vessel to pour into from a carried bottle or vessel: the tilted spout is near and above its mouth,
 * or the carried vessel is held over it (see POUR_LIFT).
 * `keep` / `keepDir` = the vessel it is already pouring into and its tilt: while that vessel stays in the wide window
 * no other vessel takes the stream over, and the tilt only flips when the other side is clearly closer (no flicker).
 */
export function findPour(items: Record<string, LabItem>, it: LabItem, keep?: string, keepDir?: 1 | -1): PourFind | null {
  if (!POUR_TOOLS.includes(it.kind)) return null
  const open = OPEN_VESSELS.includes(it.kind)
  const size = def(it.kind).size
  const bottom = it.y + size.h // base of the carried item, upright
  const rim = it.y + (spoutLocal(it.kind)?.y ?? 0) // its mouth, upright
  const cx = it.x + size.w / 2
  let best: PourFind | null = null
  let bestD = Infinity
  let bestKept = false
  for (const dir of [1, -1] as const) {
    const sp = spoutWorld(it, dir)
    if (!sp) continue
    for (const k in items) {
      const v = items[k]
      if (v.id === it.id || !POUR_TARGETS.includes(v.kind) || isDescendant(items, v.id, it.id)) continue
      const m = anchorWorld(v, 'mouth')
      if (!m) continue
      const ddx = m.x - sp.x
      const ddy = m.y - sp.y // > 0: mouth below the spout
      // every pourer (bottle, washBottle, beaker…) may hang its spout this high above the mouth
      if (ddy > POUR_REACH_OPEN) continue
      const d = Math.abs(ddx) + Math.max(0, -ddy) * 0.6
      // the tilted spout is near the mouth (the "magnet" window) / the carried body is over the mouth
      const near = d < 80
      const over = Math.abs(m.x - cx) <= size.w / 2 + POUR_OVER_SLACK
      const kept = v.id === keep
      let rank = d
      if (kept) {
        // already pouring into it: the wide window, so the stream does not flicker
        if (ddy < -POUR_BELOW || !(near || over)) continue
        if (keepDir && dir !== keepDir) rank += 40
      } else if (bestKept) {
        continue
      } else if (bottom <= m.y + 8) {
        // lifted clear above the target's mouth: for a beaker / flask / tube the spout must be over the mouth
        // (it may hang high above, as when pouring from a height)
        if (!near || (open ? ddy < 0 || Math.abs(ddx) > POUR_REACH_X_OPEN : ddy < -POUR_BELOW)) continue
      } else {
        // held over the target, its rim higher than the target's rim
        if (!over || rim > m.y - POUR_LIFT || ddy < -POUR_BELOW) continue
        // the vessel right under the carried body wins; of its two tilts, the one that needs the shorter slide
        rank = Math.abs(m.x - cx) + Math.abs(ddx) * 0.1
      }
      if ((kept && !bestKept) || rank < bestD) {
        bestD = rank
        bestKept = kept
        best = { target: v.id, dir, dx: ddx, dy: ddy < 16 ? ddy - 16 : 0 }
      }
    }
  }
  return best
}

/** Dropper (or syringe) carried near a vessel: horizontal pull so its tip is exactly above (or in) the mouth. */
export function dropperAlign(items: Record<string, LabItem>, it: LabItem): { target: string; dx: number } | null {
  if (it.kind !== 'dropper' && it.kind !== 'syringe') return null
  const tip = anchorWorld(it, 'tip')
  if (!tip) return null
  let best: { target: string; dx: number } | null = null
  let bestD = 46
  for (const k in items) {
    const v = items[k]
    if (v.id === it.id || !LIQUID_HOLDERS.includes(v.kind) || v.kind === 'dropper' || v.kind === 'syringe' || v.kind === 'washBottle') continue
    const m = anchorWorld(v, 'mouth')
    if (!m) continue
    const ddy = m.y - tip.y
    if (ddy < -60 || ddy > 150) continue
    const ddx = m.x - tip.x
    if (Math.abs(ddx) < bestD) { bestD = Math.abs(ddx); best = { target: v.id, dx: ddx } }
  }
  return best
}

// ───────── rotation by the hand (mouse wheel / Q E) ─────────

/** Tools the user may turn with the wheel / Q E. Generic: add more kinds here later. */
export const ROTATABLE: EquipmentKind[] = ['tongs', 'spiritLamp', 'bunsenBurner', 'microBurner']
/** Degrees per wheel notch / key press; Shift = fine step. */
export const ROT_STEP = 5
export const ROT_STEP_FINE = 1
/** Rotation range (degrees, clockwise positive). */
export const ROT_MIN = -170
export const ROT_MAX = 170
/** Burners and the spirit lamp only lean this far (deg) so the flame stays usable. */
export const HEATER_ROT_MAX = 45
/** A vessel held by turned tongs pours once it is tilted at least this much (mouth below the bottom). */
export const HELD_POUR_DEG = 95
/** pour flow from a vessel tipped by tongs, mL per real second */
export const HELD_POUR_ML_S: Partial<Record<EquipmentKind, number>> = { testTube: 1, beaker: 4, erlenmeyer: 3, electrolyzer: 4 }

export function clampRot(deg: number, kind?: EquipmentKind): number {
  const lim = kind && HEATERS.includes(kind) ? HEATER_ROT_MAX : ROT_MAX
  return Math.max(-lim, Math.min(lim, Math.round(deg * 10) / 10))
}

/** Vessel below the mouth of a vessel tipped over by the tongs (pours into it). */
export function findHeldPour(items: Record<string, LabItem>, v: LabItem): { target: string; dir: 1 | -1 } | null {
  const rot = v.rot ?? 0
  if (Math.abs(rot) < HELD_POUR_DEG || !SAMPLE_VESSELS.includes(v.kind)) return null
  const sp = anchorWorld(v, 'mouth')
  if (!sp) return null
  let best: string | null = null
  let bestD = Infinity
  for (const k in items) {
    const u = items[k]
    if (u.id === v.id || !POUR_TARGETS.includes(u.kind) || u.flags.heldBy === 'tongs' || isDescendant(items, u.id, v.id)) continue
    const m = anchorWorld(u, 'mouth')
    if (!m) continue
    const dy = m.y - sp.y
    const dx = Math.abs(m.x - sp.x)
    if (dy < -20 || dy > 260 || dx > 70) continue
    const d = dx + Math.max(0, dy) * 0.3
    if (d < bestD) { bestD = d; best = u.id }
  }
  return best ? { target: best, dir: rot > 0 ? 1 : -1 } : null
}
