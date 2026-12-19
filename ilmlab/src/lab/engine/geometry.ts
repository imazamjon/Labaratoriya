/**
 * Geometry: equipment metadata lookup, anchors (with safe fallbacks while the registry is a stub),
 * attachment rules (registry `accepts` ∪ engine defaults), child placement, snapping and proximity tests.
 */
import type { AnchorName, EquipmentDef, EquipmentKind, Point } from '../../contracts/types'
import { equipment } from '../equipment/registry'
import type { LabItem } from './types'

export const STAGE_W = 1600
export const STAGE_H = 900
export const BENCH_Y = 760
export const SNAP_DIST = 40

export const HEATERS: EquipmentKind[] = ['bunsenBurner', 'microBurner', 'spiritLamp']
export const CYLINDERS: EquipmentKind[] = ['gasCylinderH2', 'gasCylinderO2']
export const PPE_KINDS = ['goggles', 'gloves', 'labCoat'] as const
/** Hand-held tools stay where they are released (the hand keeps holding them) unless put down near the bench. */
export const HAND_TOOLS: EquipmentKind[] = ['dropper', 'syringe', 'splint', 'igniter', 'thermometer', 'tongs', 'spatula', 'washBottle']
/** Vessels that hold a sample (heated, reacted, inspected for contents). */
export const SAMPLE_VESSELS: EquipmentKind[] = ['testTube', 'beaker', 'erlenmeyer']
/** Liquid containers: every isVessel item (incl. bottles, dropper). */
export const LIQUID_HOLDERS: EquipmentKind[] = ['testTube', 'beaker', 'erlenmeyer', 'reagentBottle', 'washBottle', 'dropper', 'syringe', 'electrolyzer']

export function def(kind: EquipmentKind): EquipmentDef {
  return equipment[kind]
}

export function isVessel(kind: EquipmentKind): boolean {
  const d = def(kind)
  return d.isVessel || kind === 'dropper' || kind === 'syringe'
}

export function capacityMl(kind: EquipmentKind): number {
  const d = def(kind)
  if (d.capacityMl) return d.capacityMl
  return ({ testTube: 25, beaker: 250, erlenmeyer: 250, electrolyzer: 250, reagentBottle: 100, dropper: 2, washBottle: 250 } as Partial<Record<EquipmentKind, number>>)[kind] ?? 100
}

const SLOT_INDEX: Partial<Record<AnchorName, number>> = { slot1: 0, slot2: 1, slot3: 2, slot4: 3, slot5: 4, slot6: 5 }

/** Local anchor with fallbacks (stub registry has only base/mouth/grip). */
export function anchorLocal(kind: EquipmentKind, name: AnchorName): Point | undefined {
  const d = def(kind)
  const a = d.anchors[name]
  if (a) return a
  const { w, h } = d.size
  switch (name) {
    case 'base': return { x: w / 2, y: h }
    case 'grip': return { x: w / 2, y: h * 0.3 }
    case 'mouth': return d.isVessel ? { x: w / 2, y: 0 } : undefined
    case 'tip':
      if (kind === 'dropper' || kind === 'thermometer' || kind === 'tongs') return { x: w / 2, y: h }
      if (kind === 'splint' || kind === 'igniter' || kind === 'spatula') return { x: w / 2, y: 0 }
      if (kind === 'washBottle') return { x: w * 0.85, y: 0 }
      return undefined
    case 'flameTip': return HEATERS.includes(kind) ? { x: w / 2, y: -50 } : undefined
    case 'top':
      if (kind === 'tripod') return { x: w / 2, y: 0 }
      if (kind === 'retortStand') return { x: w * 0.7, y: h * 0.45 }
      return undefined
    case 'clamp': return kind === 'retortStand' ? { x: w * 0.7, y: h * 0.2 } : undefined
    case 'nozzle': return CYLINDERS.includes(kind) ? { x: w * 0.85, y: 10 } : undefined
    default: {
      const i = SLOT_INDEX[name]
      if (i !== undefined && kind === 'testTubeRack') return { x: w * (0.12 + i * 0.152), y: h * 0.3 }
      return undefined
    }
  }
}

/** A local point of an item (its own rotation applied) → stage world point. */
export function localWorld(it: LabItem, p: Point): Point {
  const q = rotateLocal(it.kind, p, it.rot ?? 0)
  return { x: it.x + q.x, y: it.y + q.y }
}

export function anchorWorld(it: LabItem, name: AnchorName): Point | undefined {
  const a = anchorLocal(it.kind, name)
  if (!a) return undefined
  if (!it.rot) return { x: it.x + a.x, y: it.y + a.y }
  const q = rotateLocal(it.kind, a, it.rot)
  return { x: it.x + q.x, y: it.y + q.y }
}

/** Rotation pivot (local units) of an item: its `grip` anchor; burners and the spirit lamp turn around their `base`. */
export function rotPivot(kind: EquipmentKind): Point {
  if (HEATERS.includes(kind)) return anchorLocal(kind, 'base') ?? { x: def(kind).size.w / 2, y: def(kind).size.h }
  return anchorLocal(kind, 'grip') ?? { x: def(kind).size.w / 2, y: def(kind).size.h / 2 }
}

/** Rotate a vector by `deg` (clockwise on screen, SVG convention). */
export function rotVec(p: Point, deg: number): Point {
  const a = (deg * Math.PI) / 180
  const c = Math.cos(a)
  const s = Math.sin(a)
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c }
}

/** A local point of `kind` after rotating the item by `deg` around its pivot (still in local units). */
export function rotateLocal(kind: EquipmentKind, p: Point, deg: number): Point {
  if (!deg) return p
  const g = rotPivot(kind)
  const r = rotVec({ x: p.x - g.x, y: p.y - g.y }, deg)
  return { x: g.x + r.x, y: g.y + r.y }
}

export function centerOf(it: LabItem): Point {
  const { w, h } = def(it.kind).size
  return { x: it.x + w / 2, y: it.y + h / 2 }
}

type Accept = { anchor: AnchorName; kinds: EquipmentKind[] }

const SLOTS: AnchorName[] = ['slot1', 'slot2', 'slot3', 'slot4', 'slot5', 'slot6']
const ENGINE_ACCEPTS: Partial<Record<EquipmentKind, Accept[]>> = {
  tripod: [{ anchor: 'top', kinds: ['beaker', 'erlenmeyer'] }],
  retortStand: [{ anchor: 'clamp', kinds: ['testTube'] }, { anchor: 'top', kinds: ['beaker', 'erlenmeyer'] }],
  testTubeRack: SLOTS.map(anchor => ({ anchor, kinds: ['testTube'] as EquipmentKind[] })),
  testTube: [{ anchor: 'mouth', kinds: ['thermometer', 'dropper', 'splint'] }],
  beaker: [{ anchor: 'mouth', kinds: ['thermometer', 'dropper'] }],
  erlenmeyer: [{ anchor: 'mouth', kinds: ['thermometer', 'dropper', 'splint'] }],
  reagentBottle: [{ anchor: 'mouth', kinds: ['dropper'] }],
  gasCylinderH2: [{ anchor: 'nozzle', kinds: ['testTube'] }],
  gasCylinderO2: [{ anchor: 'nozzle', kinds: ['testTube'] }],
}

const acceptsCache = new Map<EquipmentKind, Accept[]>()
/** Registry accepts merged with the engine defaults (union per anchor). */
export function acceptsFor(kind: EquipmentKind): Accept[] {
  const hit = acceptsCache.get(kind)
  if (hit) return hit
  const map = new Map<AnchorName, Set<EquipmentKind>>()
  for (const a of [...(def(kind).accepts ?? []), ...(ENGINE_ACCEPTS[kind] ?? [])]) {
    if (!anchorLocal(kind, a.anchor)) continue
    const s = map.get(a.anchor) ?? new Set<EquipmentKind>()
    a.kinds.forEach(k => s.add(k))
    map.set(a.anchor, s)
  }
  const out = [...map.entries()].map(([anchor, kinds]) => ({ anchor, kinds: [...kinds] }))
  acceptsCache.set(kind, out)
  return out
}

/** Where a child of `childKind` goes (its top-left) when attached to `parent` at `anchor`. */
export function childPosition(parent: LabItem, anchor: AnchorName, childKind: EquipmentKind, childRot = 0): Point {
  const p = childPositionUpright(parent, anchor, childKind)
  if (!childRot && !parent.rot) return p
  // rotated chain (e.g. tube held by turned tongs): the child's attach point is rotated around its own pivot,
  // and the "deeper into the parent" offset follows the parent's axis
  const target = anchorWorld(parent, anchor) ?? centerOf(parent)
  const local = { x: target.x - p.x, y: target.y - p.y }           // child attach point − extra offset (upright)
  const attach = childAttachLocal(anchor, childKind)
  const off = rotVec({ x: attach.x - local.x, y: attach.y - local.y }, parent.rot ?? 0)
  const q = rotateLocal(childKind, attach, childRot)
  return { x: target.x + off.x - q.x, y: target.y + off.y - q.y }
}

function childAttachLocal(anchor: AnchorName, childKind: EquipmentKind): Point {
  const cd = def(childKind)
  if (anchor === 'top' || SLOT_INDEX[anchor] !== undefined) return anchorLocal(childKind, 'base') ?? { x: cd.size.w / 2, y: cd.size.h }
  if (anchor === 'clamp' || anchor === 'tip') return anchorLocal(childKind, 'grip') ?? { x: cd.size.w / 2, y: cd.size.h * 0.25 }
  if (anchor === 'nozzle') return anchorLocal(childKind, 'mouth') ?? { x: cd.size.w / 2, y: 0 }
  if (anchor === 'mouth') return anchorLocal(childKind, 'tip') ?? { x: cd.size.w / 2, y: cd.size.h }
  return anchorLocal(childKind, 'base') ?? { x: cd.size.w / 2, y: cd.size.h }
}

function childPositionUpright(parent: LabItem, anchor: AnchorName, childKind: EquipmentKind): Point {
  const target = anchorWorld(parent, anchor) ?? centerOf(parent)
  const cd = def(childKind)
  let local: Point
  let dx = 0
  let dy = 0
  if (anchor === 'top' || SLOT_INDEX[anchor] !== undefined) {
    // rack slot anchors mark where the tube bottom rests (the rack's Front layer covers the lower tube)
    local = anchorLocal(childKind, 'base') ?? { x: cd.size.w / 2, y: cd.size.h }
  } else if (anchor === 'clamp' || anchor === 'tip') {
    local = anchorLocal(childKind, 'grip') ?? { x: cd.size.w / 2, y: cd.size.h * 0.25 }
  } else if (anchor === 'nozzle') {
    local = anchorLocal(childKind, 'mouth') ?? { x: cd.size.w / 2, y: 0 }
    dy = 6
  } else if (anchor === 'mouth') {
    local = anchorLocal(childKind, 'tip') ?? { x: cd.size.w / 2, y: cd.size.h }
    const base = anchorWorld(parent, 'base')
    const inner = base ? base.y - target.y : 100
    if (childKind === 'thermometer') dy = Math.max(10, Math.min(inner - 14, cd.size.h * 0.72))
    else if (childKind === 'dropper') dy = parent.kind === 'reagentBottle' ? Math.max(10, Math.min(inner - 30, 60)) : 12
    else if (childKind === 'splint') dy = -4
    else dy = 8
  } else {
    local = anchorLocal(childKind, 'base') ?? { x: cd.size.w / 2, y: cd.size.h }
  }
  return { x: target.x + dx - local.x, y: target.y + dy - local.y }
}

export function childrenOf(items: Record<string, LabItem>, id: string): LabItem[] {
  const out: LabItem[] = []
  for (const k in items) if (items[k].attachedTo?.id === id) out.push(items[k])
  return out
}

export function isDescendant(items: Record<string, LabItem>, id: string, ancestor: string): boolean {
  let cur = items[id]
  let guard = 0
  while (cur?.attachedTo && guard++ < 20) {
    if (cur.attachedTo.id === ancestor) return true
    cur = items[cur.attachedTo.id]
  }
  return false
}

/** Root of an attachment chain (what the hand actually moves). */
export function rootOf(items: Record<string, LabItem>, id: string): string {
  let cur = items[id]
  let guard = 0
  while (cur?.attachedTo && items[cur.attachedTo.id] && guard++ < 20) cur = items[cur.attachedTo.id]
  return cur?.id ?? id
}

export function anchorOccupied(items: Record<string, LabItem>, parentId: string, anchor: AnchorName, except?: string): boolean {
  for (const k in items) {
    const c = items[k]
    if (c.id !== except && c.attachedTo?.id === parentId && c.attachedTo.anchor === anchor) return true
  }
  return false
}

export function restY(kind: EquipmentKind): number {
  const base = anchorLocal(kind, 'base')
  return BENCH_Y - (base ? base.y : def(kind).size.h)
}

/** Visible world rectangle (set by the Stage from its fitted viewBox). Items are kept inside it. */
export const view = { x: 0, y: 0, w: STAGE_W, h: STAGE_H }
export function setView(v: { x: number; y: number; w: number; h: number }): void {
  view.x = v.x; view.y = v.y; view.w = v.w; view.h = v.h
}

export function clampToStage(kind: EquipmentKind, p: Point): Point {
  const { w, h } = def(kind).size
  const x0 = view.x, x1 = view.x + view.w, y0 = view.y
  return {
    x: Math.max(x0 - w * 0.2, Math.min(x1 - w * 0.8, p.x)),
    y: Math.max(y0 - h * 0.15, Math.min(BENCH_Y + 60 - h, p.y)),
  }
}

export function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

/** Distance from p to segment ab. */
export function distToSegment(p: Point, a: Point, b: Point): number {
  const vx = b.x - a.x, vy = b.y - a.y
  const len2 = vx * vx + vy * vy || 1
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / len2))
  return Math.hypot(p.x - (a.x + t * vx), p.y - (a.y + t * vy))
}

/** Visible flame column of a heater: from the flame tip down to the burner mouth. */
export function flameSegment(heater: LabItem): [Point, Point] | null {
  const tip = anchorWorld(heater, 'flameTip')
  if (!tip) return null
  // bunsen art: flame from the barrel top (local y 61) up to flameTip (y 4) → 57 units; spirit lamp ≈ 40
  const len = heater.kind === 'spiritLamp' ? 40 : 57
  // the flame column turns with the heater (rotation around its base)
  const d = rotVec({ x: 0, y: len }, heater.rot ?? 0)
  return [tip, { x: tip.x + d.x, y: tip.y + d.y }]
}

/** Point where the gas leaves the burner (igniter must be close to it). */
export function burnerMouth(heater: LabItem): Point | null {
  const seg = flameSegment(heater)
  return seg ? seg[1] : null
}

/**
 * How well a heater heats a vessel (0 = not at all). The vessel base must sit above (or in) the flame,
 * horizontally aligned with the flame tip.
 */
export function heatCoupling(heater: LabItem, vessel: LabItem): number {
  const tip = anchorWorld(heater, 'flameTip')
  const base = anchorWorld(vessel, 'base')
  if (!tip || !base) return 0
  const w = def(vessel.kind).size.w
  const dx = Math.abs(base.x - tip.x)
  if (dx > Math.max(18, w * 0.42)) return 0
  const dy = tip.y - base.y          // >0 → vessel bottom above the flame tip
  if (dy < -80 || dy > 75) return 0
  const vertical = dy > 25 ? Math.max(0.2, 1 - (dy - 25) / 50) : 1
  const horizontal = 1 - 0.4 * (dx / Math.max(18, w * 0.42))
  return vertical * horizontal
}

/** Stage point (world) → nearest vessel whose mouth is close to it. */
export function vesselNearPoint(items: Record<string, LabItem>, p: Point, exclude: string[], radius = 55): LabItem | null {
  let best: LabItem | null = null
  let bestD = radius
  for (const k in items) {
    const v = items[k]
    if (exclude.includes(v.id) || !LIQUID_HOLDERS.includes(v.kind) || v.kind === 'dropper' || v.kind === 'syringe' || v.kind === 'washBottle') continue
    const m = anchorWorld(v, 'mouth')
    if (!m) continue
    const base = anchorWorld(v, 'base') ?? m
    // inside the vessel column counts too (tip lowered into the vessel)
    const dx = Math.abs(p.x - m.x)
    const inside = dx < def(v.kind).size.w * 0.45 && p.y >= m.y - 10 && p.y <= base.y
    const d = inside ? 0 : dist(p, m)
    if (d < bestD) { bestD = d; best = v }
  }
  return best
}
