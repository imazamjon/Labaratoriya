// Super admin (admin.<domain>): add a center → its subdomain and director account are ready at once.
// Per center: plan (what it can open), billing (monthly / yearly / one-time), payments and debt,
// students and teachers, on/off, seats and license date, a new director password.
import { Fragment, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { ExternalLink, KeyRound, Pencil, Plus, Power, Trash2, Wallet } from 'lucide-react'
import { api, type AdminList, type AdminOrg, type Billing, type Credentials, type DueState, type PayMethod, type Payment, type PlanId } from '../../account/api'
import { useT } from '../../i18n'
import { AppHeader, Badge, Button, Card, PageOrnaments, ProgressBar, cn, focusRing, type BadgeTone } from '../../ui'
import { CopyButton, ErrorNote, Field, StatCard, useErrorText, useFormatDate } from './shared'

const STATUS_TONE: Record<AdminOrg['status'], BadgeTone> = { ok: 'ok', inactive: 'neutral', expired: 'danger' }
const DUE_TONE: Record<DueState, BadgeTone> = { lifetime: 'brand', unpaid: 'warn', ok: 'ok', soon: 'warn', overdue: 'danger' }
const PLAN_TONE: Record<PlanId, BadgeTone> = { start: 'neutral', standard: 'brand', premium: 'gold' }
const PLAN_IDS: PlanId[] = ['start', 'standard', 'premium']
const BILLINGS: Billing[] = ['monthly', 'yearly', 'onetime']
const METHODS: PayMethod[] = ['cash', 'card', 'bank', 'click', 'payme']

/** 1250000 → "1 250 000 so‘m" */
export const money = (n: number) => `${Math.round(n).toLocaleString('ru-RU').replace(/ /g, ' ')} so‘m`

/** "Ilm Nuri o‘quv markazi" → "ilm-nuri" */
function suggestSlug(name: string) {
  const map: Record<string, string> = { 'o‘': 'o', 'g‘': 'g', 'oʻ': 'o', 'gʻ': 'g', "o'": 'o', "g'": 'g' }
  let s = name.toLowerCase()
  for (const [k, v] of Object.entries(map)) s = s.split(k).join(v)
  s = s.replace(/\b(o['‘ʻ]?quv|markazi?|ta['‘ʻ]?lim|maktabi?|xususiy|center|school)\b/g, ' ')
  return s.normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32)
}

const inDays = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10)
const todayIso = () => new Date().toISOString().slice(0, 10)

export default function AdminPage() {
  const t = useT()
  const errorText = useErrorText()
  const fmt = useFormatDate()
  const [data, setData] = useState<AdminList | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [created, setCreated] = useState<{ org: AdminOrg; admin: { login: string; password: string } } | null>(null)
  const [secret, setSecret] = useState<{ org: string; cred: Credentials } | null>(null)
  const [editing, setEditing] = useState<number | null>(null)
  const [paying, setPaying] = useState<number | null>(null)
  const [error, setError] = useState('')

  const load = () => api<AdminList>('/admin/orgs').then(setData)
  useEffect(() => { void load().catch(e => setError(errorText(e))) }, [])

  const orgs = data?.orgs ?? null
  const baseDomain = data?.baseDomain ?? ''
  const stats = useMemo(() => {
    const list = orgs ?? []
    return {
      total: list.length,
      active: list.filter(o => o.status === 'ok').length,
      students: list.reduce((n, o) => n + o.students, 0),
      teachers: list.reduce((n, o) => n + o.teachers, 0),
      overdue: list.filter(o => o.active && o.due === 'overdue').length,
      soon: list.filter(o => o.active && o.due === 'soon').length,
    }
  }, [orgs])

  async function patch(org: AdminOrg, body: Record<string, unknown>) {
    setError('')
    try {
      await api(`/admin/orgs/${org.id}`, { method: 'PATCH', body })
      await load()
    } catch (e) { setError(errorText(e)) }
  }

  async function resetAdmin(org: AdminOrg) {
    setError('')
    try {
      const r = await api<{ login: string; password: string }>(`/admin/orgs/${org.id}/reset-admin`, { body: {} })
      setSecret({ org: org.name, cred: { name: org.name, login: r.login, password: r.password } })
    } catch (e) { setError(errorText(e)) }
  }

  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[{ label: t('adm.title') }]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink">{t('adm.title')}</h1>
            <p className="mb-0 mt-1 text-sm text-ink-soft">{t('adm.lead')}</p>
          </div>
          <Button icon={<Plus aria-hidden="true" />} onClick={() => { setShowForm(v => !v); setCreated(null) }}>{t('adm.new')}</Button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label={t('adm.stat.centers')} value={stats.total} sub={t('adm.stat.activeOf', { n: stats.active })} />
          <StatCard label={t('adm.stat.students')} value={stats.students} sub={t('adm.stat.teachers', { n: stats.teachers })} />
          <StatCard
            label={t('adm.stat.revenueMonth')}
            value={<span className="text-2xl">{money(data?.revenue.month ?? 0)}</span>}
            sub={t('adm.stat.revenueYear', { year: new Date().getFullYear(), sum: money(data?.revenue.year ?? 0) })}
            tone="ok"
          />
          <StatCard label={t('adm.stat.overdue')} value={stats.overdue} sub={t('adm.stat.soon', { n: stats.soon })} tone={stats.overdue ? 'warn' : 'neutral'} />
        </div>

        {showForm && !created && (
          <NewCenterForm
            baseDomain={baseDomain}
            onCancel={() => setShowForm(false)}
            onCreated={async r => { setCreated(r); setShowForm(false); await load() }}
          />
        )}

        {created && (
          <Card className="mt-5 border-ok/40" padding="lg">
            <Badge tone="ok" dot>{t('adm.created')}</Badge>
            <h2 className="mb-0 mt-2 text-xl font-extrabold text-ink">{created.org.name}</h2>
            <p className="mb-0 mt-1 text-sm text-ink-soft">{t('adm.created.lead')}</p>
            <dl className="m-0 mt-4 grid gap-3 sm:grid-cols-3">
              <Secret label={t('cls.site')} value={created.org.url} link />
              <Secret label={t('acc.login.login')} value={created.admin.login} />
              <Secret label={t('acc.login.password')} value={created.admin.password} />
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <CopyButton text={`${created.org.name}\n${created.org.url}\n${t('acc.login.login')}: ${created.admin.login}\n${t('acc.login.password')}: ${created.admin.password}`} />
              <Button size="sm" variant="ghost" onClick={() => setCreated(null)}>{t('cls.close')}</Button>
            </div>
          </Card>
        )}

        {secret && (
          <Card className="mt-5 border-gold-bright/50" padding="md">
            <p className="m-0 text-sm font-bold text-ink">{secret.org} · {t('adm.resetAdmin')}</p>
            <dl className="m-0 mt-3 grid gap-3 sm:grid-cols-2">
              <Secret label={t('acc.login.login')} value={secret.cred.login} />
              <Secret label={t('acc.login.password')} value={secret.cred.password} />
            </dl>
            <div className="mt-3 flex gap-2">
              <CopyButton text={`${t('acc.login.login')}: ${secret.cred.login}\n${t('acc.login.password')}: ${secret.cred.password}`} />
              <Button size="sm" variant="ghost" onClick={() => setSecret(null)}>{t('cls.close')}</Button>
            </div>
          </Card>
        )}

        <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>

        <Card className="mt-4 overflow-hidden" padding="none">
          {orgs && orgs.length === 0 && <p className="m-0 p-8 text-center text-sm text-ink-soft">{t('adm.empty')}</p>}
          {orgs && orgs.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] border-collapse text-left text-sm">
                <thead className="bg-surface-2 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">
                  <tr>
                    <th className="px-4 py-3">{t('adm.col.center')}</th>
                    <th className="px-3 py-3">{t('adm.col.plan')}</th>
                    <th className="px-3 py-3">{t('adm.col.seats')}</th>
                    <th className="px-3 py-3">{t('adm.col.teachers')}</th>
                    <th className="px-3 py-3">{t('adm.col.payment')}</th>
                    <th className="px-3 py-3">{t('adm.col.expires')}</th>
                    <th className="px-3 py-3">{t('adm.col.seen')}</th>
                    <th className="px-3 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {orgs.map(o => (
                    <Fragment key={o.id}>
                      {editing === o.id
                        ? <EditRow org={o} onCancel={() => setEditing(null)} onSave={async body => { await patch(o, body); setEditing(null) }} />
                        : (
                          <tr className={cn('border-t border-line align-middle', paying === o.id && 'bg-brand-soft/30')}>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2.5">
                                <span className="size-3 shrink-0 rounded-full ring-2 ring-white" style={{ background: o.color }} aria-hidden="true" />
                                <div className="min-w-0">
                                  <p className="m-0 flex flex-wrap items-center gap-1.5 font-bold text-ink">
                                    {o.name}
                                    {o.status !== 'ok' && <Badge tone={STATUS_TONE[o.status]} size="sm">{t(`adm.status.${o.status}`)}</Badge>}
                                  </p>
                                  <a href={o.url} target="_blank" rel="noreferrer" className={cn('inline-flex items-center gap-1 rounded text-xs font-semibold text-brand hover:underline', focusRing)}>
                                    {o.slug}.{baseDomain}<ExternalLink aria-hidden="true" className="size-3" />
                                  </a>
                                  {(o.contactName || o.contactPhone) && <p className="m-0 text-xs text-ink-soft">{[o.contactName, o.contactPhone].filter(Boolean).join(' · ')}</p>}
                                </div>
                              </div>
                            </td>
                            <td className="px-3 py-3">
                              <Badge tone={PLAN_TONE[o.plan]}>{t(`adm.plan.${o.plan}`)}</Badge>
                              <p className="m-0 mt-1 whitespace-nowrap text-xs text-ink-soft">
                                {t(`adm.billing.${o.billing}`)}{o.price ? ` · ${money(o.price)}${t(`adm.per.${o.billing}`)}` : ''}
                              </p>
                            </td>
                            <td className="w-36 px-3 py-3">
                              <ProgressBar value={o.seats ? o.students / o.seats : 0} size="xs" tone={o.students >= o.seats ? 'warn' : 'brand'} label={t('adm.col.seats')} valueText={`${o.students}/${o.seats}`} />
                            </td>
                            <td className="px-3 py-3 text-ink">{o.teachers}<span className="text-xs text-ink-soft"> · {t('pnl.classesN', { n: o.classes })}</span></td>
                            <td className="px-3 py-3">
                              <Badge tone={DUE_TONE[o.due]} dot>{t(`adm.due.${o.due}`)}</Badge>
                              {o.lastPaymentAt && (
                                <p className="m-0 mt-1 whitespace-nowrap text-xs text-ink-soft">
                                  {money(o.lastPaymentAmount ?? 0)} · {t('adm.pay.last', { date: fmt(o.lastPaymentAt) })}
                                </p>
                              )}
                            </td>
                            <td className="whitespace-nowrap px-3 py-3 text-ink-soft">{o.expiresAt ? fmt(o.expiresAt) : t('adm.unlimited')}</td>
                            <td className="whitespace-nowrap px-3 py-3 text-xs text-ink-soft">{o.lastSeen ? fmt(o.lastSeen, true) : t('adm.never')}</td>
                            <td className="px-3 py-3">
                              <div className="flex justify-end gap-1">
                                <IconAction label={t('adm.pay.open')} active={paying === o.id} onClick={() => setPaying(p => (p === o.id ? null : o.id))}><Wallet /></IconAction>
                                <IconAction label={t('adm.edit')} onClick={() => setEditing(o.id)}><Pencil /></IconAction>
                                <IconAction label={t('adm.resetAdmin')} onClick={() => void resetAdmin(o)}><KeyRound /></IconAction>
                                <IconAction label={o.active ? t('adm.turnOff') : t('adm.turnOn')} danger={o.active} onClick={() => void patch(o, { active: !o.active })}><Power /></IconAction>
                              </div>
                            </td>
                          </tr>
                        )}
                      {paying === o.id && (
                        <tr className="bg-brand-soft/30">
                          <td colSpan={8} className="px-4 pb-4 pt-1">
                            <PaymentsPanel org={o} onChanged={load} />
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </main>
    </div>
  )
}

function PaymentsPanel({ org, onChanged }: { org: AdminOrg; onChanged: () => Promise<unknown> }) {
  const t = useT()
  const fmt = useFormatDate()
  const errorText = useErrorText()
  const [list, setList] = useState<Payment[] | null>(null)
  const [f, setF] = useState({ amount: org.price ? String(org.price) : '', paidAt: todayIso(), method: 'cash' as PayMethod, periods: '1', note: '', extend: true })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const load = () => api<{ payments: Payment[] }>(`/admin/orgs/${org.id}/payments`).then(r => setList(r.payments))
  useEffect(() => { void load().catch(e => setError(errorText(e))) }, [org.id])

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api(`/admin/orgs/${org.id}/payments`, { body: { ...f, amount: Number(f.amount), periods: Number(f.periods) } })
      setF(p => ({ ...p, note: '' }))
      await Promise.all([load(), onChanged()])
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }

  async function remove(p: Payment) {
    if (!window.confirm(t('adm.pay.deleteConfirm'))) return
    try {
      await api(`/admin/payments/${p.id}`, { method: 'DELETE' })
      await Promise.all([load(), onChanged()])
    } catch (err) { setError(errorText(err)) }
  }

  const total = (list ?? []).reduce((s, p) => s + p.amount, 0)

  return (
    <div className="grid gap-4 rounded-card border border-line bg-surface p-4 lg:grid-cols-[1fr_1.1fr]">
      <form className="grid content-start gap-3 sm:grid-cols-2" onSubmit={e => void submit(e)}>
        <h3 className="m-0 text-base font-extrabold text-ink sm:col-span-2">{t('adm.pay.add')}</h3>
        <Field label={t('adm.pay.amount')} type="number" min={1} step={1} required value={f.amount} onChange={e => setF(p => ({ ...p, amount: e.target.value }))} />
        <Field label={t('adm.pay.date')} type="date" required value={f.paidAt} onChange={e => setF(p => ({ ...p, paidAt: e.target.value }))} />
        <Select label={t('adm.pay.method')} value={f.method} onChange={v => setF(p => ({ ...p, method: v as PayMethod }))}>
          {METHODS.map(m => <option key={m} value={m}>{t(`adm.pay.method.${m}`)}</option>)}
        </Select>
        {org.billing !== 'onetime' && (
          <Field label={t(`adm.pay.periods.${org.billing}`)} type="number" min={1} max={org.billing === 'yearly' ? 10 : 36} value={f.periods} onChange={e => setF(p => ({ ...p, periods: e.target.value }))} />
        )}
        <Field label={t('adm.pay.note')} value={f.note} onChange={e => setF(p => ({ ...p, note: e.target.value }))} className="sm:col-span-2" />
        <label className="flex items-start gap-2 text-sm text-ink sm:col-span-2">
          <input type="checkbox" className="mt-0.5 size-4 accent-[var(--color-brand)]" checked={f.extend} onChange={e => setF(p => ({ ...p, extend: e.target.checked }))} />
          <span>
            <b>{t('adm.pay.extend')}</b>
            <span className="block text-xs text-ink-soft">{t(`adm.pay.extendHint.${org.billing}`)}</span>
          </span>
        </label>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <ErrorNote>{error}</ErrorNote>
          <div><Button type="submit" loading={busy} icon={<Wallet aria-hidden="true" />}>{t('adm.pay.add')}</Button></div>
        </div>
      </form>

      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="m-0 text-base font-extrabold text-ink">{t('adm.pay.open')}</h3>
          <span className="text-sm font-bold text-ok">{t('adm.pay.total', { sum: money(total) })}</span>
        </div>
        {list && list.length === 0 && <p className="m-0 mt-3 text-sm text-ink-soft">{t('adm.pay.empty')}</p>}
        <ul className="m-0 mt-2 max-h-72 list-none overflow-y-auto p-0">
          {(list ?? []).map(p => (
            <li key={p.id} className="flex items-center gap-3 border-b border-line py-2 last:border-0">
              <div className="min-w-0 flex-1">
                <p className="m-0 text-sm font-bold text-ink">{money(p.amount)} <span className="font-medium text-ink-soft">· {t(`adm.pay.method.${p.method}`)}</span></p>
                <p className="m-0 text-xs text-ink-soft">
                  {fmt(p.paidAt)}
                  {p.periodFrom && p.periodTo && ` · ${t('adm.pay.period', { from: fmt(p.periodFrom), to: fmt(p.periodTo) })}`}
                  {p.note && ` · ${p.note}`}
                </p>
              </div>
              <IconAction label={t('adm.pay.delete')} danger onClick={() => void remove(p)}><Trash2 /></IconAction>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Select({ label, value, onChange, children, className }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode; className?: string }) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-[13px] font-semibold text-ink">{label}</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="h-10 rounded-control border border-line-strong bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
      >
        {children}
      </select>
    </label>
  )
}

function PlanSelect({ value, onChange }: { value: PlanId; onChange: (v: PlanId) => void }) {
  const t = useT()
  return (
    <Select label={t('adm.f.plan')} value={value} onChange={v => onChange(v as PlanId)}>
      {PLAN_IDS.map(p => <option key={p} value={p}>{t(`adm.plan.${p}`)} — {t(`adm.plan.hint.${p}`)}</option>)}
    </Select>
  )
}

function BillingSelect({ value, onChange }: { value: Billing; onChange: (v: Billing) => void }) {
  const t = useT()
  return (
    <Select label={t('adm.f.billing')} value={value} onChange={v => onChange(v as Billing)}>
      {BILLINGS.map(b => <option key={b} value={b}>{t(`adm.billing.${b}`)}</option>)}
    </Select>
  )
}

function Secret({ label, value, link }: { label: string; value: string; link?: boolean }) {
  return (
    <div className="rounded-xl bg-surface-2 px-3 py-2 ring-1 ring-line">
      <dt className="text-xs font-semibold text-ink-soft">{label}</dt>
      <dd className="m-0 mt-0.5 break-all font-mono text-[15px] font-bold text-ink">
        {link ? <a href={value} target="_blank" rel="noreferrer" className="text-brand hover:underline">{value}</a> : value}
      </dd>
    </div>
  )
}

function IconAction({ label, onClick, children, danger, active }: { label: string; onClick: () => void; children: ReactNode; danger?: boolean; active?: boolean }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'inline-flex size-8 items-center justify-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] [&_svg]:size-4',
        danger ? 'hover:text-danger' : 'hover:text-brand',
        active && 'bg-brand-soft text-brand',
        focusRing,
      )}
    >
      {children}
    </button>
  )
}

function NewCenterForm({ baseDomain, onCancel, onCreated }: {
  baseDomain: string
  onCancel: () => void
  onCreated: (r: { org: AdminOrg; admin: { login: string; password: string } }) => void | Promise<void>
}) {
  const t = useT()
  const errorText = useErrorText()
  const [f, setF] = useState({
    name: '', slug: '', seats: '50', expiresAt: inDays(30), color: '#1d4e89', adminName: '', contactName: '', contactPhone: '', note: '',
    plan: 'standard' as PlanId, billing: 'monthly' as Billing, price: '',
  })
  const [slugTouched, setSlugTouched] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF(p => ({ ...p, [k]: e.target.value }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const r = await api<{ org: AdminOrg; admin: { login: string; password: string } }>('/admin/orgs', {
        body: { ...f, seats: Number(f.seats), price: Number(f.price) || 0, expiresAt: f.expiresAt || null },
      })
      await onCreated(r)
    } catch (err) {
      setError(errorText(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <Card as="section" className="mt-5" padding="lg" aria-label={t('adm.new')}>
      <h2 className="m-0 text-xl font-extrabold text-ink">{t('adm.new')}</h2>
      <form className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" onSubmit={e => void submit(e)}>
        <Field
          label={t('adm.f.name')} required value={f.name} autoFocus
          onChange={e => { const name = e.target.value; setF(p => ({ ...p, name, slug: slugTouched ? p.slug : suggestSlug(name) })) }}
        />
        <Field
          label={t('adm.f.slug')} required value={f.slug} pattern="[a-z0-9][a-z0-9-]{1,30}[a-z0-9]" spellCheck={false}
          hint={<span className="font-mono">{(f.slug || 'markaz')}.{baseDomain}</span>}
          onChange={e => { setSlugTouched(true); setF(p => ({ ...p, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })) }}
        />
        <Field label={t('adm.f.director')} value={f.adminName} onChange={set('adminName')} placeholder="Direktor" />
        <PlanSelect value={f.plan} onChange={plan => setF(p => ({ ...p, plan }))} />
        <BillingSelect value={f.billing} onChange={billing => setF(p => ({ ...p, billing, expiresAt: billing === 'yearly' ? inDays(365) : billing === 'monthly' ? inDays(30) : '' }))} />
        <Field label={t('adm.f.price')} type="number" min={0} step={1} value={f.price} onChange={set('price')} placeholder="0" />
        <Field label={t('adm.f.seats')} type="number" min={1} max={100000} required value={f.seats} onChange={set('seats')} />
        {f.billing !== 'onetime' && <Field label={t('adm.f.expires')} type="date" value={f.expiresAt} onChange={set('expiresAt')} />}
        <Field label={t('adm.f.color')} type="color" value={f.color} onChange={set('color')} />
        <Field label={t('adm.f.contact')} value={f.contactName} onChange={set('contactName')} />
        <Field label={t('adm.f.phone')} type="tel" value={f.contactPhone} onChange={set('contactPhone')} placeholder="+998" />
        <Field label={t('adm.f.note')} value={f.note} onChange={set('note')} />
        <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-3">
          <ErrorNote>{error}</ErrorNote>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" loading={busy} icon={<Plus aria-hidden="true" />}>{t('adm.create')}</Button>
            <Button variant="ghost" onClick={onCancel}>{t('adm.cancel')}</Button>
          </div>
        </div>
      </form>
    </Card>
  )
}

function EditRow({ org, onCancel, onSave }: { org: AdminOrg; onCancel: () => void; onSave: (body: Record<string, unknown>) => Promise<void> }) {
  const t = useT()
  const [f, setF] = useState({
    name: org.name, seats: String(org.seats), expiresAt: org.expiresAt ?? '', color: org.color, contactName: org.contactName, contactPhone: org.contactPhone,
    plan: org.plan, billing: org.billing, price: String(org.price || ''),
  })
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF(p => ({ ...p, [k]: e.target.value }))
  return (
    <tr className="border-t border-line bg-brand-soft/40">
      <td colSpan={8} className="px-4 py-4">
        <form
          className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6"
          onSubmit={e => { e.preventDefault(); void onSave({ ...f, seats: Number(f.seats), price: Number(f.price) || 0, expiresAt: f.expiresAt || null }) }}
        >
          <Field label={t('adm.f.name')} value={f.name} onChange={set('name')} className="lg:col-span-2" />
          <PlanSelect value={f.plan} onChange={plan => setF(p => ({ ...p, plan }))} />
          <BillingSelect value={f.billing} onChange={billing => setF(p => ({ ...p, billing }))} />
          <Field label={t('adm.f.price')} type="number" min={0} step={1} value={f.price} onChange={set('price')} />
          <Field label={t('adm.f.seats')} type="number" min={1} value={f.seats} onChange={set('seats')} />
          <Field label={t('adm.f.expires')} type="date" value={f.expiresAt} onChange={set('expiresAt')} />
          <Field label={t('adm.f.contact')} value={f.contactName} onChange={set('contactName')} />
          <Field label={t('adm.f.phone')} value={f.contactPhone} onChange={set('contactPhone')} />
          <Field label={t('adm.f.color')} type="color" value={f.color} onChange={set('color')} />
          <div className="flex items-end gap-2 sm:col-span-2">
            <Button type="submit" size="md">{t('adm.save')}</Button>
            <Button variant="ghost" onClick={onCancel}>{t('adm.cancel')}</Button>
          </div>
        </form>
      </td>
    </tr>
  )
}
