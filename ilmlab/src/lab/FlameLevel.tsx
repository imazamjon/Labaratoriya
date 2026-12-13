/**
 * Flame level control 0–100 % for a selected gas burner (added by coder).
 * Slider (keyboard native: arrows, Home/End, PageUp/PageDown), readout "Alanga: 60%",
 * +/- keys. The wheel over the burner on the stage is handled in Stage.tsx.
 */
import { useEffect } from 'react'
import { useT } from '../i18n'
import { LEVEL_STEP, levelPercent } from './engine/burners'
import { useLab } from './engine/store'

export function FlameLevel({ id }: { id: string }) {
  const t = useT()
  const it = useLab(s => s.items[id])
  const p = it ? levelPercent(it) : 0

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const tg = e.target as HTMLElement | null
      if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return
      const d = e.key === '+' || e.key === '=' ? LEVEL_STEP : e.key === '-' || e.key === '_' ? -LEVEL_STEP : 0
      if (!d) return
      e.preventDefault()
      useLab.getState().use(id, { delta: d })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [id])

  if (!it) return null
  const label = t('lab.flame.readout', { p })
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={`flame-${id}`} className="text-[13px] font-semibold tabular-nums text-ink">{label}</label>
        <span className="text-[11px] text-ink-soft">{t('lab.flame.hint')}</span>
      </div>
      <input
        id={`flame-${id}`}
        type="range"
        min={0}
        max={100}
        step={1}
        value={p}
        aria-valuetext={`${p}%`}
        onChange={e => useLab.getState().use(id, { delta: Number(e.target.value) - p })}
        className="h-6 w-full cursor-pointer accent-brand"
      />
    </div>
  )
}
