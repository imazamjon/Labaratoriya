/**
 * How real precipitates look (used when the stage is zoomed in): particle texture + colour name (i18n key).
 * Keyed by SubstanceId string so future solids (AgCl, BaSO₄, PbI₂, Fe(OH)₃ …) only need a row here
 * plus their real colour in substances.ts.
 */
import type { PrecipitateTexture } from '../../contracts/anim'
import type { SubstanceId } from '../../contracts/types'

export interface PrecipitateLook {
  texture: PrecipitateTexture
  /** i18n key of the colour name: `lab.ppt.color.<colorKey>` */
  colorKey: string
  /** real-life colour, used only when the substance has no colour of its own */
  color: string
}

export const PRECIPITATE_LOOK: Record<string, PrecipitateLook> = {
  cuoh2: { texture: 'gelatinous', colorKey: 'paleBlue', color: '#7fb6e6' },     // Cu(OH)₂ — голубой студенистый
  cuo: { texture: 'powder', colorKey: 'black', color: '#1b1b1b' },              // CuO — чёрный порошок
  agcl: { texture: 'curdy', colorKey: 'white', color: '#f4f4f0' },              // AgCl — белый творожистый
  agbr: { texture: 'curdy', colorKey: 'paleYellow', color: '#f1ecc0' },
  agi: { texture: 'curdy', colorKey: 'yellow', color: '#efe08a' },
  baso4: { texture: 'crystalline', colorKey: 'white', color: '#f6f6f4' },       // BaSO₄ — белый мелкокристаллический
  caco3: { texture: 'crystalline', colorKey: 'white', color: '#f5f4ef' },
  pbi2: { texture: 'crystalline', colorKey: 'brightYellow', color: '#f4cf1c' },  // PbI₂ — ярко-жёлтый («золотой дождь»)
  feoh3: { texture: 'gelatinous', colorKey: 'rustyBrown', color: '#9a4a1c' },   // Fe(OH)₃ — красно-бурый
  cu2oh2co3: { texture: 'powder', colorKey: 'green', color: '#3f9a6e' },      // (CuOH)₂CO₃ — зелёный (малахит)
  sand: { texture: 'crystalline', colorKey: 'sandy', color: '#d9c08c' },        // SiO₂ sand grains
  feoh2: { texture: 'gelatinous', colorKey: 'greenish', color: '#9fb88a' },     // Fe(OH)₂ — зеленоватый (белый → зеленеет)
}

export const DEFAULT_LOOK: PrecipitateLook = { texture: 'powder', colorKey: 'grey', color: '#b8b8b8' }

export function lookOf(id: SubstanceId | string | undefined): PrecipitateLook {
  return (id && PRECIPITATE_LOOK[id]) || DEFAULT_LOOK
}
