// IlmLab API. The Host header decides who the request is for:
//   admin.<BASE>   → super admin panel (adds centers)
//   <slug>.<BASE>  → one center (director, teachers, students)
//   <BASE> / other → public site (no accounts)
import { Hono, type Context } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import type { DatabaseSync } from 'node:sqlite'
import { PLANS, addMonths, isBilling, isPlan, isValidSlug, orgStatus, today, type ClassRow, type OrgRow, type PaymentRow, type ProgressRow, type Role, type UserRow } from './db.ts'
import { migrateCenter, registerCenter } from './center.ts'
import { migrateExams, registerExams } from './exams.ts'
import { generatePassword, hashPassword, loginBase, newToken, tokenHash, verifyPassword } from './security.ts'

export interface AppConfig {
  db: DatabaseSync
  /** e.g. "ilmlab.uz" in production, "localhost" in development. */
  baseDomain: string
  /** Scheme + optional port used to build center URLs, e.g. "https://" or "http://" + ":5173". */
  publicScheme: string
  publicPort: string
  secureCookies: boolean
}

type Tenant =
  | { kind: 'main' }
  | { kind: 'admin' }
  | { kind: 'org'; org: OrgRow }
  | { kind: 'unknown'; slug: string }

type Env = { Variables: { tenant: Tenant; user: UserRow | null; sessionHash: string | null } }

const COOKIE = 'ilm_session'
const SESSION_DAYS = 30
const MAX_BATCH = 60

function now() {
  return new Date().toISOString().replace('T', ' ').slice(0, 19)
}

export function createApp(cfg: AppConfig) {
  const { db } = cfg
  const app = new Hono<Env>()
  migrateExams(db)
  migrateCenter(db)

  const q = {
    orgBySlug: db.prepare('SELECT * FROM orgs WHERE slug = ?'),
    orgById: db.prepare('SELECT * FROM orgs WHERE id = ?'),
    session: db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?'),
    userByLogin: db.prepare('SELECT * FROM users WHERE IFNULL(org_id, 0) = ? AND login = ?'),
    userById: db.prepare('SELECT * FROM users WHERE id = ?'),
    loginTaken: db.prepare('SELECT 1 FROM users WHERE IFNULL(org_id, 0) = ? AND login = ?'),
    seen: db.prepare('UPDATE users SET last_seen_at = ? WHERE id = ?'),
    studentsInOrg: db.prepare("SELECT COUNT(*) AS n FROM users WHERE org_id = ? AND role = 'student' AND active = 1"),
  }

  const orgUrl = (slug: string) => `${cfg.publicScheme}${slug}.${cfg.baseDomain}${cfg.publicPort}`

  function resolveTenant(hostHeader: string | undefined): Tenant {
    const host = (hostHeader ?? '').toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
    const base = cfg.baseDomain
    if (host === `admin.${base}`) return { kind: 'admin' }
    if (host.endsWith(`.${base}`)) {
      const slug = host.slice(0, -(base.length + 1))
      if (slug === 'www') return { kind: 'main' }
      const org = q.orgBySlug.get(slug) as unknown as OrgRow | undefined
      return org ? { kind: 'org', org } : { kind: 'unknown', slug }
    }
    return { kind: 'main' }
  }

  /** A unique login inside the center: "ali", "ali2", "ali3"… */
  function uniqueLogin(orgId: number, base: string): string {
    let login = base
    for (let n = 2; q.loginTaken.get(orgId, login); n++) login = `${base}${n}`
    return login
  }

  // ── tenant + session on every request ──
  app.use('/api/*', async (c, next) => {
    const tenant = resolveTenant(c.req.header('host'))
    c.set('tenant', tenant)
    let user: UserRow | null = null
    let sessionHash: string | null = null
    const token = getCookie(c, COOKIE)
    if (token) {
      const row = q.session.get(tokenHash(token), now()) as unknown as UserRow | undefined
      // a session only counts on the host it belongs to
      const fits = row && row.active && (
        (tenant.kind === 'admin' && row.role === 'super') ||
        (tenant.kind === 'org' && row.org_id === tenant.org.id && row.role !== 'super')
      )
      if (row && fits) {
        user = row
        sessionHash = tokenHash(token)
        q.seen.run(now(), row.id)
      }
    }
    c.set('user', user)
    c.set('sessionHash', sessionHash)
    await next()
  })

  const fail = (c: Context<Env>, status: 400 | 401 | 403 | 404 | 409, error: string) => c.json({ error }, status)

  /** Center routes need a working center; returns the org or a response to send. */
  function requireOrg(c: Context<Env>): OrgRow | Response {
    const t = c.get('tenant')
    if (t.kind !== 'org') return fail(c, 404, 'not_a_center')
    const status = orgStatus(t.org)
    if (status !== 'ok') return fail(c, 403, `center_${status}`)
    return t.org
  }

  function requireRole(c: Context<Env>, roles: Role[]): UserRow | Response {
    const u = c.get('user')
    if (!u) return fail(c, 401, 'login_required')
    if (!roles.includes(u.role)) return fail(c, 403, 'forbidden')
    return u
  }

  const publicUser = (u: UserRow) => ({ id: u.id, name: u.name, login: u.login, role: u.role, classId: u.class_id })
  const publicOrg = (o: OrgRow) => ({
    id: o.id, slug: o.slug, name: o.name, color: o.color, seats: o.seats, expiresAt: o.expires_at,
    active: !!o.active, status: orgStatus(o), subjects: JSON.parse(o.subjects) as string[],
    plan: o.plan, features: PLANS[o.plan] ?? PLANS.standard,
  })

  /** Money side of a center for the super admin. */
  function billingInfo(o: OrgRow) {
    const last = db.prepare('SELECT amount, paid_at FROM payments WHERE org_id = ? ORDER BY paid_at DESC, id DESC LIMIT 1').get(o.id) as { amount: number; paid_at: string } | undefined
    const total = (db.prepare('SELECT COALESCE(SUM(amount), 0) AS s FROM payments WHERE org_id = ?').get(o.id) as { s: number }).s
    let due: 'lifetime' | 'unpaid' | 'ok' | 'soon' | 'overdue'
    if (!last) due = o.expires_at && o.expires_at < today() ? 'overdue' : 'unpaid'
    else if (o.billing === 'onetime') due = 'lifetime'
    else if (!o.expires_at) due = 'ok'
    else if (o.expires_at < today()) due = 'overdue'
    else due = (Date.parse(o.expires_at) - Date.parse(today())) / 864e5 <= 7 ? 'soon' : 'ok'
    return { billing: o.billing, price: o.price, lastPaymentAt: last?.paid_at ?? null, lastPaymentAmount: last?.amount ?? null, totalPaid: total, due }
  }

  // ───────────────────────────── public ─────────────────────────────
  app.get('/api/tenant', c => {
    const t = c.get('tenant')
    if (t.kind === 'org') return c.json({ kind: 'org', org: publicOrg(t.org) })
    if (t.kind === 'unknown') return c.json({ kind: 'unknown', slug: t.slug })
    return c.json({ kind: t.kind })
  })

  /** Caddy on-demand TLS asks here before issuing a certificate for a new subdomain. */
  app.get('/api/tls-check', c => {
    const domain = (c.req.query('domain') ?? '').toLowerCase()
    const t = resolveTenant(domain)
    const ok = domain === cfg.baseDomain || domain === `www.${cfg.baseDomain}` || t.kind === 'admin' || t.kind === 'org'
    return c.text(ok ? 'ok' : 'no', ok ? 200 : 404)
  })

  // ───────────────────────────── auth ─────────────────────────────
  app.post('/api/auth/login', async c => {
    const t = c.get('tenant')
    const body = await c.req.json().catch(() => ({})) as { login?: string; password?: string }
    const login = String(body.login ?? '').trim().toLowerCase()
    const password = String(body.password ?? '')
    if (!login || !password) return fail(c, 400, 'missing_fields')

    let user: UserRow | undefined
    if (t.kind === 'admin') {
      user = q.userByLogin.get(0, login) as unknown as UserRow | undefined
      if (user && user.role !== 'super') user = undefined
    } else if (t.kind === 'org') {
      const status = orgStatus(t.org)
      if (status !== 'ok') return fail(c, 403, `center_${status}`)
      user = q.userByLogin.get(t.org.id, login) as unknown as UserRow | undefined
    } else {
      return fail(c, 404, 'not_a_center')
    }
    if (!user || !user.active || !verifyPassword(password, user.password_hash)) return fail(c, 401, 'bad_credentials')

    const token = newToken()
    const expires = new Date(Date.now() + SESSION_DAYS * 864e5).toISOString().replace('T', ' ').slice(0, 19)
    db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(tokenHash(token), user.id, expires)
    db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now())
    setCookie(c, COOKIE, token, { httpOnly: true, sameSite: 'Lax', secure: cfg.secureCookies, path: '/', maxAge: SESSION_DAYS * 86400 })
    return c.json({ user: publicUser(user) })
  })

  app.post('/api/auth/logout', c => {
    const token = getCookie(c, COOKIE)
    if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash(token))
    deleteCookie(c, COOKIE, { path: '/' })
    return c.json({ ok: true })
  })

  app.get('/api/auth/me', c => {
    const u = c.get('user')
    return c.json({ user: u ? publicUser(u) : null })
  })

  app.post('/api/auth/password', async c => {
    const u = requireRole(c, ['super', 'org_admin', 'manager', 'teacher'])
    if (u instanceof Response) return u
    const body = await c.req.json().catch(() => ({})) as { current?: string; next?: string }
    if (!verifyPassword(String(body.current ?? ''), u.password_hash)) return fail(c, 401, 'bad_credentials')
    const next = String(body.next ?? '')
    if (next.length < 8) return fail(c, 400, 'password_too_short')
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(next), u.id)
    return c.json({ ok: true })
  })

  // ───────────────────────────── super admin ─────────────────────────────
  function requireSuper(c: Context<Env>): UserRow | Response {
    if (c.get('tenant').kind !== 'admin') return fail(c, 404, 'not_admin_host')
    return requireRole(c, ['super'])
  }

  app.get('/api/admin/orgs', c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    const orgs = db.prepare(`
      SELECT o.*,
        (SELECT COUNT(*) FROM users WHERE org_id = o.id AND role = 'student' AND active = 1) AS students,
        (SELECT COUNT(*) FROM users WHERE org_id = o.id AND role = 'teacher' AND active = 1) AS teachers,
        (SELECT COUNT(*) FROM classes WHERE org_id = o.id) AS classes,
        (SELECT MAX(last_seen_at) FROM users WHERE org_id = o.id) AS last_seen,
        (SELECT login FROM users WHERE org_id = o.id AND role = 'org_admin' ORDER BY id LIMIT 1) AS admin_login
      FROM orgs o ORDER BY o.created_at DESC, o.id DESC
    `).all() as unknown as (OrgRow & { students: number; teachers: number; classes: number; last_seen: string | null; admin_login: string | null })[]
    const month = today().slice(0, 7)
    const sum = (sql: string, ...args: string[]) => (db.prepare(sql).get(...args) as { s: number }).s
    return c.json({
      baseDomain: cfg.baseDomain,
      plans: PLANS,
      revenue: {
        month: sum("SELECT COALESCE(SUM(amount), 0) AS s FROM payments WHERE substr(paid_at, 1, 7) = ?", month),
        year: sum("SELECT COALESCE(SUM(amount), 0) AS s FROM payments WHERE substr(paid_at, 1, 4) = ?", month.slice(0, 4)),
        total: sum('SELECT COALESCE(SUM(amount), 0) AS s FROM payments'),
      },
      orgs: orgs.map(o => ({
        ...publicOrg(o), url: orgUrl(o.slug), contactName: o.contact_name, contactPhone: o.contact_phone, note: o.note,
        createdAt: o.created_at, students: o.students, teachers: o.teachers, classes: o.classes, lastSeen: o.last_seen,
        adminLogin: o.admin_login, ...billingInfo(o),
      })),
    })
  })

  app.post('/api/admin/orgs', async c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    const b = await c.req.json().catch(() => ({})) as Record<string, unknown>
    const name = String(b.name ?? '').trim()
    const slug = String(b.slug ?? '').trim().toLowerCase()
    const seats = Math.max(1, Math.min(100000, Number(b.seats) || 50))
    const expiresAt = typeof b.expiresAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.expiresAt) ? b.expiresAt : null
    const color = typeof b.color === 'string' && /^#[0-9a-f]{6}$/i.test(b.color) ? b.color : '#1d4e89'
    const adminName = String(b.adminName ?? '').trim() || 'Direktor'
    const plan = isPlan(b.plan) ? b.plan : 'standard'
    const billing = isBilling(b.billing) ? b.billing : 'monthly'
    const price = Math.max(0, Math.round(Number(b.price) || 0))
    if (!name) return fail(c, 400, 'name_required')
    if (!isValidSlug(slug)) return fail(c, 400, 'bad_slug')
    if (q.orgBySlug.get(slug)) return fail(c, 409, 'slug_taken')

    const password = generatePassword(8)
    db.exec('BEGIN')
    try {
      const res = db.prepare(`INSERT INTO orgs (slug, name, color, seats, expires_at, contact_name, contact_phone, note, plan, billing, price)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
        slug, name, color, seats, billing === 'onetime' ? null : expiresAt, String(b.contactName ?? ''), String(b.contactPhone ?? ''), String(b.note ?? ''),
        plan, billing, price,
      )
      const orgId = Number(res.lastInsertRowid)
      db.prepare("INSERT INTO users (org_id, role, login, password_hash, name) VALUES (?, 'org_admin', 'direktor', ?, ?)")
        .run(orgId, hashPassword(password), adminName)
      db.exec('COMMIT')
      const org = q.orgById.get(orgId) as unknown as OrgRow
      return c.json({ org: { ...publicOrg(org), url: orgUrl(slug) }, admin: { login: 'direktor', password } }, 201)
    } catch (e) {
      db.exec('ROLLBACK')
      throw e
    }
  })

  app.patch('/api/admin/orgs/:id', async c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    const org = q.orgById.get(Number(c.req.param('id'))) as unknown as OrgRow | undefined
    if (!org) return fail(c, 404, 'not_found')
    const b = await c.req.json().catch(() => ({})) as Record<string, unknown>
    const next = {
      name: typeof b.name === 'string' && b.name.trim() ? b.name.trim() : org.name,
      seats: b.seats !== undefined ? Math.max(1, Math.min(100000, Number(b.seats) || org.seats)) : org.seats,
      expires_at: b.expiresAt === null ? null : typeof b.expiresAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.expiresAt) ? b.expiresAt : org.expires_at,
      active: typeof b.active === 'boolean' ? (b.active ? 1 : 0) : org.active,
      color: typeof b.color === 'string' && /^#[0-9a-f]{6}$/i.test(b.color) ? b.color : org.color,
      contact_name: typeof b.contactName === 'string' ? b.contactName : org.contact_name,
      contact_phone: typeof b.contactPhone === 'string' ? b.contactPhone : org.contact_phone,
      note: typeof b.note === 'string' ? b.note : org.note,
      plan: isPlan(b.plan) ? b.plan : org.plan,
      billing: isBilling(b.billing) ? b.billing : org.billing,
      price: b.price !== undefined ? Math.max(0, Math.round(Number(b.price) || 0)) : org.price,
    }
    db.prepare(`UPDATE orgs SET name = ?, seats = ?, expires_at = ?, active = ?, color = ?, contact_name = ?, contact_phone = ?, note = ?,
      plan = ?, billing = ?, price = ? WHERE id = ?`)
      .run(next.name, next.seats, next.expires_at, next.active, next.color, next.contact_name, next.contact_phone, next.note,
        next.plan, next.billing, next.price, org.id)
    if (!next.active) db.prepare('DELETE FROM sessions WHERE user_id IN (SELECT id FROM users WHERE org_id = ?)').run(org.id)
    return c.json({ org: publicOrg(q.orgById.get(org.id) as unknown as OrgRow) })
  })

  // ── payments: each one is recorded; on monthly / yearly billing it extends the license ──
  const paymentJson = (p: PaymentRow) => ({
    id: p.id, amount: p.amount, paidAt: p.paid_at, method: p.method, months: p.months,
    periodFrom: p.period_from, periodTo: p.period_to, note: p.note,
  })

  app.get('/api/admin/orgs/:id/payments', c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    const rows = db.prepare('SELECT * FROM payments WHERE org_id = ? ORDER BY paid_at DESC, id DESC').all(Number(c.req.param('id'))) as unknown as PaymentRow[]
    return c.json({ payments: rows.map(paymentJson) })
  })

  app.post('/api/admin/orgs/:id/payments', async c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    const org = q.orgById.get(Number(c.req.param('id'))) as unknown as OrgRow | undefined
    if (!org) return fail(c, 404, 'not_found')
    const b = await c.req.json().catch(() => ({})) as Record<string, unknown>
    const amount = Math.round(Number(b.amount))
    if (!Number.isFinite(amount) || amount <= 0) return fail(c, 400, 'bad_amount')
    const paidAt = typeof b.paidAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(b.paidAt) ? b.paidAt : today()
    const method = ['cash', 'card', 'bank', 'click', 'payme'].includes(String(b.method)) ? String(b.method) : 'cash'
    const extend = b.extend !== false

    let months = 0
    let from: string | null = null
    let to: string | null = null
    let expires = org.expires_at
    if (org.billing === 'onetime') {
      if (extend) expires = null // paid for good
    } else if (extend) {
      months = org.billing === 'yearly' ? 12 * Math.max(1, Math.min(10, Number(b.periods) || 1)) : Math.max(1, Math.min(36, Number(b.periods) || 1))
      // a new period starts where the paid one ends, or today if it already ran out
      from = org.expires_at && org.expires_at >= today() ? org.expires_at : today()
      to = addMonths(from, months)
      expires = to
    }
    db.exec('BEGIN')
    try {
      db.prepare('INSERT INTO payments (org_id, amount, paid_at, method, months, period_from, period_to, note) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(org.id, amount, paidAt, method, months, from, to, String(b.note ?? '').slice(0, 300))
      db.prepare('UPDATE orgs SET expires_at = ? WHERE id = ?').run(expires, org.id)
      db.exec('COMMIT')
    } catch (e) {
      db.exec('ROLLBACK')
      throw e
    }
    return c.json({ ok: true, expiresAt: expires }, 201)
  })

  /** Remove a payment entered by mistake. The license date is not rolled back: fix it in the center's settings. */
  app.delete('/api/admin/payments/:id', c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    db.prepare('DELETE FROM payments WHERE id = ?').run(Number(c.req.param('id')))
    return c.json({ ok: true })
  })

  app.post('/api/admin/orgs/:id/reset-admin', c => {
    const u = requireSuper(c)
    if (u instanceof Response) return u
    const admin = db.prepare("SELECT * FROM users WHERE org_id = ? AND role = 'org_admin' ORDER BY id LIMIT 1").get(Number(c.req.param('id'))) as unknown as UserRow | undefined
    if (!admin) return fail(c, 404, 'not_found')
    const password = generatePassword(8)
    db.prepare('UPDATE users SET password_hash = ?, active = 1 WHERE id = ?').run(hashPassword(password), admin.id)
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(admin.id)
    return c.json({ login: admin.login, password })
  })

  // ───────────────────────────── center: director ─────────────────────────────
  app.get('/api/org/overview', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'manager', 'teacher'])
    if (u instanceof Response) return u
    const used = (q.studentsInOrg.get(org.id) as { n: number }).n
    const teachers = u.role === 'org_admin'
      ? db.prepare(`SELECT u.id, u.name, u.login, u.phone, u.active, u.last_seen_at,
          (SELECT COUNT(*) FROM classes WHERE teacher_id = u.id) AS classes
          FROM users u WHERE u.org_id = ? AND u.role = 'teacher' ORDER BY u.name`).all(org.id)
      : []
    return c.json({ org: publicOrg(org), seatsUsed: used, teachers })
  })

  app.post('/api/org/teachers', async c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin'])
    if (u instanceof Response) return u
    const b = await c.req.json().catch(() => ({})) as { name?: string; phone?: string }
    const name = String(b.name ?? '').trim()
    if (!name) return fail(c, 400, 'name_required')
    const login = uniqueLogin(org.id, loginBase(name))
    const password = generatePassword(8)
    db.prepare("INSERT INTO users (org_id, role, login, password_hash, name, phone) VALUES (?, 'teacher', ?, ?, ?, ?)")
      .run(org.id, login, hashPassword(password), name, String(b.phone ?? '').replace(/[^\d+()\- ]/g, '').trim().slice(0, 24))
    return c.json({ name, login, password }, 201)
  })

  app.patch('/api/org/teachers/:id', async c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin'])
    if (u instanceof Response) return u
    const teacher = q.userById.get(Number(c.req.param('id'))) as unknown as UserRow | undefined
    if (!teacher || teacher.org_id !== org.id || teacher.role !== 'teacher') return fail(c, 404, 'not_found')
    const b = await c.req.json().catch(() => ({})) as { name?: string; active?: boolean }
    db.prepare('UPDATE users SET name = ?, active = ? WHERE id = ?').run(
      typeof b.name === 'string' && b.name.trim() ? b.name.trim() : teacher.name,
      typeof b.active === 'boolean' ? (b.active ? 1 : 0) : teacher.active,
      teacher.id,
    )
    if (b.active === false) db.prepare('DELETE FROM sessions WHERE user_id = ?').run(teacher.id)
    return c.json({ ok: true })
  })

  // ───────────────────────────── center: classes (teacher / director) ─────────────────────────────
  function loadClass(c: Context<Env>, org: OrgRow, u: UserRow): ClassRow | Response {
    const cls = db.prepare('SELECT * FROM classes WHERE id = ? AND org_id = ?').get(Number(c.req.param('id')), org.id) as unknown as ClassRow | undefined
    if (!cls) return fail(c, 404, 'not_found')
    if (u.role === 'teacher' && cls.teacher_id !== u.id) return fail(c, 403, 'forbidden')
    return cls
  }

  app.get('/api/classes', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'manager', 'teacher'])
    if (u instanceof Response) return u
    const rows = db.prepare(`
      SELECT cl.id, cl.name, cl.teacher_id AS teacherId, t.name AS teacherName, cl.created_at AS createdAt,
        (SELECT COUNT(*) FROM users s WHERE s.class_id = cl.id AND s.role = 'student' AND s.active = 1) AS students,
        (SELECT COUNT(*) FROM progress p JOIN users s ON s.id = p.user_id WHERE s.class_id = cl.id AND p.done = 1) AS done,
        (SELECT MAX(s.last_seen_at) FROM users s WHERE s.class_id = cl.id) AS lastSeen
      FROM classes cl LEFT JOIN users t ON t.id = cl.teacher_id
      WHERE cl.org_id = ? ${u.role === 'teacher' ? 'AND cl.teacher_id = ?' : ''}
      ORDER BY cl.name`).all(...(u.role === 'teacher' ? [org.id, u.id] : [org.id]))
    return c.json({ classes: rows })
  })

  app.post('/api/classes', async c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'teacher'])
    if (u instanceof Response) return u
    const b = await c.req.json().catch(() => ({})) as { name?: string; teacherId?: number }
    const name = String(b.name ?? '').trim()
    if (!name) return fail(c, 400, 'name_required')
    let teacherId: number | null = u.role === 'teacher' ? u.id : null
    if (u.role === 'org_admin' && b.teacherId) {
      const t = q.userById.get(Number(b.teacherId)) as unknown as UserRow | undefined
      if (!t || t.org_id !== org.id || t.role !== 'teacher') return fail(c, 400, 'bad_teacher')
      teacherId = t.id
    }
    const res = db.prepare('INSERT INTO classes (org_id, teacher_id, name) VALUES (?, ?, ?)').run(org.id, teacherId, name)
    return c.json({ id: Number(res.lastInsertRowid), name }, 201)
  })

  app.patch('/api/classes/:id', async c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'teacher'])
    if (u instanceof Response) return u
    const cls = loadClass(c, org, u)
    if (cls instanceof Response) return cls
    const b = await c.req.json().catch(() => ({})) as { name?: string; teacherId?: number | null }
    let teacherId = cls.teacher_id
    if (u.role === 'org_admin' && b.teacherId !== undefined) {
      if (b.teacherId === null) teacherId = null
      else {
        const t = q.userById.get(Number(b.teacherId)) as unknown as UserRow | undefined
        if (!t || t.org_id !== org.id || t.role !== 'teacher') return fail(c, 400, 'bad_teacher')
        teacherId = t.id
      }
    }
    db.prepare('UPDATE classes SET name = ?, teacher_id = ? WHERE id = ?').run(typeof b.name === 'string' && b.name.trim() ? b.name.trim() : cls.name, teacherId, cls.id)
    return c.json({ ok: true })
  })

  app.delete('/api/classes/:id', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'teacher'])
    if (u instanceof Response) return u
    const cls = loadClass(c, org, u)
    if (cls instanceof Response) return cls
    db.prepare("DELETE FROM users WHERE class_id = ? AND role = 'student'").run(cls.id)
    db.prepare('DELETE FROM classes WHERE id = ?').run(cls.id)
    return c.json({ ok: true })
  })

  app.get('/api/classes/:id', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'teacher'])
    if (u instanceof Response) return u
    const cls = loadClass(c, org, u)
    if (cls instanceof Response) return cls
    const students = db.prepare("SELECT * FROM users WHERE class_id = ? AND role = 'student' ORDER BY name").all(cls.id) as unknown as UserRow[]
    const progress = db.prepare(`SELECT p.* FROM progress p JOIN users s ON s.id = p.user_id WHERE s.class_id = ?`).all(cls.id) as unknown as ProgressRow[]
    const byUser = new Map<number, Record<string, unknown>>()
    for (const p of progress) {
      const m = byUser.get(p.user_id) ?? {}
      m[p.key] = { done: !!p.done, stepIndex: p.step_index, total: p.total, quizRight: p.quiz_right, quizTotal: p.quiz_total, updatedAt: p.updated_at }
      byUser.set(p.user_id, m)
    }
    const teacher = cls.teacher_id ? (q.userById.get(cls.teacher_id) as unknown as UserRow | undefined) : undefined
    return c.json({
      class: { id: cls.id, name: cls.name, teacherId: cls.teacher_id, teacherName: teacher?.name ?? null },
      students: students.map(s => ({ id: s.id, name: s.name, login: s.login, active: !!s.active, lastSeen: s.last_seen_at, progress: byUser.get(s.id) ?? {} })),
    })
  })

  app.post('/api/classes/:id/students', async c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'teacher'])
    if (u instanceof Response) return u
    const cls = loadClass(c, org, u)
    if (cls instanceof Response) return cls
    const b = await c.req.json().catch(() => ({})) as { names?: unknown }
    const names = (Array.isArray(b.names) ? b.names : []).map(n => String(n).trim()).filter(Boolean).slice(0, MAX_BATCH)
    if (!names.length) return fail(c, 400, 'names_required')
    const used = (q.studentsInOrg.get(org.id) as { n: number }).n
    if (used + names.length > org.seats) return c.json({ error: 'no_seats', seats: org.seats, used }, 409)

    const created: { id: number; name: string; login: string; password: string }[] = []
    db.exec('BEGIN')
    try {
      for (const name of names) {
        const login = uniqueLogin(org.id, loginBase(name))
        const password = generatePassword(6)
        const res = db.prepare("INSERT INTO users (org_id, role, login, password_hash, name, class_id) VALUES (?, 'student', ?, ?, ?, ?)")
          .run(org.id, login, hashPassword(password), name, cls.id)
        created.push({ id: Number(res.lastInsertRowid), name, login, password })
      }
      db.exec('COMMIT')
    } catch (e) {
      db.exec('ROLLBACK')
      throw e
    }
    return c.json({ created }, 201)
  })

  /** Student or teacher of this center, managed by the caller (director: anyone; teacher: own class students). */
  function loadManagedUser(c: Context<Env>, org: OrgRow, u: UserRow): UserRow | Response {
    const target = q.userById.get(Number(c.req.param('id'))) as unknown as UserRow | undefined
    if (!target || target.org_id !== org.id) return fail(c, 404, 'not_found')
    if (target.role === 'student') {
      if (u.role === 'teacher') {
        const cls = target.class_id ? db.prepare('SELECT teacher_id FROM classes WHERE id = ?').get(target.class_id) as { teacher_id: number | null } | undefined : undefined
        if (!cls || cls.teacher_id !== u.id) return fail(c, 403, 'forbidden')
      }
      return target
    }
    if (target.role === 'teacher' && u.role === 'org_admin') return target
    return fail(c, 403, 'forbidden')
  }

  app.post('/api/users/:id/reset-password', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'manager', 'teacher'])
    if (u instanceof Response) return u
    const target = loadManagedUser(c, org, u)
    if (target instanceof Response) return target
    const password = generatePassword(target.role === 'student' ? 6 : 8)
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(password), target.id)
    db.prepare('DELETE FROM sessions WHERE user_id = ?').run(target.id)
    return c.json({ name: target.name, login: target.login, password })
  })

  app.delete('/api/users/:id', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'manager', 'teacher'])
    if (u instanceof Response) return u
    const target = loadManagedUser(c, org, u)
    if (target instanceof Response) return target
    if (target.role !== 'student') return fail(c, 400, 'deactivate_teachers_instead')
    db.prepare('DELETE FROM users WHERE id = ?').run(target.id)
    return c.json({ ok: true })
  })

  // ───────────────────────────── center: student progress ─────────────────────────────
  app.get('/api/progress', c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['student'])
    if (u instanceof Response) return u
    const rows = db.prepare('SELECT * FROM progress WHERE user_id = ?').all(u.id) as unknown as ProgressRow[]
    const map: Record<string, unknown> = {}
    for (const p of rows) {
      map[p.key] = { done: !!p.done, stepIndex: p.step_index, total: p.total, quizRight: p.quiz_right, quizTotal: p.quiz_total, updatedAt: Date.parse(`${p.updated_at}Z`) }
    }
    return c.json({ progress: map })
  })

  app.put('/api/progress', async c => {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['student'])
    if (u instanceof Response) return u
    const b = await c.req.json().catch(() => ({})) as { items?: Record<string, Record<string, unknown>> }
    const items = Object.entries(b.items ?? {}).slice(0, 100)
    // Keep the best result: a restarted lesson never lowers what was saved.
    const upsert = db.prepare(`
      INSERT INTO progress (user_id, key, done, step_index, total, quiz_right, quiz_total, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT (user_id, key) DO UPDATE SET
        done = MAX(done, excluded.done),
        step_index = MAX(step_index, excluded.step_index),
        total = CASE WHEN excluded.total > 0 THEN excluded.total ELSE total END,
        quiz_right = CASE WHEN excluded.quiz_right IS NULL THEN quiz_right
                          WHEN quiz_right IS NULL OR excluded.quiz_right > quiz_right THEN excluded.quiz_right ELSE quiz_right END,
        quiz_total = COALESCE(excluded.quiz_total, quiz_total),
        updated_at = excluded.updated_at`)
    for (const [key, v] of items) {
      if (!/^[a-z0-9:_-]{1,80}$/i.test(key)) continue
      const int = (x: unknown) => (Number.isFinite(Number(x)) ? Math.max(0, Math.min(1000, Math.round(Number(x)))) : 0)
      const opt = (x: unknown) => (x === undefined || x === null ? null : int(x))
      upsert.run(u.id, key, v.done ? 1 : 0, int(v.stepIndex), int(v.total), opt(v.quizRight), opt(v.quizTotal), now())
    }
    return c.json({ ok: true })
  })

  registerExams(app, { db, requireOrg, requireRole, fail, sessionHash: c => c.get('sessionHash') })
  registerCenter(app, { db, requireOrg, requireRole, fail, uniqueLogin, loginBase, generatePassword, hashPassword })

  app.all('/api/*', c => fail(c, 404, 'not_found'))
  return app
}
