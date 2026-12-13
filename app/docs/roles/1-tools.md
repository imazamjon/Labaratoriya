# Role 1 — Tools / Equipment (lab instruments art + metadata)

## Goal
Draw every lab instrument as a realistic, professional 2D SVG (style of the reference: MrChemCoach — clean glass with subtle highlights, brushed metal, wood rack, rubber hose; NOT cartoonish, no thick black outlines, no faces) and describe it with metadata (`EquipmentDef`) so the engine can drag, snap, fill and inspect it.

## You own
- `src/lab/equipment/**` (one file per item, e.g. `src/lab/equipment/Beaker.tsx`)
- `src/lab/equipment/registry.ts` — replace the stub; export `equipment: Record<EquipmentKind, EquipmentDef>` (keep this export name)
- `src/dev/Equipment.tsx` — playground page, route `#/dev/equipment` (auto-registered by App.tsx)
- `src/i18n/strings/equipment.ts` — UI strings you need (format like src/i18n/strings/common.ts)
Do NOT edit any other file. Shared types `src/contracts/*.ts` are add-only (log additions in docs/progress.md).

## Inputs
- Types: `EquipmentKind`, `EquipmentDef`, `EquipmentViewProps`, `VesselVisual`, `AnchorName` in `src/contracts/types.ts`.
- Effects to nest inside art: `Flame, Bubbles, Steam, Condensation, Precipitate, LiquidSurface, Drip` from `src/anim` (props in `src/contracts/anim.ts`). They may still be stubs that render nothing — that is fine, call them anyway.

## How a View works (pattern)
```tsx
import type { EquipmentViewProps } from '../../contracts/types'
import { Bubbles } from '../../anim'
const W = 120, H = 150                       // must equal EquipmentDef.size
export const BEAKER_INTERIOR = 'M14 20 L14 138 Q14 146 22 146 L98 146 Q106 146 106 138 L106 20 Z'
export function BeakerView({ id, visual }: EquipmentViewProps) {
  const fill = visual?.fill ?? 0
  const top = 146 - fill * (146 - 30)
  return (
    <g>
      <defs><clipPath id={`${id}-in`}><path d={BEAKER_INTERIOR} /></clipPath></defs>
      {/* 1 back glass  2 liquid (clipped)  3 effects (clipped)  4 front glass, highlights, graduations */}
      <g clipPath={`url(#${id}-in)`}>
        {fill > 0 && <rect x={0} y={top} width={W} height={H - top} fill={visual!.liquidColor} />}
        <Bubbles width={W} height={H} intensity={visual?.boiling ?? 0} />
      </g>
    </g>
  )
}
```
Rules: every id inside <defs> MUST be prefixed with the `id` prop (many instances share one <svg>). Draw only in local units 0..W × 0..H. Return a <g>, never an <svg>. No text except printed labels/graduations. Do not draw floor shadows (engine draws them).

## Items (all 22 kinds; sizes in stage units; stage 1600×900; bench line y=760)
| kind | size | must show | anchors | accepts |
|---|---|---|---|---|
| retortStand | 300×560 | heavy base plate, steel rod, boss head + clamp arm + ring | base, clamp, top | clamp: testTube · top: beaker, erlenmeyer |
| bunsenBurner | 120×160 | base, barrel, air-hole collar (rotates with airHole), gas valve knob, red rubber hose off to the left; when `on` draw <Flame> above barrel sized by intensity, coloured by airHole | base, flameTip, grip | — |
| spiritLamp | 90×110 | glass body with spirit, wick, cap; `on` → flame | base, flameTip, grip | — |
| tripod | 180×200 | 3 legs, ring, wire gauze with ceramic centre (orange glow only with `hot`) | base, top | top: beaker, erlenmeyer |
| testTube | 44×230 | thin glass, round bottom, rim, liquid+precipitate+condensation+bubbles+steam, optional paper label (`visual.label`) | base, mouth, grip | mouth: thermometer, dropper, splint |
| testTubeRack | 260×150 | wooden rack, 6 holes | base, slot1..slot6 | slotN: testTube |
| beaker | 120×150 | spout, graduations 50–250 mL | base, mouth, grip | mouth: thermometer, dropper |
| erlenmeyer | 150×200 | conical flask, graduations 100–250 mL | base, mouth, grip | mouth: thermometer, dropper, splint |
| reagentBottle | 80×150 | amber/clear bottle, dropper cap, printed label (`label`) | base, mouth, grip | — |
| dropper | 30×160 | glass tube + rubber bulb; liquid inside (visual.fill, liquidColor) | tip, grip | — |
| thermometer | 24×300 | glass stem, red column up to `reading` °C, scale −10…110 numbers every 10 | tip (bulb), grip | — |
| tongs | 60×240 | steel test-tube holder; `open` moves jaws | tip, grip | — |
| splint | 14×200 | wooden stick; `on` → <Flame color="splint"> at tip | tip, grip | — |
| igniter | 40×190 | piezo lighter with long nozzle; `on` → small flame at tip | tip, grip | — |
| gasCylinderH2 | 110×420 | cylinder, red band, “H₂”, valve wheel, regulator gauge, nozzle; `open` turns wheel | base, nozzle | — |
| gasCylinderO2 | 110×420 | cylinder, blue band, “O₂”, same | base, nozzle | — |
| washBottle | 90×170 | plastic wash bottle, bent nozzle | base, tip, grip | — |
| spatula | 20×180 | steel spatula | tip, grip | — |
| gloves | 110×90 | pair of blue nitrile gloves; `worn` → ghost outline | grip | — |
| goggles | 120×60 | safety goggles; `worn` → ghost | grip | — |
| labCoat | 120×140 | folded white lab coat; `worn` → ghost | grip | — |
| magnifier | 220×220 | round lens frame + glass shine only (engine draws magnified content inside) + small caption slot | — | — |

Metadata per item: `name`, `description`, `safety` as LocalizedText — write uz (Latin, o‘ g‘ with U+2018), ru and en; `isVessel`; `capacityMl` (testTube 25, beaker 250, erlenmeyer 250, reagentBottle 100, dropper 2, washBottle 250); `interiorPath` for vessels (export the path constant too); `draggable` true for all; `z` (furniture 0, heaters 10, vessels 20, tools 30, PPE/hand-held 40).

## Quality checklist (each item)
- Glass: transparent (white ~8–15% opacity), crisp thin rim, 1–2 vertical highlight strips, slightly darker edges, meniscus curve on liquid top, liquid visible through glass.
- Metal: light-dark-light linear gradients; small bolts. Wood: warm gradient + subtle grain. Rubber hose: smooth bezier, darker edge.
- Looks right at 0.5× and 1.5× (min stroke 0.8). `hover` → subtle 2px brand-colour outline at 40% opacity.

## Playground `#/dev/equipment` (required)
Grid of all 22 items on a light bench background with names (useTr). Controls: fill slider, liquid colour (water, CuSO₄ blue rgba(40,110,200,.55), phenolphthalein pink, cloudy blue precipitate), `on` toggle, airHole slider, thermometer reading slider, `open` toggle, "Show anchors" (red dots at anchors, blue dots at accepts anchors).

## Definition of done
- registry.ts exports all 22 kinds with real art and correct size/anchors/accepts/interiorPath.
- Playground renders everything; anchors line up with drawings (verify by screenshot).
- `npx tsc -b` passes; no console errors on #/dev/equipment.
- Entry appended to docs/progress.md listing each item + anchors.
