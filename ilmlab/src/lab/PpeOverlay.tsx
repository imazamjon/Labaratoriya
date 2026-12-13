/**
 * Worn-PPE visibility on the stage (every lesson, wide and narrow layouts):
 * - <PpeStatus/>: compact always-visible badge at the top of the stage — goggles / gloves / lab coat,
 *   green when worn, red when missing (tap a red one to put it on); pulses when an action was blocked by the PPE gate.
 * - <HeldHands/>: a hand gripping whatever is held/dragged — blue nitrile glove when gloves are worn, bare skin
 *   otherwise; white coat sleeve when the lab coat is worn.
 * - useHandCursor(): gloved-hand mouse cursor over the stage while gloves are worn (sets --lab-grab / --lab-grabbing).
 */
import { useEffect, useState, type CSSProperties } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { useLang, useT } from '../i18n'
import { cn } from '../ui'
import { anchorWorld, BENCH_Y, def, HAND_TOOLS, PPE_KINDS } from './engine/geometry'
import { ppeComplete, REQUIRED_PPE } from './engine/ppe'
import { useLab } from './engine/store'
import type { LabItem, LabState } from './engine/types'
import { kindName } from './text'

// ───────────────────────── cursor ─────────────────────────

const GLOVE =
  'M15 86 L14 70 C9 66 3 52 1.5 42 C1 37 5 35 7 38 C10 43 12 47 14 49 L13.6 22 C13.6 16.5 20.4 16.5 20.4 22 L20.6 31 Q20.8 33 21 31 ' +
  'L21 15 C21 9.5 28.6 9.5 28.6 15 L28.8 31 Q29 33 29.2 31 L29.2 18 C29.2 12.5 36.4 12.5 36.4 18 L36.6 32 Q36.8 34 37 32 ' +
  'L37 27 C37 22 43 22 43 27 L43 58 C43 64 41.5 68 41 70 L42 86 Z'

function cursorUrl(closed: boolean, fallback: string): string {
  const tf = closed ? "transform='translate(0 18) scale(1 0.78)'" : ''
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='-22 4 88 88'><g ${tf}>` +
    `<path d='${GLOVE}' fill='white' stroke='white' stroke-width='9' stroke-linejoin='round'/>` +
    `<path d='${GLOVE}' fill='#3d7cd0' stroke='#163a70' stroke-width='3' stroke-linejoin='round'/>` +
    `<path d='M14.6 78 L42.4 78' stroke='#a9cdf5' stroke-width='5'/></g></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 17 3, ${fallback}`
}
const GLOVE_GRAB = cursorUrl(false, 'grab')
const GLOVE_GRABBING = cursorUrl(true, 'grabbing')

/** Style for the stage wrapper: gloved-hand cursor while gloves are worn. Items use `var(--lab-grab, grab)`. */
export function useHandCursor(): CSSProperties | undefined {
  const gloves = useLab(s => s.ppe.includes('gloves'))
  if (!gloves) return undefined
  return { '--lab-grab': GLOVE_GRAB, '--lab-grabbing': GLOVE_GRABBING, cursor: GLOVE_GRAB } as CSSProperties
}

// ───────────────────────── status badge ─────────────────────────

export function PpeStatus() {
  const t = useT()
  const { lang } = useLang()
  const ppe = useLab(s => s.ppe)
  const hint = useLab(s => s.ppeHint)
  const paused = useLab(s => !!s.stepDone[0] && !s.completed)
  const ok = ppeComplete(ppe)
  const [pulse, setPulse] = useState(false)
  useEffect(() => {
    if (!hint) return
    setPulse(true)
    const id = window.setTimeout(() => setPulse(false), 1200)
    return () => window.clearTimeout(id)
  }, [hint])
  return (
    <div
      role="group"
      aria-label={t('lab.ppe.status')}
      data-ppe-status=""
      onPointerDown={e => e.stopPropagation()}
      className={cn(
        'absolute left-1/2 top-2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full bg-surface/90 p-1 shadow-sm ring-1 backdrop-blur-sm transition-shadow',
        ok ? 'ring-ok/40' : 'ring-danger/60',
        pulse && !ok && 'animate-pulse ring-4 ring-danger',
      )}
    >
      {REQUIRED_PPE.map(p => {
        const worn = ppe.includes(p)
        const View = def(p).View
        const { w, h } = def(p).size
        const name = kindName(p, lang)
        const label = t(worn ? 'lab.ppe.itemWorn' : 'lab.ppe.itemMissing', { a: name })
        return (
          <button
            key={p}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={worn}
            onClick={() => { if (!worn) useLab.getState().wear(p) }}
            className={cn(
              'relative grid size-8 shrink-0 place-items-center rounded-full border-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
              worn ? 'cursor-default border-ok bg-ok-soft' : 'cursor-pointer border-danger bg-danger-soft hover:bg-danger/15',
            )}
          >
            <svg viewBox={`-6 -6 ${w + 12} ${h + 12}`} className={cn('size-6', !worn && 'opacity-55 grayscale')} aria-hidden="true">
              <View id={`ppe-status-${p}`} />
            </svg>
            <span
              aria-hidden="true"
              className={cn('absolute -bottom-1 -right-1 grid size-4 place-items-center rounded-full text-[10px] font-bold leading-none text-white ring-2 ring-surface', worn ? 'bg-ok' : 'bg-danger')}
            >
              {worn ? '✓' : '!'}
            </span>
          </button>
        )
      })}
      <span className={cn('hidden whitespace-nowrap px-1.5 text-xs font-semibold sm:inline', ok ? 'text-ok' : 'text-danger')}>
        {t(ok ? 'lab.ppe.ready' : paused ? 'lab.ppe.paused' : 'lab.ppe.needed')}
      </span>
    </div>
  )
}

// ───────────────────────── hands on held items ─────────────────────────

const PPE_SET = new Set<string>(PPE_KINDS)

/** Items currently in the student's hand: dragged/carried, or a hand tool held up in the air after release. */
function heldItems(s: LabState): LabItem[] {
  const out: LabItem[] = []
  const seen = new Set<string>()
  const add = (id: string | null) => {
    const it = id ? s.items[id] : undefined
    if (!it || seen.has(it.id) || it.flags.worn) return
    seen.add(it.id)
    out.push(it)
  }
  add(s.dragId)
  add(s.carryId)
  for (const it of Object.values(s.items)) {
    if (!HAND_TOOLS.includes(it.kind) || it.attachedTo || PPE_SET.has(it.kind)) continue
    const base = anchorWorld(it, 'base')?.y ?? it.y + def(it.kind).size.h
    if (base < BENCH_Y - 80) add(it.id)
  }
  return out
}

function Hand({ x, y, rot, gloved, coat }: { x: number; y: number; rot: number; gloved: boolean; coat: boolean }) {
  const fill = gloved ? 'url(#lab-hand-glove)' : 'url(#lab-hand-skin)'
  const stroke = gloved ? '#163a70' : '#9a6446'
  const crease = gloved ? 'rgba(10,30,70,0.45)' : 'rgba(120,70,45,0.45)'
  return (
    <g transform={`translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}`}>
      {/* sleeve: white lab coat when worn, otherwise a dark shirt cuff */}
      <path d="M40 -17 L86 -6 L80 34 L36 22 Z" fill={coat ? '#f4f7f9' : '#46566a'} stroke={coat ? '#a9b4bc' : '#2c3846'} strokeWidth={1.2} strokeLinejoin="round" />
      {coat && <path d="M42 -12 L47 20" stroke="#c2ccd3" strokeWidth={1.4} />}
      {/* glove cuff / wrist */}
      <rect x={24} y={-17} width={22} height={39} rx={6} fill={fill} stroke={stroke} strokeWidth={1.2} />
      {gloved && <path d="M40 -16 L40 21" stroke="#a9cdf5" strokeWidth={3} strokeOpacity={0.7} />}
      {/* back of the hand */}
      <rect x={-2} y={-21} width={32} height={44} rx={12} fill={fill} stroke={stroke} strokeWidth={1.2} />
      {/* four fingers wrapped round the item */}
      {[-20, -9, 2, 13].map(fy => (
        <rect key={fy} x={-15} y={fy} width={24} height={10.5} rx={5.2} fill={fill} stroke={stroke} strokeWidth={1.1} />
      ))}
      <path d="M-6 -15 L-6 21" stroke={crease} strokeWidth={0.9} />
      {/* thumb over the top */}
      <path d="M8 -19 C2 -28 -10 -29 -15 -24 C-17 -21 -14 -18 -9 -18 L4 -14 Z" fill={fill} stroke={stroke} strokeWidth={1.1} strokeLinejoin="round" />
      {/* sheen */}
      <path d="M3 -16 C10 -18 18 -17 24 -12" fill="none" stroke="#ffffff" strokeOpacity={gloved ? 0.45 : 0.3} strokeWidth={2} strokeLinecap="round" />
    </g>
  )
}

export function HeldHands() {
  const gloved = useLab(s => s.ppe.includes('gloves'))
  const coat = useLab(s => s.ppe.includes('labCoat'))
  const items = useLab(useShallow(heldItems))
  if (!items.length) return null
  return (
    <g pointerEvents="none" aria-hidden="true" data-held-hands="">
      <defs>
        <linearGradient id="lab-hand-glove" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a9be6" />
          <stop offset="0.55" stopColor="#3d7cd0" />
          <stop offset="1" stopColor="#22508f" />
        </linearGradient>
        <linearGradient id="lab-hand-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6d2b4" />
          <stop offset="1" stopColor="#d9a27e" />
        </linearGradient>
      </defs>
      {items.map(it => {
        const g = anchorWorld(it, 'grip') ?? { x: it.x + def(it.kind).size.w / 2, y: it.y + def(it.kind).size.h / 2 }
        return <Hand key={it.id} x={g.x} y={g.y} rot={it.rot ?? 0} gloved={gloved} coat={coat} />
      })}
    </g>
  )
}

