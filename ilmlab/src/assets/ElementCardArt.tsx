// Hero art for the periodic table: a mini table (one dot per element) with one element highlighted,
// and its big tile beside it. The highlighted element changes every few seconds.
import { useEffect, useState } from 'react'
import { elementByZ, elements, type ElementCategory } from '../content/elements'
import { useFormatNumber, useTr } from '../i18n'

const SHOWCASE = [1, 6, 8, 11, 26, 29, 47, 79, 2, 17]

const CAT: Record<ElementCategory, string> = {
  alkali: '#fb7185', alkaline: '#fb923c', transition: '#facc15', postTransition: '#34d399', metalloid: '#2dd4bf',
  nonmetal: '#38bdf8', halogen: '#818cf8', noble: '#a78bfa', lanthanide: '#a3e635', actinide: '#e879f9', unknown: '#94a3b8',
}

export function ElementCardArt({ className }: { className?: string }) {
  const tr = useTr()
  const fmt = useFormatNumber()
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setI(n => (n + 1) % SHOWCASE.length), 2600)
    return () => window.clearInterval(timer)
  }, [])

  const el = elementByZ(SHOWCASE[i])
  const cell = 17
  const ox = 40
  const oy = 228

  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false" className={className}>
      {/* big tile */}
      <g transform="translate(118 24)">
        <rect width="164" height="180" rx="22" fill="#ffffff" stroke={CAT[el.category]} strokeWidth="4" />
        <rect x="2" y="2" width="160" height="40" rx="20" fill={CAT[el.category]} opacity="0.25" />
        <text x="18" y="32" fontSize="20" fontWeight="800" fill="#14212d" fontFamily="Manrope Variable, sans-serif">{el.z}</text>
        <text x="82" y="116" textAnchor="middle" fontSize="64" fontWeight="800" fill="#14212d" fontFamily="Manrope Variable, sans-serif">{el.symbol}</text>
        <text x="82" y="146" textAnchor="middle" fontSize="16" fontWeight="700" fill="#4d5a67" fontFamily="Inter Variable, sans-serif">{tr(el.name)}</text>
        <text x="82" y="168" textAnchor="middle" fontSize="13" fill="#7b8692" fontFamily="Inter Variable, sans-serif">
          {el.massIsotope ? `[${el.mass}]` : fmt(el.mass, 3)}
        </text>
      </g>

      {/* mini table */}
      {elements.filter(e => e.row <= 7).map(e => {
        const on = e.z === el.z
        return (
          <rect
            key={e.z}
            x={ox + (e.col - 1) * cell + 1}
            y={oy + (e.row - 1) * cell + 1}
            width={cell - 2}
            height={cell - 2}
            rx="3"
            fill={CAT[e.category]}
            opacity={on ? 1 : 0.38}
            stroke={on ? '#14212d' : 'none'}
            strokeWidth={on ? 2 : 0}
          />
        )
      })}
    </svg>
  )
}
