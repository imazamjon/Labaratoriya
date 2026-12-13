# Role 2 — Designer: ZehnUp with national (Uzbek) identity

## Goal
Create the ZehnUp visual identity and design system, and build the Dashboard and the Chemistry subject page.
Mood: modern, serious, premium EdTech — with tasteful Uzbek national identity (Samarkand/Bukhara tilework: lapis blue, turquoise, gold, ivory, terracotta; girih 8-point star geometry, islimi floral borders). Not kitsch, not childish. Light theme. The lab stage itself is clean white (like the MrChemCoach reference); national ornament lives in the app chrome (header, hero, cards, borders, empty states), used sparingly.

## You own
- `src/index.css` (Tailwind v4 `@theme` tokens + globals). Token NAMES already there are a contract (bg-surface, text-ink, text-ink-soft, bg-canvas, border-line, bg-brand, bg-brand-soft, text-accent, text-gold, text-danger, text-warn, text-ok, bg-bench, font-sans, radius-card) — change values, add tokens, never rename/remove.
- `src/ui/**` — design-system components, all exported from `src/ui/index.ts`.
- `src/pages/Dashboard.tsx`, `src/pages/SubjectPage.tsx`
- `src/assets/**` (SVG logo/ornaments as React components or inline SVG; no remote images)
- `src/dev/Ui.tsx` (route `#/dev/ui` — showcase of every component)
- `src/i18n/strings/design.ts` (your UI strings; format like src/i18n/strings/common.ts; write uz, ru, en)
- `docs/design-system.md` (tokens, components, usage rules, do/don't)
- You may run `npm install @fontsource-variable/<font>` (or `@fontsource/<font>`) for fonts — choose fonts that support Latin (incl. oʻ gʻ ʼ) AND Cyrillic. Import them in src/index.css or main via the package (bundled offline). Do not install anything else.

## Components to build in src/ui (typed props, accessible, keyboard-friendly)
1. `Logo` — ZehnUp wordmark + emblem (8-point girih star / stylised flask merged with star). Props: size, variant ('full' | 'mark').
2. `Ornament` — `GirihPattern` (subtle tiled background, opacity prop), `IslimiBorder` (horizontal decorative divider), `CornerMotif`.
3. `AppHeader` — logo (links to #/), breadcrumb slot, right slot; includes `LangSwitch` (uz/ru/en using useLang()) and a `SoundToggle` slot (children).
4. `Button` (variants: primary, secondary, ghost, danger; sizes sm/md/lg; icon support), `IconButton`.
5. `Card`, `Badge` (tones: neutral, brand, ok, warn, danger, gold), `Chip` (formula chip like "NaOH" small grey square in the reference), `Tabs` (underline style like reference: "Experiment | Identify the ion"), `Segmented` (pill segmented control like "O/IGCSE | AS | A Level"), `ProgressBar`, `ProgressRing`, `Tooltip`/`Popover` shell (used by the inspector — export `InspectorCard` layout: title row, subtitle, key/value rows, contents table, hazard pills, safety line), `Toast` system: `src/ui/toast.ts` with `toast(text: string, kind?: 'ok'|'info'|'warn'|'danger')` and a `<Toaster/>` component (place-anywhere, top-right stack, auto-hide 4 s, aria-live).
6. `ReagentButton` — like the reference right panel: formula chip + name, selected state.
7. `StepItem` — lesson step row: number, title, status (todo/active/done), expandable safety notes with ⚠ icon.
8. `Panel`, `SectionTitle` (small uppercase letter-spaced like "REAGENT SHELF"), `KeyValue`.
9. `EmptyState`, `Skeleton`.

## Pages
- Dashboard (`#/`): AppHeader; hero with greeting ("Xush kelibsiz" etc.), short tagline, subtle girih background; subject cards grid: Kimyo (active, with an elegant small illustration — flask in national tile colours), Fizika/Biologiya/Matematika (locked, "Tez orada" badge). "Continue" card showing last lesson if progress exists. Data: `subjects` from src/content/chemistry/index.ts (use `useTr` for names).
- SubjectPage (`#/chemistry`): header with breadcrumb, subject intro, list of the 5 lessons from `lessons` (sorted by `order`): number in a girih-star medallion, title, summary, duration (`common.minutes`), level badge, progress state, Start/Continue button → `#/chemistry/<id>`. While `lessons` is still an empty stub, show 5 skeleton cards (the content agent is filling it now).
- Progress: read `localStorage['zehnup-progress']` = JSON `{ [lessonId]: { done: boolean; stepIndex: number; total: number; updatedAt: number } }` (the coder writes it). Handle missing/invalid JSON.

## Rules
- Use tokens via Tailwind classes; no hard-coded colours in components except inside ornament SVGs.
- Responsive: 375 px, 768 px, 1280 px+. Focus-visible rings. Contrast WCAG AA. `prefers-reduced-motion` respected.
- All text through useT() (keys in design.ts) or useTr() for content.
- Do not touch src/lab/**, src/anim/**, src/content/**, App.tsx, LessonPage.tsx.

## Definition of done
- `#/`, `#/chemistry`, `#/dev/ui` look polished at mobile/tablet/desktop (verify with screenshots).
- docs/design-system.md written. `npx tsc -b` passes. Entry in docs/progress.md.
