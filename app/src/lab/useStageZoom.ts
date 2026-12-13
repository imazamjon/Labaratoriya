/**
 * Zoom-to-cursor + pan for the lab stage (changes the SVG viewBox, so every client→stage conversion
 * that goes through `svg.getScreenCTM()` stays exact at any zoom).
 *
 *  - mouse wheel / trackpad pinch (ctrl+wheel): zoom 1×…16× around the cursor, eased.
 *    Skipped when a child handler already called preventDefault / stopPropagation, or when the selected
 *    item uses the wheel itself (tongs rotate — `wheelRotatesSelection` from the store); ctrl+wheel always zooms.
 *  - two-finger touch pinch: zoom around the midpoint + pan with it.
 *  - pan when zoomed: drag on the empty bench (`[data-stage-bg]`), middle mouse button, or space + drag.
 *  - double-click on the empty bench: back to 1×.
 *
 * State is kept relative to the fitted base view: s = shown fraction (1/zoom), u/v = left/top offset as a
 * fraction of the base size. The view never leaves the base view.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { useLab, wheelRotatesSelection } from './engine/store'

export interface ViewRect { x: number; y: number; w: number; h: number }
export const ZOOM_MIN = 1
export const ZOOM_MAX = 16
const S_MIN = 1 / ZOOM_MAX

type Z = { s: number; u: number; v: number }
const ID: Z = { s: 1, u: 0, v: 0 }

function clampZ(z: Z): Z {
  const s = Math.min(1, Math.max(S_MIN, z.s))
  return { s, u: Math.min(1 - s, Math.max(0, z.u)), v: Math.min(1 - s, Math.max(0, z.v)) }
}

/** Does the current selection use the mouse wheel itself (tongs rotation)? */
function wheelBelongsToSelection(): boolean {
  return wheelRotatesSelection(useLab.getState())
}

export interface StageZoom {
  /** visible world rect (the SVG viewBox) */
  view: ViewRect
  zoom: number
  /** zoom by a factor around a point given as a fraction of the stage box (default: centre) */
  zoomBy: (factor: number, fx?: number, fy?: number) => void
  reset: () => void
  /** true while panning (for the cursor) */
  panning: boolean
}

export function useStageZoom(
  wrapRef: RefObject<HTMLElement | null>,
  svgRef: RefObject<SVGSVGElement | null>,
  base: ViewRect,
  opts: { onPinchStart?: () => void } = {},
): StageZoom {
  const [st, setSt] = useState<Z>(ID)
  const [panning, setPanning] = useState(false)
  const cur = useRef<Z>(ID)
  const target = useRef<Z>(ID)
  const raf = useRef(0)
  const optsRef = useRef(opts)
  optsRef.current = opts

  const commit = useCallback((z: Z) => { cur.current = z; setSt(z) }, [])

  const animate = useCallback(() => {
    if (raf.current) return
    let last = performance.now()
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const c = cur.current, t = target.current
      const k = reduced ? 1 : 1 - Math.exp(-dt * 16)
      const n = { s: c.s + (t.s - c.s) * k, u: c.u + (t.u - c.u) * k, v: c.v + (t.v - c.v) * k }
      const done = Math.abs(n.s - t.s) < 1e-4 && Math.abs(n.u - t.u) < 1e-4 && Math.abs(n.v - t.v) < 1e-4
      commit(done ? t : n)
      raf.current = done ? 0 : requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }, [commit])

  const stop = useCallback(() => { cancelAnimationFrame(raf.current); raf.current = 0 }, [])

  /** zoom around (fx, fy) ∈ [0,1]² of the box; the stage point under it stays put. */
  const zoomAt = useCallback((factor: number, fx: number, fy: number, smooth: boolean) => {
    const c = cur.current
    const from = smooth ? target.current : c
    const s = Math.min(1, Math.max(S_MIN, from.s / factor))
    // anchor on what the user currently sees
    const pu = c.u + fx * c.s
    const pv = c.v + fy * c.s
    const next = clampZ({ s, u: pu - fx * s, v: pv - fy * s })
    target.current = next
    if (smooth) animate()
    else { stop(); commit(next) }
  }, [animate, commit, stop])

  const panBy = useCallback((dxPx: number, dyPx: number) => {
    const el = svgRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const c = cur.current
    const next = clampZ({ s: c.s, u: c.u - (dxPx / Math.max(1, r.width)) * c.s, v: c.v - (dyPx / Math.max(1, r.height)) * c.s })
    stop()
    target.current = next
    commit(next)
  }, [commit, stop, svgRef])

  const zoomBy = useCallback((factor: number, fx = 0.5, fy = 0.5) => zoomAt(factor, fx, fy, true), [zoomAt])
  const reset = useCallback(() => { target.current = ID; animate() }, [animate])

  // lesson change → back to 1×
  const lessonId = useLab(s => s.lesson?.id)
  useEffect(() => { stop(); target.current = ID; commit(ID) }, [lessonId, commit, stop])

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    const svgEl = () => svgRef.current
    const frac = (x: number, y: number) => {
      const r = svgEl()?.getBoundingClientRect()
      if (!r) return { fx: 0.5, fy: 0.5 }
      return { fx: Math.min(1, Math.max(0, (x - r.left) / Math.max(1, r.width))), fy: Math.min(1, Math.max(0, (y - r.top) / Math.max(1, r.height))) }
    }

    // ── wheel: listened on the document (bubble) so React / child handlers run first ──
    const onWheel = (e: WheelEvent) => {
      const svg = svgEl()
      if (!svg || !(e.target instanceof Node) || !svg.contains(e.target)) return
      if (e.defaultPrevented) return
      // ctrl+wheel (trackpad pinch) always zooms — the tongs handler in Stage leaves it to us
      if (!e.ctrlKey && wheelBelongsToSelection()) return
      let dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1)
      dy = Math.max(-240, Math.min(240, dy))
      if (!dy) return
      // zooming out at 1× → let the page scroll (narrow layout) instead of swallowing the wheel
      if (!e.ctrlKey && dy > 0 && target.current.s >= 0.9999 && cur.current.s >= 0.9999) return
      e.preventDefault()
      const factor = Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.002))
      const { fx, fy } = frac(e.clientX, e.clientY)
      zoomAt(factor, fx, fy, true)
    }

    // ── pan + pinch ──
    const touches = new Map<number, { x: number; y: number }>()
    let pinch: { d: number; mx: number; my: number } | null = null
    let pan: { id: number; x: number; y: number } | null = null
    let space = false

    const pinchState = () => {
      const [a, b] = [...touches.values()]
      return { d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }
    }
    const startPan = (e: PointerEvent) => {
      pan = { id: e.pointerId, x: e.clientX, y: e.clientY }
      setPanning(true)
    }
    const endPan = () => { if (pan) { pan = null; setPanning(false) } }

    const onDown = (e: PointerEvent) => {
      const target = e.target as Element | null
      if (target?.closest?.('[data-zoom-ui]')) return
      if (e.pointerType === 'touch') {
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (touches.size === 2) {
          endPan()
          optsRef.current.onPinchStart?.()
          pinch = pinchState()
          e.stopPropagation()       // the second finger must not grab an item
          return
        }
        if (touches.size > 2) { e.stopPropagation(); return }
      }
      const zoomed = cur.current.s < 0.999
      if (e.button === 1 || (space && e.button === 0)) {
        e.preventDefault()
        e.stopPropagation()
        startPan(e)
        return
      }
      if (zoomed && e.button === 0 && target?.closest?.('[data-stage-bg]')) startPan(e)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' && touches.has(e.pointerId)) {
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY })
        if (pinch && touches.size >= 2) {
          const p = pinchState()
          const { fx, fy } = frac(p.mx, p.my)
          zoomAt(p.d / pinch.d, fx, fy, false)
          panBy(p.mx - pinch.mx, p.my - pinch.my)
          pinch = p
          return
        }
      }
      if (pan && pan.id === e.pointerId) {
        panBy(e.clientX - pan.x, e.clientY - pan.y)
        pan.x = e.clientX
        pan.y = e.clientY
      }
    }
    const onUp = (e: PointerEvent) => {
      touches.delete(e.pointerId)
      if (touches.size < 2) pinch = null
      if (pan && pan.id === e.pointerId) endPan()
    }
    const onDbl = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('[data-stage-bg]')) {
        target.current = ID
        animate()
      }
    }
    const typing = (el: EventTarget | null) => el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(el.tagName))
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== ' ') return
      if (e.type === 'keyup') { space = false; return }
      // only when nothing focusable has the focus (focused lab items use Space for "use")
      const a = document.activeElement
      if (typing(e.target) || (a && a !== document.body && a !== svgEl())) return
      space = true
      if (wrap.matches(':hover')) e.preventDefault()
    }
    const onMouseDown = (e: MouseEvent) => { if (e.button === 1) e.preventDefault() }   // no autoscroll
    const onBlur = () => { space = false; touches.clear(); pinch = null; endPan() }

    document.addEventListener('wheel', onWheel, { passive: false })
    wrap.addEventListener('pointerdown', onDown, true)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    wrap.addEventListener('dblclick', onDbl)
    wrap.addEventListener('mousedown', onMouseDown)
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKey)
    window.addEventListener('blur', onBlur)
    return () => {
      document.removeEventListener('wheel', onWheel)
      wrap.removeEventListener('pointerdown', onDown, true)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      wrap.removeEventListener('dblclick', onDbl)
      wrap.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKey)
      window.removeEventListener('blur', onBlur)
    }
  }, [wrapRef, svgRef, zoomAt, panBy, animate])

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  const view = useMemo<ViewRect>(() => ({
    x: base.x + st.u * base.w, y: base.y + st.v * base.h, w: st.s * base.w, h: st.s * base.h,
  }), [base, st])

  return { view, zoom: 1 / st.s, zoomBy, reset, panning }
}
