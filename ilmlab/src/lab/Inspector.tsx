/**
 * Hover / long-press / focus inspector: floating card next to the item (design's InspectorCard).
 */
import { useLayoutEffect, useRef, useState } from 'react'
import type { Hazard, Lang, SubstanceId } from '../contracts/types'
import { formatNumber, tr, useLang, useT } from '../i18n'
import { InspectorCard, Popover, type InspectorContentRow, type InspectorRow } from '../ui'
import { liquidMl, phaseOf, phOf, sub } from './engine/chemistry'
import { def, LIQUID_HOLDERS } from './engine/geometry'
import { useLab } from './engine/store'
import type { LabItem, LabState } from './engine/types'
import { amountText, kindName } from './text'

function buildCard(it: LabItem, s: LabState, lang: Lang, t: (k: string, v?: Record<string, string | number>) => string) {
  const rows: InspectorRow[] = []
  const hazards = new Set<Hazard>()
  let contents: InspectorContentRow[] | undefined
  let tempC: number | null = null
  const yes = (k: boolean) => t(k ? 'lab.insp.open' : 'lab.insp.closed')

  if (LIQUID_HOLDERS.includes(it.kind)) {
    tempC = it.tempC
    contents = []
    const ids = Object.keys(it.contents) as SubstanceId[]
    // water first, then by amount
    ids.sort((a, b) => (a === 'water' ? -1 : b === 'water' ? 1 : (it.contents[b] ?? 0) - (it.contents[a] ?? 0)))
    for (const id of ids) {
      const d = sub(id)
      const ph = phaseOf(id)
      contents.push({
        formula: d.formula,
        name: tr(d.name, lang),
        amount: amountText(it.contents, id, lang),
        state: ph === 'water' ? 'liquid' : d.state,
        color: d.color,
      })
      d.hazards.forEach(h => hazards.add(h))
    }
    if (liquidMl(it.contents) > 0.05) {
      const ph = phOf(it.contents)
      if (ph != null) {
        const kind = ph < 6.5 ? 'acidic' : ph > 7.5 ? 'basic' : 'neutral'
        rows.push({ label: t('lab.insp.ph'), value: `${t('lab.insp.' + kind)} · pH ${formatNumber(lang, ph, 1)}`, tone: kind === 'neutral' ? 'default' : 'brand' })
      }
    }
    if (it.phys.boiling > 0.3) rows.push({ label: t('lab.insp.boiling'), value: '100 °C', tone: 'danger' })
    else if (it.phys.heatW > 0) rows.push({ label: t('lab.insp.heating', { w: Math.round(it.phys.heatW) }), value: '🔥', tone: 'warn' })
    if (it.flags.heldBy === 'tongs') rows.push({ label: t('lab.insp.heldTongs'), value: '✓', tone: 'ok' })
    if (it.tempC > 50) hazards.add('hot')
  }
  switch (it.kind) {
    case 'thermometer':
      tempC = it.flags.reading ?? 22
      rows.push({ label: t('lab.insp.reading'), value: `${formatNumber(lang, it.flags.reading ?? 22, 1)} °C`, tone: 'brand' })
      break
    case 'bunsenBurner': {
      const air = it.flags.airHole ?? 0
      rows.push({ label: t('lab.insp.gas'), value: yes(!!it.flags.open), tone: it.flags.open ? 'warn' : 'muted' })
      rows.push({ label: t('lab.insp.airHole'), value: `${Math.round(air * 100)} %` })
      const flame = !it.flags.on ? 'flameNone' : air >= 0.7 ? 'flameBlue' : air >= 0.25 ? 'flameMid' : 'flameYellow'
      rows.push({ label: t('lab.insp.flame'), value: t('lab.insp.' + flame), tone: it.flags.on ? 'danger' : 'muted' })
      hazards.add('flammable')
      if (it.flags.on) hazards.add('hot')
      break
    }
    case 'spiritLamp':
      rows.push({ label: t('lab.insp.burning'), value: t(it.flags.on ? 'lab.insp.lit' : 'lab.insp.unlit'), tone: it.flags.on ? 'danger' : 'muted' })
      hazards.add('flammable')
      break
    case 'gasCylinderH2':
    case 'gasCylinderO2':
      rows.push({ label: t('lab.insp.valve'), value: yes(!!it.flags.open), tone: it.flags.open ? 'warn' : 'muted' })
      sub(it.kind === 'gasCylinderH2' ? 'h2' : 'o2').hazards.forEach(h => hazards.add(h))
      break
    case 'electrolyzer':
      rows.push({ label: t('lab.insp.current'), value: t(it.flags.on ? 'lab.insp.currentOn' : 'lab.insp.currentOff'), tone: it.flags.on ? 'warn' : 'muted' })
      rows.push({ label: t('lab.insp.charge'), value: `${formatNumber(lang, Math.round(it.flags.chargeC ?? 0), 0)} C`, tone: 'brand' })
      break
    case 'splint':
      rows.push({ label: t('lab.insp.burning'), value: t(it.flags.on ? 'lab.insp.lit' : 'lab.insp.unlit'), tone: it.flags.on ? 'danger' : 'muted' })
      break
    case 'igniter':
      hazards.add('flammable')
      break
    case 'tongs':
      if (it.flags.holding && s.items[it.flags.holding]) rows.push({ label: t('lab.insp.holding'), value: kindName(s.items[it.flags.holding].kind, lang), tone: 'ok' })
      break
    case 'goggles':
    case 'gloves':
    case 'labCoat': {
      const worn = s.ppe.includes(it.kind)
      rows.push({ label: '', value: t(worn ? 'lab.insp.worn' : 'lab.insp.notWorn'), tone: worn ? 'ok' : 'muted' })
      break
    }
  }
  return { rows, hazards: [...hazards], contents, tempC }
}

const GAP = 16

/**
 * Card position inside the stage box (px). Prefers the right of the item, then the left, then below or above it
 * (horizontal fallbacks keep the card 16 px clear of the item). The result is always clamped to the box.
 */
function placeCard(
  box: { w: number; h: number },
  item: { x: number; y: number; w: number; h: number },
  W: number,
  H: number,
): { left: number; top: number } {
  const clampX = (v: number) => Math.max(4, Math.min(box.w - W - 4, v))
  const clampY = (v: number) => Math.max(4, Math.min(box.h - H - 4, v))
  const top = clampY(item.y)
  if (item.x + item.w + GAP + W <= box.w - 4) return { left: item.x + item.w + GAP, top }
  if (item.x - GAP - W >= 4) return { left: item.x - GAP - W, top }
  const left = clampX(item.x + item.w / 2 - W / 2)
  if (item.y + item.h + GAP + H <= box.h - 4) return { left, top: item.y + item.h + GAP }
  if (item.y - GAP - H >= 4) return { left, top: item.y - GAP - H }
  return { left, top: clampY(item.y + item.h + GAP) }
}

export default function Inspector({ scale, box, origin }: { scale: number; box: { w: number; h: number }; origin: { x: number; y: number } }) {
  const t = useT()
  const { lang } = useLang()
  const it = useLab(s => (s.inspectId && !s.dragId ? s.items[s.inspectId] : undefined))
  const state = useLab.getState()
  // Real card height, so the card is kept fully inside the stage (no scrolling, no clipping top/bottom).
  const cardRef = useRef<HTMLDivElement>(null)
  const [measured, setMeasured] = useState<number | null>(null)
  useLayoutEffect(() => {
    const h = cardRef.current?.offsetHeight
    if (h && h !== measured) setMeasured(h)
  })
  if (!it) return null
  const d = def(it.kind)
  const card = buildCard(it, state, lang, t)
  const W = Math.min(320, box.w - 8)
  const H = measured ?? Math.max(160, Math.min(360, box.h - 8))
  const { left, top } = placeCard(
    box,
    { x: (it.x - origin.x) * scale, y: (it.y - origin.y) * scale, w: d.size.w * scale, h: d.size.h * scale },
    W,
    H,
  )
  const hot = it.tempC > 50 && LIQUID_HOLDERS.includes(it.kind)
  return (
    <Popover
      id="lab-inspector-card"
      role="tooltip"
      aria-label={tr(d.name, lang)}
      className="pointer-events-none absolute z-30"
      style={{ left, top, width: W }}
    >
      <div ref={cardRef}>
      <InspectorCard
        className="w-full"
        title={tr(d.name, lang)}
        subtitle={tr(d.description, lang)}
        tempC={card.tempC}
        rows={card.rows}
        contents={card.contents}
        hazards={card.hazards}
        safety={hot ? t('lab.insp.hotWarn') : tr(d.safety, lang) || undefined}
      />
      </div>
    </Popover>
  )
}
