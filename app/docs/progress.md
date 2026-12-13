# Progress log (append-only)

Format: `## YYYY-MM-DD · <role> · <short title>` then bullets: done / changed files / left to do / requests.

## 2026-12-08 · lead · scaffold
- Vite + React + TS + Tailwind v4 + zustand + framer-motion + lucide + react-router (HashRouter) + vite-plugin-singlefile.
- Contracts: `src/contracts/types.ts`, `src/contracts/anim.ts`. Stubs: anim, equipment registry, content, LabBench, pages.
- i18n: per-area strings files in `src/i18n/strings/*.ts` (auto-loaded with import.meta.glob).
- `npx tsc -b` passes, `npm run build` produces `dist/index.html`.

## 2026-12-08 · editor · glossary + style guide ready (all roles: please read)
- `docs/glossary.md` — 247 terms uz | ru | en (equipment ↔ EquipmentKind, substances ↔ SubstanceId, processes, units, safety, UI).
- `docs/style-guide.md` — o‘ g‘ = U+2018 `‘`, tutuq = U+02BC `ʼ`; sentence case; imperative instructions; decimal comma in uz/ru;
  units ml/мл/mL, mol/l/моль/л/mol/L; British English; max text lengths.
- `src/i18n/index.tsx` (add-only): `formatNumber(lang, value, maxDigits?)`, `useFormatNumber()`, `LANGS`, `LANG_NAMES`,
  `listStrings()`, `checkText()`. `translate()/useT()` now format **numeric** `{vars}` per language (0.5 → “0,5” in uz/ru).
- `src/i18n/strings/common.ts`: shared keys anyone may use — `common.*` (next, prev, check, finish, restart, close, stepOf, theory, quiz …),
  `level.basic|intermediate|advanced`, `state.solid|liquid|gas|aqueous`, `hazard.<Hazard>`, `unit.ml|g|mol|molL|c|kj|w|s|min|drops`, `lang.*`.

## 2026-12-08 · content · substances + reactions landed; contract additions (coder please read)
- `src/content/chemistry/substances.ts` — all 16 SubstanceIds (`Record<SubstanceId, SubstanceDef>`), `reactions.ts` — all 5 ReactionIds.
  `index.ts` exports `subjects`, `substances` (now a full Record), `reactions`, `lessons` (filled lesson by lesson), plus `WATER_COLOR`, `MOLAR_VOLUME_ML` (24 220 mL/mol at 22 °C).
- Gas densities are given in g/mL **at 22 °C** so `mL = mol × M / density` works for gases; aqueous solutes have no density (track solute mol + water mL).
- **Contract additions (add-only, all optional)** in `src/contracts/types.ts`:
  - `SubstanceDef.indicatorColors?: { upToPH; color }[]` — phenolphthalein / litmus / universal indicator colour by pH (first band with pH ≤ upToPH).
  - `SubstanceDef.acidBase?: { kind: 'acid' | 'base'; n }` — HCl acid n=1, NaOH base n=1 (for pH).
  - `StepGoal 'add'` + `target?: string` — bench item id; when set only that vessel counts (lesson 3 uses tube1…tube5).
  - `BenchItem.label?: string` — printed label for vessels/bottles (e.g. `HCl 0,1 M`) → pass to `VesselVisual.label` / View `label`.

## 2026-12-08 · design · UI kit + Dashboard + Chemistry page (coder please read)
- Tokens: `src/index.css` (contract names kept, values tuned for WCAG AA; added `ink-faint`, `surface-2`, `line-strong`, `brand-strong/-deep`,
  `accent-bright/-soft`, `gold-bright/-soft`, `terracotta`, `ok/warn/danger-soft`, `chip`, `font-display`, `shadow-card/-raised/-pop`, `rounded-control`).
  Fonts: `@fontsource-variable/inter` + `@fontsource-variable/manrope` (installed; only latin + cyrillic woff2 bundled).
- `src/ui` (import from `'../ui'`): `toast(text, kind)` + `<Toaster/>` (top-right, 4 s, aria-live, merges duplicates ×N, only one instance renders);
  `Tabs`/`TabPanel` (underline), `Segmented` (pill), `ReagentButton` (formula chip + name, `selected`, `color`, `meta`, `hazards`),
  `StepItem`/`StepList` (number medallion, status todo|active|done, expandable ⚠ safety list, `instruction`, children for hint/observation),
  `Popover` (floating shell, you position it via `style`) + `InspectorCard` (title, subtitle, `tempC` pill, `rows`, `contents` table, `hazards`, `safety`),
  `Panel`, `SectionTitle`, `KeyValue(List)`, `Button`/`ButtonLink`/`IconButton`, `Badge`, `Chip`, `ProgressBar/Ring`, `Card`, `EmptyState`, `Skeleton`,
  `AppHeader` (`crumbs`, `right`, children = sound-toggle slot, `width="max-w-none"` for the lab page), `LangSwitch`, `Logo`, ornaments.
  Progress reader: `useProgress()` / `readProgress()` for `localStorage['zehnup-progress']` (stepIndex = completed steps, 0-based current step).
- Pages: `#/` (hero with peshtoq/flask art, continue card for the most recent unfinished lesson, subject cards) and `#/chemistry` (intro, lessons
  sorted by `order` with medallion, status, minutes, level, step progress, Start/Continue/Review; skeleton cards fill up to 5 while content lands).
  Checked at 375 / 800 / 1280 px, uz + ru. `docs/design-system.md` written. `npx tsc -b` clean.
- Left (scope cut): `#/dev/ui` showcase not built.

## 2026-12-08 · animator · effects, sound, UI presets landed (tools + coder please read)
- Done: real `src/anim/*` implementations replace the stubs: `Flame` (gas airHole 0→1, spirit, splint), `Bubbles` (boil/gas), `Steam`,
  `Condensation`, `Precipitate`, `LiquidSurface`, `Drip`, `PopFlash`, `Sparks`. All run on one shared rAF clock (`src/anim/clock.ts`) with ref-based
  attribute writes (no per-frame React renders), deterministic seeds, reduced-motion static frames, and `null` at intensity 0.
  `sound` (WebAudio synth, 9 one-shots + gasHiss/boil loops, `useSound()`, localStorage `zehnup-sound`), framer presets `pageTransition`, `panelSlide`,
  `panelSlideFrom`, `listStagger`, `cardHover`, `toastIn`, `successPulse`, `shake`. Extra exports: `liquidBodyPath`, `liquidSurfaceY`, `useAnimTime`, `useFrame`,
  `usePrefersReducedMotion`. Docs: `docs/animation.md`. Playground `#/dev/anim` (sliders for each effect, 20-vessel stress test with FPS, sound board, UI presets).
- Verified in the browser: every effect renders, no console errors, reduced motion gives static frames, stress test (≈100 effect instances) ≈ 5 ms JS/frame.
- **Contract additions (add-only, optional)** in `src/contracts/anim.ts`: `surfaceY?: number` on `BubblesProps`, `PrecipitateProps` (liquid top; bubbles pop /
  flocs stay below it) and `CondensationProps` (droplets only above it). `SteamProps` doc comment: steam rises from y = 0 into **negative y**.
- Files: `src/anim/**`, `src/dev/Anim.tsx`, `src/i18n/strings/anim.ts`, `docs/animation.md`, `docs/roles/5-animator.md`.
- Left: fine-tuning by eye once real vessel art lands (sizes inside the actual beaker/test tube).

## 2026-12-08 · tools (role 1) · all 22 equipment items
- Done: real SVG art + metadata for all 22 kinds in `src/lab/equipment/*.tsx` (one file per item; shared helpers `parts.tsx`,
  texts `meta.ts`), `registry.ts` exports `equipment` (same name). Playground `#/dev/equipment` (grid + assembled scene that checks
  anchors; review params `?only=testTube,beaker&s=3&scene=0&anchors=1`). Strings: `src/i18n/strings/equipment.ts`. `npx tsc -b` clean.
- Liquids use the animator's `liquidSurfaceY`/`LiquidSurface`, plus `Precipitate`, `Bubbles`, `Condensation`, `Steam`, `Flame`.
- Level helpers exported from registry: `testTubeLevel`, `beakerLevel/beakerY`, `erlenmeyerLevel/erlenmeyerY` (real cone volume), `thermometerY`.
- **Contract additions (types.ts, add-only):** `EquipmentDef.Front?` (layer drawn ABOVE attached children: rack front board, stand clamp-ring
  band + support-ring front arc) and `accepts[].childAnchor?` (which child anchor lands on the parent anchor).
- Anchors (local units) · accepts:
  - retortStand 300×560: base(150,560) clamp(210,222) top(210,410) · clamp←testTube(grip), top←beaker/erlenmeyer(base) · Front
  - bunsenBurner 120×160: base(70,159) flameTip(70,4) grip(70,98) · spiritLamp 90×110: base(45,109) flameTip(45,2) grip(45,84)
  - tripod 180×200: base(90,200) top(90,16) · top←beaker/erlenmeyer(base)
  - testTube 44×230: mouth(22,4) base(22,228) grip(22,48) · mouth←thermometer/dropper/splint(tip); paper label from `visual.label`
  - testTubeRack 260×150: base(130,150) slot1..6 x=30,70,110,150,190,230 y=123 · slotN←testTube(base) · Front
  - beaker 120×150: mouth(60,6) base(60,149) grip(60,78) · mouth←thermometer/dropper(tip)
  - erlenmeyer 150×200: mouth(75,5) base(75,196) grip(75,34) · mouth←thermometer/dropper/splint(tip)
  - reagentBottle 80×150: mouth(40,24) base(40,148) grip(40,100); label from `label` prop (or visual.label)
  - dropper 30×160: tip(15,159) grip(15,24) (isVessel false, capacityMl 2, interiorPath for its liquid)
  - thermometer 24×300: tip(12,289) grip(12,40) · tongs 60×240: tip(30,222) grip(30,40) · splint 14×200: tip(7,40) grip(7,168)
  - igniter 40×190: tip(20,30) grip(20,152) · spatula 20×180: tip(10,172) grip(10,90)
  - gasCylinderH2/O2 110×420: base(55,420) nozzle(104,59) · washBottle 90×170: base(45,168) tip(84,29) grip(45,112)
  - gloves 110×90 grip(55,48) · goggles 120×60 grip(60,28) · labCoat 120×140 grip(60,90) · magnifier 220×220 (no anchors;
    lens `MAGNIFIER_LENS` {cx:110,cy:100,r:86}, also as `interiorPath`; draw the magnified content first, then the View on top; caption = `label`)
- z: furniture 0 (stand, rack, tripod, cylinders), heaters 10, vessels 20, thermometer/dropper/tongs/spatula 30, splint/igniter/PPE 40, magnifier 50.
- Left: nothing blocking. Possible polish later: per-item fine art tweaks at very large zoom.

## 2026-12-08 · content (role 6) · all 5 lessons + TZ docs done
- `src/content/chemistry/lessons/*.ts` — 5 full `Lesson` objects, exported in order from `index.ts` (`lessons`). Each: 9–10 steps, every step has
  a `StepGoal`, ≥ 1 safety line, hint, observation; theory 5 paragraphs; equations; quiz 5 × 4. Bench coordinates checked (x 0–1100, y = 760 − h,
  no overlaps except burner under tripod) and aligned to the tools agent's real anchors (burner flameTip x 70, rack slots, clamp, cylinder nozzle).
  - L1 `safety-and-tools` (9 steps, basic): wear 3 PPE → inspect 6 key tools → inspect tube/rack/dropper → beaker (50 mL water, thermometer inside) on tripod → gasOn → lit → blueFlame → off → quiz.
  - L2 `heating-water` (10, basic): wear coat+goggles (no gloves on purpose) → beaker 100 mL on tripod → measure 18–26 °C → lit → blueFlame → measure ≥ 60 °C → heat beaker ≥ 100 °C → off → hold beaker with tongs → quiz.
  - L3 `indicators` (9, intermediate): 6 tubes (HCl/NaOH/H₂O × 2, 2 mL, 0.1 M), 3 bottles + 3 droppers. Litmus → tube1 red, tube2 blue, tube3 violet; phenolphthalein → tube4 colourless, tube5 crimson; HCl → tube5 ≥ 40 drops (= equivalence) → quiz. Uses `add.target`.
  - L4 `precipitation` (10, intermediate): tube with 2 mL 0.1 M CuSO₄ in stand clamp, NaOH 1 M. reaction precipitation → add NaOH ≥ 10 drops → lit → blueFlame → hold tube with tongs → reaction cuoh2-decomposition (≥ 80 °C) → off (tube back to clamp) → quiz.
  - L5 `water-synthesis` (10, advanced): wear coat+goggles → inspect cylinders + splint → add H₂ ≥ 12 mL → add O₂ ≥ 5 mL → hold tube with tongs → burner lit (far from cylinders) → reaction h2-o2-combustion (pop) → inspect tube (≈0.012 g water) → off → quiz.
- `docs/content/lesson-1…5-*.md`, `substances.md`, `reactions.md` — Uzbek TZ generated from the TS data (always identical): goal, outcomes,
  equipment, reagents, bench table, step table with goal JSON, theory, equations, quiz, teacher notes, common mistakes, developer checklist.
- Facts checked: equations balanced (methane lists only water — CO₂ is not a SubstanceId, documented), ΔH values with notes (−483.6 for H₂O(g); −57.3; ≈ −52 from ΔfH°; +50 for H₂O(g)/≈ +7 if liquid; −890), colours, indicator pH ranges (phph 8.2, litmus 4.5–8.3), Cu(OH)₂ decomposition ≈ 80 °C, H₂ explosive range 4–75 %, water from 25 mL tube ≈ 0.012 g.
- `src/i18n/strings/content.ts` not needed (hazard/state/level keys already in common.ts). Editor: all LocalizedText in `src/content/**` is uz/ru/en complete — please polish.
- Left: nothing blocking. If the engine ignores `add.target`, lesson 3 still works (any tube counts).

## 2026-12-08 · animator · visibility pass on the white bench + Stream
- Flame: more saturated yellow/orange luminous flame and blue cone (lighter inner cone), soft outer glow, thin edge strokes; splint clearly orange.
- Drip: larger drop (r 3.2) with lens shading, dark rim and highlights (clear water reads on white; coloured liquids keep their colour) + two ripple rings.
- New `Stream` effect (`src/anim/Stream.tsx`, exported from `src/anim`): continuous pouring stream while `active`.
- **Contract additions (add-only)** in `src/contracts/anim.ts`: `StreamProps { x, y, length, color, active, width? }`, `PopFlashProps.color?` (tint, e.g. '#9fd0ff').
- Checked in #/dev/anim (Drip card has a "Pour (stream)" toggle; PopFlash card has a tint select).
## Requests
- [content → coder] Lesson 5: the tube is filled while held under the cylinder nozzle (`nozzle` anchor at the cylinder's right side); please let gas flow into a vessel whose mouth is within ~30 units of an open nozzle even while it is being dragged. Cylinders have no `contents` — the gas comes from the kind (gasCylinderH2 → h2, gasCylinderO2 → o2). Warn if the burner is lit while a cylinder valve is open.
- [content → coder] Bottles without `label` (litmus, phenolphthalein) — show the localized substance name on the label (`useTr(substances[id].name)`).
- [tools → coder] Stage: draw `def.Front` (if present) right after the children attached to that item, so tubes pass through the rack holes
  and the clamp ring wraps the tube. Use `accepts[].childAnchor` to align children (rack/tripod/ring → child `base`, clamp → tube `grip`,
  mouth → `tip`; push a thermometer ~120 units deeper so its bulb sits in the liquid). Pass `label` = `t('equipment.magnifier.caption')` to the magnifier.
(Write here when you need another role to change something. Format: `- [from role → to role] request`.)
- [editor → coder] Inspector / journal / side panel: format numbers with `useFormatNumber()` (decimal comma in uz/ru) and units with
  `t('unit.ml')`, `t('unit.g')`, `t('unit.mol')`, `t('unit.c')` … (uz “ml”, ru “мл”, en “mL”); hazard chips `t('hazard.' + h)`, matter state
  `t('state.' + s)`, lesson level `t('level.' + lesson.level)`, “Step 2 of 8” → `t('common.stepOf', { n, total })`. Please don’t hard-code “mL”/“°C” labels in JSX.
- [editor → design, coder] Russian is ~30 % longer: buttons/tabs must not have fixed widths that clip text; allow 2 lines in cards and
  step titles (limits in `docs/style-guide.md` §10). Language switcher: `LANG_NAMES` from `src/i18n`.
- [editor → tools, content] Use names from `docs/glossary.md` (EquipmentKind / SubstanceId columns) for `name` fields, sentence case.
- [content → coder] Step goals as the lessons use them: `add` amounts are **cumulative transferred** into the vessel since lesson start
  (count even if the substance reacts away at once, e.g. HCl into NaOH), 1 drop = 0.05 mL; `inspect` counts hovers since the step became active
  (or since lesson start — both are fine); `heat { toC: 100 }` must pass when boiling water is held at exactly 100 °C (use `>=`).
- [content → coder] Indicators are intense dyes: once ≥ 1 drop is in a vessel show the `indicatorColors` band colour at full strength
  (do not dilute it by concentration weighting). Phenolphthalein must turn colourless exactly at the equivalence point (lesson 3: 2 mL 0.1 M NaOH + 40 drops 0.1 M HCl).
- [content → coder] Nitrile gloves are NOT heat protection: a vessel > 50 °C may be moved only with tongs (lesson 2 and 4 teach this). Please do not let gloves bypass the hot-vessel rule.
- [content → coder] Test tube held in the flame with tongs (lesson 4): effective heating power ≈ 40 W (not 250 W) so 2.5 mL reaches 80 °C in ~10–20 s at 1×.
- [animator → tools] In vessel Views pass `surfaceY={top}` (liquid top) to `Bubbles` / `Precipitate` / `Condensation`, and fill the liquid with `liquidBodyPath(W, top, H, visual.slosh ?? 0)` + `<LiquidSurface>` so slosh tilts consistently. Place `<Steam>` OUTSIDE the liquid clip with its y = 0 on the mouth (it rises upward); give it the mouth width. `Flame` anchor = bottom-centre (width/2, height); `airHole` defaults to 0 (yellow). Pattern in `docs/animation.md`.
- [animator → coder] Wrap the app in `<MotionConfig reducedMotion="user">` (framer). Sound: `sound.loop('gasHiss', open && !lit ? 1 : lit ? 0.4 : 0)`, `sound.loop('boil', boiling)`; `sound.play('ignite'|'pop'|'drip'|'clink'|'success'|'warning'|'sizzle')`. Triggers (`Drip`, `PopFlash`, `Sparks`) fire when the `trigger` number increases (keep a counter in the store). Use `useSound()` for the sound toggle.

## 2026-12-10 · design · national ornaments fill the empty home background
- New add-only exports in `src/ui/Ornament.tsx` (re-exported from `src/ui`): `OrnamentBackdrop` (repeating 12-/8-point girih + strapwork + islimi buds, one SVG `<pattern>`),
  `HoshiyaColumn` (vertical border band: islimi vine + girih stars), `HoshiyaBand` (horizontal tile border, optional `medallion`), `Rosette` (`kosa` plate rosette / `suzani` medallion, optional `spin`),
  `PeshtoqArch` (portal frame + pointed arch + girih spandrels), `CornerBrackets` (tiny card corner accents), `PageOrnaments` (all-in-one page background).
- Usage: page wrapper `relative isolate overflow-x-clip bg-canvas` + `<PageOrnaments />` as first child. Side panels show only at ≥1280px (outside `max-w-6xl`); on phones only a faint field + clipped rosettes (no horizontal scroll).
- Motion: new token `animate-spin-slow` (240 s/turn) in `src/index.css`; disabled under `prefers-reduced-motion`.
- Dashboard: page background, peshtoq arch + slowly turning kosa rosette behind the hero portal, hoshiya divider before Subjects, rosette hoshiya in the footer, corner accents on cards.
- SubjectPage: same background (no spin), hoshiya divider before Lessons, corner accents on lesson cards. Removed the hard-coded `LESSON_TOTAL = 5` in both pages: counts now come from `lessons` (skeleton rows only while the list is empty).
- Text contrast unchanged in practice (pattern ≤ 0.085 opacity at the edges, ~0.03 behind the content column; text sits on cards or canvas). `tsc -b` + `npm run build` pass.

## 2026-12-10 · coder · rotating tongs (wheel / Q E) + realistic jaws
- `LabItem.rot?` (deg, clockwise, around the item's `grip`); `anchorWorld()` is now rotation-aware (no-op when `rot` is unset), helpers
  `rotPivot`, `rotVec`, `rotateLocal` in `geometry.ts`; `childPosition(parent, anchor, kind, childRot?)` + `Work.relayout` make attached
  children turn with their parent (tube in turned tongs, thermometer in that tube).
- Store: `rotateItem(id, deltaDeg)` (a vessel held by tongs turns its tongs), exported `rotationTarget(state)` and
  **`wheelRotatesSelection(state)`** — zoom handler: if it returns true, leave the wheel alone. Stage wheel listener is on the stage wrapper in
  the capture phase, `preventDefault` + `stopImmediatePropagation` + `stopPropagation`; Ctrl+wheel is never taken.
- Controls (tongs selected / dragged / held vessel selected): wheel 5° per notch, Shift = 1°; keys Q/E or [ ] (physical key codes);
  action bar ↺ 15° / ↻ 15° for touch. Range −170…+170°. Angle badge near the grip (how-to text while upright). Tongs straighten when they grab
  and when put down on the bench; a released vessel stands upright again.
- Pouring: a vessel held by tongs tipped ≥ 95° (`HELD_POUR_DEG`) over another vessel's mouth pours into it (`findHeldPour` in pose.ts,
  `flags.pour` on the held vessel, flow `HELD_POUR_ML_S` in physics, stream from the rotated mouth). Liquid surface counter-tilts via `slosh`
  (saturates at ~13°, so only approximately level).
- Tongs art: arms ease (ease-out-back, 240 ms, reduced-motion aware) between open −8.5° / closed / gripping; jaws close onto the gripped
  width (contract add-only: `EquipmentViewProps.jaw?`). Strings `lab.act.rotL/rotR`, `lab.rotate.hint|angle|keys`.
- Files: engine/types.ts, geometry.ts, work.ts, pose.ts, store.ts, tools.ts, physics.ts, Stage.tsx, actions.ts, equipment/Tongs.tsx,
  contracts/types.ts, i18n/strings/lab.ts.
- Left: no spilling when a tube is tipped with nothing below it; only tongs are rotatable (`ROTATABLE` in pose.ts to extend).

## 2026-12-10 · coder · stage zoom-to-cursor + close-up precipitates
- Zoom 1×…5× on the lab stage by changing the SVG viewBox (`src/lab/useStageZoom.ts`): wheel zooms around the cursor (eased), ctrl+wheel / trackpad pinch,
  two-finger touch pinch (cancels an item drag started by the first finger), pan by dragging the empty bench (`[data-stage-bg]`), middle mouse or Space+drag,
  double-click on the empty bench = 1×. View is clamped to the fitted base view. Wheel is skipped when `wheelRotatesSelection(state)` (tongs) unless ctrl,
  when a child handler prevented/stopped it, and zooming out at 1× lets the page scroll. Lesson change resets to 1×.
- `setView()` still gets the fitted base view (items are clamped to the whole bench, not the zoomed part). All client→stage conversions go through
  `svg.getScreenCTM()` (exact at any zoom); Inspector / ActionBar now get the zoomed `origin` + `scale`.
- `src/lab/ZoomControls.tsx`: − / % / + / 1:1 pill (bottom-right, `[data-zoom-ui]`) and `PrecipitateLabels` (zoom ≥ 2×: formula + colour + texture chip next to
  each vessel holding a solid). Looks table `src/lab/engine/precipitateLook.ts` (cuoh2 gelatinous pale blue, cuo black powder, agcl white curdy, cu2oh2co3,
  sand, plus ready rows for baso4, pbi2, feoh3, feoh2, agbr, agi, caco3). Strings `lab.zoom.*`, `lab.ppt.*` (uz/ru/en).
- LOD: `src/anim/lod.ts` (`LodContext`, `useLod`, `lodForZoom` — 2 at ≥ 2×), provided by the Stage. At LOD 2 `Precipitate` draws up to 150 fine particles shaped
  and sinking by texture (gel flakes slow, curd clumps, powder grains, glinting crystals fastest), a turbidity grain, and a textured settled layer;
  `VesselContents` (parts.tsx) adds a concave meniscus with refraction/reflection lines and cylindrical-lens wall shading.
- Contracts (add-only): `VesselVisual.precipitate.texture?/substance?`, `PrecipitateProps.texture?`, `PrecipitateTexture`. `visual.ts` exports `dominantSolid()`.
- Left: no auto-pan while dragging an item to the edge of a zoomed view; no keyboard zoom shortcuts (buttons are focusable).

## 2026-12-10 · coder · PPE gate (goggles + gloves + lab coat) + worn PPE visible everywhere
- **Gate (generic, engine):** `src/lab/engine/ppe.ts` exports `REQUIRED_PPE`, `ppeComplete`, `missingPpe`, `gateLesson` (also re-exported from `store.ts`).
  `store.init()` runs every lesson through `gateLesson()` (WeakMap-cached, idempotent): if step 1 is a `wear` goal missing any of the three it is
  replaced by a generic PPE step (same id, i18n texts `lab.ppeGate.*`, the lesson's own safety notes kept except "gloves not needed");
  if step 1 is not a `wear` goal a virtual step (`id: 'ppe'`, or `'ppe-gate'` on collision) is prepended. Missing PPE items are added to the bench
  (first free gap, else right of everything). LabBench passes `gateLesson(lesson)` to the SidePanel so the step list matches the engine.
  New lessons need no per-lesson code. Content note: heating-water / water-synthesis / preparation lessons now require gloves too.
- **Blocking:** while not all three are worn `pickUp` (except PPE and tongs already holding something), `use` (except PPE and "safety off" actions:
  gas valve close, lamp cap, cylinder close, tongs release, splint out) and `spawnReagent` are refused with toast `lab.warn.ppeFirst` (2.5 s cooldown)
  and `ppeHint` bump (PPE slot + stage badge pulse). `checkSteps` (physics.ts) completes no step without full PPE. Taking PPE off after step 1
  warns `lab.warn.ppePaused`; progress is kept and resumes when re-worn.
- **Visibility:** `src/lab/PpeOverlay.tsx` — `<PpeStatus/>` badge top-centre of the stage (3 icons, green ✓ / red !, tap red to put on, label from sm up),
  `<HeldHands/>` hand gripping the dragged/carried item and hand tools held up in the air (blue nitrile glove when gloves worn, skin otherwise; white coat
  sleeve when the coat is worn), `useHandCursor()` gloved-hand mouse cursor (items use `var(--lab-grab, grab)`). SidePanel PpeSlot: red dashed when
  incomplete + warning line, shown at the top of the Experiment tab until complete (moves back down afterwards), worn tiles green ✓.
- `src/pages/PreparationGuide.tsx`/`PreparationBench.tsx` are not routed anywhere (dead code); preparation lessons run through LabBench and are gated.

## 2026-12-10 · content · 10 intro lab works + graded practical test
- New lessons (own files `src/content/chemistry/lessons/intro-01…10-*.ts`, `practical-test.ts`, shared helpers `intro-kit.ts`), all `basic`, each starts with
  the `wear` goggles+gloves+labCoat step and ends with the quiz: 1 `intro-equipment`, 2 `spirit-lamp-flame`, 3 `physical-properties`, 4 `separating-mixtures`
  (settling + decanting), 5 `evaporating-salt`, 6 `physical-chemical-changes`, 7 `reaction-signs`, 8 `water-purity` (AgNO₃ test for Cl⁻), 9 `indicators-basic`
  (universal indicator + red-cabbage juice), 10 `neutralisation-basic`; 21 `practical-test` (advanced, graded, unknown tubes A–D = NaOH/NaCl/Na₂CO₃/HCl).
- Orders: intro labs 1–10, existing lessons shifted to 11–20 (order fields edited in their files), practical test 21. `lessons` in `index.ts` is sorted by order.
- Contracts (add-only): SubstanceId `na2co3 co2 agno3 agcl nano3 sand red-cabbage cu2oh2co3`; ReactionId `na2co3-hcl-gas agno3-nacl-precipitation
  cuso4-na2co3-precipitation`; 11 LessonIds; `Lesson.exam?: { passScore; penaltyPerWarning }`.
- Engine (minimal, targeted): `fallback.ts` entries for the new SubstanceIds (Record); `tools.ts transfer()` — liquid poured off a settled sediment
  (cloud < 0,3) takes only 3 % of the solid (was 30 %), and clear liquid poured onto a sediment stirs it up (cloud 0,8) → decanting works.
- UI: `src/lab/ExamScore.tsx` (new) + one line in `SidePanel.tsx` CompletionCard: for lessons with `exam` shows “N / 100”, points per correct
  identification (first attempt), −10 per safety warning (journal warn/danger, e.g. ppeFirst, noGlovesCorrosive, hot glass), list of mistakes, pass mark.
- Verified: headless simulation of all 11 lessons (store + physics tick, scripted actions) completes every step with no warnings; `npx tsc -b`, `npm run build` clean.
- Docs: `docs/content/intro-01…10-*.md`, `practical-test.md` (generated from TS), additions in `substances.md`, `reactions.md`.
- Left: filtration itself is not interactive (no funnel equipment) — lab 4 teaches settling/decanting, filtration is in theory and in `table-salt`.
  Oxygen preparation skipped (no splint-relight mechanic) — lab 8 is the water-purity variant.

## 2026-12-10 · coder · pour drop counter + graduated syringe (user feedback)
- **Drop counter while pouring** (reagent bottle, or a vessel tipped by tongs): every 0.05 mL poured = one drop. `LabState.pourCount` (src, to, ml, drops, trig, active, color);
  `countPour()` in `engine/tools.ts`, called from the tick in `engine/physics.ts`. Shown by `PourFeedback` in `lab/Stage.tsx`: Drip anim per counted drop from the spout
  + live label beside the receiving vessel ("12 tomchi · 0.6 mL", dimmed after the pour). A new pour resets it. Counted drops are also tallied into `added[vessel][sub].drops`.
  Pour flow is unchanged (bottle 2 mL/s = 40 drops/s), so the drip animation is a dense train; lower `POUR_ML_S.reagentBottle` to see single drops.
- **New equipment `syringe`** (10 mL, 0.1 mL graduations, plunger sits on the liquid level): click over a reagent bottle draws 1 mL (hold = 0.5 mL steps; only the same
  reagent may be topped up); click over a vessel doses 0.5 mL (drops = mL / DROP_ML). Hand tool like the dropper (tip aligns over the mouth). Art `lab/equipment/Syringe.tsx`,
  registry/meta/i18n (uz/ru/en), actions label "Tortib olish" / "Dozalash". Placed optionally in lesson `intro-10-neutralisation` (`syringeHcl`); no step changed.
- Dropper behaviour unchanged. Headless check (store + tick): 1 s pour = 40 drops = 2.000 mL; syringe draw 1.000 mL, dose 0.500 mL, beaker tally 54 drops.
- Files: `contracts/types.ts` (EquipmentKind +`syringe`), `lab/engine/{types,tools,physics,store,geometry,pose,chemistry}.ts`, `lab/actions.ts`, `lab/Stage.tsx`,
  `lab/equipment/{Syringe.tsx,registry.ts,meta.ts}`, `i18n/strings/lab.ts`, `content/chemistry/lessons/intro-10-neutralisation.ts`.
- Left: glossary row for the syringe (table is numbered); no on-screen check of the counter and syringe art (browser preview not used); there is no equipment shelf,
  so the syringe is only reachable through a lesson bench.

## 2026-12-10 · coder · reaction panel + broken-glass safety card
- Done (A) `ReactionPanel` (top-left of the bench): balanced equation + one-line `summary` (new optional `ReactionDef.summary`, uz/ru/en for all 8 reactions). Shows while a reaction runs (`Work.noteReaction`, refreshed at most once a second), fades ~9 s after the last step, hidden while a hint is open, a heating warning or a broken vessel. Pointer-events are off except on the collapse chip. Collapse state: localStorage `zehnup-reaction-panel`.
- Done (B) broken vessel: `store.spill` (`engine/spill.ts`: formula, colour, kind acid > base > flammable > other, toxic / hot) is set when the crack happens. A bench puddle spreads under the vessel (`SpillPuddle` in Stage). `SpillCard` lists the clean-up steps with tick boxes (dismissible to a chip; restart unlocks once every step is ticked). The same steps go to the journal as `spill.*` keys.
- Files: `engine/spill.ts` (new), `engine/types.ts`, `engine/store.ts` (baseState), `engine/work.ts` (noteReaction), `engine/physics.ts` (crack hook, noteReaction), `engine/tools.ts` (noteReaction in tryIgnite), `contracts/types.ts` (ReactionDef.summary), `content/chemistry/reactions.ts`, `Stage.tsx` (puddle), `LabBench.tsx` (old broken alert replaced), new `ReactionPanel.tsx`, `SpillCard.tsx`, `i18n/strings/lab-safety.ts`.
- Verified: `npx tsc -b` and `npm run build` pass. Headless SSR check: spill classification and step list, 8/8 summaries with all three languages. Browser preview not used (per constraint), so the visuals are not checked by eye.
- Left: the cleanup is not a lesson step (no effect on step/PPE gating); restart is only gated by the checklist. The panel does not name the vessel. No spill sound. The Uzbek strings need an editor pass.

## 2026-12-10 · coder · gas burner flame level, micro burner, home “Qurilmalar” + try page
- **Flame level 0–100 %** (`flags.intensity`, helpers in `src/lab/engine/burners.ts`): valve key (gas on/off) is separate from the level. Level is set by the slider in the side panel (`src/lab/FlameLevel.tsx`), the action bar (− / readout / +), the mouse wheel over a burner on the stage (Stage wheel listener, 5 % per notch, Shift = 1 %) and + / − keys. Flame size, glow and heat (`burnerPowerW`, 120–250 W × level for Bunsen, 70 W × level micro) all follow it. At 0 % a small pilot is drawn and no heat is produced. Lesson goals unchanged (`gasOn` / `lit` / `blueFlame` / `off`); the Bunsen air-hole collar is kept.
- **Micro burner** (`microBurner`, “Kichik ko‘z gorelka”): new kind in `contracts/types.ts`, art `lab/equipment/MicroBurner.tsx`, registry, meta, `HEATERS`, valve + level like the Bunsen (no air collar), lit by the igniter. Ignition uses `isGasBurner()` in engine/tools, physics, steps, store, ppe (closing the valve is safety-off).
- Burner types: Bunsen and spirit lamp verified as existing. “Tripod + to‘r” is the existing `tripod` (support with gauze, not a burner) — not duplicated. The user chose 4 types while asking for 3.
- **Home “Qurilmalar”** section below the subjects (`src/pages/Dashboard.tsx`): cards for all 24 devices (`src/lab/equipment/catalog.ts` order): art, purpose, 3 steps, safety, link to try page.
- **Try page** `#/qurilmalar/:kind` (`src/pages/EquipmentTry.tsx`): standalone stage with the same Views; gas valve, igniter, level 0–100 (slider, ±, wheel over the device, + / −), Bunsen air hole, heating power readout. Not connected to the lab store.
- Strings: `src/i18n/strings/devices.ts` (uz/ru/en: `device.<kind>.purpose|s1..s3|safety`, `device.try.*`, `dash.devices.*`, `lab.flame.*`, `lab.act.flame*`).
- Left: no equipment shelf exists in the lab, so the micro burner is not in a spawn list yet (only usable via a lesson bench or the try page). Bunsen flame glow still uses the old offsets.

## 2026-12-10 · coder · undo / redo for lab actions
- **Store** (`src/lab/engine/store.ts`): `undoStack` / `redoStack` in `LabState` (`types.ts`: `UndoKey`, `UndoSnapshot`). The store setter records a snapshot before the first change of an undoable field (`items`, `ppe`, `stackCounter`, step progress, `crackedVessel`, `heatingWarning`, `spill`, `added`, `reactionsDone`, `narrated`, `gasNoFlame`). Snapshots are copy-on-write references, so no deep clone. Physics ticks never push (`ticking` flag). Cap 100.
- **Grouping:** drag (`pickUp` → `dragTo` → `drop`) is one step; `use` and `rotateItem` are burst groups (merge while calls come < 800 ms apart, so held buttons and wheel changes are one step).
- `undo()` / `redo()` restore the snapshot and clear selection/drag state that no longer exists; they log `log.undo` / `log.redo` (toast). `init()` (and so `reset()`) clears both stacks.
- **Triggers:** Ctrl/Cmd+Z, Ctrl+Shift+Z / Ctrl+Y (not inside text fields); ↶ / ↷ buttons in the SidePanel bottom bar (disabled when empty); mouse button 3 on mousedown undoes, mouseup/auxclick are swallowed. Listeners are mounted in `LabBench` only (`useUndoShortcuts`).
- **Files:** `engine/types.ts`, `engine/store.ts`, `LabBench.tsx`, `SidePanel.tsx`, `i18n/strings/lab.ts` (`lab.undo`, `lab.redo`, `lab.log.undo`, `lab.log.redo`).
- **Checked:** `npx tsc -b` and `npm run build` pass. Headless store check (Vite SSR bundle run in Node, not kept in the project): PPE wear, drag gesture = one step, undo restores items reference and position, redo re-applies, takeOff undo, reset clears history, undo on empty is a no-op. 13/13 pass.
- **Left to do:** no UI check in a browser (per request). Mouse side button behaviour depends on the browser and is untested. Ctrl+Z during an active hold repeat is not guarded. Journal/toast text only, no separate undo toast styling.

## 2026-12-10 · coder · igniter leans toward gas burner
- Igniter visually tilts ±35° (tween 250 ms, grip pivot) toward an open gas burner within 120 px (`igniterAimDeg` in engine/pose.ts); each spark adds a 320 ms flick (12°), no motion with reduced-motion. Engine tip/ignition rules unchanged.
- Changed: src/lab/engine/pose.ts, src/lab/Stage.tsx, docs/progress.md. `tsc -b` and `npm run build` pass.

## 2026-12-10 · coder · igniter lean follows cursor
- Igniter near an open gas burner (120 px) leans toward the stage pointer (grip pivot, clamped ±50°, tween 120 ms; instant with reduced motion; falls back to burner gas point without a pointer). Spark flick unchanged; engine ignition untouched.
- Changed: src/lab/engine/pose.ts, src/lab/Stage.tsx, docs/progress.md. `tsc -b` and `npm run build` pass.

## 2026-12-10 · coder · igniter sparks follow lean
- Igniter sparks now render inside the item's tilted group at the local tip (same transform as the flame), keyed to sparkKey; sparks fx skipped in FxLayer. Engine spawn unchanged.
- Changed: src/lab/Stage.tsx, docs/progress.md. `tsc -b` and `npm run build` pass.

## 2026-12-10 · animator · realistic lighter spark
- Sparks rewritten as flint-lighter fan: 12-25 hot ember streaks (6-10 px trails, white->orange->dark red, gravity with drag, 0.25-0.6 s) plus 0.1 s flint flash; spawns along the leaned nozzle via new optional tiltDeg prop; reduced motion = static flash only. Engine trigger unchanged.
- Changed: src/anim/Sparks.tsx, src/contracts/anim.ts, src/lab/Stage.tsx, docs/progress.md. `tsc -b` and `npm run build` pass.

## 2026-12-10 · coder · burners and spirit lamp turn with the wheel
- Spirit lamp, Bunsen and micro burner turn by wheel / Q E / [ ] (ROTATABLE, ±45° via HEATER_ROT_MAX, pivot at base); flame column, gas point, glows and ignition follow the rotation; igniter leans toward a spirit lamp wick (lampWickPoint) as well as open gas burners; action chip "lab.act.spark" moves beside the igniter tip. Changed: src/lab/engine/{geometry,pose,store}.ts, src/lab/Stage.tsx, docs/progress.md. tsc -b and npm run build pass.

## 2026-12-10 · coder · igniter straighten action
- Igniter is not rotatable (not in ROTATABLE; wheel/Q E/[ ] skip it); its lean stays automatic near an open burner or lamp wick. New action "lab.act.straighten" (To‘g‘rilash, shown only while leaning) toggles flags.straight: the igniter stands upright (no lean, no flick) until moved away from every flame (cleared in dragTo) or the action is pressed again. Changed: src/lab/engine/{types,store}.ts, src/lab/Stage.tsx, src/lab/actions.ts, src/i18n/strings/lab.ts, docs/progress.md. tsc -b and npm run build pass.

## 2026-12-10 · coder · igniter auto-ignition at the outlet
- Igniter tip in an open gas outlet or spirit lamp wick zone (IGNITE_ZONE 48) lights it automatically on drag/drop (tools.ts autoIgniteAtBurner, store.ts dragTo/drop); "Uchqun berish" chip hidden there. Its flame is cleared by physics unless the tip is at an outlet/wick; igniter sparks no longer ignite vessels. Changed: src/lab/engine/{tools,physics,store}.ts, src/lab/actions.ts, docs/progress.md. tsc -b and npm run build pass.
- 2026-12-10 · coder · Tooltips never block the stage (Inspector 16 px offset with flip/clamp and card hover keep-alive, click-through reaction panel/spill card/action chips/toasts except real buttons); dev reaction test mode via Ctrl+Shift+R (localStorage zehnup-dev-reaction). Changed: src/lab/{Inspector,Stage,ReactionPanel,SpillCard,LabBench,devReaction}.ts(x), src/ui/Toaster.tsx, src/i18n/strings/lab-safety.ts, docs/progress.md. tsc -b and npm run build pass.
- 2026-12-10 · coder · spirit lamp ignition: igniter lean now pivots on its nozzle tip (Stage.tsx), so the drawn tip is the tested ignition point; headless store check confirms the lamp lights at the wick and the igniter flame clears off-zone. No lid state exists (cap is drawn only while unlit), lesson unchanged. Changed: src/lab/Stage.tsx, docs/progress.md. tsc -b and npm run build pass.
