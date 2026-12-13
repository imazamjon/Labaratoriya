# ZehnUp design system (short)

Mood: modern, serious, premium EdTech with Uzbek identity: Samarkand tile colours, girih 8-point star, islimi vine.
Light theme. The **lab stage stays clean white** (`bg-bench`). Ornament goes only in the app chrome (header stripe, hero, feature cards, dividers, empty states), and sparingly.

## Tokens (`src/index.css`, used as Tailwind classes)
| Token | Value | Use |
|---|---|---|
| `ink` / `ink-soft` / `ink-faint` | #14212d / #4d5a67 / #7b8692 | text / secondary text / meta and disabled only (large text) |
| `surface` / `surface-2` / `canvas` | #fff / #fbf9f4 / #f5f1e8 | cards / recessed ivory / page |
| `line` / `line-strong` | #e4ded2 / #cfc6b5 | hairlines / stronger dividers |
| `brand` (+`-strong`, `-deep`, `-soft`) | #1d4e89 lapis | primary actions, active states |
| `accent` (+`-bright`, `-soft`) | #137c79 turquoise | positive highlights; `-bright` only for decoration |
| `gold` (+`-bright`, `-soft`) | #9a6a1d antique gold | eyebrows, “soon”; `-bright` only for ornaments |
| `terracotta` (+`-soft`) | #a94a28 | rare accent |
| `ok` / `warn` / `danger` (+`-soft`) | #23773f / #b45309 / #b8382a | status; all at least 4.5:1 on white |
| `bench` | #fbfbfa | lab stage background |
| `chip` | #eef0f2 | formula chips |
| `font-sans` / `font-display` | Inter Variable / Manrope Variable | body / headings (bundled; latin + cyrillic subsets) |
| `rounded-card` / `rounded-control` | 16px / 10px | |
| `shadow-card` / `shadow-raised` / `shadow-pop` | | resting / hover / floating (popovers, toasts) |
| `animate-fade-up`, `.zu-skeleton` | | entrance, skeleton shimmer |

Token names from the original scaffold are frozen. Only add new ones.

## Components (`import { … } from '../ui'`)
`Logo` · `GirihPattern` · `IslimiBorder` · `CornerMotif` · `StarMedallion` · `OrnamentBackdrop` · `HoshiyaColumn` · `HoshiyaBand` · `Rosette` · `PeshtoqArch` · `CornerBrackets` · `PageOrnaments` · `AppHeader` (+`LangSwitch`, `Breadcrumbs`) ·
`Button` / `ButtonLink` / `IconButton` · `Card` · `Panel` · `SectionTitle` · `KeyValue(List)` · `Badge` · `Chip` · `Tabs` / `TabPanel` ·
`Segmented` · `ProgressBar` · `ProgressRing` · `Tooltip` · `Popover` · `InspectorCard` · `HazardPill` · `toast()` + `<Toaster/>` ·
`ReagentButton` · `StepItem` / `StepList` · `EmptyState` · `Skeleton(Text)` · `useProgress()` / `readProgress()` (localStorage `zehnup-progress`).
Props are documented in each file's TS interfaces. Illustrations live in `src/assets/art.tsx` (`EmblemMark`, `FlaskTileArt`, `PortalArt`).

## Rules
- Use token classes only. Raw colours are allowed only inside ornament SVGs (`src/assets`).
- Every text goes through `useT()` / `useTr()`. Shared words (levels, hazards, states, units, close) come from `common.ts`.
- Do not give buttons or tabs fixed widths: Russian runs about 30 % longer.
- Focus: every control shows `focus-visible` rings (`focusRing` helper). Toggles use `aria-pressed` / `aria-checked` / `aria-selected`.
- Motion: framer-motion components check `useReducedMotion()`. CSS animations are switched off globally under `prefers-reduced-motion`.
- Do: one ornament per surface, at low opacity (pattern 0.05–0.12). Don't: put ornament on the lab stage, glow on glass, use gold for body text, use emoji icons.
