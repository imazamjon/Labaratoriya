/** Geometry helpers for girih ornaments (pure functions, no colours). */

/**
 * Star polygon points (e.g. 8-point girih star = two overlapping squares).
 * outer radius R, inner radius r, `n` points, rotation in degrees (0 = first point straight up).
 * For the classic {8/2} star (two squares) use r = R * 0.7654.
 */
export function starPoints(cx: number, cy: number, R: number, r: number, n = 8, rotDeg = 0): string {
  const pts: string[] = []
  for (let i = 0; i < n * 2; i++) {
    const rad = i % 2 === 0 ? R : r
    const a = ((rotDeg - 90) * Math.PI) / 180 + (i * Math.PI) / n
    pts.push(`${round(cx + rad * Math.cos(a))},${round(cy + rad * Math.sin(a))}`)
  }
  return pts.join(' ')
}

/** Same star as an SVG path 'd' string. */
export function starPath(cx: number, cy: number, R: number, r: number, n = 8, rotDeg = 0): string {
  return 'M' + starPoints(cx, cy, R, r, n, rotDeg).split(' ').join('L') + 'Z'
}

/** Inner radius ratio of the two-squares 8-point star. */
export const GIRIH_RATIO = Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8) // ≈ 0.7654

function round(v: number) {
  return Math.round(v * 100) / 100
}
