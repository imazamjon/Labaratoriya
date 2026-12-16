// Client for the IlmLab server (ilmlab/server). Same origin: the subdomain decides the center.
// When the app is opened from file:// or no server answers, `online` is false and the app works as before (guest mode).

export type Role = 'super' | 'org_admin' | 'manager' | 'teacher' | 'student'
/** Director, manager (reception) and teachers use the center panel. */
export const isStaff = (r: Role | undefined) => r === 'org_admin' || r === 'manager' || r === 'teacher'

export interface OrgInfo {
  id: number
  slug: string
  name: string
  color: string
  seats: number
  expiresAt: string | null
  active: boolean
  status: 'ok' | 'inactive' | 'expired'
  subjects: string[]
  plan: PlanId
  features: PlanFeatures
}

export type PlanId = 'start' | 'standard' | 'premium'
export type Billing = 'monthly' | 'yearly' | 'onetime'
export interface PlanFeatures { labs: boolean; quizzes: boolean; tests: boolean; exams: boolean; ownQuestions: boolean }
export type DueState = 'lifetime' | 'unpaid' | 'ok' | 'soon' | 'overdue'
export type PayMethod = 'cash' | 'card' | 'bank' | 'click' | 'payme'

export interface Payment {
  id: number
  amount: number
  paidAt: string
  method: PayMethod
  months: number
  periodFrom: string | null
  periodTo: string | null
  note: string
}

export type Tenant =
  | { kind: 'offline' }
  | { kind: 'main' }
  | { kind: 'admin' }
  | { kind: 'org'; org: OrgInfo }
  | { kind: 'unknown'; slug: string }

export interface AccountUser {
  id: number
  name: string
  login: string
  role: Role
  classId: number | null
}

export interface Credentials { name: string; login: string; password: string }

export interface RemoteProgress {
  done: boolean
  stepIndex: number
  total: number
  quizRight: number | null
  quizTotal: number | null
  updatedAt: number | string
}

export interface AdminOrg extends OrgInfo {
  url: string
  contactName: string
  contactPhone: string
  note: string
  createdAt: string
  students: number
  teachers: number
  classes: number
  lastSeen: string | null
  adminLogin: string | null
  billing: Billing
  price: number
  lastPaymentAt: string | null
  lastPaymentAmount: number | null
  totalPaid: number
  due: DueState
}

export interface AdminList {
  baseDomain: string
  plans: Record<PlanId, PlanFeatures>
  revenue: { month: number; year: number; total: number }
  orgs: AdminOrg[]
}

export interface ClassSummary {
  id: number
  name: string
  teacherId: number | null
  teacherName: string | null
  createdAt: string
  students: number
  done: number
  lastSeen: string | null
}

export interface ClassDetail {
  class: { id: number; name: string; teacherId: number | null; teacherName: string | null }
  students: { id: number; name: string; login: string; active: boolean; lastSeen: string | null; progress: Record<string, RemoteProgress> }[]
}

export interface TeacherRow { id: number; name: string; login: string; phone?: string; active: number; last_seen_at: string | null; classes: number }
export interface ManagerRow { id: number; name: string; login: string; phone: string; active: number; last_seen_at: string | null }
export interface StudentRow {
  id: number
  name: string
  login: string
  phone: string
  parentPhone: string
  classId: number | null
  className: string | null
  active: number
  createdAt: string
  lastSeen: string | null
}
export interface Room { id: number; name: string; capacity: number; note: string; lessons: number }
export interface Slot {
  id: number
  weekday: number
  start: string
  end: string
  classId: number
  className: string
  roomId: number | null
  roomName: string | null
  teacherId: number | null
  teacherName: string | null
  students: number
  mine: boolean
}

export class ApiError extends Error {
  status: number
  code: string
  data: Record<string, unknown>
  constructor(status: number, code: string, data: Record<string, unknown>) {
    super(code)
    this.status = status
    this.code = code
    this.data = data
  }
}

export const canUseServer = () => typeof location !== 'undefined' && /^https?:$/.test(location.protocol)

export async function api<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const res = await fetch(`/api${path}`, {
    method: init.method ?? (init.body === undefined ? 'GET' : 'POST'),
    credentials: 'same-origin',
    headers: init.body === undefined ? { Accept: 'application/json' } : { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  })
  const isJson = (res.headers.get('content-type') ?? '').includes('json')
  const data = (isJson ? await res.json().catch(() => ({})) : {}) as Record<string, unknown>
  if (!res.ok) throw new ApiError(res.status, String(data.error ?? `http_${res.status}`), data)
  if (!isJson) throw new ApiError(res.status, 'no_server', {})
  return data as T
}

/** Which host are we on? Fails soft to `offline` (file://, static hosting without the server, network error). */
export async function loadTenant(): Promise<Tenant> {
  if (!canUseServer()) return { kind: 'offline' }
  // The public site (Vercel: ilmlab.uz, www, previews) has no account server: open lab at once, no request.
  if (/^(www\.)?ilmlab\.uz$|\.vercel\.app$/i.test(location.hostname)) return { kind: 'offline' }
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 5000)
    const res = await fetch('/api/tenant', { headers: { Accept: 'application/json' }, signal: ctrl.signal })
    clearTimeout(timer)
    if (!res.ok || !(res.headers.get('content-type') ?? '').includes('json')) return { kind: 'offline' }
    const d = (await res.json()) as Tenant
    return d && typeof d === 'object' && 'kind' in d ? d : { kind: 'offline' }
  } catch {
    return { kind: 'offline' }
  }
}

// ───────── tests and exams (server/src/exams.ts) ─────────
type LText = { uz: string; ru: string; en: string }
export type TestKind = 'test' | 'exam'
export type TestState = 'scheduled' | 'open' | 'closed'

export interface BankQuestion {
  id: number
  subject: string
  topic: LText
  text: LText
  options: LText[]
  correct: number
  explanation: LText
  own: boolean
}

export interface TestInfo {
  id: number
  classId: number
  title: string
  kind: TestKind
  questions: number
  opensAt: string | null
  closesAt: string | null
  durationMin: number | null
  showAnswers: boolean
  createdAt: string
  state: TestState
}

export interface StaffTest extends TestInfo { started: number; finished: number; avgPct: number | null }
export interface MyTest extends TestInfo { attempt: { finished: boolean; score: number | null; total: number; deadline: string | null } | null }

export interface TestResults {
  test: TestInfo
  questions: { id: number; text: LText; correct: number; options: LText[] }[]
  rows: {
    userId: number
    name: string
    login: string
    status: 'not_started' | 'in_progress' | 'finished'
    score?: number | null
    total?: number
    startedAt?: string
    finishedAt?: string | null
    answers?: Record<string, number | null>
    events?: number
    eventTypes?: Record<string, number>
  }[]
}

export interface Paper {
  test: TestInfo
  deadline: string | null
  finished: boolean
  score: number | null
  total: number
  serverNow: string
  questions: { id: number; text: LText; options: LText[]; chosen: number | null; correct?: number; explanation?: LText }[]
}
