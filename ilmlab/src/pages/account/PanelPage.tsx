// Center panel (<slug>.<domain>/#/panel).
//   director — groups, students, timetable, rooms, teachers, managers
//   manager  — students (reception) and the timetable (read only)
//   teacher  — own groups and the timetable
import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, KeyRound, Phone, Plus, UserCheck, UserX, Users } from 'lucide-react'
import { useAccount } from '../../account/AccountContext'
import { api, type ClassSummary, type Credentials, type OrgInfo, type TeacherRow } from '../../account/api'
import { useT } from '../../i18n'
import { AppHeader, Badge, Button, Card, PageOrnaments, ProgressBar, TabPanel, Tabs, cn, focusRing } from '../../ui'
import { CredentialSheet, ErrorNote, Field, StatCard, useErrorText, useFormatDate } from './shared'
import { ManagersTab, RoomsTab, ScheduleTab, StudentsTab } from './CenterTabs'

type Tab = 'classes' | 'students' | 'schedule' | 'rooms' | 'teachers' | 'managers'

export default function PanelPage() {
  const t = useT()
  const { user } = useAccount()
  const errorText = useErrorText()
  const fmt = useFormatDate()
  const director = user?.role === 'org_admin'
  const manager = user?.role === 'manager'
  const isTeacher = user?.role === 'teacher'
  const [tab, setTab] = useState<Tab>(manager ? 'students' : 'classes')
  const [org, setOrg] = useState<OrgInfo | null>(null)
  const [seatsUsed, setSeatsUsed] = useState(0)
  const [teachers, setTeachers] = useState<TeacherRow[]>([])
  const [classes, setClasses] = useState<ClassSummary[] | null>(null)
  const [error, setError] = useState('')
  const [sheet, setSheet] = useState<Credentials[] | null>(null)

  async function load() {
    const [o, c] = await Promise.all([
      api<{ org: OrgInfo; seatsUsed: number; teachers: TeacherRow[] }>('/org/overview'),
      api<{ classes: ClassSummary[] }>('/classes'),
    ])
    setOrg(o.org)
    setSeatsUsed(o.seatsUsed)
    setTeachers(o.teachers)
    setClasses(c.classes)
  }
  useEffect(() => { void load().catch(e => setError(errorText(e))) }, [])

  const run = async (fn: () => Promise<unknown>) => {
    setError('')
    try { await fn(); await load() } catch (e) { setError(errorText(e)) }
  }

  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[{ label: t('pnl.title') }]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink">{org?.name ?? t('pnl.title')}</h1>
        <p className="mb-0 mt-1 text-sm text-ink-soft">{user?.name} · {user ? t(`acc.role.${user.role}`) : ''}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Card padding="md" className="col-span-2 flex flex-col gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{t('pnl.seats')}</span>
            <span className="font-display text-3xl font-extrabold tracking-tight text-ink">{seatsUsed}<span className="text-lg text-ink-soft"> / {org?.seats ?? '—'}</span></span>
            <ProgressBar value={org?.seats ? seatsUsed / org.seats : 0} tone={org && seatsUsed >= org.seats ? 'warn' : 'brand'} size="sm" label={t('pnl.seats')} />
          </Card>
          <StatCard label={t('pnl.tab.classes')} value={classes?.length ?? '—'} />
          <StatCard label={t('pnl.license')} value={org?.expiresAt ? fmt(org.expiresAt) : t('adm.unlimited')} sub={director ? `${t('pnl.tab.teachers')}: ${teachers.length}` : undefined} />
        </div>

        <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>

        <Tabs<Tab>
          className="mt-6"
          idBase="pnl"
          value={tab}
          onChange={setTab}
          items={[
            ...(!manager ? [{ id: 'classes' as Tab, label: t('pnl.tab.classes'), badge: <Badge size="sm">{classes?.length ?? 0}</Badge> }] : []),
            ...(director || manager ? [{ id: 'students' as Tab, label: t('pnl.tab.students'), badge: <Badge size="sm">{seatsUsed}</Badge> }] : []),
            { id: 'schedule' as Tab, label: t('pnl.tab.schedule') },
            ...(director ? [
              { id: 'rooms' as Tab, label: t('pnl.tab.rooms') },
              { id: 'teachers' as Tab, label: t('pnl.tab.teachers'), badge: <Badge size="sm">{teachers.length}</Badge> },
              { id: 'managers' as Tab, label: t('pnl.tab.managers') },
            ] : []),
          ]}
        />

        {(director || manager) && (
          <TabPanel idBase="pnl" id="students" value={tab} className="mt-5">
            <StudentsTab classes={classes ?? []} onChanged={load} />
          </TabPanel>
        )}
        <TabPanel idBase="pnl" id="schedule" value={tab} className="mt-5">
          <ScheduleTab classes={classes ?? []} canEdit={director} teacher={isTeacher} />
        </TabPanel>
        {director && (
          <>
            <TabPanel idBase="pnl" id="rooms" value={tab} className="mt-5"><RoomsTab /></TabPanel>
            <TabPanel idBase="pnl" id="managers" value={tab} className="mt-5"><ManagersTab /></TabPanel>
          </>
        )}

        <TabPanel idBase="pnl" id="classes" value={manager ? '' : tab} className="mt-5">
          <NewClassForm teachers={director ? teachers : null} onCreate={body => run(() => api('/classes', { body }))} />
          {classes && classes.length === 0 && <p className="m-0 mt-6 text-center text-sm text-ink-soft">{t('pnl.noClasses')}</p>}
          <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {(classes ?? []).map(c => (
              <li key={c.id}>
                <Link
                  to={`/panel/sinf/${c.id}`}
                  className={cn('group flex h-full flex-col gap-2 rounded-card border border-line bg-surface p-4 shadow-card transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-raised', focusRing)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="m-0 font-display text-lg font-extrabold text-ink">{c.name}</p>
                    <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand transition-transform group-hover:translate-x-0.5" />
                  </div>
                  {director && <p className="m-0 text-xs text-ink-soft">{t('pnl.teacher')}: {c.teacherName ?? t('pnl.noTeacher')}</p>}
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                    <Badge tone="brand" icon={<Users aria-hidden="true" />}>{t('pnl.students', { n: c.students })}</Badge>
                    <Badge tone="ok">{t('pnl.doneLabs', { n: c.done })}</Badge>
                  </div>
                  <p className="m-0 text-xs text-ink-faint">{t('adm.col.seen')}: {c.lastSeen ? fmt(c.lastSeen, true) : t('adm.never')}</p>
                </Link>
              </li>
            ))}
          </ul>
        </TabPanel>

        {director && (
          <TabPanel idBase="pnl" id="teachers" value={tab} className="mt-5">
            <NewTeacherForm onCreate={body => run(async () => { const c = await api<Credentials>('/org/teachers', { body }); setSheet([c]) })} />
            {sheet && <CredentialSheet title={t('pnl.tab.teachers')} items={sheet} staff onClose={() => setSheet(null)} />}
            {teachers.length === 0 && <p className="m-0 mt-6 text-center text-sm text-ink-soft">{t('pnl.noTeachers')}</p>}
            <ul className="m-0 mt-4 grid list-none gap-2 p-0">
              {teachers.map(tc => (
                <li key={tc.id} className={cn('flex flex-wrap items-center gap-3 rounded-card border border-line bg-surface px-4 py-3', !tc.active && 'opacity-60')}>
                  <div className="min-w-0 flex-1">
                    <p className="m-0 font-bold text-ink">{tc.name} {!tc.active && <Badge tone="danger" size="sm">{t('pnl.blocked')}</Badge>}</p>
                    <p className="m-0 text-xs text-ink-soft">
                      {t('acc.login.login')}: <b className="font-mono text-ink">{tc.login}</b>
                      {tc.phone && <> · <Phone aria-hidden="true" className="inline size-3" /> {tc.phone}</>}
                      {' · '}{t('pnl.classesN', { n: tc.classes })} · {t('adm.col.seen')}: {tc.last_seen_at ? fmt(tc.last_seen_at, true) : t('adm.never')}
                    </p>
                  </div>
                  <Button size="sm" variant="secondary" icon={<KeyRound aria-hidden="true" />}
                    onClick={() => void run(async () => { const c = await api<Credentials>(`/users/${tc.id}/reset-password`, { body: {} }); setSheet([c]) })}>
                    {t('pnl.newPassword')}
                  </Button>
                  <Button size="sm" variant="ghost" icon={tc.active ? <UserX aria-hidden="true" /> : <UserCheck aria-hidden="true" />}
                    onClick={() => void run(() => api(`/org/teachers/${tc.id}`, { method: 'PATCH', body: { active: !tc.active } }))}>
                    {tc.active ? t('pnl.deactivate') : t('pnl.activate')}
                  </Button>
                </li>
              ))}
            </ul>
          </TabPanel>
        )}
      </main>
    </div>
  )
}

function NewClassForm({ teachers, onCreate }: { teachers: TeacherRow[] | null; onCreate: (body: { name: string; teacherId?: number }) => Promise<void> }) {
  const t = useT()
  const [name, setName] = useState('')
  const [teacherId, setTeacherId] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    await onCreate({ name: name.trim(), teacherId: teacherId ? Number(teacherId) : undefined })
    setName('')
  }
  return (
    <form className="flex flex-wrap items-end gap-3 rounded-card border border-dashed border-line-strong bg-surface/70 p-4" onSubmit={e => void submit(e)}>
      <Field label={t('pnl.newClass')} placeholder={t('pnl.className')} value={name} onChange={e => setName(e.target.value)} className="min-w-56 flex-1" />
      {teachers && (
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-semibold text-ink">{t('pnl.teacher')}</span>
          <select value={teacherId} onChange={e => setTeacherId(e.target.value)} className="h-10 rounded-control border border-line-strong bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25">
            <option value="">{t('pnl.noTeacher')}</option>
            {teachers.filter(x => x.active).map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </label>
      )}
      <Button type="submit" icon={<Plus aria-hidden="true" />}>{t('pnl.add')}</Button>
    </form>
  )
}

function NewTeacherForm({ onCreate }: { onCreate: (body: { name: string; phone: string }) => Promise<void> }) {
  const t = useT()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  return (
    <form
      className="flex flex-wrap items-end gap-3 rounded-card border border-dashed border-line-strong bg-surface/70 p-4"
      onSubmit={e => { e.preventDefault(); if (name.trim()) void onCreate({ name: name.trim(), phone }).then(() => { setName(''); setPhone('') }) }}
    >
      <Field label={t('pnl.newTeacher')} placeholder={t('pnl.teacherName')} value={name} onChange={e => setName(e.target.value)} className="min-w-56 flex-1" />
      <Field label={t('pnl.phone')} type="tel" placeholder="+998" value={phone} onChange={e => setPhone(e.target.value)} />
      <Button type="submit" icon={<Plus aria-hidden="true" />}>{t('pnl.add')}</Button>
    </form>
  )
}
