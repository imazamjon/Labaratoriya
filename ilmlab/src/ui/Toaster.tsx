import { useEffect, useState, useSyncExternalStore } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CircleCheck, Info, OctagonAlert, TriangleAlert, X, type LucideIcon } from 'lucide-react'
import { useT } from '../i18n'
import { cn, focusRing } from './cn'
import {
  TOAST_DURATION, dismissToast, getToastState, pauseToast, registerToaster, resumeToast, subscribeToasts, unregisterToaster,
  type ToastKind,
} from './toast'

const kindStyle: Record<ToastKind, { icon: LucideIcon; ring: string; iconBox: string; bar: string }> = {
  ok: { icon: CircleCheck, ring: 'before:bg-ok', iconBox: 'bg-ok-soft text-ok', bar: 'bg-ok' },
  info: { icon: Info, ring: 'before:bg-brand', iconBox: 'bg-brand-soft text-brand', bar: 'bg-brand' },
  warn: { icon: TriangleAlert, ring: 'before:bg-warn', iconBox: 'bg-warn-soft text-warn', bar: 'bg-warn' },
  danger: { icon: OctagonAlert, ring: 'before:bg-danger', iconBox: 'bg-danger-soft text-danger', bar: 'bg-danger' },
}

export interface ToasterProps {
  className?: string
}

/** Top-right toast stack. Place anywhere (one instance renders; duplicates stay silent). */
export function Toaster({ className }: ToasterProps) {
  const t = useT()
  const reduce = useReducedMotion()
  const { items, owners } = useSyncExternalStore(subscribeToasts, getToastState, getToastState)
  const [token, setToken] = useState(0)
  useEffect(() => {
    const id = registerToaster()
    setToken(id)
    return () => unregisterToaster(id)
  }, [])
  if (!token || owners[0] !== token) return null

  return (
    <section
      aria-label={t('ui.notifications')}
      className={cn('pointer-events-none fixed inset-x-3 top-3 z-[1000] flex justify-end sm:inset-x-auto sm:right-4 sm:top-4', className)}
    >
      <ol aria-live="polite" aria-relevant="additions text" className="m-0 flex w-full list-none flex-col gap-2 p-0 sm:w-[380px]">
        <AnimatePresence initial={false}>
          {items.map(item => {
            const st = kindStyle[item.kind]
            const Icon = st.icon
            return (
              <motion.li
                key={item.id}
                layout={!reduce}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 24, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: 24, transition: { duration: 0.18 } }}
                transition={{ duration: reduce ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                role={item.kind === 'danger' ? 'alert' : 'status'}
                className={cn(
                  'pointer-events-none relative flex items-start gap-3 overflow-hidden rounded-[14px] border border-line bg-surface py-3 pl-4 pr-2 shadow-pop',
                  'before:absolute before:inset-y-0 before:left-0 before:w-[3px]',
                  st.ring,
                )}
              >
                <span className={cn('grid size-8 shrink-0 place-items-center rounded-full', st.iconBox)}>
                  <Icon aria-hidden="true" className="size-[18px]" />
                </span>
                <p className="m-0 flex-1 self-center py-0.5 text-sm leading-snug text-ink">
                  {item.text}
                  {item.count > 1 && (
                    <span className="ml-1.5 inline-flex h-5 items-center rounded-full bg-chip px-1.5 align-middle text-[11px] font-bold tabular-nums text-ink-soft">
                      ×{item.count}
                    </span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => dismissToast(item.id)}
                  onPointerEnter={() => pauseToast(item.id)}
                  onPointerLeave={() => resumeToast(item.id)}
                  onFocus={() => pauseToast(item.id)}
                  onBlur={() => resumeToast(item.id)}
                  aria-label={t('common.close')}
                  className={cn('pointer-events-auto grid size-8 shrink-0 place-items-center rounded-[8px] text-ink-soft transition-colors hover:bg-ink/[0.06] hover:text-ink', focusRing)}
                >
                  <X aria-hidden="true" className="size-4" />
                </button>
                <span
                  key={item.shownAt}
                  aria-hidden="true"
                  className={cn('absolute bottom-0 left-0 h-[2px] origin-left opacity-40', st.bar)}
                  style={{ width: '100%', animation: `zu-toast-countdown ${TOAST_DURATION}ms linear forwards` }}
                />
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ol>
    </section>
  )
}
