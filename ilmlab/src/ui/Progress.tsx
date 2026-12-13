import type { ReactNode } from 'react'
import { cn } from './cn'

export type ProgressTone = 'brand' | 'accent' | 'ok' | 'gold' | 'warn' | 'danger'
const fill: Record<ProgressTone, string> = {
  brand: 'bg-brand',
  accent: 'bg-accent',
  ok: 'bg-ok',
  gold: 'bg-gold-bright',
  warn: 'bg-warn',
  danger: 'bg-danger',
}
const stroke: Record<ProgressTone, string> = {
  brand: 'stroke-brand',
  accent: 'stroke-accent',
  ok: 'stroke-ok',
  gold: 'stroke-gold-bright',
  warn: 'stroke-warn',
  danger: 'stroke-danger',
}

const clamp01 = (v: number) => (Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0)

export interface ProgressBarProps {
  /** 0..1 */
  value: number
  tone?: ProgressTone
  size?: 'xs' | 'sm' | 'md'
  /** Accessible label (e.g. “Progress”). */
  label?: string
  /** Visible text right of the bar (e.g. “3/5”). */
  valueText?: ReactNode
  className?: string
}

export function ProgressBar({ value, tone = 'brand', size = 'sm', label, valueText, className }: ProgressBarProps) {
  const v = clamp01(value)
  const h = size === 'xs' ? 'h-1' : size === 'sm' ? 'h-1.5' : 'h-2.5'
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(v * 100)}
        className={cn('relative w-full overflow-hidden rounded-full bg-ink/[0.08]', h)}
      >
        <div className={cn('h-full rounded-full transition-[width] duration-500 ease-out', fill[tone])} style={{ width: `${v * 100}%` }} />
      </div>
      {valueText != null && <span className="shrink-0 text-xs font-semibold tabular-nums text-ink-soft">{valueText}</span>}
    </div>
  )
}

export interface ProgressRingProps {
  /** 0..1 */
  value: number
  size?: number
  thickness?: number
  tone?: ProgressTone
  label?: string
  /** Centre content; defaults to the percentage. */
  children?: ReactNode
  className?: string
}

export function ProgressRing({ value, size = 56, thickness = 5, tone = 'brand', label, children, className }: ProgressRingProps) {
  const v = clamp01(value)
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v * 100)}
      className={cn('relative inline-grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={thickness} className="stroke-ink/[0.08]" />
        {v > 0 && (
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            strokeWidth={thickness}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - v)}
            className={cn('transition-[stroke-dashoffset] duration-700 ease-out', stroke[tone])}
          />
        )}
      </svg>
      <span className="relative text-center font-display text-[13px] font-bold tabular-nums leading-none text-ink">
        {children ?? `${Math.round(v * 100)}%`}
      </span>
    </div>
  )
}
