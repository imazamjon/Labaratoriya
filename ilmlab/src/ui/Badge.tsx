import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'

export type BadgeTone = 'neutral' | 'brand' | 'ok' | 'warn' | 'danger' | 'gold' | 'accent'

const soft: Record<BadgeTone, string> = {
  neutral: 'bg-chip text-ink-soft ring-line',
  brand: 'bg-brand-soft text-brand ring-brand/15',
  ok: 'bg-ok-soft text-ok ring-ok/15',
  warn: 'bg-warn-soft text-warn ring-warn/20',
  danger: 'bg-danger-soft text-danger ring-danger/15',
  gold: 'bg-gold-soft text-gold ring-gold-bright/30',
  accent: 'bg-accent-soft text-accent ring-accent/15',
}
const solid: Record<BadgeTone, string> = {
  neutral: 'bg-ink-soft text-white ring-transparent',
  brand: 'bg-brand text-white ring-transparent',
  ok: 'bg-ok text-white ring-transparent',
  warn: 'bg-warn text-white ring-transparent',
  danger: 'bg-danger text-white ring-transparent',
  gold: 'bg-gold text-white ring-transparent',
  accent: 'bg-accent text-white ring-transparent',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  variant?: 'soft' | 'solid'
  size?: 'sm' | 'md'
  icon?: ReactNode
  /** Small leading dot instead of an icon. */
  dot?: boolean
}

/** Status/level pill. */
export function Badge({ tone = 'neutral', variant = 'soft', size = 'sm', icon, dot, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1 whitespace-nowrap rounded-full font-semibold ring-1 ring-inset',
        size === 'sm' ? 'h-6 px-2.5 text-xs [&_svg]:size-3.5' : 'h-7 px-3 text-[13px] [&_svg]:size-4',
        variant === 'soft' ? soft[tone] : solid[tone],
        className,
      )}
      {...rest}
    >
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}
      {icon}
      {children}
    </span>
  )
}

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** Formula text, e.g. "NaOH", "CuSO₄". */
  children: ReactNode
  size?: 'sm' | 'md' | 'lg'
  /** Optional substance colour shown as a small swatch bar at the bottom. */
  color?: string
  selected?: boolean
}

const chipSize = {
  sm: 'h-6 min-w-8 px-1.5 text-[11px] rounded-[6px]',
  md: 'h-8 min-w-11 px-2 text-[13px] rounded-[8px]',
  lg: 'h-10 min-w-13 px-2.5 text-[15px] rounded-[10px]',
} as const

/** Formula chip — small grey square with the formula (like “NaOH” in the reference). */
export function Chip({ children, size = 'md', color, selected, className, style, ...rest }: ChipProps) {
  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden font-semibold tracking-tight tabular-nums',
        chipSize[size],
        selected ? 'bg-brand text-white' : 'bg-chip text-ink',
        className,
      )}
      style={style}
      {...rest}
    >
      {children}
      {color && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px]"
          style={{ background: color }}
        />
      )}
    </span>
  )
}
