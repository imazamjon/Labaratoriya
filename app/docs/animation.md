# Animation & sound (owner: animator)

Import everything from `src/anim`. Props: `src/contracts/anim.ts`. Playground: `#/dev/anim`.

## Rules every effect follows
- Returns an SVG `<g>` in LOCAL units. The caller positions it with `<g transform="translate(..)">` and clips it to the vessel interior.
- Gradient ids come from `useId()` (sanitised), so many instances can share one `<svg>`.
- `intensity` / `amount` of 0 → renders `null` and does no clock work.
- `prefers-reduced-motion: reduce` → a static, representative frame (bubbles are drawn but don't move). One-shot effects show a short static frame.
- `seed` gives a deterministic layout (mulberry32).

## Effects
| Effect | Box / anchor | Notes |
|---|---|---|
| `Flame` | 0..width × 0..height, **bottom-centre (width/2, height)** sits on the burner top | `color` `'gas'` (default) / `'spirit'` / `'splint'`. For gas: `airHole` 0 (default) gives a tall wavy yellow flame, 1 gives a short steady blue cone with an inner cone, and values in between cross-fade. Height scales with `intensity`. |
| `Bubbles` | liquid body: 0..width × `surfaceY`..height | `kind` `'boil'`: bubbles nucleate at the bottom, grow and pop at `surfaceY`; below 0.45 some collapse on the way up. `'gas'`: 1–3 steady streams. Pass `surfaceY` = the liquid top (optional prop that I added). |
| `Steam` | source line y = 0, x 0..width; **rises into negative y** about `height` units | Put y = 0 on the vessel mouth, outside the liquid clip. Pale blue-grey so it shows on the white bench. |
| `Condensation` | wall above the liquid: 0..width × 0..`surfaceY` (default: the whole height) | Droplets with a highlight. About 1 in 11 is a "runner" that slides down in spurts, merges with droplets in its path and re-forms at the top. |
| `Precipitate` | liquid body: 0..width × `surfaceY`..height | `cloudiness`: haze plus drifting, settling flocs. `amount`: settled layer at the bottom, about 32 % of the depth at 1. `color` is any CSS colour (e.g. Cu(OH)₂ `#7db7e4`, CuO `#202024`). |
| `LiquidSurface` | x 0..width at height `y` | Meniscus line plus a highlight. `slosh` > 0 raises the left side. The caller animates the decay. Use `liquidBodyPath(width, y, bottom, slosh)` for the liquid fill so it tilts the same way. |
| `Drip` | the drop forms at (x, y) and lands at (x, y + length) | Every increase of `trigger` → swell, detach, fall under gravity, then a splash ring. Up to 3 drops in flight. |
| `Stream` | falls from (x, y) to (x, y + length) | While `active` (bottle tilted over a vessel) it draws a continuous thin stream that thins as it falls, wobbles slightly and leaves ripple rings where it lands. When `active` goes false the tail falls away. Optional `width` (default 2.6). |
| `PopFlash` | 0..size², centred | Every increase of `trigger` → flash, ring and sparks, about 350 ms. Optional `color` tint, e.g. pale blue `#9fd0ff` (default warm). |
| `Sparks` | 0..size², centred, horizontal arc | Every increase of `trigger` → blue-white arc (about 120 ms) and hot particles. |

Vessel art pattern:
```tsx
<g clipPath={`url(#${id}-in)`}>
  <path d={liquidBodyPath(W, top, H, v.slosh ?? 0)} fill={v.liquidColor} />
  <LiquidSurface width={W} y={top} color={v.liquidColor} slosh={v.slosh ?? 0} />
  <Precipitate width={W} height={H} surfaceY={top} amount={v.precipitate?.amount ?? 0} cloudiness={v.cloudiness ?? 0} color={v.precipitate?.color ?? '#7db7e4'} />
  <Bubbles width={W} height={H} surfaceY={top} intensity={v.boiling ?? 0} />
  <Bubbles width={W} height={H} surfaceY={top} intensity={v.bubbling ?? 0} kind="gas" />
  <Condensation width={W} height={H} surfaceY={top} amount={v.condensation ?? 0} />
</g>
<g transform={`translate(${mouthX} ${mouthY})`}><Steam width={mouthW} height={120} intensity={v.steam ?? 0} /></g>
```

## Sound (`sound`, `useSound()`)
`sound.play(name, { volume, pitch })` covers clink, pop, ignite, drip, pour, click, success, warning and sizzle. `sound.loop('gasHiss' | 'boil', level)` runs a loop, and level 0 stops it. Everything is synthesised with WebAudio, so there are no audio files. The AudioContext is created on the first pointer or key gesture; calls made before that are ignored, but loops remember their level. `setEnabled` is saved to localStorage `zehnup-sound` and `setVolume` to `zehnup-sound-volume`. The context is suspended while the tab is hidden.

## UI motion presets (framer-motion)
`pageTransition`, `panelSlide` / `panelSlideFrom(side)`, `listStagger.container` + `.item`, `cardHover`, `toastIn`, `successPulse`, `shake`. Spread them onto motion components, e.g. `<motion.aside {...panelSlide}>`. To replay `successPulse` or `shake`, re-key the element. Wrap the app in `<MotionConfig reducedMotion="user">`.

## Performance
- **One shared rAF loop** (`src/anim/clock.ts`). `useFrame(draw, animate)` mutates SVG attributes through refs, so there is no React render per frame. The loop pauses while `document.hidden`, and the clock does not advance then. `useAnimTime()` is available for light consumers.
- No SVG filters: soft edges come from gradients only. Each bubble, puff or floc is one element moved with a single `transform` write. Condensation writes only the droplets that changed.
- One-shot effects subscribe only while they are playing.
- Measured in `#/dev/anim` (stress test: 20 vessels × 5 effects, about 100 instances): about 5 ms of JS per frame.

## Adding an effect
1. Add the props to `src/contracts/anim.ts` (add-only) and log the change in `docs/progress.md`.
2. Create `src/anim/MyEffect.tsx`. The outer component returns `null` when the effect is off; the inner component uses `useSvgId`, `usePrefersReducedMotion` and `useFrame` (or `useBurst` + `useOnIncrement` for trigger-based effects).
3. Export it from `src/anim/index.ts` and add a card to `src/dev/Anim.tsx`.
