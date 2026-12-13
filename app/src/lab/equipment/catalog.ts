/** Devices shown on the home page "Qurilmalar" section and in the try page (added by coder). Heating first. */
import type { EquipmentKind } from '../../contracts/types'

export const DEVICE_KINDS: EquipmentKind[] = [
  'bunsenBurner', 'microBurner', 'spiritLamp', 'tripod', 'igniter', 'splint',
  'retortStand', 'testTube', 'testTubeRack', 'beaker', 'erlenmeyer', 'reagentBottle', 'dropper', 'syringe',
  'thermometer', 'tongs', 'spatula', 'washBottle', 'magnifier',
  'gasCylinderH2', 'gasCylinderO2',
  'gloves', 'goggles', 'labCoat',
]

/** The gas-flame devices that the try page can light and adjust. */
export const TRY_FLAME_KINDS: EquipmentKind[] = ['bunsenBurner', 'microBurner', 'spiritLamp']
