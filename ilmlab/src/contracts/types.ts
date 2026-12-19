/**
 * ZehnUp — SHARED CONTRACTS. Every agent imports from here.
 * Rule: only ADD (new optional fields, new union members). Never rename or remove —
 * other agents depend on these names. Record every addition in docs/progress.md.
 */
import type { ComponentType } from 'react'
import type { Grade8LessonId, Grade8ReactionId, Grade8SubstanceId } from './grade8'
import type { Grade9LessonId, Grade9ReactionId, Grade9SubstanceId } from './grade9'
import type { Grade10LessonId, Grade10ReactionId, Grade10SubstanceId } from './grade10'
import type { Grade11LessonId, Grade11ReactionId, Grade11SubstanceId } from './grade11'
import type { DemoLessonId, DemoReactionId, DemoSubstanceId } from './demos'

// ───────────────────────── i18n ─────────────────────────
export type Lang = 'uz' | 'ru' | 'en'
/** Content text in all three languages. Write `uz` first; the editor agent completes/reviews ru/en. */
export interface LocalizedText { uz: string; ru: string; en: string }

// ───────────────────────── Substances ─────────────────────────
/** Substances of the original (grade-7) course. Grade 8/9 and demo substances live in ./grade8, ./grade9, ./demos. */
export type CoreSubstanceId =
  | 'water' | 'h2' | 'o2' | 'air' | 'steam'
  | 'hcl' | 'naoh' | 'nacl'
  | 'cuso4' | 'cuoh2' | 'cuo' | 'na2so4'
  | 'phenolphthalein' | 'litmus' | 'universal-indicator'
  | 'potassiumSulfate' | 'sucrose' | 'methane'
  // (added by content, intro labs) soda, CO₂, silver nitrate test, sand, red-cabbage indicator, basic copper carbonate
  | 'na2co3' | 'co2' | 'agno3' | 'agcl' | 'nano3' | 'sand' | 'red-cabbage' | 'cu2oh2co3'
  // (added by content, grade-7 practicals: oxygen, hydrogen, oxides)
  | 'h2o2' | 'mno2' | 'zn' | 'zncl2' | 'cu' | 'cucl2'
export type SubstanceId = CoreSubstanceId | Grade8SubstanceId | Grade9SubstanceId | Grade10SubstanceId | Grade11SubstanceId | DemoSubstanceId

export type Hazard = 'flammable' | 'explosive' | 'corrosive' | 'toxic' | 'oxidizer' | 'irritant' | 'hot'
export type MatterState = 'solid' | 'liquid' | 'gas' | 'aqueous'

export interface SubstanceDef {
  id: SubstanceId
  formula: string               // display formula with unicode sub/superscripts: 'CuSO₄', 'H₂O'
  name: LocalizedText
  state: MatterState             // state at room temperature (aqueous = dissolved in water)
  molarMass: number              // g/mol
  density?: number               // g/mL for liquids/solids
  color: string                  // CSS colour of the substance (solution colour for aqueous, powder/precipitate colour for solids)
  opacity?: number               // 0..1 visual opacity in liquid (precipitates/cloudy)
  hazards: Hazard[]
  description: LocalizedText     // 1–2 sentences for the hover inspector
  /** (added by content) Indicators only: colour in solution by pH. Bands sorted by `upToPH` ascending;
   *  use the first band with pH ≤ upToPH (the last band has upToPH 14). */
  indicatorColors?: { upToPH: number; color: string }[]
  /** (added by content) Strong acid/base: mol of H⁺ ('acid') or OH⁻ ('base') released per mol, for pH. */
  acidBase?: { kind: 'acid' | 'base'; n: number }
}

export type CoreReactionId =
  | 'h2-o2-combustion'
  | 'hcl-naoh-neutralization'
  | 'cuso4-naoh-precipitation'
  | 'cuoh2-decomposition'
  | 'methane-combustion'
  // (added by content, intro labs)
  | 'na2co3-hcl-gas'
  | 'agno3-nacl-precipitation'
  | 'cuso4-na2co3-precipitation'
  // (added by content, grade-7 practicals)
  | 'h2o2-decomposition' | 'o2-splint-flare' | 'zn-hcl-gas' | 'h2-air-pop' | 'cu-oxidation' | 'cuo-hcl'
export type ReactionId = CoreReactionId | Grade8ReactionId | Grade9ReactionId | Grade10ReactionId | Grade11ReactionId | DemoReactionId

export interface ReactionDef {
  id: ReactionId
  equation: string                                   // '2H₂ + O₂ → 2H₂O'
  reactants: { substance: SubstanceId; coef: number }[]
  products: { substance: SubstanceId; coef: number }[]
  /** rate (added by content): share of the limiting reactant converted per simulated second for thermal (minTempC) reactions; default 0.08. */
  conditions: {
    ignition?: boolean; minTempC?: number; inSolution?: boolean; rate?: number
    /** (added by content, grade 11) runs only in an 'electrolyzer' while its current is on. The charge passed (2 A × time)
     *  sets the extent: extent = Q / (electrons · F). `electrons` = electrons transferred per extent as written.
     *  When several reactions can run, the lowest `priority` wins (default 9). `requires`: electrolyte that must be present. */
    electrolysis?: { electrons: number; priority?: number; requires?: SubstanceId }
    /** (added by content, grade 11) reversible reaction: aqueous species only, Q = Π[products]^n / Π[reactants]^n in mol/l
     *  approaches K (the value for the equation as written). `rate`: share of the way to equilibrium per second (default 0.3). */
    equilibrium?: { K: number; rate?: number }
  }
  /** Enthalpy per mole of reaction as written, kJ (negative = exothermic). */
  deltaH_kJ: number
  effects: ('pop' | 'flash' | 'heat' | 'colorChange' | 'precipitate' | 'gas' | 'condensation' | 'steam')[]
  observation: LocalizedText                         // what the student sees
  explanation: LocalizedText                         // why it happens
  /** (added by coder) one plain-language line for the reaction panel: what is oxidised / precipitates / gas, and the trigger (heating, flame…). Optional: without it only the equation is shown. */
  summary?: LocalizedText
}

// ───────────────────────── Equipment ─────────────────────────
export type EquipmentKind =
  | 'retortStand'      // shtativ (base + rod + boss clamp + ring)
  | 'bunsenBurner'     // gaz gorelka with hose + gas valve + air hole collar
  | 'spiritLamp'       // spirt lampa (alternative heater)
  | 'tripod'           // uch oyoq + sim to‘r (gauze)
  | 'testTube'         // probirka
  | 'testTubeRack'     // probirka tagligi (6 slots)
  | 'beaker'           // kimyoviy stakan 250 mL
  | 'erlenmeyer'       // konussimon kolba 250 mL
  | 'electrolyzer'     // elektroliz vannasi 250 mL: 2 ta grafit elektrod + tok kaliti (2 A), grade-11 labs
  | 'reagentBottle'    // reagent shishasi (tomizgichli qopqoq), label = substance
  | 'dropper'          // tomizgich / pipetka
  | 'thermometer'      // laboratoriya termometri −10…110 °C
  | 'tongs'            // probirka/tigel qisqichi
  | 'splint'           // yog‘och cho‘p (lucina)
  | 'igniter'          // pyezo o‘t oldirgich
  | 'gasCylinderH2'    // vodorod ballon + ventil
  | 'gasCylinderO2'    // kislorod ballon + ventil
  | 'washBottle'       // distillangan suv yuvgichi
  | 'spatula'          // shpatel
  | 'gloves' | 'goggles' | 'labCoat'   // shaxsiy himoya vositalari (SHHV)
  | 'magnifier'        // “Close-up ×1.6” lupa
  | 'syringe'          // shprits / o‘lchov pipetkasi: graduated 10 mL, 0.1 mL scale; draws from a bottle, doses into a vessel
  | 'microBurner'      // kichik ko‘z gorelka: small gas burner with its own valve and flame level, precise heating of a test tube (added by coder)

/** Named attachment points, in the item's LOCAL coordinates (0..size.w, 0..size.h; origin = top-left). */
export type AnchorName =
  | 'mouth'        // opening of a vessel (where things are poured/dropped in; thermometer goes here)
  | 'base'         // bottom centre (rests on bench / tripod / rack slot)
  | 'grip'         // where a hand/tongs holds it
  | 'flameTip'     // top of burner flame (heating point)
  | 'tip'          // dropper tip / splint tip / igniter tip / thermometer bulb
  | 'top'          // top surface where something can be placed (tripod gauze, ring)
  | 'clamp'        // retort-stand clamp jaws (holds a test tube)
  | 'nozzle'       // gas cylinder outlet
  | 'slot1' | 'slot2' | 'slot3' | 'slot4' | 'slot5' | 'slot6'  // rack slots
  | 'wearer'       // PPE drop target (not used by equipment art)

export interface Point { x: number; y: number }

/** Visual state of a vessel's contents — computed by the engine, drawn by equipment art. */
export interface VesselVisual {
  fill: number                 // 0..1 of capacity occupied by liquid
  liquidColor: string          // CSS colour (rgba) of the liquid; '' when empty
  precipitate?: {
    color: string; amount: number   // amount 0..1 (settled layer height / cloudiness)
    /** (added by zoom) look of the particles when zoomed in; substance = the dominant solid */
    texture?: 'gelatinous' | 'curdy' | 'powder' | 'crystalline'; substance?: SubstanceId
  }
  cloudiness?: number          // 0..1 suspended particles (just after precipitation)
  gasTint?: string             // faint colour of gas in headspace
  boiling?: number             // 0..1 → bubbles
  bubbling?: number            // 0..1 gas evolution bubbles (not boiling)
  steam?: number               // 0..1 → steam above mouth
  condensation?: number        // 0..1 droplets on inner wall
  slosh?: number               // −1..1 current liquid tilt/wobble (engine animates after drags)
  label?: string               // printed label text e.g. 'CuSO₄  0.1 mol dm⁻³'
}

/** Props every equipment View receives. Views draw an SVG <g> in LOCAL units 0..size.w × 0..size.h. */
export interface EquipmentViewProps {
  id: string                   // instance id — use to build unique SVG gradient/clip ids
  visual?: VesselVisual        // vessels
  on?: boolean                 // burner/lamp lit, igniter sparking, cylinder valve open, splint burning
  intensity?: number           // 0..1 flame size or gas flow
  airHole?: number             // 0..1 bunsen collar (0 = yellow luminous flame, 1 = blue roaring)
  reading?: number             // thermometer °C (draw the liquid column)
  open?: boolean               // tongs jaws open / valve open
  held?: boolean               // item currently gripped (by hand/tongs)
  jaw?: number                 // (added by coder) tongs: width (stage units) of the gripped object — jaws close onto it
  hover?: boolean              // under pointer (subtle highlight only)
  dragging?: boolean
  hot?: number                 // 0..1 – only for metal parts that may glow (gauze); glass must NOT glow at <300 °C
  worn?: boolean               // PPE item already worn (render greyed/ghost in tray)
  label?: string
}

export interface EquipmentDef {
  kind: EquipmentKind
  name: LocalizedText
  description: LocalizedText          // what it is and what it is for (hover inspector)
  safety?: LocalizedText              // one key safety rule for this item
  size: { w: number; h: number }      // stage units (stage is 1600 × 900)
  isVessel: boolean
  capacityMl?: number
  /** Interior polygon/path in local units used for clipping liquid (vessels). SVG path 'd'. */
  interiorPath?: string
  anchors: Partial<Record<AnchorName, Point>>
  /** Anchors of THIS item that accept another item (e.g. tripod 'top', rack 'slot1..6', stand 'clamp'). */
  accepts?: { anchor: AnchorName; kinds: EquipmentKind[]; /** [tools] which anchor of the CHILD goes onto `anchor` (base for vessels, grip for a clamped tube, tip for thermometer/dropper/splint) */ childAnchor?: AnchorName }[]
  /** [tools] Optional front layer drawn ABOVE items attached to this one (rack front board over tubes, clamp jaws over a tube, ring front arc). Same props/local units as View. */
  Front?: ComponentType<EquipmentViewProps>
  draggable: boolean
  /** Higher = drawn on top. Bench furniture 0, heaters 10, vessels 20, tools 30, hand-held 40. */
  z: number
  View: ComponentType<EquipmentViewProps>
}

// ───────────────────────── Lessons ─────────────────────────
export type CoreLessonId = 'safety-and-tools' | 'heating-water' | 'indicators' | 'precipitation' | 'water-synthesis' | 'table-salt' | 'beet-sugar' | 'potassium-sulfate' | 'rubber' | 'starch-paste'
  // (added by content) introductory lab works 1–10 and the practical test
  | 'intro-equipment' | 'spirit-lamp-flame' | 'physical-properties' | 'separating-mixtures' | 'evaporating-salt'
  | 'physical-chemical-changes' | 'reaction-signs' | 'water-purity' | 'indicators-basic' | 'neutralisation-basic'
  | 'practical-test'
  // (added by content) grade-7 textbook practicals
  | 'oxygen-preparation' | 'hydrogen-preparation' | 'oxides'
export type LessonId = CoreLessonId | Grade8LessonId | Grade9LessonId | Grade10LessonId | Grade11LessonId | DemoLessonId
export type PPE = 'goggles' | 'gloves' | 'labCoat'

/** Machine-checkable goal of a lesson step. The engine evaluates it every tick. */
export type StepGoal =
  | { type: 'wear'; items: PPE[] }
  | { type: 'inspect'; kinds: EquipmentKind[] }                                   // hovered/inspected each at least once
  | { type: 'place'; kind: EquipmentKind; on: EquipmentKind; anchor?: AnchorName } // e.g. beaker on tripod 'top'
  | { type: 'burner'; state: 'gasOn' | 'lit' | 'blueFlame' | 'off' }
  | { type: 'add'; substance: SubstanceId; to: EquipmentKind; minMl?: number; minDrops?: number; target?: string } // target (added by content): bench item id — only that vessel counts; amounts are cumulative transferred (1 drop = 0.05 mL)
  | { type: 'measure'; minTempC?: number; maxTempC?: number }                     // thermometer in a vessel reads in range
  | { type: 'heat'; kind: EquipmentKind; toC: number }
  | { type: 'reaction'; reaction: ReactionId }
  | { type: 'charge'; minC: number }                                              // (added by content, grade 11) electrolyzer has passed at least minC coulombs
  | { type: 'hold'; kind: EquipmentKind; with: 'tongs' | 'hand' }
  | { type: 'sugarPhase'; phase: 'beetPositioned' | 'warm' | 'positioned' | 'syrup' | 'cooled' | 'collected' }
  | { type: 'bring'; tool: string; target: string }
  | { type: 'settle'; seconds: number }
  | { type: 'coolSample'; vessel: string; maxC: number }
  | { type: 'sulfateCollected' }
  | { type: 'saltPhase'; phase: 'crystals' | 'cooled' | 'collected' }
  | { type: 'process'; station: string }
  | { type: 'quizPassed' }

export interface LessonStep {
  id: string
  title: LocalizedText
  instruction: LocalizedText          // what to do (imperative, short)
  safety: LocalizedText[]             // precautions for THIS step (at least one)
  hint?: LocalizedText                // shown after 30 s or on request
  observation?: LocalizedText         // shown when goal is met: what happened & why
  goal: StepGoal
}

export interface QuizQuestion {
  id: string
  question: LocalizedText
  options: LocalizedText[]
  correct: number                     // index into options
  explanation: LocalizedText
}

/** Where things are on the bench at lesson start (stage units, item's top-left). */
export interface BenchItem {
  id: string                           // unique per lesson, e.g. 'tube1'
  kind: EquipmentKind
  x: number; y: number
  contents?: { substance: SubstanceId; ml?: number; g?: number; molL?: number }[]
  attachedTo?: { id: string; anchor: AnchorName }   // e.g. test tube sitting in rack slot
  /** (added by content) printed label on a vessel/bottle, e.g. 'HCl 0,1 M' → VesselVisual.label / EquipmentViewProps.label */
  label?: string
}

/** School grade a lab belongs to (subject page → grade → labs). */
export type Grade = 7 | 8 | 9 | 10 | 11

/**
 * Homework task, checked automatically on the homework page.
 * - choice: pick one option (`correct` = index);
 * - number: type a number; accepted when |input − answer| ≤ tolerance (default 1 % of |answer|, at least 0.01);
 * - open: written answer, not graded — the student compares with `sample` after submitting (self-check).
 */
export type HomeworkTask =
  | { id: string; kind: 'choice'; question: LocalizedText; options: LocalizedText[]; correct: number; explanation: LocalizedText }
  | { id: string; kind: 'number'; question: LocalizedText; answer: number; tolerance?: number; unit?: string; explanation: LocalizedText }
  | { id: string; kind: 'open'; question: LocalizedText; sample: LocalizedText }

/** A formula used in the lesson, with what each letter means: { formula: 'n = m / M', meaning: … }. */
export interface FormulaNote { formula: string; meaning: LocalizedText }

export interface Lesson {
  sequenceGuide?: boolean
  /** School grade (default 7). */
  grade?: Grade
  /** 'demo' = a short show-experiment in the "Qiziqarli tajribalar" section (default 'lab'). */
  track?: 'lab' | 'demo'
  /** Key formulas of the lesson (shown in the theory tab under the equations). */
  formulas?: FormulaNote[]
  /** Homework: 3–6 tasks, auto-checked. */
  homework?: HomeworkTask[]
  id: LessonId
  order: number                        // position inside its grade (or inside the demos)
  title: LocalizedText
  summary: LocalizedText
  goals: LocalizedText[]
  durationMin: number
  level: 'basic' | 'intermediate' | 'advanced'
  theory: LocalizedText[]              // short paragraphs; may use **bold** and formulas
  equations: string[]
  bench: BenchItem[]                   // initial layout (stage 1600 × 900, floor/bench line at y ≈ 760)
  reagents: SubstanceId[]              // shown on the reagent shelf in the side panel
  steps: LessonStep[]
  quiz: QuizQuestion[]
  /** (added by content) Graded practical: score = quiz % − penaltyPerWarning × safety warnings (journal warn/danger), passed at ≥ passScore. */
  exam?: { passScore: number; penaltyPerWarning: number }
}

export interface SubjectDef {
  id: 'chemistry' | 'physics' | 'biology' | 'anatomy' | 'math'
  name: LocalizedText
  tagline: LocalizedText
  available: boolean
}
