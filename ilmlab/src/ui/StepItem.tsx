import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown, TriangleAlert } from 'lucide-react'
import { useT } from '../i18n'
import { cn, focusRing } from './cn'
import { StarMedallion } from './Ornament'

export type StepStatus = 'todo' | 'active' | 'done'

export interface StepItemProps {
  /** 1-based step number. */
  index: number
  title: ReactNode
  status: StepStatus
  /** Short imperative instruction (shown for the active step, or always with `showInstruction`). */
  instruction?: ReactNode
  showInstruction?: boolean
  /** Safety precautions for this step — expandable list with ⚠. */
  safety?: ReactNode[]
  /** Controlled open state of the safety list. Uncontrolled default: open while the step is active. */
  safetyOpen?: boolean
  onSafetyToggle?: (open: boolean) => void
  /** Makes the title row a button (e.g. to review a past step). */
  onSelect?: () => void
  /** Draw the vertical connector to the next step. */
  connector?: boolean
  /** Extra content for the active step (hint, observation …). */
  children?: ReactNode
  className?: string
}

/** One lesson step row: girih-star number, title, status, expandable safety notes. Use inside <StepList>. */
export function StepItem({
  index, title, status, instruction, showInstruction, safety, safetyOpen, onSafetyToggle, onSelect, connector, children, className,
}: StepItemProps) {
  const t = useT()
  const reduce = useReducedMotion()
  const panelId = 'zu-step-safety' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const [innerOpen, setInnerOpen] = useState<boolean | null>(null)
  const open = safetyOpen ?? innerOpen ?? status === 'active'
  const toggle = () => {
    const next = !open
    if (safetyOpen === undefined) setInnerOpen(next)
    onSafetyToggle?.(next)
  }
  const statusLabel = t(status === 'done' ? 'common.done' : status === 'active' ? 'ui.step.active' : 'ui.step.todo')
  const hasSafety = !!safety && safety.length > 0

  const titleNode = (
    <span className={cn('block text-sm font-semibold leading-snug', status === 'todo' ? 'text-ink-soft' : 'text-ink')}>{title}</span>
  )

  return (
    <li
      aria-current={status === 'active' ? 'step' : undefined}
      className={cn(
        'relative flex gap-3 rounded-[14px] p-2.5 transition-colors',
        status === 'active' && 'bg-surface shadow-[0_0_0_1px_rgb(29_78_137/0.22),0_6px_18px_-10px_rgb(14_42_77/0.35)]',
        className,
      )}
    >
      <div className="relative flex flex-col items-center">
        <StarMedallion size={34} tone={status === 'done' ? 'ok' : status === 'active' ? 'brand' : 'outline'}>
          {status === 'done' ? <Check aria-hidden="true" className="size-4" strokeWidth={3} /> : index}
        </StarMedallion>
        {connector && (
          <span
            aria-hidden="true"
            className={cn('mt-1 w-px flex-1', status === 'done' ? 'bg-ok/40' : 'bg-line-strong/70')}
          />
        )}
      </div>

      <div className="min-w-0 flex-1 pt-1.5">
        <span className="sr-only">{t('ui.step.n', { n: String(index) })} · {statusLabel}. </span>
        {onSelect ? (
          <button type="button" onClick={onSelect} className={cn('block w-full rounded-[6px] text-left hover:text-brand', focusRing)}>
            {titleNode}
          </button>
        ) : titleNode}

        {(status === 'active' || showInstruction) && instruction && (
          <p className="mb-0 mt-1 text-[13px] leading-snug text-ink-soft">{instruction}</p>
        )}

        {hasSafety && (
          <div className="mt-2">
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls={panelId}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold transition-colors',
                open ? 'bg-warn-soft text-warn' : 'text-warn hover:bg-warn-soft',
                focusRing,
              )}
            >
              <TriangleAlert aria-hidden="true" className="size-3.5" />
              {t('ui.safety.count', { n: String(safety!.length) })}
              <ChevronDown aria-hidden="true" className={cn('size-3.5 transition-transform', open && 'rotate-180')} />
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  key="safety"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0.01 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul id={panelId} className="m-0 mt-1.5 list-none space-y-1.5 rounded-[10px] border border-warn/20 bg-warn-soft/60 p-2.5">
                    {safety!.map((s, i) => (
                      <li key={i} className="flex gap-2 text-[12.5px] leading-snug text-ink">
                        <TriangleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-warn" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {status === 'active' && children && <div className="mt-2">{children}</div>}
      </div>
    </li>
  )
}

/** Ordered list wrapper for StepItem rows. */
export function StepList({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return <ol aria-label={label} className={cn('m-0 flex list-none flex-col gap-1 p-0', className)}>{children}</ol>
}
