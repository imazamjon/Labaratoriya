/**
 * Compact process panel, top-left of the bench: the balanced equation of the reaction that is happening now and
 * one plain-language line (what is oxidised / precipitates / gives off gas, what triggers it).
 * Pointer-events are off except on the collapse chip and the chevron, so it never blocks dragging items. It fades ~9 s
 * after the last reaction step and is hidden while a lesson hint is open (the hint already explains the step).
 * Dev test mode (Ctrl+Shift+R, see devReaction.ts) forces a sample NaOH + HCl panel that stays visible.
 */
import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { tr, useLang, useT } from '../i18n'
import { allReactions } from './engine/chemistry'
import { useLab } from './engine/store'
import { useDevReaction } from './devReaction'

const STORAGE_KEY = 'zehnup-reaction-panel'
const FADE_MS = 9000
const SAMPLE_EQUATION = 'NaOH + HCl → NaCl + H₂O'

function readCollapsed(): boolean {
  try { return localStorage.getItem(STORAGE_KEY) === '1' } catch { return false }
}
function saveCollapsed(v: boolean): void {
  try { localStorage.setItem(STORAGE_KEY, v ? '1' : '0') } catch { /* storage unavailable */ }
}

export default function ReactionPanel() {
  const note = useLab(s => s.reactionNote)
  const hidden = useLab(s => s.hintOpen || !!s.crackedVessel || !!s.heatingWarning)
  const devOn = useDevReaction()
  const { lang } = useLang()
  const t = useT()
  const [collapsed, setCollapsed] = useState(readCollapsed)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!note) { setVisible(false); return }
    setVisible(true)
    const id = window.setTimeout(() => setVisible(false), FADE_MS)
    return () => window.clearTimeout(id)
  }, [note])

  // test mode: sample content, always shown (rendering only)
  let equation: string
  let summary: string | undefined
  if (devOn) {
    equation = SAMPLE_EQUATION
    summary = t('lab.rx.devSummary')
  } else {
    const rx = note ? allReactions().find(r => r.id === note.id) : undefined
    if (!rx || hidden) return null
    equation = rx.equation
    summary = rx.summary ? tr(rx.summary, lang) : undefined
  }
  const shown = devOn || visible

  const toggle = () => {
    const v = !collapsed
    setCollapsed(v)
    saveCollapsed(v)
  }
  const pe = shown ? 'pointer-events-auto' : 'pointer-events-none'

  return (
    <div
      aria-live="polite"
      className={`pointer-events-none absolute left-2 top-2 z-20 max-w-[min(17rem,calc(100%-1rem))] transition-opacity duration-700 ${shown ? 'opacity-100' : 'opacity-0'}`}
    >
      {collapsed ? (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={false}
          aria-label={t('lab.rx.show')}
          className={`${pe} flex items-center gap-1 rounded-full border border-line bg-surface/80 px-2.5 py-1 text-xs font-semibold text-ink-soft shadow-card backdrop-blur-sm`}
        >
          {t('lab.rx.chip')} <ChevronDown size={14} aria-hidden="true" />
        </button>
      ) : (
        <div className="rounded-xl border border-line bg-surface/80 px-3 py-2 shadow-card backdrop-blur-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-faint">{t('lab.rx.title')}</span>
            <button
              type="button"
              onClick={toggle}
              aria-expanded={true}
              aria-label={t('lab.rx.hide')}
              className={`${pe} rounded-md p-0.5 text-ink-soft hover:bg-surface-2`}
            >
              <ChevronUp size={14} aria-hidden="true" />
            </button>
          </div>
          <p className="mt-0.5 text-sm font-semibold leading-snug text-ink">{equation}</p>
          {summary && <p className="mt-1 text-xs leading-snug text-ink-soft">{summary}</p>}
        </div>
      )}
    </div>
  )
}
