/**
 * ZehnUp — ANIMATION CONTRACT (owned by the animator agent; signatures frozen, add-only).
 * All visual effect components return an SVG <g> drawn in LOCAL units (0..width, 0..height),
 * so equipment art can nest them inside its own <svg>/<g> and clip them to a vessel interior.
 * Implementations live in src/anim/*. Until implemented, src/anim/index.ts exports safe stubs.
 */
export interface FlameProps { width: number; height: number; intensity: number; airHole?: number; color?: 'gas' | 'spirit' | 'splint' }
export interface BubblesProps {
  width: number; height: number; intensity: number; kind?: 'boil' | 'gas'; seed?: number
  /** (added by animator) y of the liquid surface in local units; bubbles rise from `height` and pop here. Default 0. */
  surfaceY?: number
}
/** Steam rises from the mouth line y = 0 UPWARDS (negative y) about `height` units, spreading over x 0..width. */
export interface SteamProps { width: number; height: number; intensity: number }
export interface CondensationProps {
  width: number; height: number; amount: number; seed?: number
  /** (added by animator) y of the liquid surface; droplets are drawn only above it (headspace wall). Default = height. */
  surfaceY?: number
}
export interface PrecipitateProps {
  width: number; height: number; amount: number; cloudiness: number; color: string; seed?: number
  /** (added by animator) y of the liquid surface; suspended particles stay between surfaceY and height. Default 0. */
  surfaceY?: number
  /** (added by zoom) particle look at high zoom: gelatinous Cu(OH)₂/Fe(OH)₃, curdy AgCl, powder CuO, crystalline BaSO₄/PbI₂. */
  texture?: PrecipitateTexture
}
export type PrecipitateTexture = 'gelatinous' | 'curdy' | 'powder' | 'crystalline'
export interface LiquidSurfaceProps { width: number; y: number; color: string; slosh: number }
export interface DripProps { x: number; y: number; length: number; color: string; /** increment to release one drop */ trigger: number }
export interface PopFlashProps {
  size: number; /** increment to fire once */ trigger: number
  /** (added by animator) tint of the flash/ring, e.g. pale blue '#9fd0ff'. Default: warm yellow-orange. */
  color?: string
}
/** (added by animator) Continuous pouring stream from (x, y) down to (x, y + length) while `active` (bottle tilted over a vessel). */
export interface StreamProps { x: number; y: number; length: number; color: string; active: boolean; /** stream width at the top, default 2.6 */ width?: number }
export interface SparksProps { size: number; trigger: number; /** item lean in degrees (SVG rotate convention); gravity stays screen-down */ tiltDeg?: number }

export type SoundName =
  | 'clink' | 'pop' | 'ignite' | 'gasHiss' | 'boil' | 'drip' | 'pour' | 'click' | 'success' | 'warning' | 'sizzle'

export interface SoundApi {
  play(name: SoundName, opts?: { volume?: number; pitch?: number }): void
  /** Looping sounds (gasHiss, boil): call with level 0 to stop. */
  loop(name: 'gasHiss' | 'boil', level: number): void
  setEnabled(on: boolean): void
  readonly enabled: boolean
}
