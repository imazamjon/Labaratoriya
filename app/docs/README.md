# ZehnUp — START HERE (for any AI agent or developer)

> **O‘zbekcha qisqacha:** ZehnUp — STEM fanlari uchun virtual laboratoriya ilovasi. Hozir faqat **Kimyo** (5 ta dars).
> Ish 6 ta rolga bo‘lingan. Har bir rol o‘z TZ faylini o‘qiydi (`docs/roles/*.md`) va faqat o‘z fayllarini o‘zgartiradi.
> Har ish oxirida `docs/progress.md` ga nima qilinganini yozing.

This file is the entry point. Read it fully, then read **your role file** in `docs/roles/`, then `docs/01-architecture.md`.
Product requirements: `docs/00-brief.md`. Read them before writing code.

## 1. Project in one paragraph
ZehnUp is a web app (Vite + React + TypeScript + Tailwind) with a virtual chemistry lab. Home page (dashboard) shows STEM
subjects; only **Chemistry** is available, with **5 lessons**. A lesson page shows a realistic 2D lab bench (SVG) on the left
and a control panel on the right (steps, reagent shelf, safety, theory, quiz). The student can **drag every item**
(vessels, dropper, burner, igniter, tongs, thermometer, gloves …). **Hovering an item shows an inspector** with its name,
temperature and contents. Languages: Uzbek (main), Russian, English. Output: one offline HTML file (`dist/index.html`).

## 2. Commands (run inside the `app/` folder)
| Command | What it does |
|---|---|
| `npm install` | install dependencies (already done) |
| `npm run dev` | dev server at http://127.0.0.1:5173 (hash routes: `#/`, `#/chemistry`, `#/chemistry/<lessonId>`) |
| `npx tsc -b` | type check — **must print nothing and exit 0 before you finish** |
| `npm run build` | type check + build → `dist/index.html` (single file, works offline by double-click) |

Dev playground pages (create your own file in `src/dev/`; it becomes a route automatically):
`src/dev/Equipment.tsx` → `#/dev/equipment`, `src/dev/Anim.tsx` → `#/dev/anim`, `src/dev/Ui.tsx` → `#/dev/ui`, `src/dev/I18n.tsx` → `#/dev/i18n`.

## 3. Roles and file ownership (IMPORTANT: edit only files you own)
| # | Role | Role file | Owns (may create/edit) |
|---|---|---|---|
| 1 | Tools / equipment artist-engineer | `docs/roles/1-tools.md` | `src/lab/equipment/**`, `src/dev/Equipment.tsx`, `src/i18n/strings/equipment.ts` |
| 2 | Designer (ZehnUp, national style) | `docs/roles/2-design.md` | `src/index.css`, `src/ui/**`, `src/pages/Dashboard.tsx`, `src/pages/SubjectPage.tsx`, `src/assets/**`, `src/dev/Ui.tsx`, `src/i18n/strings/design.ts` |
| 3 | Coder (senior engineer, integrator) | `docs/roles/3-coder.md` | `src/lab/**` except `src/lab/equipment/**`, `src/pages/LessonPage.tsx`, `src/App.tsx`, `src/main.tsx`, `vite.config.ts`, `package.json`, `src/i18n/strings/lab.ts` |
| 4 | Editor / translator (uz, ru, en) | `docs/roles/4-editor.md` | `src/i18n/index.tsx`, `src/i18n/strings/common.ts`, `src/dev/I18n.tsx`, `docs/glossary.md`; may fix **only the ru/en (and uz spelling) text values** in every other strings file and in `src/content/**` |
| 5 | Animator (motion + sound) | `docs/roles/5-animator.md` | `src/anim/**`, `src/dev/Anim.tsx`, `src/i18n/strings/anim.ts` |
| 6 | Content author (lesson TZ + data) | `docs/roles/6-content.md` | `docs/content/**`, `src/content/**`, `src/i18n/strings/content.ts` |

Shared files: `src/contracts/types.ts`, `src/contracts/anim.ts`. **Add-only** (new optional fields or new union members).
Never rename or delete anything there. Write every addition into `docs/progress.md`.

## 4. Rules for every agent
1. Read before you write. Never overwrite a file you do not own. If another role must change something, write a request in `docs/progress.md` under "Requests".
2. Import shared types only from `src/contracts/types.ts` and `src/contracts/anim.ts`.
3. No network at runtime: no CDN links, no web fonts from URLs, no remote images. Everything must be in the bundle.
4. Every visible text must be translatable: UI strings via `useT()` + your area strings file; content text via `LocalizedText` + `useTr()`.
5. Uzbek text uses the Latin alphabet with the correct apostrophes: **o‘ g‘** use U+2018 (‘), the glottal stop uses U+02BC (ʼ) — e.g. `ta’lim` → `taʼlim`.
6. TypeScript strict. No `any` unless unavoidable (comment why). `npx tsc -b` must pass.
7. Respect `prefers-reduced-motion`. Keyboard must work (focus visible, Enter/Space activate).
8. Do not add heavy libraries. Allowed: react, react-router-dom, zustand, framer-motion, lucide-react, tailwind, `@fontsource/*` packages. Ask (in progress.md) before adding others.
9. When finished: run `npx tsc -b`, append a short entry to `docs/progress.md` (date, role, what changed, what is left).

## 5. Order of work
All roles start at the same time using the contracts + stubs. Stubs already exist so everything compiles:
`src/anim/index.ts` (animator replaces), `src/lab/equipment/registry.ts` (tools replaces), `src/content/chemistry/index.ts`
(content replaces), `src/lab/LabBench.tsx` (coder replaces), `src/pages/*` (design / coder replace).
The coder integrates everything at the end and owns the final build.
