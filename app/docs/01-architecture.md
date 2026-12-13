# Architecture (read fully before coding)

## Stack
- Vite 8, React 19, TypeScript (strict), Tailwind CSS v4 (`@import "tailwindcss"` + `@theme` tokens in `src/index.css`)
- Routing: `react-router-dom` **HashRouter** (needed for file://)
- State: `zustand`
- UI motion: `framer-motion`; icons: `lucide-react`
- Build: `vite-plugin-singlefile` → `dist/index.html` contains all JS/CSS/images (inline). No network at runtime.

## Folder map
```
app/
  docs/                    TZ documents (this folder)
  src/
    contracts/types.ts     shared data types (LocalizedText, SubstanceDef, EquipmentDef, Lesson, StepGoal …)
    contracts/anim.ts      animation + sound component props
    i18n/                  language provider + per-area strings files
    ui/                    design system components (Button, Card, Tabs, Badge, Ornament, LangSwitch, AppHeader …)
    pages/                 Dashboard, SubjectPage (design) · LessonPage (coder)
    lab/equipment/         SVG art + metadata for every EquipmentKind (registry.ts)
    lab/engine/            simulation store, physics, chemistry rules, step checker (coder)
    lab/LabBench.tsx       lesson workspace: Stage + Inspector + SidePanel (coder)
    anim/                  Flame, Bubbles, Steam, Drip, PopFlash … + sound (animator)
    content/chemistry/     subjects, substances, reactions, 5 lessons (content)
    dev/                   playground pages (#/dev/<name>)
```

## The lab stage (coordinate system)
- One `<svg viewBox="0 0 1600 900">` scaled to the stage container (keep aspect, `preserveAspectRatio="xMidYMid meet"`).
- The bench surface (table top line) is at **y = 760**. Items rest with their `base` anchor on y = 760 unless attached.
- Each placed item is `<g transform="translate(x y)">` + its `View` drawing in LOCAL units `0..size.w × 0..size.h`.
- Anchors (`EquipmentDef.anchors`) are LOCAL points. World point = item position + anchor.
- Attachment: an item can be attached to another item's anchor listed in `accepts` (test tube → rack `slot1`, beaker → tripod `top`, test tube → stand `clamp`, thermometer → vessel `mouth`). When attached, the child follows the parent.

## Data flow
```
content (lessons, substances, reactions)  ──►  engine store (zustand)  ──►  Stage renders equipment Views with props
                                                  ▲        │
                         pointer drag / clicks ───┘        └──► Inspector + SidePanel + sound/anim triggers
```
- Engine state per item: `{ id, kind, x, y, attachedTo?, contents (mol per substance), tempC, wallTempC, flags (on, open, held …) }`.
- Engine tick (requestAnimationFrame, dt seconds × time-speed): heat transfer, boiling, cooling, gas flow, reactions, step goals.
- Engine converts contents → `VesselVisual` (fill, colours, precipitate, bubbles …) for the View.

## Physics/chemistry numbers (use these, keep it real)
- Room 22 °C. Water: c = 4.18 J/(g·K), boils 100 °C, latent heat 2260 J/g. Glass beaker ~100 g, c = 0.84 J/(g·K).
- Bunsen burner useful heat into a vessel on a tripod ≈ 250 W (blue flame), ≈ 120 W (yellow flame). Spirit lamp ≈ 80 W.
- Newton cooling to room air: k ≈ 0.4 W/K for a 250 mL beaker.
- A time-speed control (1×, 5×, 20×) is allowed so heating 150 mL water to boil takes ~1 min at 20×.
- 2H₂ + O₂ → 2H₂O, ΔH = −483.6 kJ (per reaction as written). A 25 mL test tube of 2:1 H₂/O₂ gives ~0.012 g water (tiny droplets).
- Glass at 40–100 °C looks the same as cold glass — never draw a glow on glass; show heat with the inspector and warnings.

## Interaction model (engine + stage, implemented by coder)
- **Drag**: pointerdown on an item → pick up (lift shadow, slight scale), pointermove → follow, pointerup → drop: snap to the nearest compatible `accepts` anchor within 40 units, otherwise rest on the bench (y so that base = 760). Touch and mouse both via Pointer Events; `touch-action: none` on the stage.
- **Tools act by proximity while dragging**: dropper tip over a vessel mouth + click/hold = draw liquid (from a vessel) or release drops (into a vessel); igniter tip near burner top + click = light gas; burning splint near test-tube mouth with H₂/O₂ = pop; thermometer dropped into vessel mouth = reads its temperature; tongs dropped on a vessel = vessel is held by tongs (safe to move when hot).
- **Hover inspector**: pointer over an item for 250 ms (touch: long-press 400 ms) → floating card next to it: name, description, temperature (°C), contents table (formula, name, amount mL/g, state), hazards, one safety line. Keyboard: focus an item (Tab) shows the same card.
- **Safety rules** (engine emits warnings → toast + journal): no goggles when lighting; gas valve open > 5 s without flame; touching vessel > 50 °C without tongs/gloves; heating a closed container; tasting/smelling is never allowed; etc.

## Contracts summary (see the .ts files for exact fields)
- `EquipmentDef` — `{ kind, name, description, safety?, size, isVessel, capacityMl?, interiorPath?, anchors, accepts?, draggable, z, View }`
- `EquipmentViewProps` — props the View receives: `{ id, visual?, on?, intensity?, airHole?, reading?, open?, held?, hover?, dragging?, hot?, worn?, label? }`
- `VesselVisual` — `{ fill, liquidColor, precipitate?, cloudiness?, gasTint?, boiling?, bubbling?, steam?, condensation?, slosh?, label? }`
- Animation components (src/anim) return SVG `<g>` in local units: `Flame, Bubbles, Steam, Condensation, Precipitate, LiquidSurface, Drip, PopFlash, Sparks`; `sound.play(name)`.
- Content: `SubjectDef[]`, `SubstanceDef` map, `ReactionDef[]`, `Lesson[]` exported from `src/content/chemistry/index.ts`.
- i18n: `useT()('key')` for UI strings; `useTr()(localizedText)` for content.
