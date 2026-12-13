/**
 * Level of detail for effects drawn on the lab stage (set by the Stage from its zoom level).
 *  1 = normal view (cheap), 2 = zoomed in ≥ 2× (fine particles, meniscus, glass refraction).
 * Quantised on purpose so a smooth zoom does not re-render every effect each frame.
 */
import { createContext, useContext } from 'react'

export type Lod = 1 | 2
export const LodContext = createContext<Lod>(1)
export const useLod = (): Lod => useContext(LodContext)
/** Zoom factor → LOD. */
export const lodForZoom = (zoom: number): Lod => (zoom >= 2 ? 2 : 1)
