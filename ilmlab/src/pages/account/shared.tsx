// Pieces shared by the account pages: header menu, status screens, printable sign-in sheet, small form bits.
import { useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { Check, Copy, Printer, X } from 'lucide-react'
import { ApiError, type Credentials } from '../../account/api'
import { useT } from '../../i18n'
import { AppHeader, Button, Card, GirihPattern, Logo, PageOrnaments, cn } from '../../ui'

/** Full-page centred card (loading, sign-in, closed center, unknown subdomain). */
export function CenteredScreen({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="relative isolate flex min-h-full flex-col bg-canvas">
      <PageOrnaments />
      <AppHeader showLang />
      <main className="flex flex-1 items-center justify-center px-4 py-10">
        <Card className={cn('relative w-full overflow-hidden', wide ? 'max-w-lg' : 'max-w-md')} padding="lg">
          <GirihPattern tone="brand" opacity={0.05} size={56} fade="radial" />
          <div className="relative">{children}</div>
        </Card>
      </main>
    </div>
  )
}

export function StatusScreen({ title, lead }: { title: string; lead: string }) {
  return (
    <CenteredScreen>
      <div className="flex flex-col items-center text-center">
        <Logo size={40} />
        <h1 className="mb-0 mt-5 text-2xl font-extrabold text-ink">{title}</h1>
        <p className="mb-0 mt-2 text-sm leading-relaxed text-ink-soft">{lead}</p>
      </div>
    </CenteredScreen>
  )
}

export function LoadingScreen() {
  const t = useT()
  return (
    <div className="flex min-h-full items-center justify-center bg-canvas" role="status">
      <span className="text-sm font-medium text-ink-soft">{t('acc.loading')}</span>
    </div>
  )
}

/** Error code from the API → readable text. */
export function useErrorText() {
  const t = useT()
  return (e: unknown) => {
    if (e instanceof ApiError) {
      if (e.code === 'no_seats') return t('acc.err.no_seats', { used: Number(e.data.used ?? 0), seats: Number(e.data.seats ?? 0) })
      const key = `acc.err.${e.code}`
      const vars = Object.fromEntries(Object.entries(e.data ?? {}).map(([k, v]) => [k, String(v ?? '—')]))
      const text = t(key, vars)
      if (text !== key) return text
    }
    return t('acc.err.generic')
  }
}

/** Dates as 15.12.2027 (and 15.12 14:30 with time) — the usual form in Uzbekistan, the same in every UI language. */
export function useFormatDate() {
  return (value: string | null | undefined, withTime = false) => {
    if (!value) return ''
    const d = new Date(/T|Z/.test(value) ? value : value.length > 10 ? `${value.replace(' ', 'T')}Z` : `${value}T00:00:00`)
    if (Number.isNaN(d.getTime())) return value
    const p = (n: number) => String(n).padStart(2, '0')
    const day = `${p(d.getDate())}.${p(d.getMonth() + 1)}`
    return withTime ? `${day} ${p(d.getHours())}:${p(d.getMinutes())}` : `${day}.${d.getFullYear()}`
  }
}

export function Field({ label, hint, className, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: ReactNode }) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-[13px] font-semibold text-ink">{label}</span>
      <input
        {...rest}
        className={cn(
          'h-10 rounded-control border border-line-strong bg-surface px-3 text-sm text-ink shadow-[0_1px_2px_rgb(20_33_45/0.04)] placeholder:text-ink-faint',
          'focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25',
          rest.type === 'color' && 'h-10 w-16 cursor-pointer p-1',
        )}
      />
      {hint && <span className="text-xs text-ink-soft">{hint}</span>}
    </label>
  )
}

export function ErrorNote({ children }: { children: ReactNode }) {
  if (!children) return null
  return <p role="alert" className="m-0 rounded-control bg-danger-soft px-3 py-2 text-sm font-medium text-danger">{children}</p>
}

export function CopyButton({ text }: { text: string }) {
  const t = useT()
  const [done, setDone] = useState(false)
  return (
    <Button
      size="sm"
      variant="secondary"
      icon={done ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      onClick={() => {
        void navigator.clipboard?.writeText(text).then(() => { setDone(true); setTimeout(() => setDone(false), 1500) })
      }}
    >
      {done ? t('adm.copied') : t('adm.copy')}
    </Button>
  )
}

/** Printable cards with login + password, one per person. Only this block is printed. */
export function CredentialSheet({ title, items, onClose, staff }: { title: string; items: Credentials[]; onClose: () => void; /** teachers / managers: "hand it to the staff" */ staff?: boolean }) {
  const t = useT()
  const site = location.host
  return (
    <section className="cred-sheet mt-4 rounded-card border border-gold-bright/50 bg-gold-soft/40 p-4 sm:p-5" aria-label={t('cls.sheet')}>
      <style>{`@media print {
        body * { visibility: hidden !important; }
        .cred-sheet, .cred-sheet * { visibility: visible !important; }
        .cred-sheet { position: absolute; inset: 0; background: #fff; border: 0; padding: 0; }
        .cred-actions { display: none !important; }
      }`}</style>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="m-0 text-lg font-extrabold text-ink">{t('cls.sheet')} · {title}</h3>
          <p className="mb-0 mt-1 text-sm text-ink-soft">{t(staff ? 'cls.sheetLeadStaff' : 'cls.sheetLead')}</p>
        </div>
        <div className="cred-actions flex gap-2">
          <Button size="sm" icon={<Printer aria-hidden="true" />} onClick={() => window.print()}>{t('cls.print')}</Button>
          <Button size="sm" variant="secondary" icon={<X aria-hidden="true" />} onClick={onClose}>{t('cls.close')}</Button>
        </div>
      </div>
      <ul className="m-0 mt-4 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(c => (
          <li key={c.login} className="rounded-xl border border-dashed border-line-strong bg-surface p-3">
            <p className="m-0 truncate text-sm font-bold text-ink">{c.name}</p>
            <p className="m-0 mt-1 text-xs text-ink-soft">{t('cls.site')}: <b className="text-ink">{site}</b></p>
            <p className="m-0 text-xs text-ink-soft">{t('acc.login.login')}: <b className="font-mono text-sm text-ink">{c.login}</b></p>
            <p className="m-0 text-xs text-ink-soft">{t('acc.login.password')}: <b className="font-mono text-sm text-ink">{c.password}</b></p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function StatCard({ label, value, sub, tone = 'neutral' }: { label: string; value: ReactNode; sub?: ReactNode; tone?: 'neutral' | 'ok' | 'warn' }) {
  return (
    <Card padding="md" className="flex flex-col gap-1">
      <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{label}</span>
      <span className={cn('font-display text-3xl font-extrabold tracking-tight', tone === 'warn' ? 'text-warn' : tone === 'ok' ? 'text-ok' : 'text-ink')}>{value}</span>
      {sub && <span className="text-xs text-ink-soft">{sub}</span>}
    </Card>
  )
}

