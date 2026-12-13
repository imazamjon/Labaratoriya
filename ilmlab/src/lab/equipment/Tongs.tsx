import { useEffect, useRef, useState } from 'react'
import type { EquipmentViewProps } from '../../contracts/types'
import { usePrefersReducedMotion } from '../../anim'
import { CHROME, Item, Lin } from './parts'

export const TONGS_W = 60
export const TONGS_H = 240
const PX = 30, PY = 150

export const TONGS_ANCHORS = {
  tip: { x: 30, y: 222 },
  grip: { x: 30, y: 40 },
}

// Arm with handle on the LEFT, jaw on the RIGHT (crossed scissors). The other arm is its mirror.
const ARM = 'M11 10 C12 60 25 118 30 150 C32 166 35 186 36.5 199 C47 209 47 229 31 236.5'
const SLEEVE = 'M11 12 C11.4 32 12.5 52 14.8 70'

function Arm({ id, mirror, angle }: { id: string; mirror: boolean; angle: number }) {
  const t = mirror ? `translate(60 0) scale(-1 1)` : ''
  return (
    <g transform={`rotate(${mirror ? -angle : angle} ${PX} ${PY})`}>
      <g transform={t}>
        <path d={ARM} fill="none" stroke="#3b4248" strokeWidth={5.4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={ARM} fill="none" stroke={`url(#${id}-st)`} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        <path d={ARM} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={0.9} strokeLinecap="round" transform="translate(-0.9 0)" />
        {/* rubber sleeve on the handle */}
        <path d={SLEEVE} fill="none" stroke="#1f2a33" strokeWidth={7} strokeLinecap="round" />
        <path d={SLEEVE} fill="none" stroke="#3a4a57" strokeWidth={5} strokeLinecap="round" />
        <path d={SLEEVE} fill="none" stroke="#7d93a3" strokeOpacity={0.6} strokeWidth={1} strokeLinecap="round" transform="translate(-1.4 0)" />
      </g>
    </g>
  )
}

/** Jaw geometry: inner half-gap of the closed jaw cups (y ≈ 219) and their distance from the pivot. */
const JAW_HALF_GAP = 11
const JAW_ARM = 69
/** Arm angle when the jaws are wide open (negative = open). */
const OPEN_DEG = -8.5
const MAX_OPEN_DEG = -16

/** Arm angle that makes the jaw cups touch an object `w` wide (0 = fully closed). */
export function tongsJawAngle(open: boolean, w?: number): number {
  if (w && w > 0) {
    const s = Math.max(0, w / 2 - JAW_HALF_GAP) / JAW_ARM
    // a hair tighter than touching so the grip reads as firm
    return Math.max(MAX_OPEN_DEG, -(Math.asin(Math.min(1, s)) * 180) / Math.PI + 0.4)
  }
  return open ? OPEN_DEG : 0
}

/** Smoothly eased arm angle (springy ease-out ~240 ms; instant with reduced motion). */
function useArmAngle(target: number): number {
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
      const k = Math.min(1, (now - t0) / 240)
      // ease-out-back: the jaws snap shut with a tiny overshoot
      const e = 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2)
      cur.current = from + (target - from) * e
      setV(cur.current)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, reduced])
  return v
}

export function TongsView({ id, open, hover, jaw }: EquipmentViewProps) {
  const a = useArmAngle(tongsJawAngle(!!open, jaw))
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-st`} stops={CHROME} />
        <Lin id={`${id}-rv`} x2={1} y2={1} stops={[[0, '#ffffff'], [0.5, '#a9b1b7'], [1, '#4b5258']]} />
      </defs>
      <Arm id={id} mirror={false} angle={a} />
      <Arm id={id} mirror angle={a} />
      {/* pivot rivet */}
      <circle cx={PX} cy={PY} r={4.6} fill={`url(#${id}-rv)`} stroke="#2e3439" strokeWidth={0.7} />
      <circle cx={PX} cy={PY} r={1.5} fill="#596168" />
    </Item>
  )
}
