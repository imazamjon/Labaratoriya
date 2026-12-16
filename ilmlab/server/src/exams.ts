// Question bank, tests and secured exams.
//
// Security model (the browser is never trusted):
//   • correct answers stay on the server; a student only ever receives question text and options
//   • each attempt gets its own random order of questions and of options; answers come back as
//     the shown option index and are mapped to the original on the server
//   • time is the server's: an attempt has a deadline; answers after it are refused and the
//     attempt is graded at the deadline even if the student never presses "finish"
//   • an attempt is bound to the session (device) that started it; another session is refused
//     and the try is logged; leaving the tab / window is logged too, and the teacher sees it all
//   • what a center may use depends on its plan (tests: standard+, exams and own questions: premium)
import type { Context, Hono } from 'hono'
import type { DatabaseSync } from 'node:sqlite'
import { randomInt } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { PLANS, type ClassRow, type OrgRow, type UserRow } from './db.ts'

type L = { uz: string; ru: string; en: string }

export interface ExamCtx {
  db: DatabaseSync
  requireOrg: (c: Context<any>) => OrgRow | Response
  requireRole: (c: Context<any>, roles: UserRow['role'][]) => UserRow | Response
  fail: (c: Context<any>, status: 400 | 401 | 403 | 404 | 409, error: string) => Response
  sessionHash: (c: Context<any>) => string | null
}

interface QuestionRow { id: number; org_id: number | null; ext_key: string | null; subject: string; topic: string; text: string; options: string; correct: number; explanation: string; created_by: number | null; active: number; created_at: string }
interface TestRow { id: number; org_id: number; class_id: number; teacher_id: number | null; title: string; kind: 'test' | 'exam'; question_ids: string; opens_at: string | null; closes_at: string | null; duration_min: number | null; show_answers: number; created_at: string }
interface AttemptRow { id: number; test_id: number; user_id: number; started_at: string; deadline: string | null; finished_at: string | null; layout: string; answers: string; score: number | null; total: number; session_hash: string; events: string }

type Layout = [number, number[]][] // [questionId, shown → original option index]
type Ev = { t: string; type: string }

const MAX_QUESTIONS = 100
const MAX_EVENTS = 300
const iso = (d = new Date()) => d.toISOString()

export function migrateExams(db: DatabaseSync) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY,
      org_id INTEGER REFERENCES orgs(id) ON DELETE CASCADE,   -- NULL: IlmLab's shared bank
      ext_key TEXT UNIQUE,                                     -- seeded questions: "chemistry:<lesson>:<id>"
      subject TEXT NOT NULL,
      topic TEXT NOT NULL,                                     -- JSON LocalizedText
      text TEXT NOT NULL,                                      -- JSON LocalizedText
      options TEXT NOT NULL,                                   -- JSON LocalizedText[]
      correct INTEGER NOT NULL,
      explanation TEXT NOT NULL DEFAULT '{"uz":"","ru":"","en":""}',
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS questions_org ON questions (org_id, subject);

    CREATE TABLE IF NOT EXISTS tests (
      id INTEGER PRIMARY KEY,
      org_id INTEGER NOT NULL REFERENCES orgs(id) ON DELETE CASCADE,
      class_id INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
      teacher_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      kind TEXT NOT NULL CHECK (kind IN ('test','exam')),
      question_ids TEXT NOT NULL,
      opens_at TEXT,
      closes_at TEXT,
      duration_min INTEGER,
      show_answers INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE INDEX IF NOT EXISTS tests_class ON tests (class_id);

    CREATE TABLE IF NOT EXISTS attempts (
      id INTEGER PRIMARY KEY,
      test_id INTEGER NOT NULL REFERENCES tests(id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      started_at TEXT NOT NULL,
      deadline TEXT,
      finished_at TEXT,
      layout TEXT NOT NULL,
      answers TEXT NOT NULL DEFAULT '{}',
      score INTEGER,
      total INTEGER NOT NULL,
      session_hash TEXT NOT NULL,
      events TEXT NOT NULL DEFAULT '[]',
      UNIQUE (test_id, user_id)
    );
  `)
}

/** Shared bank from server/seed/questions.json (exported from the lessons). Updates text, keeps ids. */
export function seedQuestions(db: DatabaseSync, file: URL) {
  let items: { key: string; subject: string; topic: L; text: L; options: L[]; correct: number; explanation: L }[]
  try { items = JSON.parse(readFileSync(file, 'utf8')) } catch { return 0 }
  const up = db.prepare(`INSERT INTO questions (org_id, ext_key, subject, topic, text, options, correct, explanation)
    VALUES (NULL, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(ext_key) DO UPDATE SET subject = excluded.subject, topic = excluded.topic, text = excluded.text,
      options = excluded.options, correct = excluded.correct, explanation = excluded.explanation`)
  db.exec('BEGIN')
  for (const q of items) up.run(q.key, q.subject, JSON.stringify(q.topic), JSON.stringify(q.text), JSON.stringify(q.options), q.correct, JSON.stringify(q.explanation))
  db.exec('COMMIT')
  return items.length
}

function shuffled<T>(a: T[]): T[] {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[r[i], r[j]] = [r[j]!, r[i]!]
  }
  return r
}

export function registerExams(app: Hono<any>, x: ExamCtx) {
  const { db, requireOrg, requireRole, fail } = x
  const P = <T>(s: string) => JSON.parse(s) as T

  const qById = db.prepare('SELECT * FROM questions WHERE id = ?')
  const testById = db.prepare('SELECT * FROM tests WHERE id = ? AND org_id = ?')
  const attemptOf = db.prepare('SELECT * FROM attempts WHERE test_id = ? AND user_id = ?')

  const features = (org: OrgRow) => PLANS[org.plan] ?? PLANS.standard

  /** staff + plan check; returns [org, user] or a response */
  function staff(c: Context<any>, need: 'tests' | 'exams' | 'ownQuestions' = 'tests'): [OrgRow, UserRow] | Response {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['org_admin', 'teacher'])
    if (u instanceof Response) return u
    if (!features(org)[need]) return fail(c, 403, 'plan_required')
    return [org, u]
  }

  function classFor(c: Context<any>, org: OrgRow, u: UserRow, id: number): ClassRow | Response {
    const cls = db.prepare('SELECT * FROM classes WHERE id = ? AND org_id = ?').get(id, org.id) as unknown as ClassRow | undefined
    if (!cls) return fail(c, 404, 'not_found')
    if (u.role === 'teacher' && cls.teacher_id !== u.id) return fail(c, 403, 'forbidden')
    return cls
  }

  const questionJson = (q: QuestionRow, withAnswer: boolean) => ({
    id: q.id, subject: q.subject, topic: P<L>(q.topic), text: P<L>(q.text), options: P<L[]>(q.options),
    own: q.org_id !== null,
    ...(withAnswer ? { correct: q.correct, explanation: P<L>(q.explanation) } : {}),
  })

  /** Grade an attempt (on finish, or once its deadline has passed). */
  function grade(a: AttemptRow, finishedAt: string): AttemptRow {
    const layout = P<Layout>(a.layout)
    const answers = P<Record<string, number>>(a.answers)
    let score = 0
    for (const [qid] of layout) {
      const q = qById.get(qid) as unknown as QuestionRow | undefined
      if (q && answers[qid] === q.correct) score++
    }
    db.prepare('UPDATE attempts SET finished_at = ?, score = ? WHERE id = ?').run(finishedAt, score, a.id)
    return { ...a, finished_at: finishedAt, score }
  }

  /** Close attempts whose time is over (graded at the deadline). */
  function settle(a: AttemptRow | undefined, test: TestRow): AttemptRow | undefined {
    if (!a || a.finished_at) return a
    const limit = [a.deadline, test.closes_at].filter(Boolean).sort()[0] as string | undefined
    if (limit && limit <= iso()) return grade(a, limit)
    return a
  }

  const windowState = (t: TestRow) => {
    const now = iso()
    if (t.opens_at && now < t.opens_at) return 'scheduled'
    if (t.closes_at && now >= t.closes_at) return 'closed'
    return 'open'
  }

  const testJson = (t: TestRow) => ({
    id: t.id, classId: t.class_id, title: t.title, kind: t.kind, questions: P<number[]>(t.question_ids).length,
    opensAt: t.opens_at, closesAt: t.closes_at, durationMin: t.duration_min, showAnswers: !!t.show_answers,
    createdAt: t.created_at, state: windowState(t),
  })

  // ───────────── question bank (staff) ─────────────
  app.get('/api/bank', c => {
    const s = staff(c)
    if (s instanceof Response) return s
    const [org] = s
    const rows = db.prepare('SELECT * FROM questions WHERE active = 1 AND (org_id IS NULL OR org_id = ?) ORDER BY org_id IS NULL, id').all(org.id) as unknown as QuestionRow[]
    return c.json({ questions: rows.map(q => questionJson(q, true)), canAdd: features(org).ownQuestions })
  })

  app.post('/api/bank', async c => {
    const s = staff(c, 'ownQuestions')
    if (s instanceof Response) return s
    const [org, u] = s
    const b = await c.req.json().catch(() => ({})) as Record<string, unknown>
    const str = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max)
    const text = str(b.text, 1000)
    const options = (Array.isArray(b.options) ? b.options : []).map(o => str(o, 300)).filter(Boolean)
    const correct = Number(b.correct)
    if (!text || options.length < 2 || options.length > 6 || !(correct >= 0 && correct < options.length)) return fail(c, 400, 'bad_question')
    const loc = (s: string) => JSON.stringify({ uz: s, ru: s, en: s })
    const subject = ['chemistry', 'physics', 'biology', 'math', 'other'].includes(String(b.subject)) ? String(b.subject) : 'other'
    const res = db.prepare(`INSERT INTO questions (org_id, subject, topic, text, options, correct, explanation, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(org.id, subject, loc(str(b.topic, 120) || '—'), loc(text), JSON.stringify(options.map(o => ({ uz: o, ru: o, en: o }))), correct, loc(str(b.explanation, 600)), u.id)
    return c.json({ question: questionJson(qById.get(Number(res.lastInsertRowid)) as unknown as QuestionRow, true) }, 201)
  })

  app.delete('/api/bank/:id', c => {
    const s = staff(c, 'ownQuestions')
    if (s instanceof Response) return s
    const [org] = s
    // soft delete: old attempts still grade against it
    db.prepare('UPDATE questions SET active = 0 WHERE id = ? AND org_id = ?').run(Number(c.req.param('id')), org.id)
    return c.json({ ok: true })
  })

  // ───────────── tests of a class (staff) ─────────────
  app.get('/api/classes/:id/tests', c => {
    const s = staff(c)
    if (s instanceof Response) return s
    const [org, u] = s
    const cls = classFor(c, org, u, Number(c.req.param('id')))
    if (cls instanceof Response) return cls
    const rows = db.prepare('SELECT * FROM tests WHERE class_id = ? ORDER BY id DESC').all(cls.id) as unknown as TestRow[]
    return c.json({
      tests: rows.map(t => {
        const st = db.prepare('SELECT COUNT(*) AS n, SUM(finished_at IS NOT NULL) AS done, AVG(CASE WHEN finished_at IS NOT NULL THEN 100.0 * score / total END) AS avg FROM attempts WHERE test_id = ?').get(t.id) as { n: number; done: number | null; avg: number | null }
        return { ...testJson(t), started: st.n, finished: st.done ?? 0, avgPct: st.avg === null ? null : Math.round(st.avg) }
      }),
    })
  })

  app.post('/api/classes/:id/tests', async c => {
    const s = staff(c)
    if (s instanceof Response) return s
    const [org, u] = s
    const cls = classFor(c, org, u, Number(c.req.param('id')))
    if (cls instanceof Response) return cls
    const b = await c.req.json().catch(() => ({})) as Record<string, unknown>
    const kind = b.kind === 'exam' ? 'exam' : 'test'
    if (kind === 'exam' && !features(org).exams) return fail(c, 403, 'plan_required')
    const title = String(b.title ?? '').trim().slice(0, 120)
    if (!title) return fail(c, 400, 'name_required')
    const ids = [...new Set((Array.isArray(b.questionIds) ? b.questionIds : []).map(Number).filter(Number.isInteger))].slice(0, MAX_QUESTIONS)
    const allowed = ids.filter(id => {
      const q = qById.get(id) as unknown as QuestionRow | undefined
      return q && q.active && (q.org_id === null || q.org_id === org.id)
    })
    if (!allowed.length) return fail(c, 400, 'no_questions')
    const when = (v: unknown) => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? new Date(v).toISOString() : null)
    const opensAt = when(b.opensAt)
    const closesAt = when(b.closesAt)
    if (opensAt && closesAt && closesAt <= opensAt) return fail(c, 400, 'bad_window')
    let duration = b.durationMin ? Math.max(1, Math.min(300, Math.round(Number(b.durationMin)))) : null
    if (kind === 'exam' && !duration) duration = 40
    const res = db.prepare(`INSERT INTO tests (org_id, class_id, teacher_id, title, kind, question_ids, opens_at, closes_at, duration_min, show_answers)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(org.id, cls.id, u.id, title, kind, JSON.stringify(allowed), opensAt, closesAt, duration, kind === 'exam' ? 0 : b.showAnswers === false ? 0 : 1)
    return c.json({ test: testJson(testById.get(Number(res.lastInsertRowid), org.id) as unknown as TestRow) }, 201)
  })

  function testFor(c: Context<any>): [OrgRow, UserRow, TestRow] | Response {
    const s = staff(c)
    if (s instanceof Response) return s
    const [org, u] = s
    const t = testById.get(Number(c.req.param('id')), org.id) as unknown as TestRow | undefined
    if (!t) return fail(c, 404, 'not_found')
    const cls = classFor(c, org, u, t.class_id)
    if (cls instanceof Response) return cls
    return [org, u, t]
  }

  /** open now / close now / move the window */
  app.patch('/api/tests/:id', async c => {
    const r = testFor(c)
    if (r instanceof Response) return r
    const [, , t] = r
    const b = await c.req.json().catch(() => ({})) as Record<string, unknown>
    const now = iso()
    let opens = t.opens_at
    let closes = t.closes_at
    if (b.action === 'open') { opens = now; if (closes && closes <= now) closes = null }
    if (b.action === 'close') closes = now
    db.prepare('UPDATE tests SET opens_at = ?, closes_at = ? WHERE id = ?').run(opens, closes, t.id)
    return c.json({ ok: true })
  })

  app.delete('/api/tests/:id', c => {
    const r = testFor(c)
    if (r instanceof Response) return r
    db.prepare('DELETE FROM tests WHERE id = ?').run(r[2].id)
    return c.json({ ok: true })
  })

  app.get('/api/tests/:id/results', c => {
    const r = testFor(c)
    if (r instanceof Response) return r
    const [, , t] = r
    const qids = P<number[]>(t.question_ids)
    const questions = qids.map(id => qById.get(id) as unknown as QuestionRow).filter(Boolean)
    const students = db.prepare("SELECT id, name, login FROM users WHERE class_id = ? AND role = 'student' ORDER BY name").all(t.class_id) as { id: number; name: string; login: string }[]
    return c.json({
      test: testJson(t),
      questions: questions.map(q => ({ id: q.id, text: P<L>(q.text), correct: q.correct, options: P<L[]>(q.options) })),
      rows: students.map(s => {
        const a = settle(attemptOf.get(t.id, s.id) as unknown as AttemptRow | undefined, t)
        if (!a) return { userId: s.id, name: s.name, login: s.login, status: 'not_started' }
        const answers = P<Record<string, number>>(a.answers)
        const events = P<Ev[]>(a.events)
        return {
          userId: s.id, name: s.name, login: s.login,
          status: a.finished_at ? 'finished' : 'in_progress',
          score: a.score, total: a.total, startedAt: a.started_at, finishedAt: a.finished_at,
          answers: Object.fromEntries(qids.map(id => [id, answers[id] ?? null])),
          events: events.length, eventTypes: events.reduce<Record<string, number>>((m, e) => ((m[e.type] = (m[e.type] ?? 0) + 1), m), {}),
        }
      }),
    })
  })

  /** let a student start again (e.g. the device broke) */
  app.delete('/api/tests/:id/attempts/:userId', c => {
    const r = testFor(c)
    if (r instanceof Response) return r
    db.prepare('DELETE FROM attempts WHERE test_id = ? AND user_id = ?').run(r[2].id, Number(c.req.param('userId')))
    return c.json({ ok: true })
  })

  // ───────────── student side ─────────────
  function student(c: Context<any>): [OrgRow, UserRow] | Response {
    const org = requireOrg(c)
    if (org instanceof Response) return org
    const u = requireRole(c, ['student'])
    if (u instanceof Response) return u
    if (!features(org).tests) return fail(c, 403, 'plan_required')
    return [org, u]
  }

  function myTest(c: Context<any>): [OrgRow, UserRow, TestRow] | Response {
    const s = student(c)
    if (s instanceof Response) return s
    const [org, u] = s
    const t = testById.get(Number(c.req.param('id')), org.id) as unknown as TestRow | undefined
    if (!t || t.class_id !== u.class_id) return fail(c, 404, 'not_found')
    return [org, u, t]
  }

  const logEvent = (a: AttemptRow, type: string) => {
    const events = P<Ev[]>(a.events)
    if (events.length >= MAX_EVENTS) return
    events.push({ t: iso(), type })
    db.prepare('UPDATE attempts SET events = ? WHERE id = ?').run(JSON.stringify(events), a.id)
  }

  app.get('/api/my/tests', c => {
    const s = student(c)
    if (s instanceof Response) return s
    const [, u] = s
    if (!u.class_id) return c.json({ tests: [] })
    const rows = db.prepare('SELECT * FROM tests WHERE class_id = ? ORDER BY id DESC').all(u.class_id) as unknown as TestRow[]
    return c.json({
      tests: rows.map(t => {
        const a = settle(attemptOf.get(t.id, u.id) as unknown as AttemptRow | undefined, t)
        return { ...testJson(t), attempt: a ? { finished: !!a.finished_at, score: a.finished_at ? a.score : null, total: a.total, deadline: a.deadline } : null }
      }),
    })
  })

  /** What the student sees: shuffled questions, shuffled options, no answers. */
  function paper(t: TestRow, a: AttemptRow) {
    const answers = P<Record<string, number>>(a.answers)
    const finished = !!a.finished_at
    // answers are shown only after the window closes (or at once for a practice test with no end date)
    const reveal = finished && !!t.show_answers && (!t.closes_at || windowState(t) === 'closed')
    return {
      test: testJson(t),
      deadline: a.deadline, finished, score: finished ? a.score : null, total: a.total, serverNow: iso(),
      questions: P<Layout>(a.layout).map(([qid, perm]) => {
        const q = qById.get(qid) as unknown as QuestionRow
        const opts = P<L[]>(q.options)
        const chosen = answers[qid]
        return {
          id: qid,
          text: P<L>(q.text),
          options: perm.map(i => opts[i]!),
          chosen: chosen === undefined ? null : perm.indexOf(chosen),
          ...(reveal ? { correct: perm.indexOf(q.correct), explanation: P<L>(q.explanation) } : {}),
        }
      }),
    }
  }

  app.post('/api/my/tests/:id/start', c => {
    const r = myTest(c)
    if (r instanceof Response) return r
    const [, u, t] = r
    const session = x.sessionHash(c)!
    let a = settle(attemptOf.get(t.id, u.id) as unknown as AttemptRow | undefined, t)
    if (a) {
      if (!a.finished_at && a.session_hash !== session) {
        logEvent(a, 'other_device')
        return fail(c, 409, 'other_device')
      }
      return c.json(paper(t, a))
    }
    const state = windowState(t)
    if (state !== 'open') return fail(c, 403, state === 'scheduled' ? 'not_open_yet' : 'closed')
    const qids = P<number[]>(t.question_ids)
    const layout: Layout = shuffled(qids).map(id => {
      const q = qById.get(id) as unknown as QuestionRow
      return [id, shuffled(P<L[]>(q.options).map((_, i) => i))]
    })
    const started = iso()
    const deadline = t.duration_min ? iso(new Date(Date.now() + t.duration_min * 60_000)) : null
    db.prepare('INSERT INTO attempts (test_id, user_id, started_at, deadline, layout, total, session_hash) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .run(t.id, u.id, started, deadline, JSON.stringify(layout), layout.length, session)
    a = attemptOf.get(t.id, u.id) as unknown as AttemptRow
    return c.json(paper(t, a))
  })

  /** Common checks for an attempt in progress on this device. */
  function live(c: Context<any>): [TestRow, AttemptRow] | Response {
    const r = myTest(c)
    if (r instanceof Response) return r
    const [, u, t] = r
    const a = settle(attemptOf.get(t.id, u.id) as unknown as AttemptRow | undefined, t)
    if (!a) return fail(c, 404, 'not_started')
    if (a.finished_at) return fail(c, 409, 'finished')
    if (a.session_hash !== x.sessionHash(c)) { logEvent(a, 'other_device'); return fail(c, 409, 'other_device') }
    return [t, a]
  }

  app.put('/api/my/tests/:id/answer', async c => {
    const r = live(c)
    if (r instanceof Response) return r
    const [, a] = r
    const b = await c.req.json().catch(() => ({})) as { questionId?: number; option?: number | null }
    const entry = P<Layout>(a.layout).find(([qid]) => qid === Number(b.questionId))
    if (!entry) return fail(c, 400, 'bad_question')
    const answers = P<Record<string, number>>(a.answers)
    if (b.option === null || b.option === undefined) delete answers[entry[0]]
    else {
      const original = entry[1][Number(b.option)]
      if (original === undefined) return fail(c, 400, 'bad_option')
      answers[entry[0]] = original
    }
    db.prepare('UPDATE attempts SET answers = ? WHERE id = ?').run(JSON.stringify(answers), a.id)
    return c.json({ ok: true, answered: Object.keys(answers).length })
  })

  app.post('/api/my/tests/:id/event', async c => {
    const r = live(c)
    if (r instanceof Response) return r
    const b = await c.req.json().catch(() => ({})) as { type?: string }
    const type = ['tab_hidden', 'window_blur', 'copy', 'paste', 'fullscreen_exit', 'reload'].includes(String(b.type)) ? String(b.type) : 'other'
    logEvent(r[1], type)
    return c.json({ ok: true })
  })

  app.post('/api/my/tests/:id/finish', c => {
    const r = live(c)
    if (r instanceof Response) return r
    const [t, a] = r
    const done = grade(a, iso())
    return c.json(paper(t, done))
  })
}
