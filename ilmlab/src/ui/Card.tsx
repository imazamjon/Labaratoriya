import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'
import { CornerMotif } from './Ornament'

/* ───────────────────────── Card ───────────────────────── */
export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'div' | 'section' | 'article' | 'li' | 'aside'
  /** Hover lift + pointer (wrap in a Link or give it onClick). */
  interactive?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  /** Surface tone. */
  tone?: 'default' | 'ivory' | 'muted'
  /** Small gold corner rosette (top-right). Use on feature cards only. */
  ornament?: boolean
}

const pad = { none: '', sm: 'p-3', md: 'p-4 sm:p-5', lg: 'p-5 sm:p-7' } as const
const tones = {
  default: 'bg-surface border-line',
  ivory: 'bg-surface-2 border-line',
  muted: 'bg-surface/60 border-line border-dashed',
} as const

export function Card({ as: Tag = 'div', interactive, padding = 'md', tone = 'default', ornament, className, children, ...rest }: CardProps) {
  return (
    <Tag
      className={cn(
        'relative rounded-card border shadow-card',
        tones[tone],
        pad[padding],
        interactive && 'transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised',
        ornament && 'overflow-hidden',
        className,
      )}
      {...rest}
    >
      {ornament && <CornerMotif position="tr" size={84} opacity={0.35} />}
      {children}
    </Tag>
  )
}

/* ───────────────────────── SectionTitle ───────────────────────── */
export interface SectionTitleProps {
  children: ReactNode
  icon?: ReactNode
  /** Right-aligned element (count, link, button). */
  action?: ReactNode
  as?: 'h2' | 'h3' | 'h4' | 'p' | 'div'
  className?: string
  id?: string
}

/** Small uppercase letter-spaced label — “REAGENT SHELF”. */
export function SectionTitle({ children, icon, action, as: Tag = 'h3', className, id }: SectionTitleProps) {
  return (
    <div className={cn('flex min-h-6 items-center justify-between gap-3', className)}>
      <Tag id={id} className="flex items-center gap-2 font-sans text-[11px] font-bold uppercase leading-none tracking-[0.14em] text-ink-soft [&_svg]:size-3.5 [&_svg]:text-gold">
        {icon}
        {children}
      </Tag>
      {action}
    </div>
  )
}

/* ───────────────────────── Panel ───────────────────────── */
export interface PanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode
  icon?: ReactNode
  actions?: ReactNode
  footer?: ReactNode
  bodyClassName?: string
  /** Remove the outer card chrome (for nesting inside another surface). */
  flat?: boolean
}

/** Side-panel section: uppercase title row, body, optional footer. */
export function Panel({ title, icon, actions, footer, children, className, bodyClassName, flat, ...rest }: PanelProps) {
  return (
    <section
      className={cn(!flat && 'rounded-card border border-line bg-surface shadow-card', 'flex min-w-0 flex-col', className)}
      {...rest}
    >
      {(title || actions) && (
        <header className={cn('px-4 pt-4', flat && 'px-0')}>
          <SectionTitle icon={icon} action={actions} as="h3">{title}</SectionTitle>
        </header>
      )}
      <div className={cn('min-w-0 flex-1 px-4 py-3', flat && 'px-0', !title && !actions && 'pt-4', 'pb-4', bodyClassName)}>{children}</div>
      {footer && <footer className={cn('border-t border-line px-4 py-3', flat && 'px-0')}>{footer}</footer>}
    </section>
  )
}

/* ───────────────────────── KeyValue ───────────────────────── */
export type ValueTone = 'default' | 'brand' | 'ok' | 'warn' | 'danger' | 'muted'
const valueTone: Record<ValueTone, string> = {
  default: 'text-ink',
  brand: 'text-brand',
  ok: 'text-ok',
  warn: 'text-warn',
  danger: 'text-danger',
  muted: 'text-ink-soft',
}

export interface KeyValueProps {
  label: ReactNode
  value: ReactNode
  /** Leading icon for the label. */
  icon?: ReactNode
  tone?: ValueTone
  /** Tabular numbers (for °C, mL …). Default true. */
  numeric?: boolean
  className?: string
}

/** One label/value row. Put several inside <KeyValueList>. */
export function KeyValue({ label, value, icon, tone = 'default', numeric = true, className }: KeyValueProps) {
  return (
    <div className={cn('flex items-baseline justify-between gap-4 py-1.5 text-sm', className)}>
      <dt className="flex items-center gap-1.5 text-ink-soft [&_svg]:size-3.5 [&_svg]:self-center">{icon}{label}</dt>
      <dd className={cn('m-0 text-right font-semibold', numeric && 'tabular-nums', valueTone[tone])}>{value}</dd>
    </div>
  )
}

export function KeyValueList({ children, className, divided = false }: { children: ReactNode; className?: string; divided?: boolean }) {
  return <dl className={cn('m-0', divided && 'divide-y divide-line', className)}>{children}</dl>
}
