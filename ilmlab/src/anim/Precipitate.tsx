/**
 * Precipitate — suspended flocs + haze (cloudiness) and a settled layer on the bottom (amount)
 * (owner: animator). Local box 0..width × surfaceY..height (liquid body); caller clips to the vessel.
 *  - settled layer: height ∝ amount (amount 1 ≈ 32 % of the liquid depth), slightly uneven top,
 *    grainy specks, darker at the bottom. Static (React-rendered).
 *  - cloudiness: a translucent haze (denser low down) + small flocs that drift sideways and slowly
 *    settle; they fade out at the layer and reappear higher up. Animated on the shared clock.
 * `color` is any CSS colour (pale blue Cu(OH)₂ '#7fb8e6', black CuO '#1d1d1f', …).
 *
 * Level of detail (stage zoom ≥ 2×, see ./lod): many more, finer particles whose shape and sinking
 * speed follow `texture` — gelatinous (loose translucent flakes, sink slowly), curdy (white clumps),
 * powder (tiny dense grains, sink fast), crystalline (fine glinting crystals, sink fastest) — a fine
 * turbidity grain, and a textured settled layer (fluffy gel / lumpy curd / compact powder / glints).
 */
import { useMemo, useRef } from 'react'
import type { PrecipitateProps, PrecipitateTexture } from '../contracts/anim'
import { useFrame, usePrefersReducedMotion } from './clock'
import { useLod } from './lod'
import { catmullRom, clamp, f1, mulberry32, num, rand, useSvgId } from './util'

const MAX_FLOCS = 60
const MAX_FINE = 150

/** per texture at high LOD: particle count factor, size range, sinking speed factor */
const FINE: Record<PrecipitateTexture, { n: number; s0: number; s1: number; fall: number }> = {
  gelatinous: { n: 0.7, s0: 1.1, s1: 2.8, fall: 0.45 },
  curdy: { n: 0.6, s0: 0.9, s1: 2.0, fall: 1.0 },
  powder: { n: 1.4, s0: 0.25, s1: 0.55, fall: 1.7 },
  crystalline: { n: 1.2, s0: 0.3, s1: 0.75, fall: 2.3 },
}

const p2 = (v: number) => v.toFixed(2)

export function Precipitate(props: PrecipitateProps) {
  const amount = clamp(num(props.amount))
  const cloudiness = clamp(num(props.cloudiness))
  if ((amount <= 0 && cloudiness <= 0) || !(props.width > 0) || !(props.height > 0)) return null
  return <PrecipitateInner {...props} amount={amount} cloudiness={cloudiness} />
}

function PrecipitateInner({ width, height, amount, cloudiness, color, seed = 1, surfaceY = 0, texture = 'gelatinous' }: PrecipitateProps) {
  const id = useSvgId('zp')
  const reduced = usePrefersReducedMotion()
  const fine = useLod() >= 2
  const els = useRef<(SVGGElement | null)[]>([])
  const s = num(seed, 1)
  const tx = FINE[texture] ?? FINE.gelatinous

  const top = clamp(num(surfaceY, 0), 0, height)
  const depth = height - top
  const layerH = amount > 0 ? Math.max(1.2, amount * depth * 0.32) : 0
  const layerTop = height - layerH
  const cloudBottom = layerTop
  const cloudH = Math.max(0, cloudBottom - top)
  const sizeScale = clamp(width / 100, 0.5, 1.3)

  // Floc pool: normalised positions so a changing liquid level does not make them jump.
  const flocs = useMemo(() => {
    const rng = mulberry32((s | 0) * 4099 + 7)
    const n = MAX_FINE
    const f = {
      x: new Float32Array(n), y: new Float32Array(n), vy: new Float32Array(n), sz: new Float32Array(n),
      ph: new Float32Array(n), rot: new Float32Array(n), el: new Float32Array(n), u: new Float32Array(n), rng,
    }
    for (let k = 0; k < n; k++) {
      f.x[k] = rand(rng, 0.06, 0.94)
      f.y[k] = Math.pow(rng(), 0.7) // a little denser lower down
      f.vy[k] = rand(rng, 0.02, 0.06)
      f.sz[k] = rand(rng, 0.55, 1.5)
      f.ph[k] = rand(rng, 0, 6.28)
      f.rot[k] = rand(rng, 0, 180)
      f.el[k] = rand(rng, 0.55, 1)
      f.u[k] = rng()
    }
    return f
  }, [s])

  const count = cloudH < 3
    ? 0
    : fine
      ? Math.round(clamp((10 + (width * cloudH) / 60) * tx.n, 8, MAX_FINE) * cloudiness)
      : Math.round(clamp(6 + (width * cloudH) / 160, 6, MAX_FLOCS) * cloudiness)
  const fall = fine ? tx.fall : 1
  const spin = fine && (texture === 'powder' || texture === 'crystalline') ? 30 : 8

  useFrame((t, dt) => {
    for (let k = 0; k < count; k++) {
      const el = els.current[k]
      if (!el) continue
      if (dt > 0) {
        flocs.y[k] += dt * flocs.vy[k] * fall * Math.sqrt(60 / Math.max(20, cloudH))
        if (flocs.y[k] > 1) { flocs.y[k] = rand(flocs.rng, 0, 0.35); flocs.x[k] = rand(flocs.rng, 0.06, 0.94) }
      }
      const yn = flocs.y[k]
      const sway = fine && texture !== 'gelatinous' ? 0.5 : 1
      const x = flocs.x[k] * width + (Math.sin(t * 0.6 + flocs.ph[k]) * 2.2 + Math.sin(t * 0.23 + flocs.ph[k] * 2) * 3) * sway
      const y = top + yn * cloudH
      const fade = yn > 0.9 ? (1 - yn) / 0.1 : yn < 0.06 ? yn / 0.06 : 1
      const r = fine ? (tx.s0 + (tx.s1 - tx.s0) * flocs.u[k]) * Math.max(0.8, sizeScale) : flocs.sz[k] * sizeScale
      el.setAttribute('transform', `translate(${p2(x)} ${p2(y)}) rotate(${f1(flocs.rot[k] + t * spin * (flocs.ph[k] - 3))}) scale(${p2(r)} ${p2(r * (fine ? 1 : flocs.el[k]))})`)
      el.setAttribute('opacity', ((fine ? 0.45 : 0.35) + 0.55 * fade).toFixed(2))
    }
  }, !reduced)

  // Settled layer outline (static): uneven top edge from the seed; texture details at high LOD.
  const layer = useMemo(() => {
    if (layerH <= 0) return null
    const rng = mulberry32((s | 0) * 131 + 3)
    const lumpy = fine && texture === 'curdy'
    const n = lumpy ? 16 : 9
    const bump = Math.min(lumpy ? 2.2 : texture === 'powder' && fine ? 0.6 : 1.4, layerH * 0.25)
    const pts: number[] = []
    for (let i = 0; i <= n; i++) pts.push((i / n) * width, layerTop + (i === 0 || i === n ? -bump * 0.6 : rand(rng, -bump, bump)))
    const edge = `M${f1(pts[0])} ${f1(pts[1])}${catmullRom(pts)}`
    const shape = `M-1 ${f1(height + 2)}L-1 ${f1(pts[1])}L${f1(pts[0])} ${f1(pts[1])}${catmullRom(pts)}L${f1(width + 1)} ${f1(pts[pts.length - 1])}L${f1(width + 1)} ${f1(height + 2)}Z`
    const specks: { x: number; y: number; r: number; dark: boolean }[] = []
    const ns = Math.round(clamp((width * layerH) / 40, 3, 40))
    for (let i = 0; i < ns; i++) {
      specks.push({ x: rand(rng, 1, width - 1), y: rand(rng, layerTop + 0.8, height), r: rand(rng, 0.35, 0.8), dark: rng() < 0.6 })
    }
    // high-LOD texture
    const grains: { x: number; y: number; r: number; o: number; light: boolean }[] = []
    const glints: { x: number; y: number; s: number; a: number }[] = []
    let fluff = ''
    if (fine) {
      const area = width * layerH
      if (texture === 'gelatinous') {
        // loose translucent gel rising above the compact part: a soft second edge with blobs
        const up = Math.min(layerH * 0.45, 6)
        const fp: number[] = []
        for (let i = 0; i <= 12; i++) fp.push((i / 12) * width, layerTop - up * rand(rng, 0.35, 1))
        fluff = `M-1 ${f1(height)}L-1 ${f1(fp[1])}${'L' + f1(fp[0]) + ' ' + f1(fp[1])}${catmullRom(fp)}L${f1(width + 1)} ${f1(fp[fp.length - 1])}L${f1(width + 1)} ${f1(height)}Z`
        for (let i = 0, m = Math.round(clamp(area / 6, 8, 90)); i < m; i++) {
          grains.push({ x: rand(rng, 0, width), y: rand(rng, layerTop - up * 0.6, height), r: rand(rng, 0.7, 2.2), o: rand(rng, 0.15, 0.4), light: rng() < 0.5 })
        }
      } else if (texture === 'curdy') {
        for (let i = 0, m = Math.round(clamp(area / 5, 10, 110)); i < m; i++) {
          grains.push({ x: rand(rng, 0, width), y: rand(rng, layerTop - 0.6, height), r: rand(rng, 0.7, 1.7), o: rand(rng, 0.5, 0.95), light: rng() < 0.55 })
        }
      } else {
        // powder / crystalline: dense fine grains
        for (let i = 0, m = Math.round(clamp(area / 1.6, 20, 260)); i < m; i++) {
          grains.push({ x: rand(rng, 0, width), y: rand(rng, layerTop + 0.2, height), r: rand(rng, 0.14, 0.34), o: rand(rng, 0.2, 0.5), light: rng() < 0.45 })
        }
        if (texture === 'crystalline') {
          for (let i = 0, m = Math.round(clamp(area / 10, 6, 50)); i < m; i++) {
            glints.push({ x: rand(rng, 0.5, width - 0.5), y: rand(rng, layerTop, height - 0.3), s: rand(rng, 0.3, 0.7), a: rand(rng, 0, 90) })
          }
        }
      }
    }
    return { edge, shape, specks, grains, glints, fluff }
  }, [s, width, height, layerTop, layerH, fine, texture])

  const items = []
  for (let k = 0; k < count; k++) {
    items.push(
      <g key={k} ref={el => { els.current[k] = el }}>
        {fine ? <FineParticle k={k} texture={texture} color={color} u={flocs.u[k]} /> : <ellipse rx={1} ry={1} fill={color} />}
      </g>,
    )
  }

  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.18} />
          <stop offset="1" stopColor={color} stopOpacity={0.55} />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.28} />
        </linearGradient>
        {fine && (
          <pattern id={`${id}-grain`} width={4} height={4} patternUnits="userSpaceOnUse">
            <circle cx={0.7} cy={0.9} r={0.22} fill={color} />
            <circle cx={2.9} cy={1.8} r={0.16} fill={color} />
            <circle cx={1.6} cy={3.3} r={0.19} fill={color} />
            <circle cx={3.5} cy={3.6} r={0.12} fill="#fff" opacity={0.6} />
          </pattern>
        )}
      </defs>
      {cloudiness > 0 && cloudH > 0 && (
        <rect x={-1} y={top} width={width + 2} height={cloudH + 1} fill={`url(#${id}-haze)`} opacity={cloudiness * (fine ? 0.45 : 0.6)} />
      )}
      {fine && cloudiness > 0.05 && cloudH > 0 && (
        <rect x={-1} y={top} width={width + 2} height={cloudH + 1} fill={`url(#${id}-grain)`} opacity={Math.min(0.8, cloudiness)} />
      )}
      {items}
      {layer && (
        <g>
          {layer.fluff && <path d={layer.fluff} fill={color} opacity={0.38} />}
          <path d={layer.shape} fill={color} />
          <path d={layer.shape} fill={`url(#${id}-shade)`} />
          {layer.specks.map((p, i) => (
            <circle key={i} cx={f1(p.x)} cy={f1(p.y)} r={p.r} fill={p.dark ? '#000' : '#fff'} opacity={p.dark ? 0.16 : 0.22} />
          ))}
          {layer.grains.map((p, i) => (
            <circle key={'g' + i} cx={p2(p.x)} cy={p2(p.y)} r={p2(p.r)}
              fill={texture === 'gelatinous' || texture === 'curdy' ? color : p.light ? '#fff' : '#000'}
              stroke={texture === 'curdy' ? (p.light ? '#fff' : '#000') : 'none'} strokeOpacity={0.25} strokeWidth={0.15}
              opacity={texture === 'gelatinous' || texture === 'curdy' ? p.o : p.o * 0.6} />
          ))}
          {layer.glints.map((g, i) => (
            <rect key={'c' + i} x={p2(g.x - g.s / 2)} y={p2(g.y - g.s / 2)} width={p2(g.s)} height={p2(g.s)}
              transform={`rotate(${f1(g.a)} ${p2(g.x)} ${p2(g.y)})`} fill="#fff" opacity={0.75} />
          ))}
          <path d={layer.edge} fill="none" stroke="#fff" strokeOpacity={0.28} strokeWidth={fine ? 0.35 : 0.7} />
        </g>
      )}
    </g>
  )
}

/** One particle at high LOD, unit size (scaled by the frame loop). Shape depends on the texture. */
function FineParticle({ k, texture, color, u }: { k: number; texture: PrecipitateTexture; color: string; u: number }) {
  if (texture === 'gelatinous') {
    // irregular translucent flake with a lighter rim
    const r = (i: number) => 0.7 + 0.35 * Math.abs(Math.sin(k * 1.7 + i * 2.3 + u * 5))
    const pts: number[] = []
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; pts.push(Math.cos(a) * r(i), Math.sin(a) * r(i) * 0.8) }
    const d = `M${p2(pts[0])} ${p2(pts[1])}${catmullRomFine(pts)}Z`
    return (
      <>
        <path d={d} fill={color} fillOpacity={0.55} stroke={color} strokeOpacity={0.9} strokeWidth={0.12} />
        <ellipse cx={-0.2} cy={-0.25} rx={0.35} ry={0.2} fill="#fff" opacity={0.25} />
      </>
    )
  }
  if (texture === 'curdy') {
    // little clump of 3–4 opaque curds
    const n = 3 + (k % 2)
    return (
      <>
        {Array.from({ length: n }, (_, i) => {
          const a = i * 2.1 + u * 6
          return <circle key={i} cx={p2(Math.cos(a) * 0.55)} cy={p2(Math.sin(a) * 0.45)} r={p2(0.45 + 0.15 * ((i + k) % 3))} fill={color} stroke="#000" strokeOpacity={0.12} strokeWidth={0.08} />
        })}
      </>
    )
  }
  if (texture === 'crystalline') {
    return (
      <>
        <rect x={-0.6} y={-0.6} width={1.2} height={1.2} fill={color} stroke="#000" strokeOpacity={0.15} strokeWidth={0.08} />
        <path d="M-0.6 -0.6L0.6 -0.6" stroke="#fff" strokeOpacity={0.85} strokeWidth={0.2} />
      </>
    )
  }
  return <circle r={1} fill={color} stroke="#000" strokeOpacity={0.12} strokeWidth={0.1} />
}

/** closed Catmull-Rom with 2-decimal precision (particles are ~1 unit big) */
function catmullRomFine(pts: number[]): string {
  const n = pts.length / 2
  const X = (i: number) => pts[((i + n) % n) * 2]
  const Y = (i: number) => pts[((i + n) % n) * 2 + 1]
  let d = ''
  for (let i = 0; i < n; i++) {
    d += `C${p2(X(i) + (X(i + 1) - X(i - 1)) / 6)} ${p2(Y(i) + (Y(i + 1) - Y(i - 1)) / 6)} ${p2(X(i + 1) - (X(i + 2) - X(i)) / 6)} ${p2(Y(i + 1) - (Y(i + 2) - Y(i)) / 6)} ${p2(X(i + 1))} ${p2(Y(i + 1))}`
  }
  return d
}
