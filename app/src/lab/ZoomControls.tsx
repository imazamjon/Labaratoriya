/**
 * Stage zoom UI: + / − / 1:1 / percentage (bottom-right corner of the stage) and, when zoomed in ≥ 2×,
 * small labels over vessels that hold a precipitate: formula + real colour + texture.
 */
import { Maximize2, ZoomIn, ZoomOut } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { useT } from '../i18n'
import { IconButton, cn } from '../ui'
import { sub } from './engine/chemistry'
import { def, SAMPLE_VESSELS } from './engine/geometry'
import { lookOf } from './engine/precipitateLook'
import { useLab } from './engine/store'
import { dominantSolid } from './engine/visual'
import { ZOOM_MAX, ZOOM_MIN, type StageZoom, type ViewRect } from './useStageZoom'

export function ZoomControls({ zoom }: { zoom: StageZoom }) {
  const t = useT()
  const pct = Math.round(zoom.zoom * 100)
  return (
    <div
      data-zoom-ui=""
      className="absolute bottom-2 right-2 z-20 flex items-center gap-0.5 rounded-full bg-surface/90 p-1 shadow-md ring-1 ring-line backdrop-blur-sm"
      onPointerDown={e => e.stopPropagation()}
      onDoubleClick={e => e.stopPropagation()}
    >
      <IconButton size="sm" label={t('lab.zoom.out')} disabled={zoom.zoom <= ZOOM_MIN + 0.01} onClick={() => zoom.zoomBy(1 / 1.5)} className="rounded-full">
        <ZoomOut aria-hidden="true" />
      </IconButton>
      <span className="min-w-[3.25rem] text-center text-xs font-semibold tabular-nums text-ink-soft" aria-live="polite" title={t('lab.zoom.hint')}>
        {t('lab.zoom.level', { n: pct })}
      </span>
      <IconButton size="sm" label={t('lab.zoom.in')} disabled={zoom.zoom >= ZOOM_MAX - 0.01} onClick={() => zoom.zoomBy(1.5)} className="rounded-full">
        <ZoomIn aria-hidden="true" />
      </IconButton>
      <IconButton size="sm" label={t('lab.zoom.reset')} disabled={zoom.zoom <= ZOOM_MIN + 0.01} onClick={zoom.reset} className="rounded-full">
        <Maximize2 aria-hidden="true" />
      </IconButton>
    </div>
  )
}

/** Precipitate labels over vessels in view (only mounted when zoomed in ≥ 2×). */
export function PrecipitateLabels({ view, scale, box }: { view: ViewRect; scale: number; box: { w: number; h: number } }) {
  const t = useT()
  const dragId = useLab(s => s.dragId)
  const list = useLab(useShallow(s => {
    const out: string[] = []
    for (const k in s.items) {
      const it = s.items[k]
      if (!SAMPLE_VESSELS.includes(it.kind)) continue
      const id = dominantSolid(it)
      if (!id) continue
      out.push(`${it.id}|${id}|${Math.round(it.x)}|${Math.round(it.y)}`)
    }
    return out
  }))
  if (dragId) return null
  return (
    <>
      {list.map(row => {
        const [itemId, solid, xs, ys] = row.split('|')
        const it = useLab.getState().items[itemId]
        if (!it) return null
        const { w, h } = def(it.kind).size
        const x = +xs, y = +ys
        if (x + w < view.x || x > view.x + view.w || y + h < view.y || y > view.y + view.h) return null
        const look = lookOf(solid)
        const sd = sub(solid as Parameters<typeof sub>[0])
        // to the right of the vessel, level with its lower part (where the precipitate settles)
        const left = Math.max(4, Math.min(box.w - 200, (x + w - view.x) * scale + 8))
        const top = Math.max(18, Math.min(box.h - 60, (y + h * 0.8 - view.y) * scale))
        return (
          <div
            key={itemId}
            className={cn('pointer-events-none absolute z-10 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full',
              'bg-surface/90 px-2 py-0.5 text-xs text-ink shadow-sm ring-1 ring-line')}
            style={{ left, top }}
          >
            <span className="inline-block size-3 rounded-full ring-1 ring-black/20" style={{ background: sd?.color ?? look.color }} aria-hidden="true" />
            <span className="font-semibold">{sd?.formula ?? solid}</span>
            <span className="text-ink-soft">{t('lab.ppt.label', { color: t('lab.ppt.color.' + look.colorKey), texture: t('lab.ppt.texture.' + look.texture) })}</span>
          </div>
        )
      })}
    </>
  )
}
