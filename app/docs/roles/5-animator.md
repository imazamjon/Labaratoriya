# Role 5 — Animator (lab effects, UI motion, sound)

## Goal
Realistic, subtle, performant lab effects that equipment art nests inside its SVG, plus UI motion presets and synthesized sound. Realism over drama (a real lab, not a cartoon). 60 fps with 20+ effects on screen.

## You own
- `src/anim/**` — keep `src/anim/index.ts` exporting exactly: `Flame, Bubbles, Steam, Condensation, Precipitate, LiquidSurface, Drip, PopFlash, Sparks, sound, pageTransition` (+ you may add more exports).
- `src/dev/Anim.tsx` — playground `#/dev/anim` with sliders for every prop of every effect, on a white bench background, inside sample glass outlines.
- `src/i18n/strings/anim.ts` (strings for your playground, uz/ru/en).
- `docs/animation.md` — what each effect does, props, performance notes, how to add one.
Contracts: `src/contracts/anim.ts` props are frozen (add-only).

## Technical rules
- Every effect returns an SVG `<g>` drawn in LOCAL units (0..width, 0..height); the caller positions and clips it. No <svg> root, no HTML.
- Unique ids: use React `useId()` for gradients/filters (sanitize ':' characters).
- One shared animation clock: `src/anim/clock.ts` — a single requestAnimationFrame loop with subscribe/unsubscribe (hook `useAnimTime()`), paused when `document.hidden`. Do NOT start one rAF per component. Prefer mutating SVG attributes via refs inside the shared loop over React re-render per frame for heavy effects (Bubbles, Condensation, Steam).
- Deterministic randomness from `seed` (mulberry32) so layouts are stable between renders.
- `prefers-reduced-motion: reduce` → static representative frame (still show state: e.g. bubbles drawn but not moving).
- intensity 0 → render nothing (return null) to save work.

## Effects (props in src/contracts/anim.ts)
- `Flame` — Bunsen: airHole 0 = tall yellow-orange luminous wavy flame; airHole 1 = shorter, steady blue cone with lighter inner cone (realistic Bunsen). `color='spirit'` pale blue-yellow soft flame; `'splint'` small orange flame with flicker. Anchor: bottom-centre of the flame = (width/2, height). Additive glow via gradient, soft flicker.
- `Bubbles` — kind 'boil': many bubbles nucleating at the bottom, growing as they rise, popping at the surface; intensity scales count/speed. kind 'gas': fewer, smaller steady streams.
- `Steam` — translucent white wisps rising from the top (y=0) upwards and dissipating; intensity 0..1.
- `Condensation` — tiny droplets on the inner glass wall (circles with highlight), amount 0..1, a few slowly slide down and merge.
- `Precipitate` — cloudiness (suspended particles drifting) + settled layer at the bottom with height ∝ amount; colour prop (e.g. pale blue Cu(OH)₂, black CuO).
- `LiquidSurface` — meniscus line at y with a light highlight; slosh −1..1 tilts the surface and decays (caller passes the value).
- `Drip` — a drop forms at (x,y), detaches and falls `length` units each time `trigger` increments; small splash ring at the end.
- `PopFlash` — when trigger increments: brief bright flash + expanding ring + tiny sparks, ~350 ms.
- `Sparks` — piezo igniter spark burst on trigger.
- UI motion presets (framer-motion): `pageTransition` (keep), plus `panelSlide`, `listStagger`, `cardHover`, `toastIn`, `successPulse`, `shake` (warning).
- `sound`: WebAudio synthesized (no audio files): clink (glass), pop (H₂ pop — sharp, short), ignite (piezo click + whoosh), gasHiss (loop, filtered noise), boil (loop, bubbling), drip, pour, click, success (soft two-tone), warning, sizzle. Lazy AudioContext on first user gesture; master volume; `setEnabled`, persisted in localStorage 'zehnup-sound'.

## Definition of done
- All effects implemented and visible in #/dev/anim; smooth with 20 instances (check with the browser performance or by eye); reduced-motion works.
- `npx tsc -b` passes; docs/animation.md written; progress entry.
