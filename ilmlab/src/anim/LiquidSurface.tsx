/**
 * LiquidSurface — the meniscus line of a liquid at height y (owner: animator).
 * Local x 0..width (inner width of the vessel at that height). Draws only the surface (the vessel
 * art draws the liquid body — use `liquidBodyPath()` below so the body tilts the same way).
 *  - concave meniscus: the surface climbs a little at both walls (water wets glass)
 *  - darker surface line (edge-on surface reflects) + a light highlight just below it
 *  - slosh −1..1 tilts the surface (slosh > 0 → LEFT side higher, as after a quick move to the
 *    right) with a slight standing-wave bulge. Purely a function of props: the caller animates
 *    the decay (e.g. a damped spring in the engine). No clock subscription.
 */
import type { LiquidSurfaceProps } from '../contracts/anim'
import { catmullRom, clamp, f1, num } from './util'

const TILT = 0.12 // surface rise/fall at the walls per unit slosh, as a fraction of width

/** y of the (tilted) liquid surface at x, ignoring the meniscus. */
export function liquidSurfaceY(x: number, width: number, y: number, slosh: number): number {
  const s = clamp(num(slosh), -1, 1)
  const tilt = s * width * TILT
  const u = width > 0 ? x / width : 0.5
  // linear tilt + a small S-shaped second mode so the slosh does not look like a rigid plane
  return y - tilt / 2 + tilt * u - s * width * 0.015 * Math.sin(2 * Math.PI * u)
}

function meniscus(width: number) {
  return { m: Math.min(2.6, width * 0.045), mw: Math.min(6, Math.max(2, width * 0.08)) }
}

function surfacePoints(width: number, y: number, slosh: number): number[] {
  const { m, mw } = meniscus(width)
  const S = (x: number) => liquidSurfaceY(x, width, y, slosh)
  const xs = [0, mw * 0.3, mw, width * 0.5, width - mw, width - mw * 0.3, width]
  const lift = [m, m * 0.4, 0, 0, 0, m * 0.4, m]
  const pts: number[] = []
  xs.forEach((x, i) => pts.push(x, S(x) - lift[i]))
  return pts
}

/**
 * Closed path of the liquid body from the (tilted, meniscus) surface down to `bottom`, x 0..width.
 * Clip it with the vessel interior. Handy for vessel art: `<path d={liquidBodyPath(W, top, H, slosh)} />`.
 */
export function liquidBodyPath(width: number, y: number, bottom: number, slosh = 0): string {
  const pts = surfacePoints(width, y, slosh)
  return `M${f1(pts[0])} ${f1(pts[1])}${catmullRom(pts)}L${f1(width)} ${f1(bottom)}L0 ${f1(bottom)}Z`
}

export function LiquidSurface({ width, y, color, slosh }: LiquidSurfaceProps) {
  if (!(width > 0) || !Number.isFinite(y)) return null
  const s = clamp(num(slosh), -1, 1)
  const pts = surfacePoints(width, y, s)
  const line = `M${f1(pts[0])} ${f1(pts[1])}${catmullRom(pts)}`
  const { mw } = meniscus(width)
  // highlight: the flat middle part, 1.6 units under the surface
  const hl: number[] = []
  for (let i = 0; i <= 6; i++) {
    const x = mw * 0.8 + ((width - mw * 1.6) * i) / 6
    hl.push(x, liquidSurfaceY(x, width, y, s) + 1.6)
  }
  const highlight = `M${f1(hl[0])} ${f1(hl[1])}${catmullRom(hl)}`
  const band = `${line}L${f1(width)} ${f1(pts[pts.length - 1] + 2.4)}L0 ${f1(pts[1] + 2.4)}Z`
  const c = color || 'rgba(150,180,210,0.5)'
  return (
    <g pointerEvents="none">
      <path d={band} fill="#fff" opacity={0.14} />
      <path d={line} fill="none" stroke={c} strokeWidth={1.3} strokeLinecap="round" />
      <path d={line} fill="none" stroke="rgb(30,50,70)" strokeOpacity={0.28} strokeWidth={0.8} strokeLinecap="round" />
      <path d={highlight} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={0.9} strokeLinecap="round" />
    </g>
  )
}
