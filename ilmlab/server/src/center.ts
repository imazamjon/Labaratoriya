// Center front office: students (with phones, any group or none), managers (reception), rooms and the
// weekly timetable.
//
// Who may do what:
//   director (org_admin) — everything here
//   manager              — students: list, add, edit, move between groups (+ reset password / delete in app.ts);
//                          sees rooms and the timetable
//   teacher              — sees rooms and the timetable (own groups marked)
import type { Context, Hono } from 'hono'
import type { DatabaseSync } from 'node:sqlite'
import type { OrgRow, Role, UserRow } from './db.ts'

export interface CenterCtx {
  db: DatabaseSync
  requireOrg: (c: Context<any>) => OrgRow | Response
  requireRole: (c: Context<any>, roles: Role[]) => UserRow | Response
  fail: (c: Context<any>, status: 400 | 401 | 403 | 404 | 409, error: string) => Response
  uniqueLogin: (orgId: number, base: string) => string
  loginBase: (name: string) => string
  generatePassword: (length?: number) => string
  hashPassword: (password: string) => string
}

interface RoomRow { id: number; org_id: number; name: string; capacity: number; note: string }
interface SlotRow { id: number; org_id: number; class_id: number; room_id: number | null; weekday: number; start: string; end: string }

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/
const phone = (v: unknown) => String(v ?? '').replace(/[^\d+()\- ]/g, '').trim().slice(0, 24)

export function migrateCenter(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY,
      org_id INTEGER NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      capacity INTEGER NOT NULL DEFAULT 0,
      note TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS slots (
      id INTEGER PRIMARY KEY,
      org_id INTEGER NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
      class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
      room_id INTEGER REFERENCES rooms(id) ON DELETE SET NULL,
      weekday INTEGER NOT NULL CHECK (weekday BETWEEN 1 AND 7),   -- 1 = Monday
      start TEXT NOT NULL,                                        -- "14:00"
      end TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS slots_org ON slots (org_id, weekday);
  `)
}

export function registerCenter(app: Hono<any>, x: CenterCtx) {
  const { db, requireOrg, requireRole, fail } = x

  function who(c: Context<any>, roles: Role[]): [OrgRow, UserRow] | Response {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, roles)
    if (u instanceof Response) return u
    return [org, u]
  }
  const body = async (c: Context<any>) => (await c.req.json().catch(() => ({}))) as Record<string, unknown>
  const classOf = (org: OrgRow, id: unknown) =>
    id === null || id === undefined || id === '' ? null
      : (db.prepare('SELECT id, teacher_id FROM classes WHERE id = ? AND org_id = ?').get(Number(id), org.id) as { id: number; teacher_id: number | null } | undefined) ?? false
  const studentsUsed = (org: OrgRow) => (db.prepare("SELECT COUNT(*) AS n FROM users WHERE org_id = ? AND role = 'student'").get(org.id) as { n: number }).n

  // ───────── students (director, manager) ─────────
  app.get('/api/students', c => {
    const w = who(c, ['org_admin', 'manager'])
    if (w instanceof Response) return w
    const [org] = w
    const rows = db.prepare(`
      SELECT s.id, s.name, s.login, s.phone, s.parent_phone AS parentPhone, s.class_id AS classId, cl.name AS className,
        s.active, s.created_at AS createdAt, s.last_seen_at AS lastSeen
      FROM users s LEFT JOIN classes cl ON cl.id = s.class_id
      WHERE s.org_id = ? AND s.role = 'student' ORDER BY s.name`).all(org.id)
    return c.json({ students: rows, seats: org.seats, used: rows.length })
  })

  app.post('/api/students', async c => {
    const w = who(c, ['org_admin', 'manager'])
    if (w instanceof Response) return w
    const [org] = w
    const b = await body(c)
    const name = String(b.name ?? '').trim().slice(0, 80)
    if (!name) return fail(c, 400, 'name_required')
    const cls = classOf(org, b.classId)
    if (cls === false) return fail(c, 400, 'bad_class')
    const used = studentsUsed(org)
    if (used + 1 > org.seats) return c.json({ error: 'no_seats', seats: org.seats, used }, 409)
    const login = x.uniqueLogin(org.id, x.loginBase(name))
    const password = x.generatePassword(6)
    const res = db.prepare("INSERT INTO users (org_id, role, login, password_hash, name, class_id, phone, parent_phone) VALUES (?, 'student', ?, ?, ?, ?, ?, ?)")
      .run(org.id, login, x.hashPassword(password), name, cls ? cls.id : null, phone(b.phone), phone(b.parentPhone))
    return c.json({ id: Number(res.lastInsertRowid), name, login, password }, 201)
  })

  app.patch('/api/students/:id', async c => {
    const w = who(c, ['org_admin', 'manager'])
    if (w instanceof Response) return w
    const [org] = w
    const s = db.prepare("SELECT * FROM users WHERE id = ? AND org_id = ? AND role = 'student'").get(Number(c.req.param('id')), org.id) as unknown as UserRow | undefined
    if (!s) return fail(c, 404, 'not_found')
    const b = await body(c)
    let classId = s.class_id
    if ('classId' in b) {
      const cls = classOf(org, b.classId)
      if (cls === false) return fail(c, 400, 'bad_class')
      classId = cls ? cls.id : null
    }
    const name = typeof b.name === 'string' && b.name.trim() ? b.name.trim().slice(0, 80) : s.name
    db.prepare('UPDATE users SET name = ?, phone = ?, parent_phone = ?, class_id = ?, active = ? WHERE id = ?').run(
      name,
      'phone' in b ? phone(b.phone) : s.phone,
      'parentPhone' in b ? phone(b.parentPhone) : s.parent_phone,
      classId,
      typeof b.active === 'boolean' ? (b.active ? 1 : 0) : s.active,
      s.id,
    )
    if (b.active === false) db.prepare('DELETE FROM sessions WHERE user_id = ?').run(s.id)
    return c.json({ ok: true })
  })

  // ───────── managers (director) ─────────
  app.get('/api/org/managers', c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const rows = db.prepare("SELECT id, name, login, phone, active, last_seen_at FROM users WHERE org_id = ? AND role = 'manager' ORDER BY name").all(w[0].id)
    return c.json({ managers: rows })
  })

  app.post('/api/org/managers', async c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const [org] = w
    const b = await body(c)
    const name = String(b.name ?? '').trim().slice(0, 80)
    if (!name) return fail(c, 400, 'name_required')
    const login = x.uniqueLogin(org.id, x.loginBase(name))
    const password = x.generatePassword(8)
    db.prepare("INSERT INTO users (org_id, role, login, password_hash, name, phone) VALUES (?, 'manager', ?, ?, ?, ?)").run(org.id, login, x.hashPassword(password), name, phone(b.phone))
    return c.json({ name, login, password }, 201)
  })

  app.patch('/api/org/managers/:id', async c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const [org] = w
    const m = db.prepare("SELECT * FROM users WHERE id = ? AND org_id = ? AND role = 'manager'").get(Number(c.req.param('id')), org.id) as unknown as UserRow | undefined
    if (!m) return fail(c, 404, 'not_found')
    const b = await body(c)
    if (b.resetPassword) {
      const password = x.generatePassword(8)
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(x.hashPassword(password), m.id)
      db.prepare('DELETE FROM sessions WHERE user_id = ?').run(m.id)
      return c.json({ name: m.name, login: m.login, password })
    }
    db.prepare('UPDATE users SET name = ?, phone = ?, active = ? WHERE id = ?').run(
      typeof b.name === 'string' && b.name.trim() ? b.name.trim() : m.name,
      'phone' in b ? phone(b.phone) : m.phone,
      typeof b.active === 'boolean' ? (b.active ? 1 : 0) : m.active,
      m.id,
    )
    if (b.active === false) db.prepare('DELETE FROM sessions WHERE user_id = ?').run(m.id)
    return c.json({ ok: true })
  })

  // ───────── rooms ─────────
  app.get('/api/rooms', c => {
    const w = who(c, ['org_admin', 'manager', 'teacher'])
    if (w instanceof Response) return w
    const rows = db.prepare(`SELECT r.*, (SELECT COUNT(*) FROM slots s WHERE s.room_id = r.id) AS lessons FROM rooms r WHERE r.org_id = ? ORDER BY r.name`).all(w[0].id) as unknown as (RoomRow & { lessons: number })[]
    return c.json({ rooms: rows.map(r => ({ id: r.id, name: r.name, capacity: r.capacity, note: r.note, lessons: r.lessons })) })
  })

  const roomInput = (b: Record<string, unknown>) => ({
    name: String(b.name ?? '').trim().slice(0, 60),
    capacity: Math.max(0, Math.min(1000, Math.round(Number(b.capacity) || 0))),
    note: String(b.note ?? '').trim().slice(0, 200),
  })

  app.post('/api/rooms', async c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const r = roomInput(await body(c))
    if (!r.name) return fail(c, 400, 'name_required')
    const res = db.prepare('INSERT INTO rooms (org_id, name, capacity, note) VALUES (?, ?, ?, ?)').run(w[0].id, r.name, r.capacity, r.note)
    return c.json({ id: Number(res.lastInsertRowid), ...r }, 201)
  })

  app.patch('/api/rooms/:id', async c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const r = roomInput(await body(c))
    if (!r.name) return fail(c, 400, 'name_required')
    const res = db.prepare('UPDATE rooms SET name = ?, capacity = ?, note = ? WHERE id = ? AND org_id = ?').run(r.name, r.capacity, r.note, Number(c.req.param('id')), w[0].id)
    return res.changes ? c.json({ ok: true }) : fail(c, 404, 'not_found')
  })

  app.delete('/api/rooms/:id', c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    db.prepare('DELETE FROM rooms WHERE id = ? AND org_id = ?').run(Number(c.req.param('id')), w[0].id)
    return c.json({ ok: true })
  })

  // ───────── timetable ─────────
  app.get('/api/schedule', c => {
    const w = who(c, ['org_admin', 'manager', 'teacher'])
    if (w instanceof Response) return w
    const [org, u] = w
    const rows = db.prepare(`
      SELECT s.id, s.weekday, s.start, s.end, s.class_id AS classId, cl.name AS className,
        s.room_id AS roomId, r.name AS roomName, cl.teacher_id AS teacherId, t.name AS teacherName,
        (SELECT COUNT(*) FROM users st WHERE st.class_id = cl.id AND st.role = 'student' AND st.active = 1) AS students
      FROM slots s JOIN classes cl ON cl.id = s.class_id
      LEFT JOIN rooms r ON r.id = s.room_id LEFT JOIN users t ON t.id = cl.teacher_id
      WHERE s.org_id = ? ORDER BY s.weekday, s.start`).all(org.id) as { teacherId: number | null }[]
    return c.json({ slots: rows.map(r => ({ ...r, mine: u.role === 'teacher' && r.teacherId === u.id })) })
  })

  /** Another lesson at an overlapping time in the same room or with the same teacher. */
  function clash(org: OrgRow, s: Omit<SlotRow, 'id' | 'org_id'>, teacherId: number | null, exceptId = 0) {
    return db.prepare(`
      SELECT s.id, s.start, s.end, cl.name AS className, r.name AS roomName, t.name AS teacherName,
        CASE WHEN s.room_id IS NOT NULL AND s.room_id = ? THEN 'room_busy' ELSE 'teacher_busy' END AS kind
      FROM slots s JOIN classes cl ON cl.id = s.class_id
      LEFT JOIN rooms r ON r.id = s.room_id LEFT JOIN users t ON t.id = cl.teacher_id
      WHERE s.org_id = ? AND s.id != ? AND s.weekday = ? AND s.start < ? AND ? < s.end
        AND ((s.room_id IS NOT NULL AND s.room_id = ?) OR (cl.teacher_id IS NOT NULL AND cl.teacher_id = ?) OR s.class_id = ?)
      LIMIT 1`).get(s.room_id, org.id, exceptId, s.weekday, s.end, s.start, s.room_id, teacherId, s.class_id) as
      { className: string; roomName: string | null; teacherName: string | null; kind: string } | undefined
  }

  async function slotInput(c: Context<any>, org: OrgRow) {
    const b = await body(c)
    const cls = classOf(org, b.classId)
    if (!cls) return fail(c, 400, 'bad_class')
    let roomId: number | null = null
    if (b.roomId) {
      const r = db.prepare('SELECT id FROM rooms WHERE id = ? AND org_id = ?').get(Number(b.roomId), org.id) as { id: number } | undefined
      if (!r) return fail(c, 400, 'bad_room')
      roomId = r.id
    }
    const weekday = Math.round(Number(b.weekday))
    const start = String(b.start ?? '')
    const end = String(b.end ?? '')
    if (!(weekday >= 1 && weekday <= 7) || !TIME.test(start) || !TIME.test(end) || end <= start) return fail(c, 400, 'bad_time')
    return { slot: { class_id: cls.id, room_id: roomId, weekday, start, end }, teacherId: cls.teacher_id }
  }

  app.post('/api/schedule', async c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const [org] = w
    const r = await slotInput(c, org)
    if (r instanceof Response) return r
    const busy = clash(org, r.slot, r.teacherId)
    if (busy) return c.json({ error: busy.kind, ...busy }, 409)
    const res = db.prepare('INSERT INTO slots (org_id, class_id, room_id, weekday, start, end) VALUES (?, ?, ?, ?, ?, ?)')
      .run(org.id, r.slot.class_id, r.slot.room_id, r.slot.weekday, r.slot.start, r.slot.end)
    return c.json({ id: Number(res.lastInsertRowid) }, 201)
  })

  app.patch('/api/schedule/:id', async c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    const [org] = w
    const id = Number(c.req.param('id'))
    if (!db.prepare('SELECT id FROM slots WHERE id = ? AND org_id = ?').get(id, org.id)) return fail(c, 404, 'not_found')
    const r = await slotInput(c, org)
    if (r instanceof Response) return r
    const busy = clash(org, r.slot, r.teacherId, id)
    if (busy) return c.json({ error: busy.kind, ...busy }, 409)
    db.prepare('UPDATE slots SET class_id = ?, room_id = ?, weekday = ?, start = ?, end = ? WHERE id = ?').run(r.slot.class_id, r.slot.room_id, r.slot.weekday, r.slot.start, r.slot.end, id)
    return c.json({ ok: true })
  })

  app.delete('/api/schedule/:id', c => {
    const w = who(c, ['org_admin'])
    if (w instanceof Response) return w
    db.prepare('DELETE FROM slots WHERE id = ? AND org_id = ?').run(Number(c.req.param('id')), w[0].id)
    return c.json({ ok: true })
  })
}
