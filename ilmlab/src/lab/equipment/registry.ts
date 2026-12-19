/**
 * Equipment registry (owner: tools agent).
 * `equipment` maps every EquipmentKind to its EquipmentDef (art + anchors + metadata).
 * The engine talks to equipment only through this registry and EquipmentViewProps.
 *
 * Attachment convention (`accepts[].childAnchor`): the CHILD's anchor that lands on the parent anchor —
 *   rack slotN / tripod top / stand top → child `base`;  stand clamp → test tube `grip`;
 *   vessel mouth → thermometer / dropper / splint `tip` (the engine may push it further down into the liquid).
 * `Front` (rack, stand) = layer to draw ABOVE attached children (rack front board, clamp jaws, ring front arc).
 */
import type { EquipmentDef, EquipmentKind } from '../../contracts/types'
import { EQUIPMENT_TEXT } from './meta'
import { BEAKER_ANCHORS, BEAKER_INTERIOR, BeakerView } from './Beaker'
import { BURNER_ANCHORS, BunsenBurnerView } from './BunsenBurner'
import { DROPPER_ANCHORS, DROPPER_INTERIOR, DropperView } from './Dropper'
import { ERLENMEYER_ANCHORS, ERLENMEYER_INTERIOR, ErlenmeyerView } from './Erlenmeyer'
import { ELECTROLYZER_ANCHORS, ELECTROLYZER_INTERIOR, ElectrolyzerView } from './Electrolyzer'
import { CYLINDER_ANCHORS, GasCylinderH2View, GasCylinderO2View } from './GasCylinder'
import { IGNITER_ANCHORS, IgniterView } from './Igniter'
import { MICRO_BURNER_ANCHORS, MICRO_BURNER_H, MICRO_BURNER_W, MicroBurnerView } from './MicroBurner'
import { MAGNIFIER_ANCHORS, MAGNIFIER_LENS_PATH, MagnifierView } from './Magnifier'
import { GLOVES_ANCHORS, GlovesView, GOGGLES_ANCHORS, GogglesView, LAB_COAT_ANCHORS, LabCoatView } from './Ppe'
import { REAGENT_BOTTLE_ANCHORS, REAGENT_BOTTLE_INTERIOR, ReagentBottleView } from './ReagentBottle'
import { RetortStandFront, RetortStandView, STAND_ANCHORS } from './RetortStand'
import { SPATULA_ANCHORS, SpatulaView } from './Spatula'
import { SPIRIT_LAMP_ANCHORS, SpiritLampView } from './SpiritLamp'
import { SPLINT_ANCHORS, SplintView } from './Splint'
import { SYRINGE_ANCHORS, SYRINGE_H, SYRINGE_INTERIOR, SYRINGE_W, SyringeView } from './Syringe'
import { RACK_ANCHORS, TestTubeRackFront, TestTubeRackView } from './TestTubeRack'
import { TEST_TUBE_ANCHORS, TEST_TUBE_INTERIOR, TestTubeView } from './TestTube'
import { THERMOMETER_ANCHORS, ThermometerView } from './Thermometer'
import { TONGS_ANCHORS, TongsView } from './Tongs'
import { TRIPOD_ANCHORS, TripodView } from './Tripod'
import { WASH_BOTTLE_ANCHORS, WASH_BOTTLE_INTERIOR, WashBottleView } from './WashBottle'

export {
  BEAKER_INTERIOR, DROPPER_INTERIOR, ERLENMEYER_INTERIOR, MAGNIFIER_LENS_PATH, REAGENT_BOTTLE_INTERIOR,
  TEST_TUBE_INTERIOR, WASH_BOTTLE_INTERIOR,
}
export { MAGNIFIER_LENS } from './Magnifier'
export { testTubeLevel } from './TestTube'
export { beakerLevel, beakerY } from './Beaker'
export { erlenmeyerLevel, erlenmeyerY } from './Erlenmeyer'
export { thermometerY, THERMOMETER_MIN, THERMOMETER_MAX } from './Thermometer'

type Base = Omit<EquipmentDef, 'name' | 'description' | 'safety' | 'kind'>

const SLOTS = ['slot1', 'slot2', 'slot3', 'slot4', 'slot5', 'slot6'] as const

const base: Record<EquipmentKind, Base> = {
  retortStand: {
    size: { w: 300, h: 560 }, isVessel: false, anchors: STAND_ANCHORS, draggable: true, z: 0,
    accepts: [
      { anchor: 'clamp', kinds: ['testTube'], childAnchor: 'grip' },
      { anchor: 'top', kinds: ['beaker', 'erlenmeyer'], childAnchor: 'base' },
    ],
    View: RetortStandView, Front: RetortStandFront,
  },
  bunsenBurner: { size: { w: 120, h: 160 }, isVessel: false, anchors: BURNER_ANCHORS, draggable: true, z: 10, View: BunsenBurnerView },
  microBurner: { size: { w: MICRO_BURNER_W, h: MICRO_BURNER_H }, isVessel: false, anchors: MICRO_BURNER_ANCHORS, draggable: true, z: 10, View: MicroBurnerView },
  spiritLamp: { size: { w: 90, h: 110 }, isVessel: false, anchors: SPIRIT_LAMP_ANCHORS, draggable: true, z: 10, View: SpiritLampView },
  tripod: {
    size: { w: 180, h: 200 }, isVessel: false, anchors: TRIPOD_ANCHORS, draggable: true, z: 0,
    accepts: [{ anchor: 'top', kinds: ['beaker', 'erlenmeyer'], childAnchor: 'base' }],
    View: TripodView,
  },
  testTube: {
    size: { w: 44, h: 230 }, isVessel: true, capacityMl: 25, interiorPath: TEST_TUBE_INTERIOR,
    anchors: TEST_TUBE_ANCHORS, draggable: true, z: 20,
    accepts: [{ anchor: 'mouth', kinds: ['thermometer', 'dropper', 'splint'], childAnchor: 'tip' }],
    View: TestTubeView,
  },
  testTubeRack: {
    size: { w: 260, h: 150 }, isVessel: false, anchors: RACK_ANCHORS, draggable: true, z: 0,
    accepts: SLOTS.map(anchor => ({ anchor, kinds: ['testTube'] as EquipmentKind[], childAnchor: 'base' as const })),
    View: TestTubeRackView, Front: TestTubeRackFront,
  },
  beaker: {
    size: { w: 120, h: 150 }, isVessel: true, capacityMl: 250, interiorPath: BEAKER_INTERIOR,
    anchors: BEAKER_ANCHORS, draggable: true, z: 20,
    accepts: [{ anchor: 'mouth', kinds: ['thermometer', 'dropper'], childAnchor: 'tip' }],
    View: BeakerView,
  },
  erlenmeyer: {
    size: { w: 150, h: 200 }, isVessel: true, capacityMl: 250, interiorPath: ERLENMEYER_INTERIOR,
    anchors: ERLENMEYER_ANCHORS, draggable: true, z: 20,
    accepts: [{ anchor: 'mouth', kinds: ['thermometer', 'dropper', 'splint'], childAnchor: 'tip' }],
    View: ErlenmeyerView,
  },
  electrolyzer: {
    size: { w: 120, h: 150 }, isVessel: true, capacityMl: 250, interiorPath: ELECTROLYZER_INTERIOR,
    anchors: ELECTROLYZER_ANCHORS, draggable: true, z: 20,
    accepts: [{ anchor: 'mouth', kinds: ['dropper'], childAnchor: 'tip' }],
    View: ElectrolyzerView,
  },
  reagentBottle: {
    size: { w: 80, h: 150 }, isVessel: true, capacityMl: 100, interiorPath: REAGENT_BOTTLE_INTERIOR,
    anchors: REAGENT_BOTTLE_ANCHORS, draggable: true, z: 20, View: ReagentBottleView,
  },
  dropper: {
    size: { w: 30, h: 160 }, isVessel: false, capacityMl: 2, interiorPath: DROPPER_INTERIOR,
    anchors: DROPPER_ANCHORS, draggable: true, z: 30, View: DropperView,
  },
  syringe: {
    size: { w: SYRINGE_W, h: SYRINGE_H }, isVessel: false, capacityMl: 10, interiorPath: SYRINGE_INTERIOR,
    anchors: SYRINGE_ANCHORS, draggable: true, z: 30, View: SyringeView,
  },
  thermometer: { size: { w: 24, h: 300 }, isVessel: false, anchors: THERMOMETER_ANCHORS, draggable: true, z: 30, View: ThermometerView },
  tongs: { size: { w: 60, h: 240 }, isVessel: false, anchors: TONGS_ANCHORS, draggable: true, z: 30, View: TongsView },
  splint: { size: { w: 14, h: 200 }, isVessel: false, anchors: SPLINT_ANCHORS, draggable: true, z: 40, View: SplintView },
  igniter: { size: { w: 40, h: 190 }, isVessel: false, anchors: IGNITER_ANCHORS, draggable: true, z: 40, View: IgniterView },
  gasCylinderH2: { size: { w: 110, h: 420 }, isVessel: false, anchors: CYLINDER_ANCHORS, draggable: true, z: 0, View: GasCylinderH2View },
  gasCylinderO2: { size: { w: 110, h: 420 }, isVessel: false, anchors: CYLINDER_ANCHORS, draggable: true, z: 0, View: GasCylinderO2View },
  washBottle: {
    size: { w: 90, h: 170 }, isVessel: true, capacityMl: 250, interiorPath: WASH_BOTTLE_INTERIOR,
    anchors: WASH_BOTTLE_ANCHORS, draggable: true, z: 20, View: WashBottleView,
  },
  spatula: { size: { w: 20, h: 180 }, isVessel: false, anchors: SPATULA_ANCHORS, draggable: true, z: 30, View: SpatulaView },
  gloves: { size: { w: 110, h: 90 }, isVessel: false, anchors: GLOVES_ANCHORS, draggable: true, z: 40, View: GlovesView },
  goggles: { size: { w: 120, h: 60 }, isVessel: false, anchors: GOGGLES_ANCHORS, draggable: true, z: 40, View: GogglesView },
  labCoat: { size: { w: 120, h: 140 }, isVessel: false, anchors: LAB_COAT_ANCHORS, draggable: true, z: 40, View: LabCoatView },
  magnifier: {
    size: { w: 220, h: 220 }, isVessel: false, interiorPath: MAGNIFIER_LENS_PATH,
    anchors: MAGNIFIER_ANCHORS, draggable: true, z: 50, View: MagnifierView,
  },
}

export const equipment = Object.fromEntries(
  (Object.keys(base) as EquipmentKind[]).map(kind => [kind, { kind, ...EQUIPMENT_TEXT[kind], ...base[kind] }]),
) as Record<EquipmentKind, EquipmentDef>
