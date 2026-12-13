import { cloneElement, isValidElement, useId, type CSSProperties, type ReactElement, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Bomb, CircleAlert, CircleDot, Droplet, Flame, Skull, Thermometer, TriangleAlert, type LucideIcon } from 'lucide-react'
import type { Hazard, Lang, MatterState } from '../contracts/types'
import { formatNumber, useLang, useT } from '../i18n'
import { Chip, Badge, type BadgeTone } from './Badge'
import { KeyValue, KeyValueList, SectionTitle, type ValueTone } from './Card'
import { cn } from './cn'

/* ───────────────────────── Tooltip ───────────────────────── */
export interface TooltipProps {
  content: ReactNode
  /** A single focusable element (button, link …). */
  children: ReactElement<{ 'aria-describedby'?: string }>
  side?: 'top' | 'bottom'
  className?: string
}

/** CSS-only hover/focus tooltip. Adds aria-describedby to the child. */
export function Tooltip({ content, children, side = 'top', className }: TooltipProps) {
  const id = 'zu-tip' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const child = isValidElement(children) ? cloneElement(children, { 'aria-describedby': id }) : children
  return (
    <span className="group/tip relative inline-flex">
      {child}
      <span
        role="tooltip"
        id={id}
        className={cn(
          'pointer-events-none absolute left-1/2 z-50 w-max max-w-60 -translate-x-1/2 rounded-[8px] bg-ink px-2.5 py-1.5 text-xs font-medium leading-snug text-white opacity-0 shadow-raised transition-opacity duration-150',
          'group-hover/tip:opacity-100 group-focus-within/tip:opacity-100',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
          className,
        )}
      >
        {content}
      </span>
    </span>
  )
}

/* ───────────────────────── Popover shell ───────────────────────── */
export interface PopoverProps {
  /** Default true. Animated mount/unmount via AnimatePresence. */
  open?: boolean
  children: ReactNode
  /** Small pointer arrow on one side. */
  arrow?: 'none' | 'left' | 'right' | 'top' | 'bottom'
  className?: string
  /** Position it yourself, e.g. { position: 'absolute', left, top }. */
  style?: CSSProperties
  /** ARIA role — 'tooltip' for hover inspectors, 'dialog' for click popovers. */
  role?: 'tooltip' | 'dialog' | 'status' | 'region'
  'aria-label'?: string
  id?: string
}

const arrowPos: Record<Exclude<NonNullable<PopoverProps['arrow']>, 'none'>, string> = {
  left: 'left-0 top-6 -translate-x-1/2 border-b border-l',
  right: 'right-0 top-6 translate-x-1/2 border-t border-r',
  top: 'top-0 left-6 -translate-y-1/2 border-l border-t',
  bottom: 'bottom-0 left-6 translate-y-1/2 border-b border-r',
}

/** Floating card shell (surface, hairline border, deep soft shadow). */
export function Popover({ open = true, children, arrow = 'none', className, style, role = 'tooltip', id, ...aria }: PopoverProps) {
  const reduce = useReducedMotion()
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id={id}
          role={role}
          aria-label={aria['aria-label']}
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 2 }}
          transition={{ duration: reduce ? 0.01 : 0.16, ease: [0.22, 1, 0.36, 1] }}
          className={cn('z-50 rounded-card border border-line bg-surface/[0.97] shadow-pop backdrop-blur-md', className)}
          style={style}
        >
          {arrow !== 'none' && (
            <span aria-hidden="true" className={cn('absolute size-3 rotate-45 border-line bg-surface', arrowPos[arrow])} />
          )}
          <div className="relative">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ───────────────────────── Hazards ───────────────────────── */
export const hazardMeta: Record<Hazard, { icon: LucideIcon; tone: BadgeTone }> = {
  flammable: { icon: Flame, tone: 'danger' },
  explosive: { icon: Bomb, tone: 'danger' },
  corrosive: { icon: Droplet, tone: 'danger' },
  toxic: { icon: Skull, tone: 'danger' },
  oxidizer: { icon: CircleDot, tone: 'warn' },
  irritant: { icon: CircleAlert, tone: 'warn' },
  hot: { icon: Thermometer, tone: 'warn' },
}

export function HazardPill({ hazard, size = 'sm' }: { hazard: Hazard; size?: 'sm' | 'md' }) {
  const t = useT()
  const m = hazardMeta[hazard]
  const Icon = m.icon
  return <Badge tone={m.tone} size={size} icon={<Icon aria-hidden="true" />}>{t(`hazard.${hazard}`)}</Badge>
}

/* ───────────────────────── Formatting helpers ───────────────────────── */
/** "22,5 °C" (uz/ru) · "22.5 °C" (en). Uses the editor's formatNumber from src/i18n. */
export function formatTemp(c: number, lang: Lang): string {
  return `${formatNumber(lang, c, 1)} °C`
}
/** Visual tone for a temperature (glass above ~50 °C burns). */
export function tempTone(c: number): BadgeTone {
  if (c >= 60) return 'danger'
  if (c >= 45) return 'warn'
  if (c <= 5) return 'brand'
  return 'neutral'
}

/* ───────────────────────── InspectorCard ───────────────────────── */
export interface InspectorContentRow {
  formula: string
  name: ReactNode
  /** Pre-formatted amount, e.g. "12,5 mL", "0,4 g". */
  amount?: ReactNode
  state?: MatterState
  /** Substance colour (swatch under the formula chip). */
  color?: string
}
export interface InspectorRow {
  label: ReactNode
  value: ReactNode
  icon?: ReactNode
  tone?: ValueTone
}
export interface InspectorCardProps {
  title: ReactNode
  /** One–two sentence description. */
  subtitle?: ReactNode
  /** Leading icon / tiny illustration in the title row. */
  icon?: ReactNode
  /** Temperature pill in the title row (°C). */
  tempC?: number | null
  rows?: InspectorRow[]
  /** undefined → no contents section; [] → “empty vessel”. */
  contents?: InspectorContentRow[]
  hazards?: Hazard[]
  /** One key safety line (shown with ⚠). */
  safety?: ReactNode
  footer?: ReactNode
  className?: string
}

/** Layout for the hover inspector. Wrap in <Popover> to float it next to an item. */
export function InspectorCard({ title, subtitle, icon, tempC, rows, contents, hazards, safety, footer, className }: InspectorCardProps) {
  const t = useT()
  const { lang } = useLang()
  return (
    <div className={cn('w-[min(320px,calc(100vw-24px))] p-4 text-ink', className)}>
      <div className="flex items-start gap-3">
        {icon && <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand [&_svg]:size-5">{icon}</span>}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h4 className="m-0 font-display text-[15px] font-bold leading-snug text-ink">{title}</h4>
            {tempC != null && Number.isFinite(tempC) && (
              <Badge tone={tempTone(tempC)} icon={<Thermometer aria-hidden="true" />} aria-label={`${t('common.temperature')}: ${formatTemp(tempC, lang)}`} className="tabular-nums">
                {formatTemp(tempC, lang)}
              </Badge>
            )}
          </div>
          {subtitle && <p className="mb-0 mt-1 text-[13px] leading-snug text-ink-soft">{subtitle}</p>}
        </div>
      </div>

      {rows && rows.length > 0 && (
        <KeyValueList divided className="mt-3 border-t border-line">
          {rows.map((r, i) => <KeyValue key={i} label={r.label} value={r.value} icon={r.icon} tone={r.tone} className="py-2 text-[13px]" />)}
        </KeyValueList>
      )}

      {contents && (
        <div className="mt-3">
          <SectionTitle as="p">{t('common.contents')}</SectionTitle>
          {contents.length === 0 ? (
            <p className="mb-0 mt-2 rounded-[10px] bg-surface-2 px-3 py-2 text-[13px] text-ink-soft">{t('ui.inspector.empty')}</p>
          ) : (
            <table className="mt-1.5 w-full border-collapse text-[13px]">
              <thead className="sr-only">
                <tr>
                  <th scope="col">{t('ui.inspector.substance')}</th>
                  <th scope="col">{t('ui.inspector.amount')}</th>
                </tr>
              </thead>
              <tbody>
                {contents.map((c, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    <td className="py-1.5 pr-2">
                      <span className="flex min-w-0 items-center gap-2">
                        <Chip size="sm" color={c.color}>{c.formula}</Chip>
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-ink">{c.name}</span>
                          {c.state && <span className="block text-[11px] leading-tight text-ink-soft">{t(`state.${c.state}`)}</span>}
                        </span>
                      </span>
                    </td>
                    <td className="whitespace-nowrap py-1.5 text-right font-semibold tabular-nums text-ink">{c.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {hazards && hazards.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5" aria-label={t('ui.inspector.hazards')} role="list">
          {hazards.map(h => <span role="listitem" key={h}><HazardPill hazard={h} /></span>)}
        </div>
      )}

      {safety && (
        <p className="mb-0 mt-3 flex gap-2 rounded-[10px] bg-warn-soft px-3 py-2 text-[12.5px] leading-snug text-ink">
          <TriangleAlert aria-hidden="true" className="mt-px size-4 shrink-0 text-warn" />
          <span>{safety}</span>
        </p>
      )}
      {footer && <div className="mt-3">{footer}</div>}
    </div>
  )
}
