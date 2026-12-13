import { useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn, focusRing } from './cn'

export interface TabItem<T extends string> {
  id: T
  label: ReactNode
  icon?: ReactNode
  /** Small trailing element (count badge …). */
  badge?: ReactNode
  disabled?: boolean
}

/** Roving keyboard support shared by Tabs and Segmented (←/→/↑/↓, Home, End). */
function useRoving<T extends string>(items: TabItem<T>[], value: T, onChange: (id: T) => void) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter(i => i >= 0)
    const cur = enabled.indexOf(items.findIndex(it => it.id === value))
    let next = -1
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = enabled[(cur + 1) % enabled.length]
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = enabled[(cur - 1 + enabled.length) % enabled.length]
    else if (e.key === 'Home') next = enabled[0]
    else if (e.key === 'End') next = enabled[enabled.length - 1]
    if (next >= 0) {
      e.preventDefault()
      onChange(items[next].id)
      refs.current[next]?.focus()
    }
  }
  return { refs, onKeyDown }
}

/* ───────────────────────── Tabs (underline) ───────────────────────── */
export interface TabsProps<T extends string> {
  items: TabItem<T>[]
  value: T
  onChange: (id: T) => void
  /** aria-label for the tablist. */
  label?: string
  /** Prefix for tab/panel ids — pass the same value to <TabPanel idBase>. */
  idBase?: string
  size?: 'sm' | 'md'
  /** Stretch tabs to equal widths. */
  fullWidth?: boolean
  className?: string
}

/** Underline tabs like “Experiment | Identify the ion”. */
export function Tabs<T extends string>({ items, value, onChange, label, idBase, size = 'md', fullWidth, className }: TabsProps<T>) {
  const auto = useId()
  const base = idBase ?? 'zu-tabs' + auto.replace(/[^a-zA-Z0-9_-]/g, '')
  const reduce = useReducedMotion()
  const { refs, onKeyDown } = useRoving(items, value, onChange)
  return (
    <div role="tablist" aria-label={label} className={cn('flex gap-1 overflow-x-auto border-b border-line', fullWidth && '[&>*]:flex-1', className)}>
      {items.map((it, i) => {
        const selected = it.id === value
        return (
          <button
            key={it.id}
            ref={el => { refs.current[i] = el }}
            type="button"
            role="tab"
            id={`${base}-tab-${it.id}`}
            aria-controls={`${base}-panel-${it.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            disabled={it.disabled}
            onClick={() => onChange(it.id)}
            onKeyDown={onKeyDown}
            className={cn(
              'relative -mb-px inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-t-[8px] font-semibold transition-colors disabled:opacity-40',
              size === 'sm' ? 'h-9 px-2.5 text-[13px] [&_svg]:size-4' : 'h-11 px-3.5 text-sm [&_svg]:size-[18px]',
              selected ? 'text-ink' : 'text-ink-soft hover:text-ink',
              focusRing,
            )}
          >
            {it.icon}
            {it.label}
            {it.badge}
            {selected && (
              <motion.span
                layoutId={`${base}-underline`}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 40 }}
                className="absolute inset-x-2 -bottom-px h-[2.5px] rounded-full bg-brand"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

export interface TabPanelProps {
  idBase: string
  id: string
  /** Currently selected tab id; the panel renders only when it matches. */
  value: string
  children: ReactNode
  className?: string
}

export function TabPanel({ idBase, id, value, children, className }: TabPanelProps) {
  if (id !== value) return null
  return (
    <div role="tabpanel" id={`${idBase}-panel-${id}`} aria-labelledby={`${idBase}-tab-${id}`} tabIndex={0} className={cn('outline-none', className)}>
      {children}
    </div>
  )
}

/* ───────────────────────── Segmented (pill) ───────────────────────── */
export interface SegmentedProps<T extends string> {
  items: TabItem<T>[]
  value: T
  onChange: (id: T) => void
  /** aria-label for the radiogroup. */
  label?: string
  size?: 'sm' | 'md'
  fullWidth?: boolean
  className?: string
}

/** Pill segmented control like “O/IGCSE | AS | A Level”. role=radiogroup. */
export function Segmented<T extends string>({ items, value, onChange, label, size = 'md', fullWidth, className }: SegmentedProps<T>) {
  const auto = useId()
  const reduce = useReducedMotion()
  const { refs, onKeyDown } = useRoving(items, value, onChange)
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex items-center rounded-full bg-chip p-1 ring-1 ring-inset ring-line', fullWidth && 'flex w-full [&>*]:flex-1', className)}
    >
      {items.map((it, i) => {
        const selected = it.id === value
        return (
          <button
            key={it.id}
            ref={el => { refs.current[i] = el }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            disabled={it.disabled}
            onClick={() => onChange(it.id)}
            onKeyDown={onKeyDown}
            className={cn(
              'relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-semibold transition-colors disabled:opacity-40',
              size === 'sm' ? 'h-7 px-3 text-xs [&_svg]:size-3.5' : 'h-8 px-4 text-[13px] [&_svg]:size-4',
              selected ? 'text-ink' : 'text-ink-soft hover:text-ink',
              focusRing,
            )}
          >
            {selected && (
              <motion.span
                layoutId={`zu-seg-${auto}`}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 40 }}
                className="absolute inset-0 rounded-full bg-surface shadow-[0_1px_3px_rgb(20_33_45/0.14),0_0_0_1px_rgb(20_33_45/0.04)]"
              />
            )}
            <span className="relative inline-flex items-center gap-1.5">
              {it.icon}
              {it.label}
              {it.badge}
            </span>
          </button>
        )
      })}
    </div>
  )
}
