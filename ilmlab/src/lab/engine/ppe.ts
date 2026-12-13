/**
 * PPE gate (generic, every lesson — also lessons added later, no per-lesson code):
 * - `REQUIRED_PPE` = goggles + gloves + lab coat must all be worn before the experiment can start.
 * - `gateLesson(lesson)` normalises a lesson once (cached): the first step becomes a `wear` step requiring all three
 *   (an incomplete first `wear` step is replaced, otherwise a virtual PPE step is prepended) and missing PPE items are
 *   put on the bench.
 * - The store blocks equipment/reagent actions and `checkSteps` pauses progress while `ppeComplete()` is false.
 */
import type { BenchItem, EquipmentKind, Lang, Lesson, LessonStep, LocalizedText, PPE } from '../../contracts/types'
import { translate } from '../../i18n'
import { def, restY } from './geometry'
import type { LabItem } from './types'

export const REQUIRED_PPE: readonly PPE[] = ['goggles', 'gloves', 'labCoat']

export function ppeComplete(ppe: readonly PPE[]): boolean {
  return REQUIRED_PPE.every(p => ppe.includes(p))
}

export function missingPpe(ppe: readonly PPE[]): PPE[] {
  return REQUIRED_PPE.filter(p => !ppe.includes(p))
}

const SAFETY_OFF_KINDS: EquipmentKind[] = ['bunsenBurner', 'microBurner', 'spiritLamp', 'gasCylinderH2', 'gasCylinderO2', 'tongs', 'splint']

/** Actions that make the bench SAFER stay allowed without PPE (gas off, lamp capped, tongs released, splint out). */
export function isSafetyOff(it: LabItem, zone?: 'valve' | 'collar'): boolean {
  if (!SAFETY_OFF_KINDS.includes(it.kind)) return false
  if (it.kind === 'bunsenBurner') return zone !== 'collar' && !!it.flags.open
  if (it.kind === 'microBurner') return zone === 'valve' && !!it.flags.open // closing the gas valve is safe; flame level changes need PPE
  if (it.kind === 'tongs') return !!it.flags.holding
  return !!it.flags.on || !!it.flags.open
}

const LANG_LIST: Lang[] = ['uz', 'ru', 'en']
const text = (key: string): LocalizedText => {
  const out = {} as LocalizedText
  for (const l of LANG_LIST) out[l] = translate(l, key)
  return out
}

function gateStep(id: string, base?: LessonStep): LessonStep {
  // keep the lesson's own safety notes except the ones that say gloves are not needed
  const keep = (base?.safety ?? []).filter(s => !/glove/i.test(s.en ?? ''))
  return {
    id,
    title: text('lab.ppeGate.title'),
    instruction: text('lab.ppeGate.instruction'),
    safety: [...keep, text('lab.ppeGate.safety')],
    hint: text('lab.ppeGate.hint'),
    observation: text('lab.ppeGate.observation'),
    goal: { type: 'wear', items: [...REQUIRED_PPE] },
  }
}

/** First free bench gap (searched left → right) for a PPE item; right of everything if there is none. */
function benchSpot(bench: BenchItem[], w: number): number {
  const ranges = bench.map(b => {
    const d = def(b.kind)
    return [b.x - 14, b.x + (d?.size.w ?? 100) + 14] as const
  })
  const x1 = Math.max(0, ...ranges.map(r => r[1]))
  for (let x = 10; x < x1; x += 10) if (!ranges.some(([a, b]) => x < b && x + w > a)) return x
  return x1 + 10
}

const cache = new WeakMap<Lesson, Lesson>()
const gated = new WeakSet<Lesson>()

/** Lesson with the generic PPE gate applied (idempotent, identity-stable per lesson object). */
export function gateLesson(lesson: Lesson): Lesson {
  if (gated.has(lesson)) return lesson
  const hit = cache.get(lesson)
  if (hit) return hit
  const steps = [...lesson.steps]
  const first = steps[0]
  if (first?.goal.type === 'wear') {
    const items = first.goal.items
    if (!REQUIRED_PPE.every(p => items.includes(p))) steps[0] = gateStep(first.id, first)
  } else {
    const id = steps.some(s => s.id === 'ppe') ? 'ppe-gate' : 'ppe'
    steps.unshift(gateStep(id))
  }
  const bench = [...lesson.bench]
  for (const p of REQUIRED_PPE) {
    if (bench.some(b => b.kind === p)) continue
    let id = p as string
    while (bench.some(b => b.id === id)) id += '_'
    bench.push({ id, kind: p, x: benchSpot(bench, def(p).size.w), y: restY(p) })
  }
  const out: Lesson = { ...lesson, steps, bench }
  cache.set(lesson, out)
  gated.add(out)
  return out
}
