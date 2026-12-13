/**
 * ZehnUp — animation & sound public API (owner: animator). Import from 'src/anim' only.
 * Effects return an SVG <g> in LOCAL units — nest them inside equipment art (see docs/animation.md).
 * Props are defined in src/contracts/anim.ts.
 */
export { Flame } from './Flame'
export { Bubbles } from './Bubbles'
export { Steam } from './Steam'
export { Condensation } from './Condensation'
export { Precipitate } from './Precipitate'
export { LiquidSurface, liquidBodyPath, liquidSurfaceY } from './LiquidSurface'
export { Drip } from './Drip'
export { Stream } from './Stream'
export { PopFlash } from './PopFlash'
export { Sparks } from './Sparks'

export { sound, useSound } from './sound'
export type { ZehnSoundApi } from './sound'

export {
  pageTransition, panelSlide, panelSlideFrom, listStagger, cardHover, toastIn, successPulse, shake, easeOut,
} from './motion'

export {
  subscribe as subscribeFrame, getTime as getAnimTime, useAnimTime, useFrame,
  usePrefersReducedMotion, prefersReducedMotion, setReducedMotionOverride,
} from './clock'
export type { FrameCallback } from './clock'
export { mulberry32 } from './util'
export { LodContext, useLod, lodForZoom, type Lod } from './lod'
