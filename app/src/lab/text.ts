/**
 * Text helpers for the lab UI: equipment names, journal entries, amounts.
 */
import type { EquipmentKind, Lang, SubstanceId } from '../contracts/types'
import { formatNumber, tr, translate } from '../i18n'
import { displayAmount } from './engine/chemistry'
import { def } from './engine/geometry'
import type { Contents, JournalEntry } from './engine/types'

export function kindName(kind: string, lang: Lang): string {
  try {
    const d = def(kind as EquipmentKind)
    return d ? tr(d.name, lang) : kind
  } catch {
    return kind
  }
}

/** Journal/toast entry → localized text. Vars `a`/`b` hold equipment kinds and are shown as names. */
export function entryText(e: JournalEntry, lang: Lang): string {
  if (e.text) return tr(e.text, lang)
  if (!e.key) return ''
  const vars: Record<string, string | number> = { ...(e.vars ?? {}) }
  for (const k of ['a', 'b']) if (typeof vars[k] === 'string') vars[k] = kindName(vars[k] as string, lang)
  return translate(lang, 'lab.' + e.key, vars)
}

export function amountText(c: Contents, id: SubstanceId, lang: Lang): string {
  const a = displayAmount(c, id)
  const unit = translate(lang, 'lab.unit.' + a.unit)
  const digits = a.value >= 100 ? 0 : a.value >= 10 ? 1 : 2
  let s = `${formatNumber(lang, a.value, digits)} ${unit}`
  if (a.conc != null && a.conc > 0) s += ` · ${formatNumber(lang, a.conc, a.conc < 0.01 ? 4 : 2)} ${translate(lang, 'lab.unit.molL')}`
  return s
}

export function clock(t: number): string {
  const s = Math.floor(t)
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}
