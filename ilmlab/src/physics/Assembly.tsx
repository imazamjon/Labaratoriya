/**
 * Apparatus assembly: the student carries each part from the shelf to its empty place on the stage.
 * Drag (mouse / touch) or tap a part, then tap its place. Keyboard: focus a part, Enter selects, Enter again places it.
 * Wrong place → a hint and the right place lights up.
 */
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import {
  Anchor, Battery, Beaker, Box, CheckCircle2, CircleDot, Construction, Cylinder, Droplets, Gauge, Hand, Lock, Minus, MoveDiagonal2,
  Aperture, DraftingCompass, Flame, Flashlight, Lightbulb, Thermometer, Truck,
  RectangleHorizontal, Ruler, Scale, SlidersHorizontal, Spline, Timer, ToggleLeft, Weight, Zap,
  Apple, Armchair, Bean, Beef, Bird, Bone, Brain, Bug, Calculator, Carrot, Droplet, Ear, Egg, Eye, Fish, Flower2, Heart, HeartPulse,
  Layers, Leaf, Microscope, Milk, Nut, Pipette, Rabbit, Scissors, Sheet, Shell, Snail, Sprout, Sun, Table2, TestTube, TreeDeciduous,
  Wheat, Wind, Worm, Activity, type LucideIcon,
} from 'lucide-react'
import type { PartIcon, PhysicsPart } from '../content/physics'
import { useT, useTr } from '../i18n'
import { cn, focusRing } from '../ui'

const ICONS: Record<PartIcon, LucideIcon> = {
  stand: Construction, ball: CircleDot, stopwatch: Timer, battery: Battery, meter: Gauge, resistor: Zap, rheostat: SlidersHorizontal,
  key: ToggleLeft, scale: Scale, cylinder: Cylinder, water: Droplets, body: Box, spring: Spline, weight: Weight, ruler: Ruler,
  chute: MoveDiagonal2, stopper: RectangleHorizontal, platform: Minus, beaker: Beaker, dynamometer: Anchor,
  thermometer: Thermometer, hotwater: Flame, lamp: Lightbulb, mirror: RectangleHorizontal, laser: Flashlight, protractor: DraftingCompass, lens: Aperture, cart: Truck,
  microscope: Microscope, slide: RectangleHorizontal, pipette: Pipette, testtube: TestTube, leaf: Leaf, plant: Sprout, tree: TreeDeciduous,
  flower: Flower2, carrot: Carrot, bean: Bean, apple: Apple, wheat: Wheat, worm: Worm, bug: Bug, fish: Fish, bird: Bird, snail: Snail,
  rabbit: Rabbit, shell: Shell, neuron: Activity, brain: Brain, hand: Hand, heart: Heart, pulse: HeartPulse, lungs: Wind, eye: Eye,
  ear: Ear, bone: Bone, food: Apple, milk: Milk, egg: Egg, meat: Beef, nut: Nut, scissors: Scissors, sun: Sun, paper: Sheet,
  table: Table2, chair: Armchair, calculator: Calculator, drop: Droplet, flame: Flame, layers: Layers,
}

export interface Assembly {
  placed: ReadonlySet<string>
  /** Parts whose place is shown now (missing, prerequisites on the bench). */
  open: string[]
  done: boolean
  /** Part being carried or selected. */
  active: string | null
  /** Slot to light up (after a wrong attempt). */
  hint?: string
  message: { kind: 'ok' | 'wrong' | 'info'; text: string } | null
  tryPlace: (partId: string, slotId: string | null) => void
  select: (partId: string | null) => void
  onSlot: (slotId: string) => void
  setCarry: (partId: string | null) => void
}

export function useAssembly(parts: PhysicsPart[]): Assembly {
  const t = useT()
  const tr = useTr()
  const [placed, setPlaced] = useState<ReadonlySet<string>>(() => new Set())
  const [selected, setSelected] = useState<string | null>(null)
  const [carry, setCarry] = useState<string | null>(null)
  const [hint, setHint] = useState<string | undefined>()
  const [message, setMessage] = useState<Assembly['message']>(null)

  const open = parts.filter(p => !placed.has(p.id) && (!p.requires || placed.has(p.requires))).map(p => p.id)
  const done = parts.length === 0 || parts.every(p => placed.has(p.id))
  const name = useCallback((id: string) => tr(parts.find(p => p.id === id)?.name), [parts, tr])
  const slotName = useCallback((id: string) => { const p = parts.find(x => x.id === id); return tr(p?.slot ?? p?.name) }, [parts, tr])

  const tryPlace = useCallback((partId: string, slotId: string | null) => {
    if (!slotId) return
    if (slotId === partId) {
      const next = new Set(placed)
      next.add(partId)
      setPlaced(next)
      setSelected(null)
      setHint(undefined)
      const all = parts.every(p => next.has(p.id))
      setMessage(all ? { kind: 'ok', text: t('physics.asm.done') } : { kind: 'info', text: t('physics.asm.placed', { part: name(partId) }) })
    } else {
      setHint(partId)
      setMessage({ kind: 'wrong', text: t('physics.asm.wrong', { part: name(partId), slot: slotName(slotId) }) })
    }
  }, [placed, parts, t, name, slotName])

  const select = useCallback((partId: string | null) => {
    setSelected(partId)
    setHint(undefined)
    if (partId) setMessage({ kind: 'info', text: t('physics.asm.selected', { part: name(partId) }) })
  }, [t, name])

  const onSlot = useCallback((slotId: string) => {
    if (selected) tryPlace(selected, slotId)
    else setMessage({ kind: 'info', text: t('physics.asm.pickFirst') })
  }, [selected, tryPlace, t])

  return { placed, open, done, active: carry ?? selected, hint, message, tryPlace, select, onSlot, setCarry }
}

/** Shelf with the parts still to place; drag a part onto the stage (any element with data-slot). */
export function PartsShelf({ parts, asm }: { parts: PhysicsPart[]; asm: Assembly }) {
  const t = useT()
  const tr = useTr()
  const [ghost, setGhost] = useState<{ id: string; x: number; y: number } | null>(null)
  const drag = useRef<{ id: string; x0: number; y0: number; moved: boolean } | null>(null)
  /** Time of the last drop: the click that follows a drag release is ignored. */
  const droppedAt = useRef(0)

  // global move / up while dragging
  useEffect(() => {
    if (!ghost) return
    const move = (e: PointerEvent) => {
      const d = drag.current
      if (!d) return
      if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 6) d.moved = true
      setGhost({ id: d.id, x: e.clientX, y: e.clientY })
    }
    const up = (e: PointerEvent) => {
      const d = drag.current
      drag.current = null
      setGhost(null)
      asm.setCarry(null)
      if (!d || !d.moved) return
      droppedAt.current = performance.now()
      const slotEl = document.elementsFromPoint(e.clientX, e.clientY).map(el => el.closest('[data-slot]')).find(Boolean)
      asm.tryPlace(d.id, slotEl?.getAttribute('data-slot') ?? null)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
    }
  }, [ghost, asm])

  const onPointerDown = (e: ReactPointerEvent, p: PhysicsPart) => {
    if (e.button !== 0) return
    drag.current = { id: p.id, x0: e.clientX, y0: e.clientY, moved: false }
    asm.setCarry(p.id)
    setGhost({ id: p.id, x: e.clientX, y: e.clientY })
  }
  const onClick = (p: PhysicsPart) => {
    if (performance.now() - droppedAt.current < 300) return
    asm.select(asm.active === p.id ? null : p.id)
  }
  const onKeyDown = (e: KeyboardEvent, p: PhysicsPart) => {
    if ((e.key === 'Enter' || e.key === ' ') && asm.active === p.id) {
      e.preventDefault()
      asm.tryPlace(p.id, p.id)
    }
  }

  const remaining = parts.filter(p => !asm.placed.has(p.id))
  const ghostPart = ghost ? parts.find(p => p.id === ghost.id) : undefined
  const GhostIcon = ghostPart ? ICONS[ghostPart.icon] : null

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <p className="m-0 flex items-center gap-1.5 text-sm font-semibold text-ink"><Hand aria-hidden="true" className="size-4 text-gold" />{t('physics.asm.shelf')}</p>
        <span className="text-xs font-semibold tabular-nums text-ink-soft">{t('physics.asm.count', { n: parts.length - remaining.length, total: parts.length })}</span>
      </div>
      <ul className="m-0 flex list-none gap-2 overflow-x-auto p-0 pb-1">
        {remaining.map(p => {
          const Icon = ICONS[p.icon]
          const locked = !!p.requires && !asm.placed.has(p.requires)
          const active = asm.active === p.id
          const req = p.requires ? parts.find(x => x.id === p.requires) : undefined
          return (
            <li key={p.id} className="shrink-0">
              <button
                type="button"
                disabled={locked}
                aria-pressed={active}
                title={locked && req ? t('physics.asm.needs', { part: tr(req.name) }) : undefined}
                onPointerDown={e => !locked && onPointerDown(e, p)}
                onClick={() => onClick(p)}
                onKeyDown={e => onKeyDown(e, p)}
                className={cn(
                  'flex w-[104px] touch-none select-none flex-col items-center gap-1.5 rounded-xl border bg-surface px-2 py-2.5 text-center text-xs font-semibold text-ink shadow-card transition-[box-shadow,border-color,transform]',
                  locked ? 'cursor-not-allowed border-line opacity-45' : 'cursor-grab border-line hover:-translate-y-0.5 hover:border-line-strong active:cursor-grabbing',
                  active && 'border-brand ring-2 ring-brand/30',
                  focusRing,
                )}
              >
                <span className={cn('flex size-10 items-center justify-center rounded-lg', active ? 'bg-brand text-white' : 'bg-brand-soft text-brand')}>
                  {locked ? <Lock aria-hidden="true" className="size-5" /> : <Icon aria-hidden="true" className="size-5" />}
                </span>
                <span className="line-clamp-2 leading-tight">{tr(p.name)}</span>
              </button>
            </li>
          )
        })}
      </ul>
      {asm.message && (
        <p
          role="status"
          className={cn(
            'm-0 flex items-start gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium',
            asm.message.kind === 'wrong' ? 'bg-warn-soft text-warn' : asm.message.kind === 'ok' ? 'bg-ok-soft text-ok' : 'bg-surface-2 text-ink-soft',
          )}
        >
          {asm.message.kind === 'ok' && <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" />}
          {asm.message.text}
        </p>
      )}
      {ghost && ghostPart && GhostIcon && drag.current?.moved && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-brand bg-surface px-3 py-2 text-xs font-bold text-ink shadow-raised"
          style={{ left: ghost.x, top: ghost.y }}
        >
          <GhostIcon className="size-5 text-brand" />{tr(ghostPart.name)}
        </div>
      )}
    </div>
  )
}
