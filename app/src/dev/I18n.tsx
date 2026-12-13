/**
 * #/dev/i18n — translation audit (owner: editor).
 * Lists every UI string (src/i18n/strings/*.ts) and every LocalizedText found in content
 * (src/content/chemistry/index.ts exports), in the equipment registry (name / description / safety) and in the
 * other equipment data modules (src/lab/equipment/*.ts), and flags: empty values, ru/en identical to uz, style-guide violations (docs/style-guide.md).
 */
import { useMemo, useState } from 'react'
import type { EquipmentKind, Lang, LocalizedText } from '../contracts/types'
import { LANGS, LANG_NAMES, checkText, listStrings, useLang, type TextIssue } from '../i18n'
import * as chemistry from '../content/chemistry'
import { equipment } from '../lab/equipment/registry'

/** Other equipment data modules (e.g. meta.ts with inspector texts) — scanned for LocalizedText too. */
const equipmentModules = import.meta.glob(['../lab/equipment/*.ts', '!../lab/equipment/registry.ts'], { eager: true }) as Record<string, Record<string, unknown>>

type Source = 'ui' | 'content' | 'equipment' | 'equipment-src'
interface Row {
  id: string
  source: Source
  group: string
  text?: LocalizedText
  issues: Partial<Record<Lang, TextIssue[]>>
  note?: string
}

const ISSUE_LABEL: Record<TextIssue, string> = {
  'missing': 'empty',
  'same-as-uz': 'same as uz',
  'uz-apostrophe': 'o‘ g‘ ʼ char',
  'uz-cyrillic': 'Cyrillic in uz',
  'ru-latin': 'not Russian',
  'decimal': 'decimal sign',
  'placeholder': '{vars} differ',
  'ascii-formula': 'H2O → H₂O',
  'too-long': 'too long',
}
const ISSUE_HELP: Record<TextIssue, string> = {
  'missing': 'Value is empty — translation needed.',
  'same-as-uz': 'ru/en is identical to uz — probably not translated.',
  'uz-apostrophe': 'Use ‘ (U+2018) in o‘ g‘ and ʼ (U+02BC) for tutuq: taʼlim.',
  'uz-cyrillic': 'Uzbek text must be Latin only (check look-alike letters а е о с р х).',
  'ru-latin': 'Russian value contains no Cyrillic — looks like an uz/en copy.',
  'decimal': 'Decimal comma in uz/ru (0,1), dot in en (0.1).',
  'placeholder': 'Placeholders like {n} must be identical in all languages.',
  'ascii-formula': 'Formulas use Unicode subscripts: H₂O, CuSO₄.',
  'too-long': 'Longer than the limit in docs/style-guide.md §10 — shorten (UI may overflow).',
}

/** Max length per field (docs/style-guide.md §10), matched against the content/equipment path. */
const LIMITS: [RegExp, number][] = [
  [/^lessons\[[^\]]+\]\.title$/, 56],
  [/^lessons\[[^\]]+\]\.summary$/, 140],
  [/\.steps\[[^\]]+\]\.title$/, 40],
  [/\.steps\[[^\]]+\]\.(instruction|hint)$/, 170],
  [/\.safety\[\d+\]$/, 130],
  [/\.quiz\[[^\]]+\]\.question$/, 140],
  [/\.options\[\d+\]$/, 80],
  [/^substances\.[^.]+\.name$/, 32],
  [/^substances\.[^.]+\.description$/, 180],
  [/^[A-Za-z0-9]+\.name$/, 32],           // equipment
  [/^[A-Za-z0-9]+\.description$/, 180],   // equipment
  [/^[A-Za-z0-9]+\.safety$/, 130],        // equipment
]

function withLimits(id: string, text: LocalizedText | undefined, issues: Partial<Record<Lang, TextIssue[]>>) {
  const limit = LIMITS.find(([re]) => re.test(id))?.[1]
  if (!limit || !text) return issues
  const out = { ...issues }
  for (const l of LANGS) if ((text[l]?.length ?? 0) > limit) out[l] = [...(out[l] ?? []), 'too-long']
  return out
}

function cellClass(issues: TextIssue[] | undefined) {
  if (!issues?.length) return ''
  if (issues.includes('missing')) return 'bg-red-100'
  if (issues.includes('same-as-uz') || issues.includes('ru-latin')) return 'bg-amber-100'
  return 'bg-violet-100'
}

function isLocalized(v: unknown): v is LocalizedText {
  return !!v && typeof v === 'object' && !Array.isArray(v) && typeof (v as { uz?: unknown }).uz === 'string'
}

function idOf(v: unknown): string | undefined {
  if (v && typeof v === 'object' && 'id' in v) {
    const id = (v as { id?: unknown }).id
    if (typeof id === 'string' || typeof id === 'number') return String(id)
  }
  return undefined
}

/** Recursively collects every LocalizedText object below `v`. */
function walk(v: unknown, path: string, out: { path: string; text: LocalizedText }[], depth = 0) {
  if (depth > 12 || v == null || typeof v !== 'object') return
  if (isLocalized(v)) { out.push({ path, text: v }); return }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, `${path}[${idOf(x) ?? i}]`, out, depth + 1)); return }
  for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
    if (typeof x === 'function') continue
    walk(x, path ? `${path}.${k}` : k, out, depth + 1)
  }
}

function collectRows(): Row[] {
  const rows: Row[] = []
  for (const s of listStrings()) {
    rows.push({ id: s.key, source: 'ui', group: s.file, text: s.text, issues: checkText(s.text), note: s.dupIn.length ? `key also in ${s.dupIn.join(', ')} (overridden)` : undefined })
  }
  const found: { path: string; text: LocalizedText }[] = []
  walk(chemistry as unknown as Record<string, unknown>, '', found)
  for (const f of found) {
    const lesson = f.path.match(/^lessons\[([^\]]+)\]/)
    const group = lesson ? `lesson: ${lesson[1]}` : f.path.split(/[.[]/)[0]
    rows.push({ id: f.path, source: 'content', group, text: f.text, issues: withLimits(f.path, f.text, checkText(f.text)) })
  }
  for (const [path, mod] of Object.entries(equipmentModules)) {
    const file = path.replace('../lab/equipment/', '')
    const inMod: { path: string; text: LocalizedText }[] = []
    walk(mod, '', inMod)
    for (const f of inMod) {
      // EQUIPMENT_TEXT.beaker.name → limits use the 'beaker.name' tail
      const tail = f.path.split('.').slice(-2).join('.')
      rows.push({ id: `${file}: ${f.path}`, source: 'equipment-src', group: file, text: f.text, issues: withLimits(tail, f.text, checkText(f.text)) })
    }
  }
  for (const kind of Object.keys(equipment) as EquipmentKind[]) {
    const def = equipment[kind]
    for (const field of ['name', 'description', 'safety'] as const) {
      const text = def?.[field]
      if (!text && field === 'safety') {
        rows.push({ id: `${kind}.safety`, source: 'equipment', group: kind, issues: {}, note: 'optional — not set' })
        continue
      }
      const extra: Partial<Record<Lang, TextIssue[]>> = {}
      // the stub registry uses the kind id as text in every language
      if (text && text.uz === kind) LANGS.forEach(l => { extra[l] = ['missing'] })
      const issues = text ? { ...withLimits(`${kind}.${field}`, text, checkText(text)), ...extra } : checkText(undefined)
      rows.push({ id: `${kind}.${field}`, source: 'equipment', group: kind, text, issues, note: text?.uz === kind ? 'stub text' : undefined })
    }
  }
  return rows
}

const hasIssue = (r: Row) => LANGS.some(l => (r.issues[l]?.length ?? 0) > 0)

export default function I18nAudit() {
  const { lang, setLang } = useLang()
  const [source, setSource] = useState<Source | 'all'>('all')
  const [group, setGroup] = useState('all')
  const [onlyProblems, setOnlyProblems] = useState(false)
  const [query, setQuery] = useState('')
  const [tick, setTick] = useState(0)

  const rows = useMemo(() => collectRows(), [tick])
  if (typeof window !== 'undefined') (window as unknown as { __zehnupI18n?: Row[] }).__zehnupI18n = rows

  const groups = useMemo(() => {
    const m = new Map<string, { source: Source; total: number; missing: Record<Lang, number>; same: number; style: number }>()
    for (const r of rows) {
      const g = m.get(r.group) ?? { source: r.source, total: 0, missing: { uz: 0, ru: 0, en: 0 }, same: 0, style: 0 }
      g.total++
      for (const l of LANGS) {
        const is = r.issues[l] ?? []
        if (is.includes('missing')) g.missing[l]++
        if (is.includes('same-as-uz') || is.includes('ru-latin')) g.same++
        if (is.some(i => i !== 'missing' && i !== 'same-as-uz' && i !== 'ru-latin')) g.style++
      }
      m.set(r.group, g)
    }
    return [...m.entries()]
  }, [rows])

  const q = query.trim().toLowerCase()
  const visible = rows.filter(r =>
    (source === 'all' || r.source === source) &&
    (group === 'all' || r.group === group) &&
    (!onlyProblems || hasIssue(r)) &&
    (!q || r.id.toLowerCase().includes(q) || LANGS.some(l => r.text?.[l]?.toLowerCase().includes(q))))

  const totals = {
    all: rows.length,
    problems: rows.filter(hasIssue).length,
    missing: rows.filter(r => LANGS.some(l => r.issues[l]?.includes('missing'))).length,
  }

  function copyReport() {
    const lines = rows.filter(hasIssue).map(r => {
      const parts = LANGS.flatMap(l => (r.issues[l] ?? []).map(i => `${l}:${ISSUE_LABEL[i]}`))
      return `- [${r.source}/${r.group}] ${r.id} — ${parts.join(', ')}`
    })
    void navigator.clipboard?.writeText(lines.join('\n'))
  }

  return (
    <main className="min-h-full bg-canvas p-4 text-ink sm:p-6">
      <header className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">i18n audit</h1>
        <span className="text-sm text-ink-soft">{totals.all} texts · {totals.problems} with issues · {totals.missing} with empty values</span>
        <div className="ml-auto flex gap-1" role="group" aria-label="Language">
          {LANGS.map(l => (
            <button key={l} type="button" onClick={() => setLang(l)} aria-pressed={lang === l}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-brand ${lang === l ? 'border-brand bg-brand text-white' : 'border-line bg-surface hover:bg-brand-soft'}`}>
              {LANG_NAMES[l]}
            </button>
          ))}
        </div>
      </header>

      <p className="mt-2 text-sm text-ink-soft">
        Rules: <code>docs/style-guide.md</code> · terms: <code>docs/glossary.md</code>. Preview pages in the selected language:{' '}
        <a className="text-brand underline" href="#/">dashboard</a> · <a className="text-brand underline" href="#/chemistry">chemistry</a>
        {chemistry.lessons.map(l => <span key={l.id}> · <a className="text-brand underline" href={`#/chemistry/${l.id}`}>{l.order}</a></span>)}
      </p>

      <section className="mt-4 overflow-x-auto rounded-[14px] border border-line bg-surface">
        <table className="w-full text-left text-xs">
          <thead className="bg-brand-soft text-ink">
            <tr><th className="px-2 py-1.5">source / group</th><th className="px-2">texts</th><th className="px-2">empty uz</th><th className="px-2">empty ru</th><th className="px-2">empty en</th><th className="px-2">same as uz</th><th className="px-2">style</th></tr>
          </thead>
          <tbody>
            {groups.map(([g, s]) => (
              <tr key={g} className={`cursor-pointer border-t border-line hover:bg-canvas ${group === g ? 'bg-brand-soft/60' : ''}`} onClick={() => { setGroup(group === g ? 'all' : g); setSource('all') }}>
                <td className="px-2 py-1"><span className="text-ink-soft">{s.source}</span> / <b>{g}</b></td>
                <td className="px-2">{s.total}</td>
                {LANGS.map(l => <td key={l} className={`px-2 ${s.missing[l] ? 'font-bold text-danger' : 'text-ok'}`}>{s.missing[l]}</td>)}
                <td className={`px-2 ${s.same ? 'font-bold text-warn' : 'text-ok'}`}>{s.same}</td>
                <td className={`px-2 ${s.style ? 'font-bold text-[#7c3aed]' : 'text-ok'}`}>{s.style}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
        <select className="rounded-lg border border-line bg-surface px-2 py-1.5" value={source} onChange={e => { setSource(e.target.value as Source | 'all'); setGroup('all') }} aria-label="Source">
          <option value="all">all sources</option><option value="ui">UI strings</option><option value="content">content</option><option value="equipment">equipment (registry)</option><option value="equipment-src">equipment files</option>
        </select>
        <select className="rounded-lg border border-line bg-surface px-2 py-1.5" value={group} onChange={e => setGroup(e.target.value)} aria-label="Group">
          <option value="all">all groups</option>
          {groups.filter(([, s]) => source === 'all' || s.source === source).map(([g]) => <option key={g} value={g}>{g}</option>)}
        </select>
        <input className="min-w-48 flex-1 rounded-lg border border-line bg-surface px-2 py-1.5" placeholder="search key or text…" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search" />
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={onlyProblems} onChange={e => setOnlyProblems(e.target.checked)} /> only problems</label>
        <button type="button" className="rounded-lg border border-line bg-surface px-3 py-1.5 hover:bg-brand-soft" onClick={() => setTick(t => t + 1)}>Re-scan</button>
        <button type="button" className="rounded-lg border border-line bg-surface px-3 py-1.5 hover:bg-brand-soft" onClick={copyReport}>Copy report</button>
        <span className="text-ink-soft">{visible.length} shown</span>
      </div>

      <div className="mt-2 flex flex-wrap gap-2 text-xs">
        <span className="rounded bg-red-100 px-2 py-0.5">empty</span>
        <span className="rounded bg-amber-100 px-2 py-0.5">same as uz / not translated</span>
        <span className="rounded bg-violet-100 px-2 py-0.5">style (apostrophe, decimal, formula, placeholder)</span>
      </div>

      <section className="mt-3 overflow-x-auto rounded-[14px] border border-line bg-surface">
        <table className="w-full table-fixed text-left text-xs">
          <colgroup><col className="w-[18%]" /><col className="w-[27%]" /><col className="w-[27%]" /><col className="w-[28%]" /></colgroup>
          <thead className="sticky top-0 bg-brand-soft">
            <tr>
              <th className="px-2 py-1.5">key / path</th>
              {LANGS.map(l => <th key={l} className={`px-2 ${lang === l ? 'text-brand underline' : ''}`}>{l}</th>)}
            </tr>
          </thead>
          <tbody>
            {visible.map(r => (
              <tr key={`${r.source}:${r.id}`} className="border-t border-line align-top">
                <td className="break-words px-2 py-1.5 font-mono text-[11px]">
                  {r.id}
                  <div className="font-sans text-[10px] text-ink-soft">{r.source} · {r.group}{r.note ? ` · ${r.note}` : ''}</div>
                </td>
                {LANGS.map(l => {
                  const is = r.issues[l]
                  const v = r.text?.[l] ?? ''
                  return (
                    <td key={l} className={`whitespace-pre-wrap break-words px-2 py-1.5 ${cellClass(is)}`} title={is?.map(i => ISSUE_HELP[i]).join('\n')}>
                      {v || <span className="text-ink-soft">—</span>}
                      <div className="mt-0.5 flex flex-wrap gap-1 text-[10px] text-ink-soft">
                        {v && <span>{v.length} ch</span>}
                        {is?.map(i => <span key={i} className="rounded bg-white/70 px-1 font-semibold text-ink">{ISSUE_LABEL[i]}</span>)}
                      </div>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
