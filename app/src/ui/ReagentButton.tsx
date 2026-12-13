import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Check } from 'lucide-react'
import type { Hazard } from '../contracts/types'
import { useT } from '../i18n'
import { Chip } from './Badge'
import { cn, focusRing } from './cn'
import { hazardMeta } from './Popover'

export interface ReagentButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'name' | 'color'> {
  /** Display formula with unicode subscripts: "CuSO₄". */
  formula: string
  name: ReactNode
  selected?: boolean
  /** Substance colour → thin swatch under the formula chip. */
  color?: string
  /** Secondary line, e.g. concentration "0,1 mol/l". */
  meta?: ReactNode
  /** Tiny hazard icons on the right. */
  hazards?: Hazard[]
}

/** Reagent shelf row: formula chip + name (+ meta), toggles selected state (aria-pressed). */
export const ReagentButton = forwardRef<HTMLButtonElement, ReagentButtonProps>(function ReagentButton(
  { formula, name, selected = false, color, meta, hazards, className, type = 'button', ...rest },
  ref,
) {
  const t = useT()
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={selected}
      className={cn(
        'group flex w-full min-w-0 items-center gap-3 rounded-[12px] border p-1.5 pr-3 text-left transition-[background-color,border-color,box-shadow] duration-150 disabled:opacity-45',
        selected
          ? 'border-brand bg-brand-soft/70 shadow-[0_0_0_1px_var(--color-brand)]'
          : 'border-line bg-surface hover:border-line-strong hover:bg-surface-2',
        focusRing,
        className,
      )}
      {...rest}
    >
      <Chip size="lg" color={color} selected={selected} className="min-w-14">{formula}</Chip>
      <span className="min-w-0 flex-1">
        <span className={cn('block text-sm font-semibold leading-tight', selected ? 'text-brand-strong' : 'text-ink')}>{name}</span>
        {meta && <span className="mt-0.5 block text-xs leading-tight text-ink-soft">{meta}</span>}
      </span>
      {hazards && hazards.length > 0 && (
        <span className="flex shrink-0 items-center gap-1">
          {hazards.slice(0, 3).map(h => {
            const Icon = hazardMeta[h].icon
            return (
              <Icon
                key={h}
                aria-label={t(`hazard.${h}`)}
                role="img"
                className={cn('size-3.5', hazardMeta[h].tone === 'danger' ? 'text-danger' : 'text-warn')}
              />
            )
          })}
        </span>
      )}
      <span
        aria-hidden="true"
        className={cn(
          'grid size-5 shrink-0 place-items-center rounded-full transition-all',
          selected ? 'bg-brand text-white' : 'border border-line-strong text-transparent group-hover:border-ink-faint',
        )}
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
    </button>
  )
})
