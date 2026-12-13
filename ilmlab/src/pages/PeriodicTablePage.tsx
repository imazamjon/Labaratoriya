// Periodic table (#/davriy-jadval): 118 elements, search, filter by type, details with a shell model.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { ELEMENT_CATEGORIES, elementByZ, elements, shellCounts, type ChemElement, type ElementCategory } from '../content/elements'
import { useFormatNumber, useT, useTr } from '../i18n'
import { AppHeader, Card, GirihPattern, IconButton, IslimiBorder, PageOrnaments, cn, focusRing } from '../ui'

/** Tile colours per element type (light tints, text stays ink). */
const catTone: Record<ElementCategory, string> = {
  alkali: 'bg-rose-100 border-rose-300',
  alkaline: 'bg-orange-100 border-orange-300',
  transition: 'bg-yellow-100 border-yellow-300',
  postTransition: 'bg-emerald-100 border-emerald-300',
  metalloid: 'bg-teal-100 border-teal-300',
  nonmetal: 'bg-sky-100 border-sky-300',
  halogen: 'bg-indigo-100 border-indigo-300',
  noble: 'bg-violet-100 border-violet-300',
  lanthanide: 'bg-lime-100 border-lime-300',
  actinide: 'bg-fuchsia-100 border-fuchsia-300',
  unknown: 'bg-slate-100 border-slate-300',
}
const catDot: Record<ElementCategory, string> = {
  alkali: 'bg-rose-400', alkaline: 'bg-orange-400', transition: 'bg-yellow-400', postTransition: 'bg-emerald-400',
  metalloid: 'bg-teal-400', nonmetal: 'bg-sky-400', halogen: 'bg-indigo-400', noble: 'bg-violet-400',
  lanthanide: 'bg-lime-400', actinide: 'bg-fuchsia-400', unknown: 'bg-slate-400',
}

/** "[Ar] 3d6 4s2" → [Ar] 3d⁶ 4s² (real <sup>, readable by screen readers). */
function Config({ config }: { config: string }) {
  return (
    <span className="whitespace-normal">
      {config.split(' ').map((part, i) => {
        const m = part.match(/^(\d[spdf])(\d+)$/)
        return (
          <span key={i} className="mr-1.5 inline-block">
            {m ? <>{m[1]}<sup className="text-[0.7em]">{m[2]}</sup></> : part}
          </span>
        )
      })}
    </span>
  )
}

const norm = (s: string) => s.toLowerCase().replace(/[‘’'`ʻʼ]/g, '').replace(/ё/g, 'е')

function blockOf(el: ChemElement): string {
  if (el.category === 'lanthanide' || el.category === 'actinide') return el.z === 71 || el.z === 103 ? 'd' : 'f'
  if (el.group <= 2 || el.z === 2) return 's'
  if (el.group >= 13) return 'p'
  return 'd'
}

export default function PeriodicTablePage() {
  const t = useT()
  const tr = useTr()
  const fmt = useFormatNumber()
  const [sel, setSel] = useState<number | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState<ElementCategory | null>(null)
  const detailRef = useRef<HTMLDivElement>(null)

  const q = norm(query.trim())
  const matches = useMemo(() => {
    const set = new Set<number>()
    for (const el of elements) {
      if (cat && el.category !== cat) continue
      if (q) {
        const hit = String(el.z) === q || el.symbol.toLowerCase().startsWith(q)
          || Object.values(el.name).some(n => norm(n ?? '').includes(q))
        if (!hit) continue
      }
      set.add(el.z)
    }
    return set
  }, [q, cat])
  const filtering = !!q || !!cat

  // a search with exactly one hit selects it
  useEffect(() => {
    if (q && matches.size === 1) setSel([...matches][0])
  }, [q, matches])

  const select = (z: number) => {
    setSel(z)
    // narrow screens: the details card sits below the scrolling table — bring it into view
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
    }
  }

  const preview = elementByZ(hover ?? sel ?? 0)
  const current = sel ? elementByZ(sel) : undefined

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments spin={false} />
      <AppHeader crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('pt.title') }]} />
      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        {/* ── Intro + search ── */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.06} size={64} fade="left" />
          <div className="relative flex flex-col gap-5 p-5 sm:p-8 lg:flex-row lg:items-end">
            <div className="min-w-0 flex-1">
              <h1 className="m-0 text-[32px] font-extrabold leading-tight text-ink sm:text-[40px]">{t('pt.title')}</h1>
              <p className="mb-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{t('pt.lead')}</p>
            </div>
            <div className="w-full lg:w-[360px]">
              <label htmlFor="pt-search" className="mb-1.5 block text-sm font-semibold text-ink">{t('pt.searchLabel')}</label>
              <div className="relative">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ink-faint" />
                <input
                  id="pt-search"
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder={t('pt.searchPlaceholder')}
                  autoComplete="off"
                  className={cn('h-11 w-full rounded-xl border border-line-strong bg-surface pl-9 pr-3 text-[15px] text-ink placeholder:text-ink-faint', focusRing)}
                />
              </div>
              <p className="mb-0 mt-1.5 min-h-5 text-sm text-ink-soft" aria-live="polite">
                {filtering ? (matches.size ? t('pt.found', { n: matches.size }) : t('pt.noResults')) : ''}
              </p>
            </div>
          </div>
          <IslimiBorder variant="band" tone="gold" height={8} opacity={0.45} />
        </section>

        {/* ── Legend / type filter ── */}
        <div className="mt-5" role="group" aria-label={t('pt.legend')}>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={cat === null}
              onClick={() => setCat(null)}
              className={cn('rounded-full border px-3 py-1.5 text-[13px] font-semibold', cat === null ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-ink hover:border-line-strong', focusRing)}
            >
              {t('pt.allTypes')}
            </button>
            {ELEMENT_CATEGORIES.map(c => (
              <button
                key={c}
                type="button"
                aria-pressed={cat === c}
                onClick={() => setCat(cat === c ? null : c)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] font-semibold text-ink',
                  cat === c ? 'border-brand ring-2 ring-brand/30 ' + catTone[c] : 'border-line bg-surface hover:border-line-strong',
                  focusRing,
                )}
              >
                <span aria-hidden="true" className={cn('size-2.5 rounded-full', catDot[c])} />
                {t(`pt.cat.${c}`)}
              </button>
            ))}
          </div>
        </div>

        {/* ── Table ── */}
        <p className="mb-0 mt-4 text-xs font-medium text-ink-soft lg:hidden">← {t('pt.scrollHint')} →</p>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-line bg-surface p-2 shadow-card sm:p-3 lg:mt-4">
          <div
            className="grid min-w-[880px] gap-[3px]"
            style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))', gridTemplateRows: 'repeat(7, auto) 10px auto auto' }}
          >
            {/* preview in the empty space above the transition metals */}
            <div className="flex items-center gap-4 px-3" style={{ gridColumn: '3 / 13', gridRow: '1 / 4' }} aria-hidden="true">
              {preview ? (
                <>
                  <div className={cn('flex size-[88px] shrink-0 flex-col items-center justify-center rounded-xl border-2', catTone[preview.category])}>
                    <span className="text-xs font-semibold text-ink-soft">{preview.z}</span>
                    <span className="font-display text-[34px] font-extrabold leading-none text-ink">{preview.symbol}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="m-0 truncate font-display text-xl font-bold text-ink">{tr(preview.name)}</p>
                    <p className="m-0 text-sm text-ink-soft">{t(`pt.cat.${preview.category}`)}</p>
                    <p className="m-0 mt-1 text-sm text-ink">
                      A<sub>r</sub> = {preview.massIsotope ? `[${preview.mass}]` : fmt(preview.mass, 3)}
                      <span className="mx-2 text-line-strong">·</span>
                      <Config config={preview.config} />
                    </p>
                  </div>
                </>
              ) : (
                <div>
                  <p className="m-0 font-display text-xl font-bold text-ink">{t('pt.pick')}</p>
                  <p className="m-0 text-sm text-ink-soft">{t('pt.pickLead')}</p>
                </div>
              )}
            </div>

            {elements.map(el => {
              const dim = filtering && !matches.has(el.z)
              const active = sel === el.z
              return (
                <button
                  key={el.z}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${tr(el.name)}, ${el.symbol}, ${el.z}`}
                  onClick={() => select(el.z)}
                  onMouseEnter={() => setHover(el.z)}
                  onMouseLeave={() => setHover(h => (h === el.z ? null : h))}
                  onFocus={() => setHover(el.z)}
                  onBlur={() => setHover(h => (h === el.z ? null : h))}
                  style={{ gridColumn: el.col, gridRow: el.row }}
                  className={cn(
                    'flex h-[60px] min-w-0 flex-col items-center justify-center rounded-md border px-0.5 text-ink transition-[opacity,transform,box-shadow] duration-150',
                    catTone[el.category],
                    dim ? 'opacity-20' : 'hover:-translate-y-0.5 hover:shadow-raised',
                    active && 'z-10 ring-2 ring-brand ring-offset-1',
                    focusRing,
                  )}
                >
                  <span className="text-[10px] font-semibold leading-none text-ink-soft">{el.z}</span>
                  <span className="font-display text-[19px] font-extrabold leading-tight">{el.symbol}</span>
                  <span className="w-full truncate text-center text-[9px] leading-none text-ink-soft">{tr(el.name)}</span>
                </button>
              )
            })}

            {/* f-block placeholders in group 3 */}
            {([['lanthanide', 6, '57–71'], ['actinide', 7, '89–103']] as const).map(([c, row, range]) => (
              <div
                key={c}
                style={{ gridColumn: 3, gridRow: row }}
                className={cn('flex h-[60px] flex-col items-center justify-center rounded-md border border-dashed text-center', catTone[c], filtering && cat !== c && 'opacity-20')}
              >
                <span className="text-[11px] font-bold text-ink">{range}</span>
                <span className="text-[9px] leading-tight text-ink-soft">{t(`pt.cat.${c}`)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Details ── */}
        <div ref={detailRef} className="scroll-mt-20">
          {current && <ElementDetails el={current} onPick={select} onClose={() => setSel(null)} />}
        </div>
      </main>
    </div>
  )
}

function ElementDetails({ el, onPick, onClose }: { el: ChemElement; onPick: (z: number) => void; onClose: () => void }) {
  const t = useT()
  const tr = useTr()
  const fmt = useFormatNumber()
  const shells = shellCounts(el)
  const predicted = el.category === 'unknown'
  const rows: [string, ReactNode][] = [
    [t('pt.z'), el.z],
    [t('pt.mass'), el.massIsotope ? <>[{el.mass}] <span className="text-ink-soft">— {t('pt.massIsotope')}</span></> : fmt(el.mass, 4)],
    [t('pt.protons'), `${el.z} / ${el.z}`],
    [t('pt.period'), el.period],
    [t('pt.group'), el.category === 'lanthanide' || el.category === 'actinide' ? '3 (f)' : el.group],
    [t('pt.block'), t('pt.blockValue', { b: blockOf(el) })],
    [t('pt.config'), <><Config config={el.config} />{predicted && <span className="text-ink-soft">({t('pt.predicted')})</span>}</>],
    [t('pt.shells'), shells.join(', ')],
    [t('pt.phase'), t(`pt.phase.${el.phase}`)],
  ]

  return (
    <Card as="section" className="mt-5" aria-labelledby="pt-detail-name">
      <div className="flex flex-col gap-6 md:flex-row">
        <div className="flex shrink-0 flex-col items-center gap-3">
          <div className={cn('flex size-[120px] flex-col items-center justify-center rounded-2xl border-2', catTone[el.category])}>
            <span className="text-sm font-semibold text-ink-soft">{el.z}</span>
            <span className="font-display text-[48px] font-extrabold leading-none text-ink">{el.symbol}</span>
            <span className="mt-1 text-xs text-ink-soft">{el.massIsotope ? `[${el.mass}]` : fmt(el.mass, 3)}</span>
          </div>
          <ShellModel shells={shells} label={t('pt.atomModel', { name: tr(el.name) })} symbol={el.symbol} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <h2 id="pt-detail-name" className="m-0 text-[28px] font-extrabold leading-tight text-ink">{tr(el.name)}</h2>
              <p className="m-0 mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-soft">
                <span aria-hidden="true" className={cn('size-2.5 rounded-full', catDot[el.category])} />
                {t(`pt.cat.${el.category}`)}
              </p>
            </div>
            <IconButton label={t('pt.prev')} variant="ghost" disabled={el.z === 1} onClick={() => onPick(el.z - 1)}><ChevronLeft /></IconButton>
            <IconButton label={t('pt.next')} variant="ghost" disabled={el.z === 118} onClick={() => onPick(el.z + 1)}><ChevronRight /></IconButton>
            <IconButton label={t('common.close')} variant="ghost" onClick={onClose}><X /></IconButton>
          </div>
          <dl className="m-0 mt-4 grid gap-x-6 gap-y-0 sm:grid-cols-2">
            {rows.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-3 border-b border-line py-2">
                <dt className="text-sm text-ink-soft">{k}</dt>
                <dd className="m-0 text-right text-sm font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Card>
  )
}

/** Bohr-style shell model: nucleus + one ring per shell with its electrons spread evenly. */
function ShellModel({ shells, label, symbol }: { shells: number[]; label: string; symbol: string }) {
  const size = 150
  const c = size / 2
  const r0 = 16
  const step = (c - r0 - 6) / Math.max(shells.length, 1)
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} className="shrink-0">
      {shells.map((n, i) => {
        const r = r0 + step * (i + 1)
        return (
          <g key={i}>
            <circle cx={c} cy={c} r={r} fill="none" stroke="var(--color-line-strong)" strokeWidth={1} />
            {Array.from({ length: n }, (_, k) => {
              const a = (k / n) * Math.PI * 2 - Math.PI / 2
              return <circle key={k} cx={c + r * Math.cos(a)} cy={c + r * Math.sin(a)} r={n > 18 ? 1.8 : 2.4} fill="var(--color-brand)" />
            })}
          </g>
        )
      })}
      <circle cx={c} cy={c} r={r0 - 2} fill="var(--color-gold-soft)" stroke="var(--color-gold-bright)" />
      <text x={c} y={c + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--color-ink)">{symbol}</text>
    </svg>
  )
}
