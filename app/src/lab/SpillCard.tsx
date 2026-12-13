/**
 * Broken glass: the spill on the bench (puddle under the vessel) and the safety card with clean-up steps.
 * The card blocks the stage (the stage is `inert` while a vessel is broken). Restart unlocks once every step is ticked.
 */
import { useEffect, useState } from 'react'
import { formatNumber, useLang, useT } from '../i18n'
import { SPILL_MIN_ML, spillStepKeys } from './engine/spill'
import { useLab } from './engine/store'

/** Liquid puddle spreading under a broken vessel (stage coordinates of the item: `w` × `h`). */
export function SpillPuddle({ w, h, color }: { w: number; h: number; color: string }) {
  const [grown, setGrown] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setGrown(true))
    return () => cancelAnimationFrame(id)
  }, [])
  const cx = w / 2
  const y = h - 2
  return (
    <g
      pointerEvents="none"
      aria-hidden="true"
      style={{
        transform: `scale(${grown ? 1 : 0.15})`,
        transformBox: 'fill-box',
        transformOrigin: 'center',
        transition: 'transform 1.6s cubic-bezier(0.2, 0.7, 0.3, 1)',
      }}
    >
      <ellipse cx={cx} cy={y} rx={w * 0.95} ry={7} fill={color} stroke="rgba(20,33,45,0.25)" strokeWidth={1} />
      <ellipse cx={cx - w * 0.2} cy={y - 2} rx={w * 0.3} ry={2.5} fill="#ffffff" opacity={0.45} />
      <circle cx={cx + w * 0.82} cy={y + 3} r={2.2} fill={color} />
      <circle cx={cx - w * 0.9} cy={y + 2} r={1.6} fill={color} />
    </g>
  )
}

export default function SpillCard() {
  const broken = useLab(s => s.crackedVessel)
  const spill = useLab(s => s.spill)
  const reset = useLab(s => s.reset)
  const { lang } = useLang()
  const t = useT()
  const [open, setOpen] = useState(true)
  const [done, setDone] = useState<Record<string, boolean>>({})
  if (!broken) return null

  const keys = spill ? spillStepKeys(spill) : []
  const allDone = keys.length > 0 && keys.every(k => done[k])
  const L = (k: string) => t('lab.' + k)

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="absolute left-2 top-2 z-30 rounded-full border-2 border-danger bg-surface px-3 py-1 text-xs font-semibold text-danger shadow-card"
      >
        ! {t('lab.spill.reopen')}
      </button>
    )
  }

  const spilled = spill && spill.ml >= SPILL_MIN_ML
  return (
    <div
      role="alertdialog"
      aria-labelledby="spill-title"
      className="pointer-events-none absolute bottom-2 right-2 z-30 w-[min(22rem,calc(100%-1rem))] rounded-xl border-2 border-danger bg-surface p-3 text-sm text-ink shadow-raised"
    >
      <div className="flex items-start gap-3">
        <h2 id="spill-title" className="flex-1 text-base font-semibold text-danger">{t('lab.spill.title')}</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="pointer-events-auto shrink-0 rounded-lg border border-line px-2 py-1 text-xs text-ink-soft hover:bg-surface-2"
        >
          {t('lab.spill.close')}
        </button>
      </div>
      <p className="mt-1 text-ink-soft">
        {spilled && spill
          ? t('lab.spill.spilled', { f: spill.formula, ml: formatNumber(lang, Math.round(spill.ml * 10) / 10), u: t('lab.unit.ml') })
          : t('lab.spill.none')}
      </p>
      <ol className="pointer-events-auto mt-3 space-y-2">
        {keys.map((k, i) => (
          <li key={k}>
            <label className={`flex cursor-pointer gap-2 ${done[k] ? 'text-ink-faint line-through' : ''}`}>
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 accent-brand"
                checked={!!done[k]}
                onChange={e => setDone(d => ({ ...d, [k]: e.target.checked }))}
              />
              <span><span className="font-semibold">{i + 1}.</span> {L(k)}</span>
            </label>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-ink-soft">{t('lab.spill.gate')}</p>
      <button
        type="button"
        disabled={!allDone}
        onClick={() => reset()}
        className="pointer-events-auto mt-2 w-full rounded-lg bg-brand px-3 py-2 text-white disabled:opacity-40"
      >
        {t('lab.spill.restart')}
      </button>
    </div>
  )
}
