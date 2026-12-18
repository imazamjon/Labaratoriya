// Center panel tabs for the front office: students (director + manager), managers, rooms (director),
// weekly timetable (everyone on staff; only the director edits it).
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { DoorOpen, KeyRound, Pencil, Phone, Plus, Trash2, UserCheck, UserX, Users } from 'lucide-react'
import { api, type ClassSummary, type Credentials, type ManagerRow, type Room, type Slot, type StudentRow } from '../../account/api'
import { useT } from '../../i18n'
import { Badge, Button, Card, Segmented, cn, focusRing } from '../../ui'
import { CredentialSheet, ErrorNote, Field, useErrorText, useFormatDate } from './shared'

const selectClass = 'h-10 rounded-control border border-line-strong bg-surface px-3 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25'

function Select({ label, value, onChange, children, className }: { label: string; value: string; onChange: (v: string) => void; children: ReactNode; className?: string }) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-[13px] font-semibold text-ink">{label}</span>
      <select value={value} onChange={e => onChange(e.target.value)} className={selectClass}>{children}</select>
    </label>
  )
}

function IconBtn({ label, onClick, children, danger }: { label: string; onClick: () => void; children: ReactNode; danger?: boolean }) {
  return (
    <button
      type="button" title={label} aria-label={label} onClick={onClick}
      className={cn('inline-flex size-8 items-center justify-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] [&_svg]:size-4', danger ? 'hover:text-danger' : 'hover:text-brand', focusRing)}
    >{children}</button>
  )
}

/** Hook-style helper: run an action, show its error, reload. */
function useRunner(reload: () => Promise<unknown>) {
  const errorText = useErrorText()
  const [error, setError] = useState('')
  const run = async (fn: () => Promise<unknown>) => {
    setError('')
    try { await fn(); await reload(); return true } catch (e) { setError(errorText(e)); return false }
  }
  return { error, setError, run }
}

// ───────────────────────────── students ─────────────────────────────
export function StudentsTab({ classes, onChanged }: { classes: ClassSummary[]; onChanged: () => Promise<unknown> }) {
  const t = useT()
  const fmt = useFormatDate()
  const [data, setData] = useState<{ students: StudentRow[]; seats: number; used: number } | null>(null)
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('')
  const [editing, setEditing] = useState<number | null>(null)
  const [sheet, setSheet] = useState<Credentials[] | null>(null)
  const load = () => api<{ students: StudentRow[]; seats: number; used: number }>('/students').then(setData)
  const { error, setError, run } = useRunner(async () => { await load(); await onChanged() })
  useEffect(() => { void load().catch(() => setError(t('acc.err.generic'))) }, [])

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    const digits = q.replace(/\D/g, '')
    return (data?.students ?? []).filter(s =>
      (group === '' || (group === 'none' ? s.classId === null : String(s.classId) === group)) &&
      (!q || s.name.toLowerCase().includes(q) || s.login.includes(q) || (digits.length >= 3 && (s.phone + s.parentPhone).replace(/\D/g, '').includes(digits))))
  }, [data, query, group])

  return (
    <div>
      <NewStudentForm classes={classes} onCreate={body => run(async () => { const c = await api<Credentials>('/students', { body }); setSheet([c]) })} />
      {sheet && <CredentialSheet title={t('pnl.tab.students')} items={sheet} onClose={() => setSheet(null)} />}
      <div className="mt-3"><ErrorNote>{error}</ErrorNote></div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t('pnl.search')} aria-label={t('pnl.search')} className={cn(selectClass, 'min-w-56 flex-1')} />
        <select value={group} onChange={e => setGroup(e.target.value)} aria-label={t('pnl.group')} className={selectClass}>
          <option value="">{t('pnl.allGroups')}</option>
          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          <option value="none">{t('pnl.noGroup')}</option>
        </select>
        <span className="text-sm font-semibold text-ink-soft">{t('pnl.studentsCount', { n: shown.length })}{data ? ` · ${data.used}/${data.seats}` : ''}</span>
      </div>

      <Card className="mt-3 overflow-hidden" padding="none">
        {data && shown.length === 0 && <p className="m-0 p-8 text-center text-sm text-ink-soft">{t('pnl.noStudents')}</p>}
        {shown.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-surface-2 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">
                <tr>
                  <th className="px-4 py-3">{t('cls.student')}</th>
                  <th className="px-3 py-3">{t('pnl.phone')}</th>
                  <th className="px-3 py-3">{t('pnl.parentPhone')}</th>
                  <th className="px-3 py-3">{t('pnl.group')}</th>
                  <th className="px-3 py-3">{t('adm.col.seen')}</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                {shown.map(s => editing === s.id
                  ? <StudentEditRow key={s.id} s={s} classes={classes} onCancel={() => setEditing(null)} onSave={body => run(() => api(`/students/${s.id}`, { method: 'PATCH', body })).then(ok => { if (ok) setEditing(null) })} />
                  : (
                    <tr key={s.id} className={cn('border-t border-line', !s.active && 'opacity-60')}>
                      <td className="px-4 py-2.5">
                        <p className="m-0 font-bold text-ink">{s.name} {!s.active && <Badge tone="danger" size="sm">{t('pnl.blocked')}</Badge>}</p>
                        <p className="m-0 font-mono text-xs text-ink-soft">{s.login}</p>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5">{s.phone ? <a href={`tel:${s.phone.replace(/[^\d+]/g, '')}`} className="text-ink hover:text-brand">{s.phone}</a> : <span className="text-ink-faint">—</span>}</td>
                      <td className="whitespace-nowrap px-3 py-2.5">{s.parentPhone ? <a href={`tel:${s.parentPhone.replace(/[^\d+]/g, '')}`} className="text-ink hover:text-brand">{s.parentPhone}</a> : <span className="text-ink-faint">—</span>}</td>
                      <td className="px-3 py-2.5">
                        <select
                          value={s.classId ?? ''} aria-label={t('pnl.group')}
                          onChange={e => void run(() => api(`/students/${s.id}`, { method: 'PATCH', body: { classId: e.target.value ? Number(e.target.value) : null } }))}
                          className="h-8 max-w-44 rounded-control border border-line bg-surface px-2 text-sm text-ink"
                        >
                          <option value="">{t('pnl.noGroup')}</option>
                          {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-ink-soft">{s.lastSeen ? fmt(s.lastSeen, true) : t('adm.never')}</td>
                      <td className="px-3 py-2.5">
                        <div className="flex justify-end gap-1">
                          <IconBtn label={t('pnl.edit')} onClick={() => setEditing(s.id)}><Pencil /></IconBtn>
                          <IconBtn label={t('pnl.newPassword')} onClick={() => void run(async () => { const c = await api<Credentials>(`/users/${s.id}/reset-password`, { body: {} }); setSheet([c]) })}><KeyRound /></IconBtn>
                          <IconBtn label={s.active ? t('pnl.deactivate') : t('pnl.activate')} onClick={() => void run(() => api(`/students/${s.id}`, { method: 'PATCH', body: { active: !s.active } }))}>{s.active ? <UserX /> : <UserCheck />}</IconBtn>
                          <IconBtn label={t('pnl.removeStudent')} danger onClick={() => { if (window.confirm(t('pnl.removeStudentConfirm', { name: s.name }))) void run(() => api(`/users/${s.id}`, { method: 'DELETE' })) }}><Trash2 /></IconBtn>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

function NewStudentForm({ classes, onCreate }: { classes: ClassSummary[]; onCreate: (body: Record<string, unknown>) => Promise<boolean> }) {
  const t = useT()
  const [f, setF] = useState({ name: '', phone: '', parentPhone: '', classId: '' })
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!f.name.trim()) return
    const ok = await onCreate({ ...f, classId: f.classId ? Number(f.classId) : null })
    if (ok) setF(p => ({ ...p, name: '', phone: '', parentPhone: '' })) // keep the group for the next one
  }
  return (
    <form className="grid gap-3 rounded-card border border-dashed border-line-strong bg-surface/70 p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end" onSubmit={e => void submit(e)}>
      <Field label={t('pnl.newStudent')} placeholder={t('pnl.teacherName')} required value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} />
      <Field label={t('pnl.phone')} type="tel" placeholder="+998" value={f.phone} onChange={e => setF(p => ({ ...p, phone: e.target.value }))} />
      <Field label={t('pnl.parentPhone')} type="tel" placeholder="+998" value={f.parentPhone} onChange={e => setF(p => ({ ...p, parentPhone: e.target.value }))} />
      <Select label={t('pnl.group')} value={f.classId} onChange={v => setF(p => ({ ...p, classId: v }))}>
        <option value="">{t('pnl.noGroup')}</option>
        {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </Select>
      <Button type="submit" icon={<Plus aria-hidden="true" />}>{t('pnl.add')}</Button>
    </form>
  )
}

function StudentEditRow({ s, classes, onCancel, onSave }: { s: StudentRow; classes: ClassSummary[]; onCancel: () => void; onSave: (body: Record<string, unknown>) => void }) {
  const t = useT()
  const [f, setF] = useState({ name: s.name, phone: s.phone, parentPhone: s.parentPhone, classId: s.classId ? String(s.classId) : '' })
  return (
    <tr className="border-t border-line bg-brand-soft/40">
      <td colSpan={6} className="px-4 py-3">
        <form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end" onSubmit={e => { e.preventDefault(); onSave({ ...f, classId: f.classId ? Number(f.classId) : null }) }}>
          <Field label={t('pnl.teacherName')} required value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} />
          <Field label={t('pnl.phone')} type="tel" value={f.phone} onChange={e => setF(p => ({ ...p, phone: e.target.value }))} />
          <Field label={t('pnl.parentPhone')} type="tel" value={f.parentPhone} onChange={e => setF(p => ({ ...p, parentPhone: e.target.value }))} />
          <Select label={t('pnl.group')} value={f.classId} onChange={v => setF(p => ({ ...p, classId: v }))}>
            <option value="">{t('pnl.noGroup')}</option>
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
          <div className="flex gap-2">
            <Button type="submit">{t('pnl.save')}</Button>
            <Button variant="ghost" onClick={onCancel}>{t('pnl.cancel')}</Button>
          </div>
        </form>
      </td>
    </tr>
  )
}

// ───────────────────────────── managers ─────────────────────────────
export function ManagersTab() {
  const t = useT()
  const fmt = useFormatDate()
  const [list, setList] = useState<ManagerRow[] | null>(null)
  const [sheet, setSheet] = useState<Credentials[] | null>(null)
  const [f, setF] = useState({ name: '', phone: '' })
  const load = () => api<{ managers: ManagerRow[] }>('/org/managers').then(r => setList(r.managers))
  const { error, run } = useRunner(load)
  useEffect(() => { void load() }, [])

  return (
    <div>
      <p className="m-0 mb-3 rounded-xl bg-surface-2 p-3 text-sm text-ink-soft ring-1 ring-line">{t('pnl.managerHint')}</p>
      <form
        className="flex flex-wrap items-end gap-3 rounded-card border border-dashed border-line-strong bg-surface/70 p-4"
        onSubmit={e => {
          e.preventDefault()
          if (f.name.trim()) void run(async () => { const c = await api<Credentials>('/org/managers', { body: f }); setSheet([c]); setF({ name: '', phone: '' }) })
        }}
      >
        <Field label={t('pnl.newManager')} placeholder={t('pnl.teacherName')} value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} className="min-w-56 flex-1" />
        <Field label={t('pnl.phone')} type="tel" placeholder="+998" value={f.phone} onChange={e => setF(p => ({ ...p, phone: e.target.value }))} />
        <Button type="submit" icon={<Plus aria-hidden="true" />}>{t('pnl.add')}</Button>
      </form>
      {sheet && <CredentialSheet title={t('pnl.tab.managers')} items={sheet} staff onClose={() => setSheet(null)} />}
      <div className="mt-3"><ErrorNote>{error}</ErrorNote></div>
      {list && list.length === 0 && <p className="m-0 mt-6 text-center text-sm text-ink-soft">{t('pnl.noManagers')}</p>}
      <ul className="m-0 mt-4 grid list-none gap-2 p-0">
        {(list ?? []).map(m => (
          <li key={m.id} className={cn('flex flex-wrap items-center gap-3 rounded-card border border-line bg-surface px-4 py-3', !m.active && 'opacity-60')}>
            <div className="min-w-0 flex-1">
              <p className="m-0 font-bold text-ink">{m.name} {!m.active && <Badge tone="danger" size="sm">{t('pnl.blocked')}</Badge>}</p>
              <p className="m-0 text-xs text-ink-soft">
                {t('acc.login.login')}: <b className="font-mono text-ink">{m.login}</b>
                {m.phone && <> · <Phone aria-hidden="true" className="inline size-3" /> {m.phone}</>}
                {' · '}{t('adm.col.seen')}: {m.last_seen_at ? fmt(m.last_seen_at, true) : t('adm.never')}
              </p>
            </div>
            <Button size="sm" variant="secondary" icon={<KeyRound aria-hidden="true" />}
              onClick={() => void run(async () => { const c = await api<Credentials>(`/org/managers/${m.id}`, { method: 'PATCH', body: { resetPassword: true } }); setSheet([c]) })}>
              {t('pnl.newPassword')}
            </Button>
            <Button size="sm" variant="ghost" icon={m.active ? <UserX aria-hidden="true" /> : <UserCheck aria-hidden="true" />}
              onClick={() => void run(() => api(`/org/managers/${m.id}`, { method: 'PATCH', body: { active: !m.active } }))}>
              {m.active ? t('pnl.deactivate') : t('pnl.activate')}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ───────────────────────────── rooms ─────────────────────────────
export function RoomsTab() {
  const t = useT()
  const [rooms, setRooms] = useState<Room[] | null>(null)
  const [f, setF] = useState({ name: '', capacity: '' })
  const [editing, setEditing] = useState<number | null>(null)
  const load = () => api<{ rooms: Room[] }>('/rooms').then(r => setRooms(r.rooms))
  const { error, run } = useRunner(load)
  useEffect(() => { void load() }, [])

  return (
    <div>
      <form
        className="flex flex-wrap items-end gap-3 rounded-card border border-dashed border-line-strong bg-surface/70 p-4"
        onSubmit={e => {
          e.preventDefault()
          if (f.name.trim()) void run(() => api('/rooms', { body: { name: f.name, capacity: Number(f.capacity) || 0 } })).then(ok => { if (ok) setF({ name: '', capacity: '' }) })
        }}
      >
        <Field label={t('pnl.newRoom')} placeholder={t('pnl.roomName')} value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} className="min-w-56 flex-1" />
        <Field label={t('pnl.capacity')} type="number" min={0} max={1000} value={f.capacity} onChange={e => setF(p => ({ ...p, capacity: e.target.value }))} className="w-32" />
        <Button type="submit" icon={<Plus aria-hidden="true" />}>{t('pnl.add')}</Button>
      </form>
      <div className="mt-3"><ErrorNote>{error}</ErrorNote></div>
      {rooms && rooms.length === 0 && <p className="m-0 mt-6 text-center text-sm text-ink-soft">{t('pnl.noRooms')}</p>}
      <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {(rooms ?? []).map(r => (
          <li key={r.id}>
            {editing === r.id
              ? <RoomEdit room={r} onCancel={() => setEditing(null)} onSave={body => void run(() => api(`/rooms/${r.id}`, { method: 'PATCH', body })).then(ok => { if (ok) setEditing(null) })} />
              : (
                <Card padding="md" className="flex items-start gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand"><DoorOpen aria-hidden="true" className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="m-0 font-display text-lg font-extrabold text-ink">{r.name}</p>
                    <p className="m-0 text-xs text-ink-soft">{r.capacity ? t('pnl.seatsN', { n: r.capacity }) : '—'} · {t('pnl.lessonsN', { n: r.lessons })}</p>
                  </div>
                  <IconBtn label={t('pnl.edit')} onClick={() => setEditing(r.id)}><Pencil /></IconBtn>
                  <IconBtn label={t('pnl.removeRoom')} danger onClick={() => { if (window.confirm(t('pnl.removeRoomConfirm', { name: r.name }))) void run(() => api(`/rooms/${r.id}`, { method: 'DELETE' })) }}><Trash2 /></IconBtn>
                </Card>
              )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function RoomEdit({ room, onCancel, onSave }: { room: Room; onCancel: () => void; onSave: (body: { name: string; capacity: number }) => void }) {
  const t = useT()
  const [f, setF] = useState({ name: room.name, capacity: String(room.capacity || '') })
  return (
    <Card padding="md">
      <form className="grid gap-3" onSubmit={e => { e.preventDefault(); onSave({ name: f.name, capacity: Number(f.capacity) || 0 }) }}>
        <Field label={t('pnl.roomName')} required value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} />
        <Field label={t('pnl.capacity')} type="number" min={0} value={f.capacity} onChange={e => setF(p => ({ ...p, capacity: e.target.value }))} />
        <div className="flex gap-2">
          <Button type="submit" size="sm">{t('pnl.save')}</Button>
          <Button size="sm" variant="ghost" onClick={onCancel}>{t('pnl.cancel')}</Button>
        </div>
      </form>
    </Card>
  )
}

// ───────────────────────────── timetable ─────────────────────────────
const DAYS = [1, 2, 3, 4, 5, 6, 7] as const

export function ScheduleTab({ classes, canEdit, teacher }: { classes: ClassSummary[]; canEdit: boolean; teacher: boolean }) {
  const t = useT()
  const [slots, setSlots] = useState<Slot[] | null>(null)
  const [rooms, setRooms] = useState<Room[]>([])
  const [view, setView] = useState<'day' | 'room'>('day')
  const [onlyMine, setOnlyMine] = useState(teacher)
  const load = () => Promise.all([api<{ slots: Slot[] }>('/schedule'), api<{ rooms: Room[] }>('/rooms')]).then(([s, r]) => { setSlots(s.slots); setRooms(r.rooms) })
  const { error, run } = useRunner(load)
  useEffect(() => { void load() }, [])

  const shown = (slots ?? []).filter(s => !onlyMine || s.mine)
  const capacity = new Map(rooms.map(r => [r.id, r.capacity]))
  const columns: { key: string; label: string; items: Slot[] }[] = view === 'day'
    ? DAYS.map(d => ({ key: `d${d}`, label: t(`pnl.day.${d}`), items: shown.filter(s => s.weekday === d) })).filter(c => c.items.length || c.key !== 'd7')
    : [...rooms.map(r => ({ key: `r${r.id}`, label: r.name, items: shown.filter(s => s.roomId === r.id) })),
      ...(shown.some(s => s.roomId === null) ? [{ key: 'r0', label: t('pnl.noRoom'), items: shown.filter(s => s.roomId === null) }] : [])]

  return (
    <div>
      {canEdit && <NewSlotForm classes={classes} rooms={rooms} onCreate={body => run(() => api('/schedule', { body }))} />}
      <div className="mt-3"><ErrorNote>{error}</ErrorNote></div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Segmented<'day' | 'room'> label={t('pnl.tab.schedule')} value={view} onChange={setView} items={[{ id: 'day', label: t('pnl.byDay') }, { id: 'room', label: t('pnl.byRoom') }]} />
        {teacher && (
          <label className="flex items-center gap-2 text-sm text-ink">
            <input type="checkbox" className="size-4 accent-[var(--color-brand)]" checked={onlyMine} onChange={e => setOnlyMine(e.target.checked)} />{t('pnl.onlyMine')}
          </label>
        )}
      </div>
      {slots && shown.length === 0 && <p className="m-0 mt-6 text-center text-sm text-ink-soft">{t('pnl.noSlots')}</p>}
      {shown.length > 0 && (
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {columns.map(col => (
            <section key={col.key} className="rounded-card border border-line bg-surface p-3">
              <h3 className="m-0 mb-2 text-sm font-extrabold uppercase tracking-[0.08em] text-ink-soft">{col.label}</h3>
              {col.items.length === 0 && <p className="m-0 text-xs text-ink-faint">—</p>}
              <ul className="m-0 grid list-none gap-2 p-0">
                {[...col.items].sort((a, b) => a.weekday - b.weekday || a.start.localeCompare(b.start)).map(s => {
                  const cap = s.roomId ? capacity.get(s.roomId) ?? 0 : 0
                  const over = cap > 0 && s.students > cap
                  return (
                    <li key={s.id} className={cn('rounded-xl px-3 py-2 ring-1', s.mine ? 'bg-brand-soft ring-brand/30' : 'bg-surface-2 ring-line')}>
                      <div className="flex items-start justify-between gap-2">
                        <p className="m-0 font-mono text-sm font-bold text-ink">
                          {view === 'room' && <span className="mr-1 font-sans text-xs font-semibold text-ink-soft">{t(`pnl.day.${s.weekday}`).slice(0, 3)}</span>}
                          {s.start}–{s.end}
                        </p>
                        {canEdit && <IconBtn label={t('pnl.removeSlot')} danger onClick={() => void run(() => api(`/schedule/${s.id}`, { method: 'DELETE' }))}><Trash2 /></IconBtn>}
                      </div>
                      <p className="m-0 text-sm font-extrabold text-ink">{s.className}</p>
                      <p className="m-0 text-xs text-ink-soft">
                        {view === 'day' && <>{s.roomName ?? t('pnl.noRoom')} · </>}{s.teacherName ?? t('pnl.noTeacher')} · <Users aria-hidden="true" className="inline size-3" /> {s.students}
                      </p>
                      {over && <p className="m-0 mt-0.5 text-xs font-semibold text-warn">{s.students}/{cap} — {t('pnl.overCapacity')}</p>}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

function NewSlotForm({ classes, rooms, onCreate }: { classes: ClassSummary[]; rooms: Room[]; onCreate: (body: Record<string, unknown>) => Promise<boolean> }) {
  const t = useT()
  const [f, setF] = useState({ classId: '', roomId: '', weekday: '1', start: '14:00', end: '15:30' })
  return (
    <form
      className="grid gap-3 rounded-card border border-dashed border-line-strong bg-surface/70 p-4 sm:grid-cols-3 lg:grid-cols-[1.3fr_1fr_1fr_0.8fr_0.8fr_auto] lg:items-end"
      onSubmit={e => { e.preventDefault(); void onCreate({ ...f, classId: Number(f.classId), roomId: f.roomId ? Number(f.roomId) : null, weekday: Number(f.weekday) }) }}
    >
      <Select label={t('pnl.group')} value={f.classId} onChange={v => setF(p => ({ ...p, classId: v }))}>
        <option value="" disabled>—</option>
        {classes.map(c => <option key={c.id} value={c.id}>{c.name}{c.teacherName ? ` · ${c.teacherName}` : ''}</option>)}
      </Select>
      <Select label={t('pnl.room')} value={f.roomId} onChange={v => setF(p => ({ ...p, roomId: v }))}>
        <option value="">{t('pnl.noRoom')}</option>
        {rooms.map(r => <option key={r.id} value={r.id}>{r.name}{r.capacity ? ` (${r.capacity})` : ''}</option>)}
      </Select>
      <Select label={t('pnl.day')} value={f.weekday} onChange={v => setF(p => ({ ...p, weekday: v }))}>
        {DAYS.map(d => <option key={d} value={d}>{t(`pnl.day.${d}`)}</option>)}
      </Select>
      <Field label={t('pnl.from')} type="time" required value={f.start} onChange={e => setF(p => ({ ...p, start: e.target.value }))} />
      <Field label={t('pnl.to')} type="time" required value={f.end} onChange={e => setF(p => ({ ...p, end: e.target.value }))} />
      <Button type="submit" icon={<Plus aria-hidden="true" />} disabled={!f.classId}>{t('pnl.add')}</Button>
    </form>
  )
}
