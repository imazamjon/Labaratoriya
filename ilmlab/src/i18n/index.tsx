/**
 * Editor (tahrirchi) agent owns src/i18n/index.tsx and reviews every src/i18n/strings/*.ts file.
 * UI strings live in per-area files src/i18n/strings/<area>.ts, each:
 *   export default { 'area.key': { uz: '…', ru: '…', en: '…' } } satisfies Record<string, LocalizedText>
 * Each agent writes ONLY its own area file (see docs/01-architecture.md) → no edit conflicts.
 * API (frozen):
 *   useLang() -> { lang, setLang }
 *   useT()    -> t(key, vars?)  ('{n}' placeholders)
 *   tr(text, lang) / useTr()    for LocalizedText content objects
 * Added (editor):
 *   formatNumber(lang, value, maxDigits?) / useFormatNumber()  → '0,1' (uz/ru) · '0.1' (en), see docs/style-guide.md §6
 *   LANGS, LANG_NAMES, listStrings(), checkText()                → used by the audit page #/dev/i18n
 * Missing key/lang → falls back to uz, then to the key itself (never crash).
 * Writing rules: docs/style-guide.md · terminology: docs/glossary.md
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang, LocalizedText } from '../contracts/types'

const modules = import.meta.glob('./strings/*.ts', { eager: true }) as Record<string, { default: Record<string, LocalizedText> }>
const strings: Record<string, LocalizedText> = Object.assign({}, ...Object.values(modules).map(m => m.default))

const STORAGE_KEY = 'zehnup-lang'

export const LANGS: Lang[] = ['uz', 'ru', 'en']
/** Language names written in their own language (for switchers). */
export const LANG_NAMES: Record<Lang, string> = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' }

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved
  } catch { /* storage unavailable */ }
  return 'uz'
}

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'uz', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  // keep <html lang> in sync (also on first load, so screen readers and hyphenation use the right language)
  useEffect(() => { try { document.documentElement.lang = lang } catch { /* no DOM */ } }, [lang])
  const value = useMemo(() => ({
    lang,
    setLang(l: Lang) {
      setLangState(l)
      try { localStorage.setItem(STORAGE_KEY, l) } catch { /* ignore */ }
      document.documentElement.lang = l
    },
  }), [lang])
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

export function translate(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  const entry = strings[key]
  let text = entry ? (entry[lang] || entry.uz) : key
  if (vars) for (const [k, v] of Object.entries(vars)) text = text.split(`{${k}}`).join(typeof v === 'number' ? formatNumber(lang, v) : String(v))
  return text
}

export function useT() {
  const { lang } = useLang()
  return (key: string, vars?: Record<string, string | number>) => translate(lang, key, vars)
}

export function tr(text: LocalizedText | undefined, lang: Lang): string {
  if (!text) return ''
  return text[lang] || text.uz || ''
}

export function useTr() {
  const { lang } = useLang()
  return (text: LocalizedText | undefined) => tr(text, lang)
}

/**
 * Locale-aware number: decimal comma for uz/ru, dot for en; thousands separated by a no-break space (uz/ru) or comma (en)
 * only from 10 000 up. Trailing zeros are dropped (0.10 → '0,1'). Minus is the real minus sign '−'.
 */
export function formatNumber(lang: Lang, value: number, maxDigits = 2): string {
  if (!Number.isFinite(value)) return String(value)
  const neg = value < 0
  const fixed = Math.abs(value).toFixed(Math.max(0, Math.min(10, maxDigits)))
  let [int, frac = ''] = fixed.split('.')
  frac = frac.replace(/0+$/, '')
  if (int.length > 4) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : ' ')
  const out = frac ? `${int}${lang === 'en' ? '.' : ','}${frac}` : int
  return neg && out !== '0' ? `−${out}` : out
}

export function useFormatNumber() {
  const { lang } = useLang()
  return (value: number, maxDigits?: number) => formatNumber(lang, value, maxDigits)
}

/** For the editor's audit page: every key and which languages are missing. */
export function auditStrings() {
  return Object.entries(strings).map(([key, t]) => ({ key, missing: (['uz', 'ru', 'en'] as Lang[]).filter(l => !t[l]) }))
}

/** Every UI string with the area file it comes from; `dupIn` lists other files that define the same key (conflict). */
export function listStrings(): { key: string; file: string; text: LocalizedText; dupIn: string[] }[] {
  const owners: Record<string, string[]> = {}
  for (const [path, mod] of Object.entries(modules)) {
    const file = path.replace('./strings/', '')
    for (const key of Object.keys(mod.default ?? {})) (owners[key] ??= []).push(file)
  }
  return Object.entries(strings).map(([key, text]) => {
    const files = owners[key] ?? ['?']
    return { key, file: files[files.length - 1], text, dupIn: files.slice(0, -1) }
  })
}

export type TextIssue =
  | 'missing'          // empty value
  | 'same-as-uz'       // ru/en identical to uz (probably untranslated)
  | 'uz-apostrophe'    // o'/g' or ta'lim written with a wrong character (' ’ ʻ `)
  | 'uz-cyrillic'      // Cyrillic letters inside Uzbek text
  | 'ru-latin'         // Russian text that has no Cyrillic at all (probably English/Uzbek copy)
  | 'decimal'          // 0.1 in uz/ru or 0,1 in en
  | 'placeholder'      // {vars} differ between languages
  | 'ascii-formula'    // H2O, CuSO4 … written without subscripts
  | 'too-long'         // longer than the limit in docs/style-guide.md §10 (checked by the audit page)

const FORMULA_ASCII = /\b(H2O|H2|O2|CO2|CuSO4|Cu\(OH\)2|Na2SO4|CH4|H2SO4)\b/
/** Values that may legitimately be identical in all languages. */
const SAME_OK = new Set(['IlmLab.uz', 'pH', 'O‘zbekcha', 'Русский', 'English'])

/** Equations / formulas / numbers only (e.g. 'HCl + NaOH → NaCl + H₂O', '100 °C') — identical in every language. */
function isFormulaOnly(s: string) {
  return /^[\sA-Za-z0-9₀-₉⁰-⁹⁺⁻()[\]+→⇌↓↑·=−–.,:%°×/]+$/.test(s) && !/[a-z]{3,}/.test(s)
}

/** Style checks used by #/dev/i18n (see docs/style-guide.md). Returns issues per language. */
export function checkText(text: LocalizedText | undefined): Partial<Record<Lang, TextIssue[]>> {
  const out: Partial<Record<Lang, TextIssue[]>> = {}
  const add = (l: Lang, i: TextIssue) => { (out[l] ??= []).includes(i) || out[l]!.push(i) }
  if (!text) { LANGS.forEach(l => add(l, 'missing')); return out }
  const vars = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(',')
  for (const l of LANGS) {
    const s = text[l] ?? ''
    if (!s.trim()) { add(l, 'missing'); continue }
    if (SAME_OK.has(s.trim())) continue
    const formula = isFormulaOnly(s)
    if (l !== 'uz' && s === text.uz && /[a-z]{4,}/i.test(s) && !formula) add(l, 'same-as-uz')
    if (vars(s) !== vars(text.uz ?? '')) add(l, 'placeholder')
    if (FORMULA_ASCII.test(s)) add(l, 'ascii-formula')
    if (formula) {
      if (l !== 'en' && /\d\.\d/.test(s)) add(l, 'decimal')
      if (l === 'en' && /\d,\d(?!\d\d)/.test(s)) add(l, 'decimal')
      continue
    }
    if (l === 'uz') {
      // o‘/g‘ must use U+2018; tutuq belgisi must use U+02BC (moʼtadil after o is legal, so ʼ is not flagged after o/g)
      if (/[OoGg]['’ʻ`]/.test(s) || /[a-z]['’ʻ`‘][a-z]/i.test(s.replace(/[OoGg]‘/g, ''))) add(l, 'uz-apostrophe')
      if (/[Ѐ-ӿ]/.test(s)) add(l, 'uz-cyrillic')
      if (/\d\.\d/.test(s)) add(l, 'decimal')
    }
    if (l === 'ru') {
      if (/[A-Za-z]{4,}/.test(s) && !/[Ѐ-ӿ]/.test(s)) add(l, 'ru-latin')
      if (/\d\.\d/.test(s)) add(l, 'decimal')
    }
    if (l === 'en' && /\d,\d(?!\d\d)/.test(s)) add(l, 'decimal')
  }
  return out
}
