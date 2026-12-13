import type { CSSProperties, ReactNode } from 'react'
import { cn } from './cn'
import { GirihPattern, StarMedallion } from './Ornament'

export interface EmptyStateProps {
  icon?: ReactNode
  title: ReactNode
  description?: ReactNode
  /** Button(s). */
  action?: ReactNode
  /** Smaller paddings for panels. */
  compact?: boolean
  className?: string
}

/** Calm empty state: gold girih medallion, faint pattern, title, text, action. */
export function EmptyState({ icon, title, description, action, compact, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'relative isolate overflow-hidden rounded-card border border-dashed border-line-strong bg-surface-2 text-center',
        compact ? 'px-4 py-6' : 'px-6 py-12',
        className,
      )}
    >
      <GirihPattern tone="gold" opacity={0.12} size={56} fade="radial" className="-z-10" />
      <StarMedallion tone="gold" size={compact ? 44 : 60} className="mx-auto [&_svg]:max-h-full">
        <span className="grid place-items-center [&_svg]:size-5">{icon}</span>
      </StarMedallion>
      <p className={cn('mx-auto mb-0 max-w-md font-display font-bold text-ink', compact ? 'mt-3 text-[15px]' : 'mt-4 text-lg')}>{title}</p>
      {description && <p className="mx-auto mb-0 mt-1.5 max-w-md text-sm leading-relaxed text-ink-soft">{description}</p>}
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  )
}

export interface SkeletonProps {
  className?: string
  rounded?: 'sm' | 'md' | 'lg' | 'card' | 'full'
  style?: CSSProperties
}

const radius = { sm: 'rounded-[6px]', md: 'rounded-[10px]', lg: 'rounded-[14px]', card: 'rounded-card', full: 'rounded-full' } as const

/** Shimmering placeholder block. Size it with className (e.g. "h-4 w-32"). */
export function Skeleton({ className, rounded = 'md', style }: SkeletonProps) {
  return <div aria-hidden="true" className={cn('zu-skeleton', radius[rounded], className)} style={style} />
}

/** A few lines of text placeholder; the last line is shorter. */
export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('space-y-2', className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} rounded="sm" className="h-3" style={{ width: i === lines - 1 ? '62%' : '100%' }} />
      ))}
    </div>
  )
}
