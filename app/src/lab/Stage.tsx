/**
 * The lab stage: one <svg viewBox="0 0 1600 900"> with the bench, every placed item, effects,
 * plus an HTML overlay (inspector card, action bar) in the same scaled box.
 * Pointer Events → drag & drop with snapping; mouse hover / touch long-press → inspector; keyboard support.
 */
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from 'react'
import { useShallow } from 'zustand/react/shallow'
import { Drip, LodContext, lodForZoom, PopFlash, Sparks, Stream, usePrefersReducedMotion } from '../anim'
import { tr, useLang, useT } from '../i18n'
import { cn } from '../ui'
import { itemActions } from './actions'
import { beakerLevel, erlenmeyerLevel, testTubeLevel } from './equipment/registry'
import { liquidMl, sub } from './engine/chemistry'
import { computeVisual } from './engine/visual'
import { anchorLocal, anchorWorld, BENCH_Y, capacityMl, def, isDescendant, isVessel, localWorld, rotPivot, setView } from './engine/geometry'
import { igniterAimDeg, POUR_TOOLS, ROT_STEP, ROT_STEP_FINE, spoutWorld, tiltDeg } from './engine/pose'
import { contentExtent, ITEM_ORDER, rotationTarget, useLab, wheelRotatesSelection } from './engine/store'
import { isGasBurner, LEVEL_STEP } from './engine/burners'
import { canRepeat } from './engine/tools'
import type { FxEntry, LabItem } from './engine/types'
import { actions, stations } from '../content/chemistry/preparationStations'
import { ProcessProp, MaterialOverlay } from './MaterialOverlay'
import { PreparationSample } from './PreparationSample'
import Inspector from './Inspector'
import { HeldHands, PpeStatus, useHandCursor } from './PpeOverlay'
import { useStageZoom } from './useStageZoom'
import { PrecipitateLabels, ZoomControls } from './ZoomControls'
import { SpillPuddle } from './SpillCard'
import { SPILL_MIN_ML } from './engine/spill'
import { clock, kindName } from './text'

const FURNITURE = new Set(['retortStand', 'tripod', 'testTubeRack'])

/** Last pointer position over the stage (stage coords); igniters lean toward it. */
let stagePointer: Origin | null = null
const pointerListeners = new Set<() => void>()
function setStagePointer(p: Origin) {
  stagePointer = p
  pointerListeners.forEach(f => f())
}
/** Re-checks when the pointer or the lab items change. */
function subscribeAim(cb: () => void): () => void {
  const unsubLab = useLab.subscribe(cb)
  pointerListeners.add(cb)
  return () => { unsubLab(); pointerListeners.delete(cb) }
}
const BG_X0 = -2000
const BG_W = 5600
type Origin = { x: number; y: number }
const svgId = (id: string) => 'lab-' + id.replace(/[^a-zA-Z0-9_-]/g, '_')

/** Render order: z layers, stack order; the dragged chain on top; Front layers right after the parent's last child. */
function renderKeys(items: Record<string, LabItem>, dragId: string | null): string[] {
  const list = Object.values(items).sort(ITEM_ORDER)
  let ordered = list
  if (dragId && items[dragId]) {
    const chain = list.filter(i => i.id === dragId || isDescendant(items, i.id, dragId))
    ordered = [...list.filter(i => !chain.includes(i)), ...chain]
  }
  const keys: string[] = []
  const fronts = ordered.filter(i => def(i.kind).Front)
  for (const it of ordered) {
    keys.push('v:' + it.id)
    for (const f of fronts) {
      // place the front after the last of (parent + descendants) in the current order
      const group = ordered.filter(o => o.id === f.id || isDescendant(items, o.id, f.id))
      if (group[group.length - 1] === it) keys.push('f:' + f.id)
    }
  }
  return keys
}

interface Gesture {
  id: string
  actual: string | null
  pointerId: number
  pointerType: string
  sx: number
  sy: number
  cx: number
  cy: number
  offX: number
  offY: number
  dragging: boolean
  repeated: boolean
  longTimer: number
  holdTimer: number
  holdInterval: number
}

/** True while the viewport point is inside the inspector card (client coordinates). */
function pointerOverInspector(p: { x: number; y: number }): boolean {
  const r = document.getElementById('lab-inspector-card')?.getBoundingClientRect()
  return !!r && p.x >= r.left && p.x <= r.right && p.y >= r.top && p.y <= r.bottom
}

export default function Stage() {
  const handCursor = useHandCursor()
  const t = useT()
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState({ w: 800, h: 450 })
  const [focusId, setFocusId] = useState<string | null>(null)
  const gesture = useRef<Gesture | null>(null)
  const hoverTimer = useRef(0)
  const pointerRef = useRef({ x: -1, y: -1 })
  useEffect(() => {
    const onMove = (e: PointerEvent) => { pointerRef.current = { x: e.clientX, y: e.clientY } }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useLayoutEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      setBox({ w: Math.max(1, Math.floor(r.width)), h: Math.max(1, Math.floor(r.height)) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // viewBox fitted to the lesson layout and to the container aspect (fills the container, no letterbox)
  const lessonId = useLab(s => s.lesson?.id)
  const extent = useMemo(() => contentExtent(useLab.getState().items), [lessonId])
  const vb = useMemo(() => {
    const y1 = 880
    let x = extent.x0, y = extent.y0, w = extent.x1 - extent.x0, h = y1 - extent.y0
    const A = box.w / box.h
    if (w / h < A) { const nw = h * A; x -= (nw - w) / 2; w = nw }
    else { const nh = w / A; y = y1 - nh; h = nh }
    return { x, y, w, h }
  }, [extent, box])
  useLayoutEffect(() => { setView(vb) }, [vb])
  // zoom-to-cursor / pan: `zv` is the visible part of the fitted view `vb` (items are still kept inside `vb`)
  const zoom = useStageZoom(wrapRef, svgRef, vb, {
    onPinchStart: () => {
      const g = gesture.current
      if (!g) return
      clearTimers(g)
      gesture.current = null
      if (g.dragging && g.actual) useLab.getState().drop(g.actual)
    },
  })
  const zv = zoom.view
  const scale = box.w / zv.w

  const keys = useLab(useShallow(s => renderKeys(s.items, s.dragId)))
  const restingIds = useLab(useShallow(s => Object.values(s.items).filter(i => !i.attachedTo).map(i => i.id)))

  const toSvg = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current
    const m = svg?.getScreenCTM()
    if (!svg || !m) return { x: 0, y: 0 }
    const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse())
    return { x: p.x, y: p.y }
  }, [])

  const clearTimers = (g: Gesture) => {
    window.clearTimeout(g.longTimer)
    window.clearTimeout(g.holdTimer)
    window.clearInterval(g.holdInterval)
  }

  const onItemPointerDown = useCallback((e: RPointerEvent<SVGGElement>, id: string) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    e.stopPropagation()
    const L = useLab.getState()
    if (gesture.current) clearTimers(gesture.current)
    svgRef.current?.setPointerCapture(e.pointerId)
    const p = toSvg(e.clientX, e.clientY)
    const g: Gesture = {
      id, actual: null, pointerId: e.pointerId, pointerType: e.pointerType, sx: p.x, sy: p.y, cx: e.clientX, cy: e.clientY,
      offX: 0, offY: 0, dragging: false, repeated: false, longTimer: 0, holdTimer: 0, holdInterval: 0,
    }
    gesture.current = g
    L.select(id)
    if (e.pointerType !== 'mouse') {
      g.longTimer = window.setTimeout(() => { if (!g.dragging) useLab.getState().openInspector(id) }, 400)
    }
    const it = L.items[id]
    if (it && canRepeat(it.kind)) {
      g.holdTimer = window.setTimeout(() => {
        if (g.dragging) return
        g.repeated = true
        useLab.getState().use(id)
        g.holdInterval = window.setInterval(() => useLab.getState().use(id, { repeat: true }), 120)
      }, 380)
    }
  }, [toSvg])

  const onPointerMove = useCallback((e: RPointerEvent<SVGSVGElement>) => {
    const p = toSvg(e.clientX, e.clientY)
    setStagePointer(p)
    const g = gesture.current
    if (!g || g.pointerId !== e.pointerId) return
    if (!g.dragging) {
      if (Math.hypot(e.clientX - g.cx, e.clientY - g.cy) < 6 || g.repeated) return
      clearTimers(g)
      const L = useLab.getState()
      const actual = L.pickUp(g.id)
      if (!actual) { gesture.current = null; return }
      const it = useLab.getState().items[actual]
      g.actual = actual
      g.offX = it.x - g.sx
      g.offY = it.y - g.sy
      g.dragging = true
      L.openInspector(null)
    }
    if (g.actual) useLab.getState().dragTo(g.actual, p.x + g.offX, p.y + g.offY)
  }, [toSvg])

  const endGesture = useCallback((e: RPointerEvent<SVGSVGElement>, cancelled: boolean) => {
    const g = gesture.current
    if (!g || g.pointerId !== e.pointerId) return
    clearTimers(g)
    gesture.current = null
    try { svgRef.current?.releasePointerCapture(e.pointerId) } catch { /* not captured */ }
    const L = useLab.getState()
    if (g.dragging && g.actual) {
      const overPpe = !cancelled && document.elementsFromPoint(e.clientX, e.clientY).some(el => (el as HTMLElement).dataset?.ppeSlot !== undefined)
      L.drop(g.actual, { overPpe })
      return
    }
    if (cancelled || g.repeated) return
    // click → use (burner: collar zone vs valve)
    const it = L.items[g.id]
    if (!it) return
    if (isVessel(it.kind) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const body = svgRef.current?.querySelector<SVGGElement>(`[data-id="${CSS.escape(it.id)}"] [data-vessel-body]`)
      body?.getAnimations().forEach(animation => animation.cancel())
      body?.animate([0, -4, 3, -1.5, 0].map(angle => ({ transform: `rotate(${angle}deg)` })), { duration: 360, easing: 'ease-out' })
    }
    if (it.kind === 'bunsenBurner') {
      const p = toSvg(e.clientX, e.clientY)
      const ly = p.y - it.y
      const lx = p.x - it.x
      const zone = ly > 105 && ly < 131 && lx > 52 && lx < 88 ? 'collar' : 'valve'
      L.use(g.id, { zone })
      return
    }
    L.use(g.id)
  }, [toSvg])

  const onItemEnter = useCallback((e: RPointerEvent<SVGGElement>, id: string) => {
    if (e.pointerType !== 'mouse' || gesture.current?.dragging) return
    useLab.getState().setHover(id)
    window.clearTimeout(hoverTimer.current)
    hoverTimer.current = window.setTimeout(() => {
      if (!gesture.current?.dragging) useLab.getState().openInspector(id)
    }, 250)
  }, [])

  // Leaving the item closes the inspector only once the pointer is also off the card. The card is pointer-events-none
  // (it must never block the stage), so "over the card" is a geometry test against the last known pointer position.
  const onItemLeave = useCallback((e: RPointerEvent<SVGGElement>, id: string) => {
    if (e.pointerType !== 'mouse') return
    window.clearTimeout(hoverTimer.current)
    const L = useLab.getState()
    if (L.hoverId === id) L.setHover(null)
    hoverTimer.current = window.setTimeout(function closeWhenClear() {
      const s = useLab.getState()
      if (s.hoverId || s.inspectId !== id) return
      if (pointerOverInspector(pointerRef.current)) {
        hoverTimer.current = window.setTimeout(closeWhenClear, 120)
        return
      }
      s.openInspector(null)
    }, 120)
  }, [])

  const onItemKey = useCallback((e: KeyboardEvent<SVGGElement>, id: string) => {
    const L = useLab.getState()
    const carry = L.carryId
    const move = (dx: number, dy: number) => {
      e.preventDefault()
      let cur = carry
      if (!cur) {
        cur = L.pickUp(id)
        if (!cur) return
        L.setCarry(cur)
      }
      const it = useLab.getState().items[cur]
      if (it) L.dragTo(cur, it.x + dx, it.y + dy)
    }
    const step = e.shiftKey ? 40 : 10
    switch (e.key) {
      case 'ArrowLeft': move(-step, 0); break
      case 'ArrowRight': move(step, 0); break
      case 'ArrowUp': move(0, -step); break
      case 'ArrowDown': move(0, step); break
      case 'Enter':
        e.preventDefault()
        if (carry) L.drop(carry)
        else { const a = L.pickUp(id); if (a) L.setCarry(a) }
        break
      case 'Escape':
        if (carry) { e.preventDefault(); L.drop(carry) }
        break
      case ' ':
        e.preventDefault()
        L.use(id)
        break
    }
  }, [])

  const onItemFocus = useCallback((id: string) => {
    setFocusId(id)
    const L = useLab.getState()
    L.select(id)
    L.openInspector(id)
  }, [])
  const onItemBlur = useCallback((id: string) => {
    setFocusId(f => (f === id ? null : f))
    const L = useLab.getState()
    if (L.carryId) L.drop(L.carryId)
    if (L.inspectId === id) L.openInspector(null)
  }, [])

  const handlers = useMemo(() => ({ onItemPointerDown, onItemEnter, onItemLeave, onItemKey, onItemFocus, onItemBlur }), [onItemPointerDown, onItemEnter, onItemLeave, onItemKey, onItemFocus, onItemBlur])

  // background click clears the selection
  const onBgPointerDown = () => {
    const L = useLab.getState()
    L.select(null)
    L.openInspector(null)
  }

  // Wheel over the stage turns the selected tongs (5° per notch, Shift = 1°); otherwise the wheel is left to the zoom handler.
  // Capture phase on the stage wrapper so we run before (and stop) any zoom listener on the svg / React root.
  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    let acc = 0
    let levelAcc = 0
    const onWheel = (e: WheelEvent) => {
      const L = useLab.getState()
      // wheel over a gas burner sets its flame level 0–100 % (Shift = 1 % steps); ctrl+wheel still zooms
      const hitId = e.target instanceof Element ? e.target.closest<SVGGElement>('[data-id]')?.dataset.id : undefined
      const burner = hitId ? L.items[hitId] : undefined
      // a selected burner / lamp is turned by the wheel instead (its flame level stays on the buttons, keys and slider)
      const turning = rotationTarget(L)
      if (burner && isGasBurner(burner.kind) && !e.ctrlKey && burner.id !== turning) {
        e.preventDefault()
        e.stopImmediatePropagation()
        e.stopPropagation()
        levelAcc += Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
        if (Math.abs(levelAcc) < 40) return
        const up = levelAcc < 0
        levelAcc = 0
        L.use(burner.id, { delta: up ? (e.shiftKey ? 1 : LEVEL_STEP) : -(e.shiftKey ? 1 : LEVEL_STEP) })
        return
      }
      if (!wheelRotatesSelection(L) || e.ctrlKey) return
      e.preventDefault()
      e.stopImmediatePropagation()
      e.stopPropagation()
      const target = rotationTarget(L)
      if (!target) return
      // Shift+wheel arrives as horizontal scroll in most browsers
      const raw = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
      const d = e.deltaMode === 1 ? raw * 40 : e.deltaMode === 2 ? raw * 400 : raw
      acc += d
      if (Math.abs(acc) < 40) return
      const notches = Math.max(1, Math.min(4, Math.round(Math.abs(acc) / 100)))
      const dir = Math.sign(acc)
      acc = 0
      L.rotateItem(target, dir * notches * (e.shiftKey ? ROT_STEP_FINE : ROT_STEP))
    }
    el.addEventListener('wheel', onWheel, { passive: false, capture: true })
    return () => el.removeEventListener('wheel', onWheel, { capture: true })
  }, [])

  // Q / E or [ / ] turn the selected tongs (physical keys, so it also works on Cyrillic layouts)
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const tg = e.target as HTMLElement | null
      if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return
      const dir = e.code === 'KeyQ' || e.code === 'BracketLeft' ? -1 : e.code === 'KeyE' || e.code === 'BracketRight' ? 1 : 0
      if (!dir) return
      const L = useLab.getState()
      const target = rotationTarget(L)
      if (!target) return
      e.preventDefault()
      L.rotateItem(target, dir * (e.shiftKey ? ROT_STEP_FINE : ROT_STEP))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => () => {
    window.clearTimeout(hoverTimer.current)
    if (gesture.current) clearTimers(gesture.current)
  }, [])

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden" style={handCursor}>
      <div className="relative" style={{ width: box.w, height: box.h }}>
        <svg
          ref={svgRef}
          viewBox={`${zv.x} ${zv.y} ${zv.w} ${zv.h}`}
          width={box.w}
          height={box.h}
          className="block select-none"
          style={{ touchAction: 'none' }}
          role="application"
          aria-label={t('lab.stage.label')}
          aria-describedby="lab-keys-help"
          onPointerMove={onPointerMove}
          onPointerUp={e => endGesture(e, false)}
          onPointerCancel={e => endGesture(e, true)}
        >
          <LodContext.Provider value={lodForZoom(zoom.zoom)}>
          <BenchBackground onPointerDown={onBgPointerDown} cursor={zoom.panning ? 'grabbing' : zoom.zoom > 1.001 ? 'grab' : undefined} />
          <g aria-hidden="true">{restingIds.map(id => <Shadow key={id} id={id} />)}</g>
          {keys.map(k => (k.startsWith('f:')
            ? <FrontNode key={k} id={k.slice(2)} />
            : <ItemNode key={k} id={k.slice(2)} h={handlers} />))}
          <Streams />
          <Drips />
          <PourFeedback />
          <FocusRing id={focusId} />
          <HeldHands />
          <FxLayer />
          <RotateBadge />
          </LodContext.Provider>
        </svg>
        {zoom.zoom >= 2 && <PrecipitateLabels view={zv} scale={scale} box={box} />}
        <Inspector scale={scale} box={box} origin={zv} />
        <ActionBar scale={scale} box={box} origin={zv} />
        <ZoomControls zoom={zoom} />
        <StageClock />
        <PpeStatus />
        <p id="lab-keys-help" className="sr-only">{t('lab.keys')} · {t('lab.rotate.keys')}</p>
      </div>
    </div>
  )
}

// ───────────────────────── pieces ─────────────────────────

function BenchBackground({ onPointerDown, cursor }: { onPointerDown: () => void; cursor?: string }) {
  return (
    <g onPointerDown={onPointerDown} data-stage-bg="" style={cursor ? { cursor } : undefined}>
      <defs>
        <linearGradient id="lab-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7f8f8" />
          <stop offset="1" stopColor="#eceff1" />
        </linearGradient>
        <linearGradient id="lab-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e3e7ea" />
          <stop offset="1" stopColor="#d3d9dd" />
        </linearGradient>
        <linearGradient id="lab-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4ccd2" />
          <stop offset="1" stopColor="#aeb8bf" />
        </linearGradient>
      </defs>
      {/* drawn far beyond the stage so any fitted viewBox is fully covered */}
      <rect x={BG_X0} y={-1500} width={BG_W} height={2220} fill="url(#lab-wall)" />
      <g stroke="#dfe4e7" strokeWidth={1}>
        {Array.from({ length: 50 }, (_, i) => <line key={'v' + i} x1={BG_X0 + i * 106} y1={-1500} x2={BG_X0 + i * 106} y2={720} />)}
        {Array.from({ length: 21 }, (_, i) => <line key={'h' + i} x1={BG_X0} y1={720 - (i + 1) * 106} x2={BG_X0 + BG_W} y2={720 - (i + 1) * 106} />)}
      </g>
      <rect x={BG_X0} y={720} width={BG_W} height={40} fill="url(#lab-top)" />
      <rect x={BG_X0} y={BENCH_Y} width={BG_W} height={14} fill="#f3f5f6" />
      <rect x={BG_X0} y={BENCH_Y + 14} width={BG_W} height={1200} fill="url(#lab-front)" />
      <line x1={BG_X0} y1={BENCH_Y} x2={BG_X0 + BG_W} y2={BENCH_Y} stroke="#b9c2c8" strokeWidth={1.2} />
      <line x1={BG_X0} y1={BENCH_Y + 14} x2={BG_X0 + BG_W} y2={BENCH_Y + 14} stroke="#9aa5ad" strokeWidth={1} />
    </g>
  )
}

const Shadow = memo(function Shadow({ id }: { id: string }) {
  const it = useLab(s => s.items[id])
  const dragging = useLab(s => s.dragId === id)
  if (!it) return null
  const d = def(it.kind)
  const base = anchorWorld(it, 'base') ?? { x: it.x + d.size.w / 2, y: it.y + d.size.h }
  const lift = Math.max(0, BENCH_Y - base.y)
  if (lift > 260 && !dragging) return null
  const w = d.size.w * 0.46 * (1 + Math.min(lift, 200) / 500)
  return <ellipse cx={base.x} cy={BENCH_Y + 3} rx={w} ry={5 + Math.min(lift, 200) / 40} fill="#1b2a36" opacity={Math.max(0.04, 0.16 - lift / 1600)} />
})

interface Handlers {
  onItemPointerDown: (e: RPointerEvent<SVGGElement>, id: string) => void
  onItemEnter: (e: RPointerEvent<SVGGElement>, id: string) => void
  onItemLeave: (e: RPointerEvent<SVGGElement>, id: string) => void
  onItemKey: (e: KeyboardEvent<SVGGElement>, id: string) => void
  onItemFocus: (id: string) => void
  onItemBlur: (id: string) => void
}

/** Outer glass width (stage units) where the tongs grip a vessel. */
const JAW_W: Partial<Record<LabItem['kind'], number>> = { testTube: 26 }

/** A vessel turned by the tongs keeps its liquid roughly level: tilt the surface the other way (slosh > 0 = left side higher). */
function levelSurface<V extends { slosh?: number }>(v: V, rot: number | undefined): V {
  if (!rot) return v
  const a = (rot * Math.PI) / 180
  const lean = -Math.max(-1, Math.min(1, (Math.tan(Math.max(-1.35, Math.min(1.35, a))) * 0.5) / 0.12))
  return { ...v, slosh: Math.max(-1, Math.min(1, (v.slosh ?? 0) + lean)) }
}

function useViewProps(id: string) {
  const it = useLab(s => s.items[id])
  const hover = useLab(s => s.hoverId === id || s.selectedId === id)
  const dragging = useLab(s => s.dragId === id || s.carryId === id)
  const { lang } = useLang()
  // unlabeled bottles (indicators) show the localized substance name
  const label = it ? it.flags.label ?? (it.flags.reagent ? tr(sub(it.flags.reagent).name, lang) : undefined) : undefined
  const visual = useMemo(() => (it && isVessel(it.kind) ? levelSurface({ ...computeVisual(it), label }, it.rot) : undefined), [it, label])
  // tongs: width of what the jaws grip, so they close onto it
  const jaw = useLab(s => {
    const h = s.items[id]?.flags.holding
    const k = h ? s.items[h]?.kind : undefined
    return k ? JAW_W[k] ?? Math.min(44, def(k).size.w * 0.6) : undefined
  })
  if (!it) return null
  return {
    it,
    props: {
      id: svgId(id), visual, on: !!it.flags.on, intensity: it.flags.intensity ?? (it.flags.on ? 1 : 0), airHole: it.flags.airHole,
      reading: it.flags.reading, open: !!it.flags.open, held: !!it.flags.heldBy, hover, dragging, hot: it.phys.hot,
      worn: !!it.flags.worn, label, jaw,
    },
  }
}

/** Value eased towards `target` over `ms` (ease-out cubic); instant with reduced motion. */
function useTweened(target: number, ms = 200): number {
  const reduced = usePrefersReducedMotion()
  const [v, setV] = useState(target)
  const cur = useRef(target)
  useEffect(() => {
    if (reduced) { cur.current = target; setV(target); return }
    const from = cur.current
    if (from === target) return
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms)
      cur.current = from + (target - from) * (1 - Math.pow(1 - k, 3))
      setV(cur.current)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, ms, reduced])
  return v
}

const FLICK_MS = 320
const FLICK_DEG = 12

/** Igniter flick: each time `key` rises the value dips `FLICK_DEG` toward `dir` and returns (sine, ~320 ms); none with reduced motion. */
function useFlick(key: number, dir: number): number {
  const reduced = usePrefersReducedMotion()
  const [v, setV] = useState(0)
  const dirRef = useRef(dir)
  dirRef.current = dir
  useEffect(() => {
    if (!key || reduced) return
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / FLICK_MS)
      setV(Math.sin(Math.PI * k) * FLICK_DEG * dirRef.current)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [key, reduced])
  return v
}

const ItemNode = memo(function ItemNode({ id, h }: { id: string; h: Handlers }) {
  const { lang } = useLang()
  const vp = useViewProps(id)
  const lesson = useLab(s => s.lesson)
  const processed = useLab(s => s.processedStations.length)
  const sugarStep = useLab(s => s.lesson?.id==='beet-sugar' ? s.stepIndex : -1)
  const saltStep = useLab(s => s.lesson?.id === 'table-salt' ? s.stepIndex : -1)
  const station = lesson && stations[lesson.id]
  const index = station ? ['station-0','station-1','station-2'].indexOf(id) : -1
  const stage = index < 0 ? 0 : Math.min(processed, index + 1)
  const phase=useLab(s=>s.lesson?.steps[s.stepIndex]?.id ?? '')
  const prop=lesson?.id==='rubber' && (id==='mould'||id==='press') || lesson?.id==='starch-paste' && id==='paper'
  const cracked = useLab(s => s.crackedVessel === id)
  const spillColor = useLab(s => (s.spill && s.spill.vesselId === id && s.spill.ml >= SPILL_MIN_ML ? s.spill.color : ''))
  // a vessel held by tongs is turned by `rot` (with its tongs), not by the hand pouring pose
  const pourDir = vp?.it.flags.heldBy === 'tongs' ? 0 : vp?.it.flags.pour?.dir ?? 0
  const angle = useTweened(vp ? pourDir * tiltDeg(vp.it.kind) : 0)
  // igniter: leans toward the cursor while near an open gas burner (eased, 120 ms) and flicks on each spark
  const aim = useSyncExternalStore(subscribeAim, () => { const s = useLab.getState(); const a = s.items[id]; return a ? igniterAimDeg(s.items, a, stagePointer) : 0 })
  const aimTw = useTweened(aim, 120)
  const sparkLeft = useLab(s => s.items[id]?.flags.sparkLeft ?? 0)
  const [sparkKey, setSparkKey] = useState(0)
  const prevSpark = useRef(0)
  useEffect(() => {
    if (sparkLeft > prevSpark.current + 0.01) setSparkKey(k => k + 1)
    prevSpark.current = sparkLeft
  }, [sparkLeft])
  const flick = useFlick(sparkKey, aim !== 0 ? Math.sign(aim) : 1)
  if (!vp) return null
  const { it, props } = vp
  const d = def(it.kind)
  const View = d.View
  const { w, h: hh } = d.size
  const thin = w < 40
  const grip = anchorLocal(it.kind, 'grip') ?? { x: w / 2, y: hh / 2 }
  const tipLocal = anchorLocal(it.kind, 'tip')
  // a straightened igniter (user action) stays upright: no automatic lean and no spark flick
  const lean = it.kind === 'igniter' && !it.flags.straight ? aimTw + flick : 0
  const turn = angle + (it.rot ?? 0) + lean
  // an igniter leans around its nozzle tip, so the tip drawn on screen is the same point the engine tests for ignition
  const pivot = it.kind === 'igniter' && tipLocal ? tipLocal : rotPivot(it.kind)
  const tilt = Math.abs(turn) > 0.1 ? `rotate(${turn.toFixed(2)} ${pivot.x} ${pivot.y})` : ''
  return (
    <g
      transform={`translate(${it.x} ${it.y})`}
      data-id={id}
      tabIndex={0}
      role="button"
      aria-label={kindName(it.kind, lang)}
      aria-roledescription="lab item"
      style={{ cursor: props.dragging ? 'var(--lab-grabbing, grabbing)' : 'var(--lab-grab, grab)', outline: 'none' }}
      onPointerDown={e => h.onItemPointerDown(e, id)}
      onPointerEnter={e => h.onItemEnter(e, id)}
      onPointerLeave={e => h.onItemLeave(e, id)}
      onKeyDown={e => h.onItemKey(e, id)}
      onFocus={() => h.onItemFocus(id)}
      onBlur={() => h.onItemBlur(id)}
    >
      <g transform={(props.dragging ? `translate(${w / 2} ${hh / 2}) scale(1.03) translate(${-w / 2} ${-hh / 2}) ` : '') + tilt || undefined}>
        {spillColor && <SpillPuddle w={w} h={hh} color={spillColor} />}
        {!FURNITURE.has(it.kind) && (
          <rect x={thin ? -8 : 0} y={0} width={thin ? w + 16 : w} height={hh} fill="transparent" />
        )}
        <g data-vessel-body="" style={{ transformBox: 'fill-box', transformOrigin: 'center bottom' }}>{prop ? <ProcessProp id={id} phase={phase}/> : <View {...props} visual={lesson?.id==='rubber' && id==='latex' ? {fill:.6,liquidColor:'#f1e8cc'} : lesson?.id==='starch-paste' && id==='beaker' && props.visual && !['ppe','water','mix'].includes(phase) ? {...props.visual, liquidColor: ['beaker-on-tripod','light','gel'].includes(phase)?'#ebe8d8':'#d7c991'} : props.visual}/>}</g>
        {it.kind === 'igniter' && tipLocal && <g transform={`translate(${tipLocal.x - 25} ${tipLocal.y - 25})`} pointerEvents="none"><Sparks size={50} trigger={sparkKey} tiltDeg={turn} /></g>}
        {cracked && <g pointerEvents="none" fill="none" strokeLinejoin="round">
          <path d={`M${w*.22} ${hh*.38}l15 17-6 15 22 13-9 22 18 18m-31-50-18 8-6 15m37 9 18-8 7-13`} stroke="white" strokeWidth="5"/>
          <path d={`M${w*.22} ${hh*.38}l15 17-6 15 22 13-9 22 18 18m-31-50-18 8-6 15m37 9 18-8 7-13`} stroke="#503e3a" strokeWidth="2"/>
        </g>}
        {lesson && <MaterialOverlay lesson={lesson.id} id={id} phase={phase} w={w} h={hh} crystals={!!it.flags.sulfateCollectedMol} cold={!!it.contents.potassiumSulfate && it.tempC<=35}/>}
        {lesson?.id==='beet-sugar' && <>
          {id==='beet' && <g fill="#e2cf94" stroke="#a98954">{[0,1,2,3,4].map(i=><rect key={i} x={20+i*14} y={hh-15-i%2*4} width="13" height="5" rx="2"/>)}</g>}
          {(id==='collector' || (id==='beaker' && sugarStep<=6)) && <path d={`M${w/2-28} -22h56l-24 24v8h-8V2Z`} fill="#fff8e8" stroke="#79919a"/>}
          {id==='beaker' && (it.contents.sucrose ?? 0)*342.3>(it.contents.water ?? 0)*18.015*2.3 && it.tempC<=35 && <text x={w/2} y={hh-10} textAnchor="middle">◇ ◇ ◇</text>}
          {!!it.flags.sugarCollectedMol && <text x={w/2} y={-20} textAnchor="middle" fill="#34526b">◇ C₁₂H₂₂O₁₁ ◇</text>}
        </>}
        {lesson?.id==='table-salt' && ((id==='collector' && !processed) || (id==='beaker' && saltStep<=1)) && <g pointerEvents="none">
          <path d={`M${w/2-25} -22 h50 l-21 24 v8 h-8 V2 Z`} fill="#bddce9" stroke="#57768b"/>
          <path d={`M${w/2-20} -21 h40 l-20 18 Z`} fill="#fffdf1" stroke="#9a9685"/>
          {!!it.flags.saltOnFilterMol && <text x={w/2} y={-22} textAnchor="middle" fill="#34526b" fontSize={14}>◇ NaCl ◇</text>}
        </g>}
        {lesson?.id==='table-salt' && id==='beaker' && (it.contents.nacl ?? 0) > (it.contents.water ?? 0)*.125 && <text x={w/2} y={hh-10} textAnchor="middle" fill="#536a78">◇ ◇ ◇</text>}
        {lesson?.id==='table-salt' && id==='collector' && processed>0 && <g transform={`translate(${w+36} ${hh-4})`}><ellipse rx="43" ry="7" fill="#e7f2f1" stroke="#758f9a"/><text textAnchor="middle" fill="#456274">◇ NaCl ◇</text></g>}
        {station && index>=0 && <>
          <rect x={-42} y={hh+3} width={w+84} height={25} rx={6} fill={index===processed?'#175b6b':'#304651'}/>
          <text x={w/2} y={hh+20} textAnchor="middle" fill="white" fontSize={13}>{actions[station.operations[index]][{uz:0,ru:1,en:2}[lang]]}</text>
          {index===2 && lesson && <g transform="translate(108 92)"><PreparationSample lesson={lesson} step={processed}/></g>}
        </>}
      </g>
    </g>
  )
})

const FrontNode = memo(function FrontNode({ id }: { id: string }) {
  const vp = useViewProps(id)
  if (!vp) return null
  const Front = def(vp.it.kind).Front
  if (!Front) return null
  return (
    <g transform={`translate(${vp.it.x} ${vp.it.y})`} pointerEvents="none">
      <Front {...vp.props} hover={false} />
    </g>
  )
})

function FocusRing({ id }: { id: string | null }) {
  const it = useLab(s => (id ? s.items[id] : undefined))
  if (!it) return null
  const { w, h } = def(it.kind).size
  return <rect x={it.x - 6} y={it.y - 6} width={w + 12} height={h + 12} rx={10} fill="none" stroke="#1d4e89" strokeWidth={2.5} strokeDasharray="8 5" pointerEvents="none" />
}

function Drips() {
  const drips = useLab(s => s.drips)
  const items = useLab(useShallow(s => Object.keys(s.drips).map(k => s.items[k])))
  return (
    <g pointerEvents="none">
      {items.map(it => {
        if (!it) return null
        const d = drips[it.id]
        const tip = anchorWorld(it, 'tip')
        if (!tip || !d) return null
        // drops drawn DRIP_SCALE× larger (scaled around the tip) so they read clearly at normal zoom
        return (
          <g key={it.id} transform={`translate(${tip.x} ${tip.y}) scale(${DRIP_SCALE})`}>
            <Drip x={0} y={0} length={d.length / DRIP_SCALE} color={d.color} trigger={d.trigger} />
          </g>
        )
      })}
    </g>
  )
}
const DRIP_SCALE = 1.9

/** Liquid surface y (world) of a vessel, from the equipment level helpers. */
function surfaceY(v: LabItem): number {
  const fill = Math.min(1, liquidMl(v.contents) / Math.max(0.001, capacityMl(v.kind)))
  if (v.kind === 'testTube') return v.y + testTubeLevel(fill)
  if (v.kind === 'beaker') return v.y + beakerLevel(fill)
  if (v.kind === 'erlenmeyer') return v.y + erlenmeyerLevel(fill)
  const base = anchorWorld(v, 'base')
  return (base?.y ?? v.y + def(v.kind).size.h) - 6
}

/** Continuous stream from a tilted bottle's spout down to the target's liquid surface. */
function PourStream({ id }: { id: string }) {
  const it = useLab(s => s.items[id])
  const target = useLab(s => (s.items[id]?.flags.pour ? s.items[s.items[id].flags.pour!.target] : undefined))
  const last = useRef<{ x: number; y: number; length: number; color: string } | null>(null)
  const pour = it?.flags.pour
  const active = !!(it && pour && target && liquidMl(it.contents) > 0.01 && liquidMl(target.contents) < capacityMl(target.kind) - 0.001)
  if (it && pour && target) {
    const sp = it.flags.heldBy === 'tongs' ? anchorWorld(it, 'mouth') : spoutWorld(it, pour.dir)
    if (sp) {
      const color = computeVisual(it).liquidColor || 'rgba(205,228,250,0.75)'
      last.current = { x: sp.x, y: sp.y, length: Math.max(10, surfaceY(target) - sp.y), color }
    }
  }
  if (!last.current) return null
  const s = last.current
  return <Stream x={s.x} y={s.y} length={s.length} color={s.color} active={active} width={5} />
}

function Streams() {
  const ids = useLab(useShallow(s => Object.values(s.items).filter(i => POUR_TOOLS.includes(i.kind)).map(i => i.id)))
  return <g pointerEvents="none">{ids.map(id => <PourStream key={id} id={id} />)}</g>
}

/**
 * Drop-by-drop feedback for the current pour: every counted drop (1 drop = DROP_ML) falls from the spout (Drip anim),
 * and a live counter "12 tomchi · 0.6 mL" sits beside the receiving vessel (dimmed once the pour has stopped).
 */
function PourFeedback() {
  const t = useT()
  const pc = useLab(s => s.pourCount)
  const src = useLab(s => (pc ? s.items[pc.src] : undefined))
  const to = useLab(s => (pc ? s.items[pc.to] : undefined))
  if (!pc || !src || !to) return null
  const pour = src.flags.pour
  const spout = (src.flags.heldBy !== 'tongs' && pour ? spoutWorld(src, pour.dir) : null) ?? anchorWorld(src, 'mouth') ?? { x: src.x, y: src.y }
  const surface = surfaceY(to)
  const length = Math.max(8, surface - spout.y)
  const mouth = anchorWorld(to, 'mouth') ?? { x: to.x, y: to.y }
  const label = t('lab.pour.counter', { n: pc.drops, ml: Math.round(pc.ml * 100) / 100 })
  const cx = to.x + def(to.kind).size.w + 8
  const cy = mouth.y + 18
  const width = Math.max(96, label.length * 7.6 + 20)
  return (
    <g pointerEvents="none" opacity={pc.active ? 1 : 0.6}>
      <g transform={`translate(${spout.x} ${spout.y}) scale(${DRIP_SCALE})`}>
        <Drip x={0} y={0} length={length / DRIP_SCALE} color={pc.color} trigger={pc.trig} />
      </g>
      <rect x={cx} y={cy - 15} width={width} height={23} rx={11.5} fill="#ffffff" stroke="rgba(29,78,137,0.5)" strokeWidth={1.2} />
      <text x={cx + 10} y={cy + 1} fontSize={13} fontWeight={600} fill="#1d4e89">{label}</text>
    </g>
  )
}

/** Soft glow behind every flame so it reads on the white bench. */
function FlameGlows() {
  const flames = useLab(useShallow(s => Object.values(s.items)
    .filter(i => i.flags.on && (isGasBurner(i.kind) || i.kind === 'spiritLamp' || i.kind === 'splint'))
    .map(i => {
      if (i.kind === 'microBurner') {
        const fh = 12 + 40 * Math.max(0.12, i.flags.intensity ?? 1)
        const c = localWorld(i, { x: 40, y: 58 - fh * 0.45 })
        return `${i.id}|${c.x}|${c.y}|40|b`
      }
      if (i.kind === 'bunsenBurner') {
        const fh = 22 + 36 * (i.flags.intensity ?? 1)
        const blue = (i.flags.airHole ?? 0) >= 0.5
        const c = localWorld(i, { x: 70, y: 61 - fh * 0.45 })
        return `${i.id}|${c.x}|${c.y}|${blue ? 62 : 70}|${blue ? 'b' : 'y'}`
      }
      if (i.kind === 'splint') return `${i.id}|${i.x + 7}|${i.y + 22}|34|o`
      const tip = anchorWorld(i, 'flameTip') ?? { x: i.x + def(i.kind).size.w / 2, y: i.y }
      return `${i.id}|${tip.x}|${tip.y + 14}|44|y`
    })))
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id="lab-glow-y"><stop offset="0" stopColor="#ffb547" stopOpacity={0.55} /><stop offset="0.45" stopColor="#ff9a2e" stopOpacity={0.22} /><stop offset="1" stopColor="#ff8a1e" stopOpacity={0} /></radialGradient>
        <radialGradient id="lab-glow-o"><stop offset="0" stopColor="#ff9a3c" stopOpacity={0.6} /><stop offset="0.5" stopColor="#ff7a1c" stopOpacity={0.22} /><stop offset="1" stopColor="#ff7a1c" stopOpacity={0} /></radialGradient>
        <radialGradient id="lab-glow-b"><stop offset="0" stopColor="#7fb2ff" stopOpacity={0.5} /><stop offset="0.45" stopColor="#5a96ff" stopOpacity={0.2} /><stop offset="1" stopColor="#4a86ff" stopOpacity={0} /></radialGradient>
      </defs>
      {flames.map(f => {
        const [id, x, y, r, c] = f.split('|')
        return <ellipse key={id} cx={+x} cy={+y} rx={+r} ry={+r * 1.25} fill={`url(#lab-glow-${c})`} />
      })}
    </g>
  )
}

/** Angle badge next to the grip of the selected tongs ("35°"); a short how-to while they are still upright. */
function RotateBadge() {
  const t = useT()
  const info = useLab(useShallow(s => {
    const id = rotationTarget(s)
    const it = id ? s.items[id] : undefined
    if (!it) return null
    const g = anchorWorld(it, 'grip') ?? { x: it.x, y: it.y }
    return { id: it.id, x: Math.round(g.x), y: Math.round(g.y), rot: Math.round(it.rot ?? 0), pouring: !!(it.flags.holding && s.items[it.flags.holding]?.flags.pour) }
  }))
  const [recent, setRecent] = useState(false)
  const last = useRef<number | null>(null)
  const rot = info?.rot ?? null
  useEffect(() => {
    if (rot === null) { last.current = null; return }
    if (last.current === null) { last.current = rot; return }
    if (last.current === rot) return
    last.current = rot
    setRecent(true)
    const tm = window.setTimeout(() => setRecent(false), 1400)
    return () => window.clearTimeout(tm)
  }, [rot])
  if (!info) return null
  const text = info.rot === 0 && !recent ? t('lab.rotate.hint') : t('lab.rotate.angle', { deg: info.rot > 0 ? `+${info.rot}` : info.rot })
  const w = Math.max(48, text.length * 9 + 20)
  const strong = recent || info.pouring
  return (
    <g transform={`translate(${info.x + 26} ${info.y - 52})`} pointerEvents="none" aria-hidden="true">
      <rect x={0} y={0} width={w} height={28} rx={14} fill={strong ? '#1d4e89' : '#ffffff'} fillOpacity={strong ? 0.92 : 0.9} stroke="#1d4e89" strokeOpacity={0.35} />
      <text x={w / 2} y={19} textAnchor="middle" fontSize={15} fontWeight={700} fill={strong ? '#ffffff' : '#1d4e89'} style={{ fontVariantNumeric: 'tabular-nums' }}>{text}</text>
    </g>
  )
}

function FxLayer() {
  const fx = useLab(s => s.fx)
  // igniter sparks are drawn inside the item's tilted group (ItemNode) so they start at the leaned tip
  return <g pointerEvents="none">{fx.filter(f => f.type !== 'sparks').map(f => <FxBurst key={f.id} fx={f} />)}</g>
}

/** One-shot effect: mounts with trigger 0 then increments so the animator's burst fires once. */
function FxBurst({ fx }: { fx: FxEntry }) {
  const [trig, setTrig] = useState(0)
  useEffect(() => { const r = requestAnimationFrame(() => setTrig(1)); return () => cancelAnimationFrame(r) }, [])
  const size = fx.type === 'pop' ? 120 : 50
  return (
    <g transform={`translate(${fx.x - size / 2} ${fx.y - size / 2})`}>
      {fx.type === 'pop' ? <PopFlash size={size} trigger={trig} color="#9fd0ff" /> : <Sparks size={size} trigger={trig} />}
    </g>
  )
}

function StageClock() {
  const sec = useLab(s => Math.floor(s.time))
  const speed = useLab(s => s.timeSpeed)
  return (
    <div className="pointer-events-none absolute left-2 top-2 rounded-full bg-surface/85 px-2.5 py-1 text-xs font-semibold tabular-nums text-ink-soft shadow-sm ring-1 ring-line">
      ⏱ {clock(sec)}{speed > 1 ? ` · ${speed}×` : ''}
    </div>
  )
}

function ActionBar({ scale, box, origin }: { scale: number; box: { w: number; h: number }; origin: Origin }) {
  const t = useT()
  const sel = useLab(s => (s.selectedId && !s.dragId ? s.items[s.selectedId] : undefined))
  // re-evaluate when anything relevant changes (cheap)
  const state = useLab(useShallow(s => ({ items: s.items, ppe: s.ppe })))
  if (!sel) return null
  const actions = itemActions({ ...useLab.getState(), ...state }, sel)
  if (!actions.length) return null
  const d = def(sel.kind)
  // igniter: the tip sits at the top of the item, so the chip goes beside the tip (never over it)
  const tip = sel.kind === 'igniter' ? anchorWorld(sel, 'tip') : undefined
  let style: CSSProperties
  // pointer-events-none on the pill: only the chip buttons block the stage, the rest of the pill is click-through
  let placement = 'pointer-events-none absolute z-20 flex -translate-x-1/2 gap-1 rounded-full bg-surface/95 p-1 shadow-lg ring-1 ring-line'
  if (tip) {
    const tx = (tip.x - origin.x) * scale
    const ty = (tip.y - origin.y) * scale
    const toLeft = tx > box.w / 2
    placement = 'pointer-events-none absolute z-20 flex gap-1 rounded-full bg-surface/95 p-1 shadow-lg ring-1 ring-line'
    style = {
      left: toLeft ? tx - 18 : tx + 18,
      top: Math.max(4, Math.min(box.h - 44, ty - 18)),
      transform: toLeft ? 'translate(-100%, 0)' : undefined,
    }
  } else {
    const cx = (sel.x + d.size.w / 2 - origin.x) * scale
    let top = (sel.y - origin.y) * scale - 46
    if (top < 4) top = Math.min(box.h - 44, (sel.y + d.size.h - origin.y) * scale + 8)
    const left = Math.max(4, Math.min(box.w - 8, cx))
    style = { left, top }
  }
  return (
    <div
      className={placement}
      style={style}
      onPointerDown={e => e.stopPropagation()}
    >
      {actions.map((a, i) => (
        <button
          key={i}
          type="button"
          onClick={a.run}
          className={cn(
            'pointer-events-auto h-8 whitespace-nowrap rounded-full px-3 text-[13px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
            a.active ? 'bg-brand text-white hover:bg-brand-strong' : 'bg-brand-soft text-brand hover:bg-brand/15',
          )}
        >
          {t(a.key, a.vars)}
        </button>
      ))}
    </div>
  )
}
