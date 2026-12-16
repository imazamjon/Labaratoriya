// SQLite storage (node:sqlite, no native modules). One file, WAL mode.
// Tenancy: every center (org) lives on its own subdomain; all its rows carry org_id.
import { DatabaseSync } from 'node:sqlite'
import { mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export type Role = 'super' | 'org_admin' | 'manager' | 'teacher' | 'student'

export interface OrgRow {
  id: number
  slug: string
  name: string
  color: string
  seats: number
  expires_at: string | null
  active: number
  subjects: string
  contact_name: string
  contact_phone: string
  note: string
  created_at: string
  plan: PlanId
  billing: Billing
  price: number
}

export type PlanId = 'start' | 'standard' | 'premium'
/** monthly / yearly: each payment extends the license; onetime: paid once, no end date. */
export type Billing = 'monthly' | 'yearly' | 'onetime'

/**
 * What each tariff opens. The center's plan decides which parts of the question material its
 * teachers and students can reach; the server checks this on every request, not only the UI.
 *   labs       — virtual labs (chemistry, physics)
 *   quizzes    — short check questions at the end of a lesson
 *   tests      — tests a teacher assigns to a class from the question bank
 *   exams      — timed, secured exams (opened by the teacher, shuffled, one device)
 *   ownQuestions — teachers can add their own questions to the bank
 */
export const PLANS: Record<PlanId, { labs: boolean; quizzes: boolean; tests: boolean; exams: boolean; ownQuestions: boolean }> = {
  start: { labs: true, quizzes: true, tests: false, exams: false, ownQuestions: false },
  standard: { labs: true, quizzes: true, tests: true, exams: false, ownQuestions: false },
  premium: { labs: true, quizzes: true, tests: true, exams: true, ownQuestions: true },
}
export const isPlan = (v: unknown): v is PlanId => v === 'start' || v === 'standard' || v === 'premium'
export const isBilling = (v: unknown): v is Billing => v === 'monthly' || v === 'yearly' || v === 'onetime'

export interface PaymentRow {
  id: number
  org_id: number
  amount: number
  paid_at: string
  method: string
  months: number
  period_from: string | null
  period_to: string | null
  note: string
  created_at: string
}

export interface UserRow {
  id: number
  org_id: number | null
  role: Role
  login: string
  password_hash: string
  name: string
  class_id: number | null
  active: number
  created_at: string
  last_seen_at: string | null
  phone: string
  parent_phone: string
}

export interface ClassRow {
  id: number
  org_id: number
  teacher_id: number | null
  name: string
  created_at: string
}

export interface ProgressRow {
  user_id: number
  key: string
  done: number
  step_index: number
  total: number
  quiz_right: number | null
  quiz_total: number | null
  updated_at: string
}

export function openDb(file: string): DatabaseSync {
  if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS orgs (
      id INTEGER PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      color TEXT NOT NULL DEFAULT '#1d4e89',
      seats INTEGER NOT NULL DEFAULT 50,
      expires_at TEXT,
      active INTEGER NOT NULL DEFAULT 1,
      subjects TEXT NOT NULL DEFAULT '["chemistry","physics"]',
      contact_name TEXT NOT NULL DEFAULT '',
      contact_phone TEXT NOT NULL DEFAULT '',
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY,
      org_id INTEGER NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
      teacher_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      name TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      org_id INTEGER REFERENCES orgs(id) ON DELETE CASCADE,
      role TEXT NOT NULL CHECK (role IN ('super','org_admin','manager','teacher','student')),
      login TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      name TEXT NOT NULL,
      class_id INTEGER REFERENCES classes(id) ON DELETE SET NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      last_seen_at TEXT,
      phone TEXT NOT NULL DEFAULT '',
      parent_phone TEXT NOT NULL DEFAULT ''
    );
    -- logins are unique inside a center; super admins (org_id NULL) are unique among themselves
    CREATE UNIQUE INDEX IF NOT EXISTS users_login ON users (IFNULL(org_id, 0), login);
    CREATE INDEX IF NOT EXISTS users_class ON users (class_id);

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS progress (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      key TEXT NOT NULL,
      done INTEGER NOT NULL DEFAULT 0,
      step_index INTEGER NOT NULL DEFAULT 0,
      total INTEGER NOT NULL DEFAULT 0,
      quiz_right INTEGER,
      quiz_total INTEGER,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, key)
    );

    -- money received from a center (entered by the super admin)
    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY,
      org_id INTEGER NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
      amount INTEGER NOT NULL,
      paid_at TEXT NOT NULL,
      method TEXT NOT NULL DEFAULT 'cash',
      months INTEGER NOT NULL DEFAULT 0,
      period_from TEXT,
      period_to TEXT,
      note TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS payments_org ON payments (org_id, paid_at);
  `)
  // columns added after the first release (databases already in use get them here)
  const cols = new Set((db.prepare('PRAGMA table_info(orgs)').all() as { name: string }[]).map(c => c.name))
  if (!cols.has('plan')) db.exec("ALTER TABLE orgs ADD COLUMN plan TEXT NOT NULL DEFAULT 'standard'")
  if (!cols.has('billing')) db.exec("ALTER TABLE orgs ADD COLUMN billing TEXT NOT NULL DEFAULT 'monthly'")
  if (!cols.has('price')) db.exec('ALTER TABLE orgs ADD COLUMN price INTEGER NOT NULL DEFAULT 0')
  migrateUsers(db)
  return db
}

/**
 * v3: role 'manager' (reception) and phone numbers. SQLite cannot change a CHECK constraint, so an older
 * users table is rebuilt the documented way (foreign keys off, copy, swap, check) inside one transaction.
 */
function migrateUsers(db: DatabaseSync) {
  const sql = (db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'users'").get() as { sql: string }).sql
  if (sql.includes("'manager'")) return
  const cols = new Set((db.prepare('PRAGMA table_info(users)').all() as { name: string }[]).map(c => c.name))
  const copy = ['id', 'org_id', 'role', 'login', 'password_hash', 'name', 'class_id', 'active', 'created_at', 'last_seen_at'].filter(c => cols.has(c)).join(', ')
  db.exec('PRAGMA foreign_keys = OFF')
  db.exec('BEGIN')
  try {
    db.exec(`
      CREATE TABLE users_v3 (
        id INTEGER PRIMARY KEY,
        org_id INTEGER REFERENCES orgs(id) ON DELETE CASCADE,
        role TEXT NOT NULL CHECK (role IN ('super','org_admin','manager','teacher','student')),
        login TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        name TEXT NOT NULL,
        class_id INTEGER REFERENCES classes(id) ON DELETE SET NULL,
        active INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL DEFAULT (datetime('now')),
        last_seen_at TEXT,
        phone TEXT NOT NULL DEFAULT '',
        parent_phone TEXT NOT NULL DEFAULT ''
      );
      INSERT INTO users_v3 (${copy}) SELECT ${copy} FROM users;
      DROP TABLE users;
      ALTER TABLE users_v3 RENAME TO users;
      CREATE UNIQUE INDEX users_login ON users (IFNULL(org_id, 0), login);
      CREATE INDEX users_class ON users (class_id);
    `)
    const broken = db.prepare('PRAGMA foreign_key_check').all()
    if (broken.length) throw new Error(`users migration: ${broken.length} broken references`)
    db.exec('COMMIT')
  } catch (e) {
    db.exec('ROLLBACK')
    throw e
  } finally {
    db.exec('PRAGMA foreign_keys = ON')
  }
}

/** Slugs that can never be a center's subdomain. */
export const RESERVED_SLUGS = new Set(['admin', 'www', 'api', 'app', 'mail', 'static', 'cdn', 'demo', 'panel', 'ilmlab'])

export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9](?:[a-z0-9-]{1,30}[a-z0-9])$/.test(slug) && !RESERVED_SLUGS.has(slug)
}

/** "2026-12-15" + n months → "2027-01-15" (day clamped to the month's end). */
export function addMonths(date: string, months: number): string {
  const [y, m, d] = date.split('-').map(Number) as [number, number, number]
  const first = new Date(Date.UTC(y, m - 1 + months, 1))
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate()
  first.setUTCDate(Math.min(d, last))
  return first.toISOString().slice(0, 10)
}

export const today = () => new Date().toISOString().slice(0, 10)

/** Center is usable: switched on and the license date (inclusive) not passed. */
export function orgStatus(org: OrgRow): 'ok' | 'inactive' | 'expired' {
  if (!org.active) return 'inactive'
  if (org.expires_at && org.expires_at < new Date().toISOString().slice(0, 10)) return 'expired'
  return 'ok'
}
