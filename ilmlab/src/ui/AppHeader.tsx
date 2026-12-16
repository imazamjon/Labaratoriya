import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { Lang } from '../contracts/types'
import { LANGS, LANG_NAMES, useLang, useT } from '../i18n'
import { cn, focusRing } from './cn'
import { Logo } from './Logo'
import { Segmented } from './Tabs'
import { AccountMenu, CenterChip } from '../account/HeaderSlots'

/* ───────────────────────── LangSwitch ───────────────────────── */
export interface LangSwitchProps {
  size?: 'sm' | 'md'
  className?: string
}

/** UZ · RU · EN pill switch (radiogroup), bound to useLang(). */
export function LangSwitch({ size = 'sm', className }: LangSwitchProps) {
  const { lang, setLang } = useLang()
  const t = useT()
  return (
    <Segmented<Lang>
      label={t('lang.label')}
      size={size}
      value={lang}
      onChange={setLang}
      className={className}
      items={LANGS.map(l => ({
        id: l,
        label: (
          <>
            <span aria-hidden="true" className="uppercase tracking-wide">{l}</span>
            <span className="sr-only" lang={l}>{LANG_NAMES[l]}</span>
          </>
        ),
      }))}
    />
  )
}

/* ───────────────────────── Breadcrumbs ───────────────────────── */
export interface Crumb {
  label: ReactNode
  /** Router path ("/chemistry"). Omit for the current page. */
  to?: string
}

/** Breadcrumb trail; on small screens only the current page is shown (the logo links home). */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  const t = useT()
  return (
    <nav aria-label={t('ui.breadcrumb')} className={cn('min-w-0', className)}>
      <ol className="m-0 flex min-w-0 list-none items-center gap-1 p-0 text-sm">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <Fragment key={i}>
              {i > 0 && (
                <li aria-hidden="true" className="hidden shrink-0 text-ink-faint sm:block">
                  <ChevronRight className="size-4" />
                </li>
              )}
              <li className={cn('min-w-0', !last && 'hidden sm:block')}>
                {last || !c.to ? (
                  <span aria-current={last ? 'page' : undefined} className="block truncate font-semibold text-ink">{c.label}</span>
                ) : (
                  <Link to={c.to} className={cn('block truncate rounded-[6px] px-1 text-ink-soft transition-colors hover:text-brand', focusRing)}>
                    {c.label}
                  </Link>
                )}
              </li>
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

/* ───────────────────────── AppHeader ───────────────────────── */
export interface AppHeaderProps {
  /** Breadcrumb slot (any node). */
  breadcrumb?: ReactNode
  /** Convenience: crumbs rendered with <Breadcrumbs>. Ignored if `breadcrumb` is given. */
  crumbs?: Crumb[]
  /** Right slot (actions) — placed before the sound toggle and language switch. */
  right?: ReactNode
  /** SoundToggle slot (e.g. the animator’s sound button). */
  children?: ReactNode
  /** Default true. */
  sticky?: boolean
  showLang?: boolean
  /** Container width class (default 'max-w-6xl'); use 'max-w-none' for full-width lab pages. */
  width?: string
  className?: string
}

/** App chrome: tile-stripe accent, logo → home, breadcrumb, right slot, sound slot, language switch. */
export function AppHeader({ breadcrumb, crumbs, right, children, sticky = true, showLang = true, width = 'max-w-6xl', className }: AppHeaderProps) {
  const t = useT()
  const crumbNode = breadcrumb ?? (crumbs && crumbs.length > 0 ? <Breadcrumbs items={crumbs} /> : null)
  return (
    <header className={cn(sticky && 'sticky top-0', 'z-40 border-b border-line bg-surface/90 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80', className)}>
      <div
        aria-hidden="true"
        className="h-[3px] w-full"
        style={{
          background:
            'repeating-linear-gradient(90deg, var(--color-brand) 0 22px, var(--color-gold-bright) 22px 24px, var(--color-accent-bright) 24px 34px, var(--color-gold-bright) 34px 36px)',
        }}
      />
      <div className={cn('mx-auto flex h-14 items-center gap-2 px-3 sm:h-16 sm:gap-4 sm:px-6', width)}>
        <Link to="/" aria-label={`${t('app.name')} — ${t('nav.home')}`} className={cn('shrink-0 rounded-[10px] p-1', focusRing)}>
          <span className="hidden sm:inline"><Logo size={30} /></span>
          <span className="sm:hidden"><Logo size={30} variant="mark" /></span>
        </Link>
        <CenterChip />
        {crumbNode && (
          <>
            <span aria-hidden="true" className="hidden h-6 w-px bg-line sm:block" />
            <div className="min-w-0 flex-1">{crumbNode}</div>
          </>
        )}
        {!crumbNode && <div className="flex-1" />}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {right}
          {children}
          {showLang && <LangSwitch />}
          <AccountMenu />
        </div>
      </div>
    </header>
  )
}
