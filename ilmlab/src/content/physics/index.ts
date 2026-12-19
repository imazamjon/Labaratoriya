/**
 * Physics virtual labs. Each lab: one control parameter → a simulation on the stage → the student records
 * measurements into a table → conclusion.
 * Three groups: 'grade7' = the lab works and practicals of the 7th-grade textbook (Fizika 7, 2022: topics 12–62),
 * 'textbook' = the laboratoriya ishlari of the 8th–11th-grade textbooks (topic = the textbook topic number),
 * 'extra' = additional labs (pendulum, spring, buoyancy, free fall, …).
 * Physics is self-contained: content here, page in pages/Physics*.tsx, stage art in physics/sims.tsx.
 */
import type { FormulaNote, Grade, HomeworkTask, LocalizedText } from '../../contracts/types'
import { F as fx, hwChoice, hwNum, hwOpen } from './shared'
import { grade8Labs } from './grade8'
import { grade9Labs } from './grade9'
import { grade10Labs } from './grade10'
import { grade11Labs } from './grade11'

export type PhysicsSimId = 'pendulum' | 'spring' | 'ohm' | 'rheostat' | 'archimedes' | 'freefall' | 'chute' | 'density' | 'mixing' | 'lamp' | 'mirror'
  | 'refraction' | 'lens' | 'series' | 'parallel' | 'joule' | 'incline' | 'cart' | 'collision' | 'springosc' | 'melt' | 'vapor' | 'fuel' | 'balance' | 'gas' | 'isobar' | 'induction' | 'induction-turns'
  | 'projectile' | 'incline-eff' | 'pendulum-g' | 'emf' | 'diode' | 'resonance' | 'grating' | 'illuminance'
  | 'oil-film' | 'drops' | 'psychrometer' | 'cells' | 'electromagnet'
export type PhysicsGroup = 'grade7' | 'textbook' | 'extra'

export interface PhysicsColumn {
  key: string
  /** Quantity symbol shown in the table head, e.g. "T". */
  symbol: string
  unit: LocalizedText
  digits: number
}

export type PartIcon =
  | 'stand' | 'ball' | 'stopwatch' | 'battery' | 'meter' | 'resistor' | 'rheostat' | 'key' | 'scale' | 'cylinder'
  | 'water' | 'body' | 'spring' | 'weight' | 'ruler' | 'chute' | 'stopper' | 'platform' | 'beaker' | 'dynamometer'
  | 'thermometer' | 'hotwater' | 'lamp' | 'mirror' | 'laser' | 'protractor' | 'lens' | 'cart'
  // biology / anatomy
  | 'microscope' | 'slide' | 'pipette' | 'testtube' | 'leaf' | 'plant' | 'tree' | 'flower' | 'carrot' | 'bean' | 'apple' | 'wheat'
  | 'worm' | 'bug' | 'fish' | 'bird' | 'snail' | 'rabbit' | 'shell' | 'neuron' | 'brain' | 'hand' | 'heart' | 'pulse'
  | 'lungs' | 'eye' | 'ear' | 'bone' | 'food' | 'milk' | 'egg' | 'meat' | 'nut' | 'scissors' | 'sun' | 'paper' | 'table'
  | 'chair' | 'calculator' | 'drop' | 'flame' | 'layers'

/** One piece of apparatus the student carries from the shelf to the bench. */
export interface PhysicsPart {
  id: string
  name: LocalizedText
  icon: PartIcon
  /** Part that must already be on the bench (e.g. the weight hangs on the spring). */
  requires?: string
  /** What the empty place is called (a model / sorting task names places by role, not by the part). */
  slot?: LocalizedText
}

const P = (id: string, icon: PartIcon, name: LocalizedText, requires?: string): PhysicsPart => ({ id, icon, name, requires })

export const PART_NAMES = {
  stand: L('Shtativ', 'Штатив', 'Stand'),
  stopwatch: L('Sekundomer', 'Секундомер', 'Stopwatch'),
  battery: L('Tok manbai', 'Источник тока', 'Power supply'),
  ammeter: L('Ampermetr', 'Амперметр', 'Ammeter'),
  voltmeter: L('Voltmetr', 'Вольтметр', 'Voltmeter'),
  key: L('Kalit', 'Ключ', 'Switch'),
}

/** Apparatus per simulation (order = shelf order). */
export const LAB_PARTS: Record<PhysicsSimId, PhysicsPart[]> = {
  chute: [
    P('supports', 'stand', L('Tayanchlar', 'Опоры', 'Supports')),
    P('chute', 'chute', L('Qiya nov', 'Наклонный жёлоб', 'Inclined chute'), 'supports'),
    P('ball', 'ball', L('Po‘lat sharcha', 'Стальной шарик', 'Steel ball'), 'chute'),
    P('stopper', 'stopper', L('To‘siq', 'Упор', 'Stopper'), 'chute'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  density: [
    P('scale', 'scale', L('Elektron tarozi', 'Электронные весы', 'Electronic scale')),
    P('body', 'body', L('Jism', 'Тело', 'Body'), 'scale'),
    P('cylinder', 'cylinder', L('Mensurka', 'Мензурка', 'Measuring cylinder')),
    P('water', 'water', L('Suv (50 ml)', 'Вода (50 мл)', 'Water (50 mL)'), 'cylinder'),
  ],
  ohm: [
    P('battery', 'battery', PART_NAMES.battery),
    P('resistor', 'resistor', L('Rezistor', 'Резистор', 'Resistor')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('voltmeter', 'meter', PART_NAMES.voltmeter),
    P('key', 'key', PART_NAMES.key),
  ],
  rheostat: [
    P('battery', 'battery', PART_NAMES.battery),
    P('rheostat', 'rheostat', L('Reostat', 'Реостат', 'Rheostat')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('voltmeter', 'meter', PART_NAMES.voltmeter),
    P('key', 'key', PART_NAMES.key),
  ],
  mixing: [
    P('calorimeter', 'beaker', L('Kalorimetr', 'Калориметр', 'Calorimeter')),
    P('cold', 'water', L('Sovuq suv (100 g, 20 °C)', 'Холодная вода (100 г, 20 °C)', 'Cold water (100 g, 20 °C)'), 'calorimeter'),
    P('hot', 'hotwater', L('Issiq suv (80 °C)', 'Горячая вода (80 °C)', 'Hot water (80 °C)')),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'calorimeter'),
  ],
  lamp: [
    P('battery', 'battery', PART_NAMES.battery),
    P('rheostat', 'rheostat', L('Reostat', 'Реостат', 'Rheostat')),
    P('lamp', 'lamp', L('Lampochka', 'Лампочка', 'Bulb')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('key', 'key', PART_NAMES.key),
  ],
  mirror: [
    P('protractor', 'protractor', L('Transportir disk', 'Оптический диск', 'Protractor disc')),
    P('mirror', 'mirror', L('Yassi ko‘zgu', 'Плоское зеркало', 'Plane mirror'), 'protractor'),
    P('laser', 'laser', L('Yorug‘lik manbai', 'Источник света', 'Light source'), 'protractor'),
  ],
  pendulum: [
    P('stand', 'stand', PART_NAMES.stand),
    P('bob', 'ball', L('Ipdagi yuk', 'Груз на нити', 'Bob on a string'), 'stand'),
  ],
  spring: [
    P('stand', 'stand', PART_NAMES.stand),
    P('spring', 'spring', L('Prujina', 'Пружина', 'Spring'), 'stand'),
    P('weight', 'weight', L('Yuk', 'Груз', 'Load'), 'spring'),
    P('ruler', 'ruler', L('Chizg‘ich', 'Линейка', 'Ruler')),
  ],
  archimedes: [
    P('stand', 'stand', PART_NAMES.stand),
    P('dynamometer', 'dynamometer', L('Dinamometr', 'Динамометр', 'Spring scale'), 'stand'),
    P('body', 'body', L('Alyuminiy jism', 'Алюминиевое тело', 'Aluminium body'), 'dynamometer'),
    P('beaker', 'beaker', L('Suvli idish', 'Сосуд с водой', 'Beaker of water')),
  ],
  freefall: [
    P('ruler', 'ruler', L('Balandlik shkalasi', 'Шкала высоты', 'Height scale')),
    P('platform', 'platform', L('Tashlash moslamasi', 'Пусковая полка', 'Release shelf')),
    P('ball', 'ball', L('Sharcha', 'Шарик', 'Ball'), 'platform'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  refraction: [
    P('protractor', 'protractor', L('Transportir disk', 'Оптический диск', 'Protractor disc')),
    P('block', 'body', L('Shisha brusok', 'Стеклянный брусок', 'Glass block'), 'protractor'),
    P('laser', 'laser', L('Yorug‘lik manbai', 'Источник света', 'Light source'), 'protractor'),
  ],
  lens: [
    P('ruler', 'ruler', L('Optik reyka', 'Оптическая скамья', 'Optical bench')),
    P('lens', 'lens', L('Yig‘uvchi linza', 'Собирающая линза', 'Converging lens'), 'ruler'),
    P('lamp', 'lamp', L('Yoritilgan predmet', 'Светящийся предмет', 'Lit object'), 'ruler'),
    P('screen', 'paper', L('Ekran', 'Экран', 'Screen'), 'ruler'),
  ],
  series: [
    P('battery', 'battery', PART_NAMES.battery),
    P('r1', 'resistor', L('Rezistor R₁', 'Резистор R₁', 'Resistor R₁')),
    P('r2', 'resistor', L('Rezistor R₂', 'Резистор R₂', 'Resistor R₂')),
    P('voltmeter', 'meter', PART_NAMES.voltmeter),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('key', 'key', PART_NAMES.key),
  ],
  parallel: [
    P('battery', 'battery', PART_NAMES.battery),
    P('r1', 'resistor', L('Rezistor R₁', 'Резистор R₁', 'Resistor R₁')),
    P('r2', 'resistor', L('Rezistor R₂', 'Резистор R₂', 'Resistor R₂')),
    P('ammeter', 'meter', L('Ampermetr (umumiy tok)', 'Амперметр (общий ток)', 'Ammeter (total current)')),
    P('ammeter2', 'meter', L('Ampermetr (R₂ tarmog‘i)', 'Амперметр (ветвь R₂)', 'Ammeter (R₂ branch)')),
    P('key', 'key', PART_NAMES.key),
  ],
  melt: [
    P('burner', 'flame', L('Gorelka', 'Горелка', 'Burner')),
    P('beaker', 'beaker', L('Shisha stakan', 'Стеклянный стакан', 'Glass beaker')),
    P('ice', 'body', L('Muz bo‘lagi', 'Кусок льда', 'Ice cube'), 'beaker'),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'beaker'),
  ],
  vapor: [
    P('burner', 'flame', L('Gorelka', 'Горелка', 'Burner')),
    P('beaker', 'beaker', L('Shisha stakan', 'Стеклянный стакан', 'Glass beaker')),
    P('water', 'water', L('Suv', 'Вода', 'Water'), 'beaker'),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'beaker'),
  ],
  fuel: [
    P('burner', 'flame', L('Spirt lampa', 'Спиртовка', 'Spirit lamp')),
    P('beaker', 'beaker', L('Shisha stakan', 'Стеклянный стакан', 'Glass beaker')),
    P('water', 'water', L('Suv (100 g)', 'Вода (100 г)', 'Water (100 g)'), 'beaker'),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'beaker'),
  ],
  balance: [
    P('calorimeter', 'beaker', L('Kalorimetr', 'Калориметр', 'Calorimeter')),
    P('water', 'water', L('Sovuq suv (100 g, 20 °C)', 'Холодная вода (100 г, 20 °C)', 'Cold water (100 g, 20 °C)'), 'calorimeter'),
    P('body', 'body', L('Alyuminiy jism (100 °C)', 'Алюминиевое тело (100 °C)', 'Aluminium body (100 °C)'), 'water'),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'calorimeter'),
  ],
  gas: [
    P('cylinder', 'beaker', L('Silindr', 'Цилиндр', 'Cylinder')),
    P('piston', 'body', L('Porshen', 'Поршень', 'Piston'), 'cylinder'),
    P('manometer', 'meter', L('Manometr', 'Манометр', 'Manometer'), 'cylinder'),
  ],
  isobar: [
    P('cylinder', 'beaker', L('Silindr', 'Цилиндр', 'Cylinder')),
    P('piston', 'body', L('Porshen', 'Поршень', 'Piston'), 'cylinder'),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'cylinder'),
  ],
  induction: [
    P('coil', 'resistor', L('G‘altak', 'Катушка', 'Coil')),
    P('magnet', 'body', L('Magnit', 'Магнит', 'Magnet')),
    P('galvanometer', 'meter', L('Galvanometr', 'Гальванометр', 'Galvanometer'), 'coil'),
  ],
  'induction-turns': [
    P('coil', 'resistor', L('G‘altak', 'Катушка', 'Coil')),
    P('magnet', 'body', L('Magnit', 'Магнит', 'Magnet')),
    P('galvanometer', 'meter', L('Galvanometr', 'Гальванометр', 'Galvanometer'), 'coil'),
  ],
  joule: [
    P('battery', 'battery', PART_NAMES.battery),
    P('heater', 'resistor', L('Isitish spirali', 'Нагревательная спираль', 'Heating coil')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('key', 'key', PART_NAMES.key),
    P('beaker', 'beaker', L('Shisha stakan', 'Стеклянный стакан', 'Glass beaker')),
    P('water', 'water', L('Suv (100 g)', 'Вода (100 г)', 'Water (100 g)'), 'beaker'),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'beaker'),
  ],
  incline: [
    P('incline', 'chute', L('Qiya tekislik', 'Наклонная плоскость', 'Inclined plane')),
    P('block', 'body', L('Brusok', 'Брусок', 'Block'), 'incline'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  cart: [
    P('track', 'platform', L('Gorizontal relsa', 'Горизонтальный рельс', 'Horizontal track')),
    P('cart', 'cart', L('Aravacha', 'Тележка', 'Cart'), 'track'),
    P('dynamometer', 'dynamometer', L('Dinamometr', 'Динамометр', 'Spring scale'), 'cart'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  collision: [
    P('track', 'platform', L('Gorizontal relsa', 'Горизонтальный рельс', 'Horizontal track')),
    P('cart1', 'cart', L('Harakatlanuvchi aravacha', 'Движущаяся тележка', 'Moving cart'), 'track'),
    P('cart2', 'cart', L('Tinch turgan aravacha', 'Покоящаяся тележка', 'Cart at rest'), 'track'),
  ],
  springosc: [
    P('stand', 'stand', PART_NAMES.stand),
    P('spring', 'spring', L('Prujina', 'Пружина', 'Spring'), 'stand'),
    P('weight', 'weight', L('Yuk', 'Груз', 'Load'), 'spring'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  // ---- grade 10 textbook labs ----
  projectile: [
    P('launcher', 'chute', L('Ballistik to‘pponcha', 'Баллистический пистолет', 'Ballistic launcher')),
    P('ball', 'ball', L('Po‘lat sharcha', 'Стальной шарик', 'Steel ball'), 'launcher'),
    P('paper', 'paper', L('Qog‘oz va kopirka', 'Бумага и копирка', 'Paper and carbon paper')),
    P('ruler', 'ruler', L('O‘lchov lentasi', 'Измерительная лента', 'Measuring tape')),
    P('stopwatch', 'stopwatch', L('Elektron sekundomer', 'Электронный секундомер', 'Electronic stopwatch')),
  ],
  'incline-eff': [
    P('incline', 'chute', L('Qiya tekislik (taxta, l = 1 m)', 'Наклонная плоскость (доска, l = 1 м)', 'Inclined plane (board, l = 1 m)')),
    P('block', 'body', L('Brusok (P = 2 N)', 'Брусок (P = 2 Н)', 'Block (P = 2 N)'), 'incline'),
    P('dynamometer', 'dynamometer', L('Dinamometr', 'Динамометр', 'Spring scale'), 'block'),
    P('ruler', 'ruler', L('Chizg‘ich', 'Линейка', 'Ruler')),
  ],
  'pendulum-g': [
    P('stand', 'stand', PART_NAMES.stand),
    P('bob', 'ball', L('Ipdagi sharcha', 'Шарик на нити', 'Ball on a string'), 'stand'),
    P('ruler', 'ruler', L('O‘lchov lentasi', 'Измерительная лента', 'Measuring tape'), 'stand'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  emf: [
    P('battery', 'battery', L('Tok manbai (ε, r)', 'Источник тока (ε, r)', 'Power source (ε, r)')),
    P('rheostat', 'rheostat', L('Reostat', 'Реостат', 'Rheostat')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('voltmeter', 'meter', L('Voltmetr (manba qisqichlariga)', 'Вольтметр (к зажимам источника)', 'Voltmeter (across the source)'), 'battery'),
    P('key', 'key', PART_NAMES.key),
  ],
  diode: [
    P('battery', 'battery', L('Rostlanadigan tok manbai', 'Регулируемый источник тока', 'Adjustable power supply')),
    P('diode', 'resistor', L('Yarim o‘tkazgichli diod', 'Полупроводниковый диод', 'Semiconductor diode')),
    P('ammeter', 'meter', L('Milliampermetr', 'Миллиамперметр', 'Milliammeter')),
    P('voltmeter', 'meter', PART_NAMES.voltmeter, 'diode'),
    P('key', 'key', PART_NAMES.key),
  ],
  resonance: [
    P('generator', 'battery', L('Tovush generatori', 'Звуковой генератор', 'Audio generator')),
    P('coil', 'spring', L('G‘altak (L = 0,25 Gn)', 'Катушка (L = 0,25 Гн)', 'Coil (L = 0.25 H)')),
    P('capacitor', 'layers', L('Kondensator (C = 4 mkF)', 'Конденсатор (C = 4 мкФ)', 'Capacitor (C = 4 µF)')),
    P('ammeter', 'meter', L('O‘zgaruvchan tok milliampermetri', 'Миллиамперметр переменного тока', 'AC milliammeter')),
  ],
  grating: [
    P('bench', 'ruler', L('Optik skameyka (chizg‘ich)', 'Оптическая скамья (линейка)', 'Optical bench (ruler)')),
    P('screen', 'paper', L('Tirqishli shkala', 'Шкала со щелью', 'Scale with a slit'), 'bench'),
    P('lamp', 'lamp', L('Cho‘g‘lanma lampa', 'Лампа накаливания', 'Filament lamp')),
    P('grating', 'layers', L('Difraksion panjara (d = 0,01 mm)', 'Дифракционная решётка (d = 0,01 мм)', 'Diffraction grating (d = 0.01 mm)'), 'bench'),
  ],
  illuminance: [
    P('battery', 'battery', PART_NAMES.battery),
    P('lamps', 'lamp', L('Bir xil lampalar (har biri 25 kd)', 'Одинаковые лампы (по 25 кд)', 'Identical lamps (25 cd each)')),
    P('luxmeter', 'meter', L('Lyuksmetr (fotoelement)', 'Люксметр (фотоэлемент)', 'Light meter (photocell)')),
    P('ruler', 'ruler', L('O‘lchov lentasi', 'Измерительная лента', 'Measuring tape')),
  ],
  'oil-film': [
    P('tray', 'beaker', L('Suvli kyuveta', 'Кювета с водой', 'Tray of water')),
    P('talc', 'layers', L('Talk kukuni', 'Тальк', 'Talc powder'), 'tray'),
    P('pipette', 'pipette', L('Moy eritmasi solingan pipetka (1 : 2000)', 'Пипетка с раствором масла (1 : 2000)', 'Pipette with oil solution (1 : 2000)'), 'tray'),
    P('ruler', 'ruler', L('Chizg‘ich', 'Линейка', 'Ruler')),
  ],
  drops: [
    P('stand', 'stand', PART_NAMES.stand),
    P('burette', 'pipette', L('Byuretka (bo‘yni d = 2 mm)', 'Бюретка (шейка d = 2 мм)', 'Burette (neck d = 2 mm)'), 'stand'),
    P('balance', 'scale', L('Elektron tarozi', 'Электронные весы', 'Electronic balance')),
    P('beaker', 'beaker', L('Stakan', 'Стакан', 'Beaker'), 'balance'),
  ],
  psychrometer: [
    P('board', 'stand', L('Psixrometr asosi', 'Основание психрометра', 'Psychrometer board')),
    P('dry', 'thermometer', L('Quruq termometr', 'Сухой термометр', 'Dry thermometer'), 'board'),
    P('wet', 'thermometer', L('Nam termometr (pilik o‘ralgan)', 'Влажный термометр (с фитилём)', 'Wet thermometer (with a wick)'), 'board'),
    P('water', 'water', L('Suvli idishcha', 'Сосуд с водой', 'Water cup'), 'wet'),
    P('table', 'paper', L('Psixrometrik jadval', 'Психрометрическая таблица', 'Psychrometric table')),
  ],
  cells: [
    P('cells', 'battery', L('Galvanik elementlar (har biri 1,5 V)', 'Гальванические элементы (по 1,5 В)', 'Dry cells (1.5 V each)')),
    P('lamp', 'lamp', L('Lampochka (R = 10 Om)', 'Лампочка (R = 10 Ом)', 'Lamp (R = 10 Ω)')),
    P('voltmeter', 'meter', PART_NAMES.voltmeter, 'lamp'),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('key', 'key', PART_NAMES.key),
  ],
  electromagnet: [
    P('coil', 'spring', L('Shtativdagi temir o‘zakli g‘altak', 'Катушка с железным сердечником на штативе', 'Coil on an iron core, on a stand')),
    P('nails', 'body', L('Mayda temir mixchalar (har biri 1 g)', 'Мелкие железные гвоздики (по 1 г)', 'Small iron nails (1 g each)'), 'coil'),
    P('battery', 'battery', L('Batareya (4,5 V)', 'Батарейка (4,5 В)', 'Battery (4.5 V)')),
    P('key', 'key', PART_NAMES.key),
    P('rheostat', 'rheostat', L('Reostat', 'Реостат', 'Rheostat')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
  ],
}

export interface PhysicsLab {
  id: string
  sim: PhysicsSimId
  group: PhysicsGroup
  /** School grade (subject page → grade → labs). Without it: 'grade7' labs → 7, extras → EXTRA_GRADE. */
  grade?: Grade
  /** Key formulas with what each letter means (theory tab). */
  formulas?: FormulaNote[]
  /** Homework, 3–6 auto-checked tasks (shared HomeworkTask type with chemistry). */
  homework?: HomeworkTask[]
  /** Topic number in the grade's textbook (grade7 and textbook labs only). */
  topic?: number
  /** Textbook "amaliy mashg‘ulot" (practical) rather than a "laboratoriya ishi". */
  practice?: boolean
  order: number
  title: LocalizedText
  summary: LocalizedText
  /** One-line task shown above the steps. */
  task: LocalizedText
  goals: LocalizedText[]
  theory: LocalizedText[]
  formula: string
  durationMin: number
  level: 'basic' | 'intermediate' | 'advanced'
  param: {
    label: LocalizedText
    symbol: string
    unit: LocalizedText
    min: number
    max: number
    step: number
    initial: number
    digits: number
    /** Discrete choices (value = index): shown instead of the number. */
    labels?: LocalizedText[]
  }
  columns: PhysicsColumn[]
  /** Measured values for a parameter value (deterministic: same input → same row). */
  measure: (p: number) => Record<string, number>
  conclusion: LocalizedText
  /** Distinct parameter values the student must record before finishing. */
  minRows: number
}

const g = 9.8
// function declaration (hoisted): LAB_PARTS above uses it during module init
function L(uz: string, ru: string, en: string): LocalizedText { return { uz, ru, en } }

const U = {
  m: L('m', 'м', 'm'),
  cm: L('sm', 'см', 'cm'),
  cm3: L('sm³', 'см³', 'cm³'),
  g: L('g', 'г', 'g'),
  s: L('s', 'с', 's'),
  N: L('N', 'Н', 'N'),
  Nm: L('N/m', 'Н/м', 'N/m'),
  V: L('V', 'В', 'V'),
  A: L('A', 'А', 'A'),
  Ohm: L('Om', 'Ом', 'Ω'),
  ms: L('m/s', 'м/с', 'm/s'),
  C: L('°C', '°C', '°C'),
  kJ: L('kJ', 'кДж', 'kJ'),
  deg: L('°', '°', '°'),
}

/** Lab 34: heat exchange when mixing waters. */
export const MIX_COLD_M = 100 // g
export const MIX_COLD_T = 20 // °C
export const MIX_HOT_T = 80 // °C
const WATER_C = 4.2 // J/(g·°C)
export const mixTemp = (mHot: number) => (MIX_COLD_M * MIX_COLD_T + mHot * MIX_HOT_T) / (MIX_COLD_M + mHot)
/** Lab 56: bulb in series with a rheostat. */
export const LAMP_R = 4 // Ω
export const LAMP_U = 6 // V

export const SPRING_K = 25 // N/m
export const RESISTOR_R = 4 // Ω
export const RHEOSTAT_U = 6 // V, fixed supply for the Ohm's-law lab with a rheostat
export const ALUMINIUM_RHO = 2700 // kg/m³
export const WATER_RHO = 1000 // kg/m³
/** Ball rolling down the inclined chute (lab 12), m/s². */
export const BALL_ACCEL = 0.6

/** Bodies for the density lab (18): mass in g, volume in cm³. */
export const DENSITY_BODIES: { name: LocalizedText; shape: 'cube' | 'cylinder' | 'sphere' | 'bar'; mass: number; volume: number; color: string }[] = [
  { name: L('Alyuminiy kub', 'Алюминиевый куб', 'Aluminium cube'), shape: 'cube', volume: 27, mass: 72.9, color: '#a9b6c4' },
  { name: L('Po‘lat silindr', 'Стальной цилиндр', 'Steel cylinder'), shape: 'cylinder', volume: 12.6, mass: 98.3, color: '#6b7c90' },
  { name: L('Mis shar', 'Медный шар', 'Copper sphere'), shape: 'sphere', volume: 14.1, mass: 125.5, color: '#b5562f' },
  { name: L('Shisha brusok', 'Стеклянный брусок', 'Glass bar'), shape: 'bar', volume: 20, mass: 50, color: '#8fc9c4' },
]

const grade7Labs: PhysicsLab[] = [
  {
    id: 'average-speed',
    sim: 'chute',
    group: 'grade7',
    topic: 12,
    order: 1,
    title: L('Notekis harakatning o‘rtacha tezligini aniqlash', 'Определение средней скорости неравномерного движения', 'Finding the average speed of non-uniform motion'),
    summary: L(
      'Sharcha qiya novdan dumalab tushadi. Turli masofalar uchun vaqtni o‘lchang va o‘rtacha tezlikni hisoblang.',
      'Шарик скатывается по наклонному жёлобу. Измерьте время для разных расстояний и вычислите среднюю скорость.',
      'A ball rolls down an inclined chute. Time it over different distances and work out the average speed.',
    ),
    task: L(
      'To‘siqni kamida 3 xil masofaga qo‘ying, sharchaning shu masofani o‘tish vaqtini o‘lchang va o‘rtacha tezlikni toping.',
      'Поставьте упор хотя бы на 3 разных расстояниях, измерьте время движения шарика и найдите среднюю скорость.',
      'Place the stopper at 3 or more distances, time the ball and find the average speed.',
    ),
    goals: [
      L('Notekis harakatni tekis harakatdan farqlash', 'Отличать неравномерное движение от равномерного', 'Tell non-uniform motion from uniform motion'),
      L('O‘rtacha tezlikni tajribada aniqlash', 'Определить среднюю скорость на опыте', 'Find the average speed by experiment'),
    ],
    theory: [
      L(
        'Agar jism teng vaqt oraliqlarida turli masofalarni bosib o‘tsa, uning harakati **notekis harakat** deyiladi. Qiya novdan dumalayotgan sharcha shunday harakat qiladi: u tobora tezlashadi.',
        'Если тело за равные промежутки времени проходит разные расстояния, его движение называют **неравномерным**. Так движется шарик в наклонном жёлобе: он всё время разгоняется.',
        'If a body covers different distances in equal time intervals, its motion is **non-uniform**. A ball rolling down a chute moves this way: it keeps speeding up.',
      ),
      L(
        '**O‘rtacha tezlik** — butun bosib o‘tilgan yo‘lning shu yo‘lga ketgan butun vaqtga nisbati. Stroboskop izlariga qarang: har 0,25 s dagi holatlar orasidagi masofa ortib boradi.',
        '**Средняя скорость** — отношение всего пройденного пути ко всему времени движения. Посмотрите на стробоскопические следы: расстояние между положениями через каждые 0,25 с растёт.',
        '**Average speed** is the whole distance divided by the whole time. Look at the stroboscope trail: the gaps between positions every 0.25 s keep growing.',
      ),
    ],
    formula: 'v = s / t',
    formulas: [
      fx('v = s / t', L(
        'v — o‘rtacha tezlik (m/s), s — butun yo‘l (m), t — butun vaqt (s). Masalan, 1,2 m ni 2 s da o‘tsa, v = 0,6 m/s.',
        'v — средняя скорость (м/с), s — весь путь (м), t — всё время (с). Например, 1,2 м за 2 с дают v = 0,6 м/с.',
        'v — average speed (m/s), s — whole distance (m), t — whole time (s). For example, 1.2 m in 2 s gives v = 0.6 m/s.',
      )),
      fx('s = a · t² / 2', L(
        's — yo‘l (m), a — tezlanish (m/s²), t — vaqt (s). Qiya novdagi sharcha uchun a = 0,6 m/s² bo‘lsa, 2 s da s = 1,2 m.',
        's — путь (м), a — ускорение (м/с²), t — время (с). Для шарика на жёлобе при a = 0,6 м/с² за 2 с путь s = 1,2 м.',
        's — distance (m), a — acceleration (m/s²), t — time (s). For the chute ball with a = 0.6 m/s², after 2 s the distance is s = 1.2 m.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Notekis harakatda o‘rtacha tezlik qanday aniqlanadi?',
        'Как определяется средняя скорость при неравномерном движении?',
        'How is the average speed found for non-uniform motion?',
      ), [
        L('Oxirgi nuqtadagi tezlikni hisoblash orqali', 'По скорости в последней точке', 'From the speed at the last point'),
        L('Butun yo‘lni butun vaqtga bo‘lish orqali', 'Делением всего пути на всё время', 'By dividing the whole distance by the whole time'),
        L('Eng katta tezlikni ikkiga bo‘lish orqali', 'Делением наибольшей скорости пополам', 'By halving the highest speed'),
        L('Vaqtni yo‘lga bo‘lish orqali', 'Делением времени на путь', 'By dividing the time by the distance'),
      ], 1,
        L(
          'v = s / t: butun yo‘lni butun vaqtga bo‘lamiz. Vaqtni yo‘lga bo‘lsak, tezlikka teskari kattalik chiqadi.',
          'v = s / t: весь путь делим на всё время. Деление времени на путь даёт обратную величину.',
          'v = s / t: divide the whole distance by the whole time. Dividing time by distance gives the reciprocal.',
        )),
      hwNum('hw2', L(
        'Sharcha 1,2 m yo‘lni 2 s da bosib o‘tdi. Uning o‘rtacha tezligini toping (m/s).',
        'Шарик прошёл 1,2 м за 2 с. Найдите его среднюю скорость (м/с).',
        'A ball covers 1.2 m in 2 s. Find its average speed (m/s).',
      ), 0.6, 'm/s', 0.01, L(
        'v = s / t = 1,2 / 2 = 0,6 m/s.',
        'v = s / t = 1,2 / 2 = 0,6 м/с.',
        'v = s / t = 1.2 / 2 = 0.6 m/s.',
      )),
      hwNum('hw3', L(
        'Qiya novdada sharchaning tezlanishi 0,6 m/s². U 1,2 m yo‘lni necha sekundda bosib o‘tadi?',
        'На жёлобе ускорение шарика 0,6 м/с². За сколько секунд он пройдёт 1,2 м?',
        'On the chute the ball’s acceleration is 0.6 m/s². How many seconds does it take to cover 1.2 m?',
      ), 2, 's', 0.05, L(
        't = √(2s / a) = √(2 · 1,2 / 0,6) = √4 = 2 s.',
        't = √(2s / a) = √(2 · 1,2 / 0,6) = √4 = 2 с.',
        't = √(2s / a) = √(2 · 1.2 / 0.6) = √4 = 2 s.',
      )),
      hwOpen('hw4', L(
        'Nega masofa oshganda o‘rtacha tezlik ham oshadi? Bu qanday harakat?',
        'Почему с ростом расстояния средняя скорость тоже растёт? Что это за движение?',
        'Why does the average speed grow as the distance grows? What kind of motion is this?',
      ), L(
        'Sharcha tezlanish bilan harakatlanadi: masofa qancha katta bo‘lsa, u shuncha uzoq tezlanadi, shuning uchun o‘rtacha tezlik ortadi. Bu notekis (tezlanuvchan) harakat; tekis harakatda o‘rtacha tezlik masofaga bog‘liq emas.',
        'Шарик движется с ускорением: чем больше расстояние, тем дольше он разгоняется, поэтому средняя скорость растёт. Это неравномерное (ускоренное) движение; при равномерном средняя скорость от расстояния не зависит.',
        'The ball moves with acceleration: the longer the distance, the longer it keeps speeding up, so the average speed grows. This is non-uniform (accelerated) motion; in uniform motion the average speed does not depend on distance.',
      )),
    ],
    durationMin: 15,
    level: 'basic',
    param: { label: L('Masofa (to‘siqgacha)', 'Расстояние (до упора)', 'Distance (to the stopper)'), symbol: 's', unit: U.m, min: 0.2, max: 1.2, step: 0.2, initial: 0.4, digits: 1 },
    columns: [
      { key: 's', symbol: 's', unit: U.m, digits: 1 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 2 },
    ],
    measure: s => {
      const t = Math.sqrt((2 * s) / BALL_ACCEL)
      return { s, t, v: s / t }
    },
    conclusion: L(
      'Masofa ortgan sari o‘rtacha tezlik ham ortadi — demak sharcha notekis (tezlanuvchan) harakat qiladi. Tekis harakatda o‘rtacha tezlik masofaga bog‘liq bo‘lmas edi.',
      'С ростом расстояния средняя скорость тоже растёт — значит, шарик движется неравномерно (ускоренно). При равномерном движении средняя скорость не зависела бы от расстояния.',
      'The longer the distance, the higher the average speed — so the ball moves non-uniformly (it accelerates). In uniform motion the average speed would not depend on the distance.',
    ),
    minRows: 3,
  },
  {
    id: 'density',
    sim: 'density',
    group: 'grade7',
    topic: 18,
    order: 2,
    title: L('Turli shakldagi jismlarning zichligini aniqlash', 'Определение плотности тел различной формы', 'Finding the density of bodies of different shapes'),
    summary: L(
      'Jismning massasini tarozida, hajmini mensurkada o‘lchang va zichligini hisoblab, qaysi moddadan yasalganini aniqlang.',
      'Измерьте массу тела на весах, объём — мензуркой, вычислите плотность и определите вещество.',
      'Weigh the body on a scale, measure its volume with a measuring cylinder, work out the density and identify the material.',
    ),
    task: L(
      'Kamida 3 ta jismning massasi va hajmini o‘lchang, zichligini hisoblang va jadvaldagi moddalar bilan solishtiring.',
      'Измерьте массу и объём хотя бы 3 тел, вычислите плотность и сравните с табличными значениями.',
      'Measure the mass and volume of at least 3 bodies, work out the density and compare with the table of materials.',
    ),
    goals: [
      L('Tarozi va mensurka bilan o‘lchashni o‘rganish', 'Научиться измерять весами и мензуркой', 'Learn to measure with a scale and a measuring cylinder'),
      L('Zichlik orqali moddani aniqlash', 'Определять вещество по плотности', 'Identify a material by its density'),
    ],
    theory: [
      L(
        '**Zichlik** — moddaning birlik hajmidagi massasi. Bir xil hajmdagi mis jism alyuminiy jismdan og‘irroq, chunki misning zichligi kattaroq.',
        '**Плотность** — масса вещества в единице объёма. Медное тело тяжелее алюминиевого того же объёма, потому что плотность меди больше.',
        '**Density** is the mass of a substance per unit volume. A copper body is heavier than an aluminium one of the same size because copper is denser.',
      ),
      L(
        'Noto‘g‘ri shakldagi jism hajmini **mensurka** bilan topish qulay: jism suvga botirilganda suv sathi jism hajmiga teng miqdorda ko‘tariladi (1 ml = 1 sm³). Taqqoslash uchun: alyuminiy 2,7; po‘lat 7,8; mis 8,9; shisha 2,5 g/sm³.',
        'Объём тела неправильной формы удобно найти **мензуркой**: при погружении уровень воды поднимается на объём тела (1 мл = 1 см³). Для сравнения: алюминий 2,7; сталь 7,8; медь 8,9; стекло 2,5 г/см³.',
        'The volume of an irregular body is easy to find with a **measuring cylinder**: the water level rises by the body’s volume (1 mL = 1 cm³). For comparison: aluminium 2.7, steel 7.8, copper 8.9, glass 2.5 g/cm³.',
      ),
    ],
    formula: 'ρ = m / V',
    formulas: [
      fx('ρ = m / V', L(
        'ρ — zichlik (g/sm³), m — massa (g), V — hajm (sm³). Masalan, massa 72,9 g, hajm 27 sm³ bo‘lsa, ρ = 2,7 g/sm³.',
        'ρ — плотность (г/см³), m — масса (г), V — объём (см³). Например, масса 72,9 г и объём 27 см³ дают ρ = 2,7 г/см³.',
        'ρ — density (g/cm³), m — mass (g), V — volume (cm³). For example, 72.9 g and 27 cm³ give ρ = 2.7 g/cm³.',
      )),
      fx('V = V₂ − V₁', L(
        'V — jism hajmi (sm³), V₁ — jism botirilishidan oldingi suv sathi, V₂ — botirilgandan keyingi sath (mensurkada). Masalan, 50 ml → 64,1 ml bo‘lsa, V = 14,1 sm³.',
        'V — объём тела (см³), V₁ — уровень воды до погружения, V₂ — после погружения (по мензурке). Например, 50 мл → 64,1 мл дают V = 14,1 см³.',
        'V — body volume (cm³), V₁ — water level before immersion, V₂ — level after immersion (read on the cylinder). For example, 50 mL → 64.1 mL gives V = 14.1 cm³.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Bir xil hajmli mis va alyuminiy jismlardan qaysi biri og‘irroq?',
        'Какое тело тяжелее при одинаковом объёме: медное или алюминиевое?',
        'Of a copper and an aluminium body of the same volume, which is heavier?',
      ), [
        L('Ikkalasi bir xil og‘irlikda, chunki hajmlari teng', 'Оба одинаковы по весу, так как объёмы равны', 'Both weigh the same, because their volumes are equal'),
        L('Alyuminiy jism, chunki u yengil metall', 'Алюминиевое, так как это более лёгкий металл', 'The aluminium body, because it is a lighter metal'),
        L('Mis jism, chunki uning zichligi katta (8,9 g/sm³ > 2,7 g/sm³)', 'Медное, так как его плотность больше (8,9 г/см³ > 2,7 г/см³)', 'The copper body, because its density is higher (8.9 g/cm³ > 2.7 g/cm³)'),
        L('Og‘irlik hajmga bog‘liq emas, shuning uchun farq yo‘q', 'Вес не зависит от объёма, поэтому разницы нет', 'Weight does not depend on volume, so there is no difference'),
      ], 2,
        L(
          'Massa m = ρ·V. Bir xil hajmda zichligi katta bo‘lgan mis jism alyuminiydan og‘irroq.',
          'Масса m = ρ·V. При одинаковом объёме тело с большей плотностью (медь) тяжелее.',
          'Mass m = ρ·V. For equal volumes, the body with the higher density (copper) is heavier.',
        )),
      hwNum('hw2', L(
        'Po‘lat silindrning massasi 98,3 g, hajmi 12,6 sm³. Uning zichligini toping (g/sm³).',
        'Масса стального цилиндра 98,3 г, объём 12,6 см³. Найдите его плотность (г/см³).',
        'A steel cylinder has a mass of 98.3 g and a volume of 12.6 cm³. Find its density (g/cm³).',
      ), 7.8, 'g/cm³', 0.05, L(
        'ρ = m / V = 98,3 / 12,6 ≈ 7,8 g/sm³ — bu po‘latning zichligi.',
        'ρ = m / V = 98,3 / 12,6 ≈ 7,8 г/см³ — плотность стали.',
        'ρ = m / V = 98.3 / 12.6 ≈ 7.8 g/cm³ — the density of steel.',
      )),
      hwNum('hw3', L(
        'Mensurkada suv 50 ml edi. Mis shar botirilgach, sath 64,1 ml ko‘rsatdi. Shar hajmi necha sm³?',
        'В мензурке было 50 мл воды. После погружения медного шара уровень стал 64,1 мл. Каков объём шара (см³)?',
        'The cylinder held 50 mL of water. After the copper sphere was lowered, the level read 64.1 mL. What is the sphere’s volume (cm³)?',
      ), 14.1, 'cm³', 0.05, L(
        'V = V₂ − V₁ = 64,1 − 50 = 14,1 sm³ (1 ml = 1 sm³).',
        'V = V₂ − V₁ = 64,1 − 50 = 14,1 см³ (1 мл = 1 см³).',
        'V = V₂ − V₁ = 64.1 − 50 = 14.1 cm³ (1 mL = 1 cm³).',
      )),
      hwNum('hw4', L(
        'Shisha brusokning massasi 50 g, hajmi 20 sm³. Uning zichligi necha g/sm³?',
        'Масса стеклянного бруска 50 г, объём 20 см³. Какова его плотность (г/см³)?',
        'A glass bar has a mass of 50 g and a volume of 20 cm³. What is its density (g/cm³)?',
      ), 2.5, 'g/cm³', 0.05, L(
        'ρ = 50 / 20 = 2,5 g/sm³ — bu shishaning zichligi.',
        'ρ = 50 / 20 = 2,5 г/см³ — плотность стекла.',
        'ρ = 50 / 20 = 2.5 g/cm³ — the density of glass.',
      )),
      hwOpen('hw5', L(
        'Alyuminiy kub (72,9 g, 27 sm³) va shisha brusok (50 g, 20 sm³) o‘lchangan. Ularning qaysi moddadan yasalganini qanday aniqlaysiz?',
        'Измерены алюминиевый кубик (72,9 г, 27 см³) и стеклянный брусок (50 г, 20 см³). Как определить, из какого вещества каждый из них?',
        'An aluminium cube (72.9 g, 27 cm³) and a glass bar (50 g, 20 cm³) were measured. How do you tell which material each is made of?',
      ), L(
        'Zichlikni hisoblayman: kub uchun 72,9 / 27 = 2,7 g/sm³, brusok uchun 50 / 20 = 2,5 g/sm³. Jadvaldagi qiymatlar bilan solishtirib, kub — alyuminiy, brusok — shisha ekanini aniqlayman.',
        'Вычисляю плотность: для кубика 72,9 / 27 = 2,7 г/см³, для бруска 50 / 20 = 2,5 г/см³. Сравниваю с табличными значениями: кубик — алюминий, брусок — стекло.',
        'I calculate the density: for the cube 72.9 / 27 = 2.7 g/cm³, for the bar 50 / 20 = 2.5 g/cm³. Comparing with the table: the cube is aluminium, the bar is glass.',
      )),
    ],
    durationMin: 15,
    level: 'basic',
    param: {
      label: L('Jism', 'Тело', 'Body'), symbol: '', unit: L('', '', ''), min: 0, max: 3, step: 1, initial: 0, digits: 0,
      labels: DENSITY_BODIES.map(b => b.name),
    },
    columns: [
      { key: 'idx', symbol: '', unit: L('Jism', 'Тело', 'Body'), digits: 0 },
      { key: 'm', symbol: 'm', unit: U.g, digits: 1 },
      { key: 'V', symbol: 'V', unit: U.cm3, digits: 1 },
      { key: 'rho', symbol: 'ρ', unit: L('g/sm³', 'г/см³', 'g/cm³'), digits: 1 },
    ],
    measure: i => {
      const b = DENSITY_BODIES[Math.round(i)]
      return { idx: Math.round(i), m: b.mass, V: b.volume, rho: b.mass / b.volume }
    },
    conclusion: L(
      'Zichlik jismning shakliga emas, moddasiga bog‘liq: alyuminiy ≈ 2,7; po‘lat ≈ 7,8; mis ≈ 8,9; shisha ≈ 2,5 g/sm³. Zichlikni bilib, jism qaysi moddadan yasalganini aniqlash mumkin.',
      'Плотность зависит не от формы, а от вещества: алюминий ≈ 2,7; сталь ≈ 7,8; медь ≈ 8,9; стекло ≈ 2,5 г/см³. Зная плотность, можно определить вещество.',
      'Density depends on the material, not the shape: aluminium ≈ 2.7, steel ≈ 7.8, copper ≈ 8.9, glass ≈ 2.5 g/cm³. Knowing the density you can identify the material.',
    ),
    minRows: 3,
  },
  {
    id: 'mixing',
    sim: 'mixing',
    group: 'grade7',
    topic: 34,
    practice: true,
    order: 3,
    title: L(
      'Turli temperaturali suvlar aralashtirilganda issiqlik almashinuvini kuzatish',
      'Наблюдение теплообмена при смешивании воды разной температуры',
      'Heat exchange when mixing water at different temperatures',
    ),
    summary: L(
      'Kalorimetrdagi sovuq suvga issiq suv quying, aralashmaning temperaturasini o‘lchang va issiq suv bergan hamda sovuq suv olgan issiqlikni solishtiring.',
      'Влейте горячую воду в холодную в калориметре, измерьте температуру смеси и сравните теплоту, отданную горячей водой и полученную холодной.',
      'Pour hot water into cold water in a calorimeter, measure the mixture’s temperature and compare the heat given by the hot water with the heat taken by the cold.',
    ),
    task: L(
      'Kamida 3 xil massadagi issiq suv bilan tajriba o‘tkazing va Q₁ (bergan) hamda Q₂ (olgan) ni solishtiring.',
      'Проведите опыт хотя бы с 3 разными массами горячей воды и сравните Q₁ (отданную) и Q₂ (полученную).',
      'Do the experiment with 3 or more masses of hot water and compare Q₁ (given) and Q₂ (taken).',
    ),
    goals: [
      L('Issiqlik muvozanatini kuzatish', 'Наблюдать тепловое равновесие', 'Observe thermal equilibrium'),
      L('Berilgan va olingan issiqlik miqdorlarini hisoblash', 'Вычислять отданное и полученное количество теплоты', 'Work out the heat given and taken'),
    ],
    theory: [
      L(
        'Issiq va sovuq jismlar tegib tursa, issiqlik issiq jismdan sovuq jismga o‘tadi. Ularning temperaturalari tenglashganda **issiqlik muvozanati** qaror topadi.',
        'Когда горячее и холодное тела соприкасаются, теплота переходит от горячего к холодному. Когда температуры выравниваются, наступает **тепловое равновесие**.',
        'When a hot and a cold body touch, heat flows from the hot one to the cold one. When their temperatures become equal, **thermal equilibrium** is reached.',
      ),
      L(
        '**Issiqlik miqdori:** Q = c·m·Δt, bu yerda suv uchun c = 4,2 J/(g·°C). Issiqlik isrof bo‘lmasa, issiq suv bergan issiqlik sovuq suv olgan issiqlikka teng: Q₁ = Q₂ (**issiqlik balansi tenglamasi**).',
        '**Количество теплоты:** Q = c·m·Δt, для воды c = 4,2 Дж/(г·°C). Без потерь теплота, отданная горячей водой, равна полученной холодной: Q₁ = Q₂ (**уравнение теплового баланса**).',
        '**Heat:** Q = c·m·Δt, with c = 4.2 J/(g·°C) for water. With no losses, the heat given by the hot water equals the heat taken by the cold: Q₁ = Q₂ (the **heat balance equation**).',
      ),
      L(
        'Kalorimetrda 100 g sovuq suv (20 °C) bor, issiq suv 80 °C da. Aralashma temperaturasi: t = (m₁t₁ + m₂t₂) / (m₁ + m₂).',
        'В калориметре 100 г холодной воды (20 °C), горячая вода — 80 °C. Температура смеси: t = (m₁t₁ + m₂t₂) / (m₁ + m₂).',
        'The calorimeter holds 100 g of cold water (20 °C); the hot water is at 80 °C. The mixture’s temperature: t = (m₁t₁ + m₂t₂) / (m₁ + m₂).',
      ),
    ],
    formula: 'Q₁ = Q₂',
    formulas: [
      fx('Q = c · m · Δt', L(
        'Q — issiqlik miqdori (J), c — solishtirma issiqlik sig‘imi (suv uchun 4200 J/(kg·°C)), m — massa (kg), Δt — temperatura o‘zgarishi (°C). Masalan, 0,2 kg suvni 20 °C dan 80 °C gacha isitish: Q = 4200 · 0,2 · 60 = 50 400 J.',
        'Q — количество теплоты (Дж), c — удельная теплоёмкость (для воды 4200 Дж/(кг·°C)), m — масса (кг), Δt — изменение температуры (°C). Например, нагрев 0,2 кг воды с 20 до 80 °C: Q = 4200 · 0,2 · 60 = 50 400 Дж.',
        'Q — heat (J), c — specific heat capacity (4200 J/(kg·°C) for water), m — mass (kg), Δt — temperature change (°C). For example, heating 0.2 kg of water from 20 to 80 °C: Q = 4200 · 0.2 · 60 = 50 400 J.',
      )),
      fx('t = (m₁t₁ + m₂t₂) / (m₁ + m₂)', L(
        'Aralashma temperaturasi: m₁, t₁ — sovuq suvning massasi va temperaturasi; m₂, t₂ — issiq suv. 100 g (20 °C) va 200 g (80 °C) aralashtirilsa, t = 60 °C.',
        'Температура смеси: m₁, t₁ — масса и температура холодной воды; m₂, t₂ — горячей. При смешивании 100 г (20 °C) и 200 г (80 °C) получаем t = 60 °C.',
        'Mixture temperature: m₁, t₁ — mass and temperature of the cold water; m₂, t₂ — of the hot water. Mixing 100 g at 20 °C with 200 g at 80 °C gives t = 60 °C.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Issiqlik balansi tenglamasi qaysi?',
        'Какое уравнение является уравнением теплового баланса?',
        'Which equation is the heat balance equation?',
      ), [
        L('Q₁ = 2Q₂', 'Q₁ = 2Q₂', 'Q₁ = 2Q₂'),
        L('Q₁ = Q₂: issiq suv bergan issiqlik sovuq suv olgan issiqlikka teng', 'Q₁ = Q₂: теплота, отданная горячей водой, равна полученной холодной', 'Q₁ = Q₂: the heat given by the hot water equals the heat taken by the cold water'),
        L('Q₁ · Q₂ = 1', 'Q₁ · Q₂ = 1', 'Q₁ · Q₂ = 1'),
        L('Aralashma temperaturasi har doim 50 °C ga teng', 'Температура смеси всегда 50 °C', 'The mixture is always at 50 °C'),
      ], 1,
        L(
          'Issiqlik isrof bo‘lmasa, issiq suv sovib bergan issiqlik sovuq suv isib olgan issiqlikka teng: Q₁ = Q₂.',
          'Без потерь теплота, отданная горячей водой при остывании, равна теплоте, которую получает холодная при нагреве: Q₁ = Q₂.',
          'With no losses, the heat the hot water gives up while cooling equals the heat the cold water takes up while warming: Q₁ = Q₂.',
        )),
      hwNum('hw2', L(
        '100 g sovuq suv (20 °C) ga 200 g issiq suv (80 °C) quyildi. Aralashma temperaturasi necha °C?',
        'В 100 г холодной воды (20 °C) налили 200 г горячей воды (80 °C). Какова температура смеси (°C)?',
        '200 g of hot water at 80 °C was poured into 100 g of cold water at 20 °C. What is the mixture’s temperature (°C)?',
      ), 60, '°C', 0.1, L(
        't = (100 · 20 + 200 · 80) / (100 + 200) = 18 000 / 300 = 60 °C.',
        't = (100 · 20 + 200 · 80) / (100 + 200) = 18 000 / 300 = 60 °C.',
        't = (100 · 20 + 200 · 80) / (100 + 200) = 18 000 / 300 = 60 °C.',
      )),
      hwNum('hw3', L(
        '200 g issiq suv 80 °C dan 60 °C gacha sovidi. U qancha issiqlik berdi (kJ)? (c = 4,2 J/(g·°C))',
        '200 г горячей воды остыли с 80 °C до 60 °C. Сколько теплоты они отдали (кДж)? (c = 4,2 Дж/(г·°C))',
        '200 g of hot water cooled from 80 °C to 60 °C. How much heat did it release (kJ)? (c = 4.2 J/(g·°C))',
      ), 16.8, 'kJ', 0.05, L(
        'Q₁ = c · m · Δt = 4,2 · 200 · 20 = 16 800 J = 16,8 kJ.',
        'Q₁ = c · m · Δt = 4,2 · 200 · 20 = 16 800 Дж = 16,8 кДж.',
        'Q₁ = c · m · Δt = 4.2 · 200 · 20 = 16 800 J = 16.8 kJ.',
      )),
      hwNum('hw4', L(
        '0,2 kg suvni 20 °C dan 80 °C gacha isitish uchun necha kJ issiqlik kerak? (c = 4200 J/(kg·°C))',
        'Сколько кДж теплоты нужно, чтобы нагреть 0,2 кг воды с 20 до 80 °C? (c = 4200 Дж/(кг·°C))',
        'How many kJ of heat are needed to heat 0.2 kg of water from 20 to 80 °C? (c = 4200 J/(kg·°C))',
      ), 50.4, 'kJ', 0.05, L(
        'Q = 4200 · 0,2 · 60 = 50 400 J = 50,4 kJ.',
        'Q = 4200 · 0,2 · 60 = 50 400 Дж = 50,4 кДж.',
        'Q = 4200 · 0.2 · 60 = 50 400 J = 50.4 kJ.',
      )),
      hwOpen('hw5', L(
        'Nega aralashma temperaturasi har doim issiq va sovuq suv temperaturalari orasida bo‘ladi?',
        'Почему температура смеси всегда оказывается между температурами горячей и холодной воды?',
        'Why does the mixture’s temperature always lie between those of the hot and cold water?',
      ), L(
        'Issiqlik issiq suvdan sovuq suvga o‘tadi. Muvozanatda issiq suv soviydi, sovuq suv isiydi, shuning uchun aralashma 20 °C dan past ham, 80 °C dan yuqori ham bo‘lmaydi.',
        'Теплота переходит от горячей воды к холодной. В равновесии горячая вода остывает, холодная нагревается, поэтому смесь не может быть холоднее 20 °C или горячее 80 °C.',
        'Heat flows from the hot water to the cold. At equilibrium the hot water cools and the cold water warms, so the mixture cannot be colder than 20 °C or hotter than 80 °C.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Issiq suv massasi', 'Масса горячей воды', 'Mass of hot water'), symbol: 'm₂', unit: U.g, min: 50, max: 250, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm₂', unit: U.g, digits: 0 },
      { key: 't', symbol: 't', unit: U.C, digits: 1 },
      { key: 'Qg', symbol: 'Q₁', unit: U.kJ, digits: 2 },
      { key: 'Qt', symbol: 'Q₂', unit: U.kJ, digits: 2 },
    ],
    measure: m => {
      const t = mixTemp(m)
      return { m, t, Qg: (WATER_C * m * (MIX_HOT_T - t)) / 1000, Qt: (WATER_C * MIX_COLD_M * (t - MIX_COLD_T)) / 1000 }
    },
    conclusion: L(
      'Issiq suv qancha ko‘p bo‘lsa, aralashma shuncha issiq chiqadi. Lekin har doim issiq suv bergan issiqlik sovuq suv olgan issiqlikka teng: Q₁ = Q₂ — bu issiqlik balansi tenglamasi.',
      'Чем больше горячей воды, тем выше температура смеси. Но всегда теплота, отданная горячей водой, равна полученной холодной: Q₁ = Q₂ — это уравнение теплового баланса.',
      'The more hot water, the warmer the mixture. But the heat given by the hot water always equals the heat taken by the cold: Q₁ = Q₂ — the heat balance equation.',
    ),
    minRows: 3,
  },
  {
    // id kept as 'ohm' so progress saved by the earlier Ohm lab carries over
    id: 'ohm',
    sim: 'ohm',
    group: 'grade7',
    topic: 51,
    order: 4,
    title: L('Elektr zanjirida tok kuchi va kuchlanishni o‘lchash', 'Измерение силы тока и напряжения в электрической цепи', 'Measuring current and voltage in a circuit'),
    summary: L(
      'Zanjirga ampermetr va voltmetrni to‘g‘ri ulang, manba kuchlanishini o‘zgartirib, ikkala asbob ko‘rsatkichini o‘qing.',
      'Правильно включите в цепь амперметр и вольтметр, меняйте напряжение источника и снимайте показания обоих приборов.',
      'Connect an ammeter and a voltmeter correctly, change the supply voltage and read both meters.',
    ),
    task: L(
      'Kamida 3 xil kuchlanishda ampermetr va voltmetr ko‘rsatkichlarini yozib oling va U/I nisbatini hisoblang.',
      'Запишите показания амперметра и вольтметра хотя бы при 3 напряжениях и вычислите отношение U/I.',
      'Record the ammeter and voltmeter readings at 3 or more voltages and work out U/I.',
    ),
    goals: [
      L('Ampermetr va voltmetrni zanjirga ulashni o‘rganish', 'Научиться включать амперметр и вольтметр в цепь', 'Learn how to connect an ammeter and a voltmeter'),
      L('Asboblar ko‘rsatkichini to‘g‘ri o‘qish', 'Правильно снимать показания приборов', 'Read the meters correctly'),
    ],
    theory: [
      L(
        '**Tok kuchi** ampermetr bilan o‘lchanadi. Ampermetr zanjirga **ketma-ket** ulanadi — butun tok u orqali o‘tadi.',
        '**Силу тока** измеряют амперметром. Амперметр включают в цепь **последовательно** — через него проходит весь ток.',
        '**Current** is measured with an ammeter. It is connected **in series**, so all the current flows through it.',
      ),
      L(
        '**Kuchlanish** voltmetr bilan o‘lchanadi. Voltmetr o‘lchanayotgan qismga (rezistorga) **parallel** ulanadi. Asbobni ulashda “+” qisqichni manbaning musbat qutbi tomoniga ulang.',
        '**Напряжение** измеряют вольтметром. Вольтметр подключают **параллельно** участку (резистору). Клемму «+» соединяют со стороной положительного полюса источника.',
        '**Voltage** is measured with a voltmeter connected **in parallel** with the part (the resistor). Connect the “+” terminal towards the positive pole of the source.',
      ),
    ],
    formula: 'I = U / R',
    formulas: [
      fx('I = U / R', L(
        'I — tok kuchi (A), U — kuchlanish (V), R — qarshilik (Ω). Masalan, U = 6 V, R = 4 Ω bo‘lsa, I = 1,5 A.',
        'I — сила тока (А), U — напряжение (В), R — сопротивление (Ом). Например, U = 6 В, R = 4 Ом: I = 1,5 А.',
        'I — current (A), U — voltage (V), R — resistance (Ω). For example, U = 6 V, R = 4 Ω gives I = 1.5 A.',
      )),
      fx('U = I · R', L(
        'Kuchlanish tok kuchi bilan qarshilikning ko‘paytmasiga teng. Rezistor uchun R = U / I = 4 Ω — bu uning doimiy qarshiligi.',
        'Напряжение равно произведению силы тока на сопротивление. Для резистора R = U / I = 4 Ом — его постоянное сопротивление.',
        'Voltage equals current times resistance. For the resistor, R = U / I = 4 Ω — its constant resistance.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Ampermetr zanjirga qanday ulanadi?',
        'Как включается амперметр в цепь?',
        'How is an ammeter connected in a circuit?',
      ), [
        L('Parallel, o‘lchanayotgan qismga', 'Параллельно участку, на котором измеряют', 'In parallel with the part being measured'),
        L('Ketma-ket, butun tok unga o‘tadigan qilib', 'Последовательно, чтобы через него проходил весь ток', 'In series, so that the whole current flows through it'),
        L('Manba qutblariga to‘g‘ridan-to‘g‘ri, qisqa tutashtirib', 'Прямо на полюса источника, замкнув накоротко', 'Straight across the source terminals, short-circuited'),
        L('Qanday ulansa ham bir xil, farqi yo‘q', 'Как ни включай, результат одинаков', 'It makes no difference how it is connected'),
      ], 1,
        L(
          'Ampermetr zanjirga ketma-ket ulanadi, shunda butun tok u orqali o‘tadi. Parallel ulansa, uning kichik qarshiligi tufayli qisqa tutashuv hosil bo‘ladi.',
          'Амперметр включают последовательно, тогда через него идёт весь ток. Параллельное включение с его малым сопротивлением вызывает короткое замыкание.',
          'An ammeter is connected in series so that the whole current passes through it. In parallel, its low resistance would short-circuit the circuit.',
        )),
      hwNum('hw2', L(
        'Rezistor qarshiligi R = 4 Ω, kuchlanish U = 6 V. Tok kuchini toping (A).',
        'Сопротивление резистора R = 4 Ом, напряжение U = 6 В. Найдите силу тока (А).',
        'A resistor has R = 4 Ω and the voltage is U = 6 V. Find the current (A).',
      ), 1.5, 'A', 0.01, L(
        'I = U / R = 6 / 4 = 1,5 A.',
        'I = U / R = 6 / 4 = 1,5 А.',
        'I = U / R = 6 / 4 = 1.5 A.',
      )),
      hwNum('hw3', L(
        'Rezistor 4 Ω, undagi tok 0,75 A. Kuchlanish necha volt?',
        'Резистор 4 Ом, ток через него 0,75 А. Каково напряжение (В)?',
        'A 4 Ω resistor carries 0.75 A. What is the voltage (V)?',
      ), 3, 'V', 0.05, L(
        'U = I · R = 0,75 · 4 = 3 V.',
        'U = I · R = 0,75 · 4 = 3 В.',
        'U = I · R = 0.75 · 4 = 3 V.',
      )),
      hwNum('hw4', L(
        'Kuchlanish 9 V, tok kuchi 0,6 A. Rezistorning qarshiligini toping (Ω).',
        'Напряжение 9 В, сила тока 0,6 А. Найдите сопротивление резистора (Ом).',
        'The voltage is 9 V and the current is 0.6 A. Find the resistor’s resistance (Ω).',
      ), 15, 'Ω', 0.1, L(
        'R = U / I = 9 / 0,6 = 15 Ω.',
        'R = U / I = 9 / 0,6 = 15 Ом.',
        'R = U / I = 9 / 0.6 = 15 Ω.',
      )),
      hwOpen('hw5', L(
        'Voltmetr zanjirga qanday ulanadi va nega?',
        'Как включается вольтметр и почему?',
        'How is a voltmeter connected and why?',
      ), L(
        'Voltmetr o‘lchanayotgan qismga parallel ulanadi, chunki kuchlanish ikki nuqta orasida o‘lchanadi. Uning ichki qarshiligi juda katta, shuning uchun zanjirdagi tokni deyarli o‘zgartirmaydi.',
        'Вольтметр включают параллельно участку, так как напряжение измеряется между двумя точками. Его внутреннее сопротивление очень велико, поэтому он почти не меняет ток в цепи.',
        'A voltmeter is connected in parallel with the part, because voltage is measured between two points. Its internal resistance is very high, so it hardly changes the current in the circuit.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Kuchlanish', 'Напряжение', 'Voltage'), symbol: 'U', unit: U.V, min: 1.5, max: 12, step: 1.5, initial: 3, digits: 1 },
    columns: [
      { key: 'U', symbol: 'U', unit: U.V, digits: 1 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'R', symbol: 'U/I', unit: U.Ohm, digits: 1 },
    ],
    measure: u => ({ U: u, I: u / RESISTOR_R, R: RESISTOR_R }),
    conclusion: L(
      'Kuchlanish necha marta oshsa, tok kuchi ham shuncha marta oshadi. U/I nisbati har doim bir xil — bu rezistor qarshiligi: R = 4 Om.',
      'Во сколько раз растёт напряжение, во столько же растёт сила тока. Отношение U/I всегда одинаково — это сопротивление: R = 4 Ом.',
      'The current grows in step with the voltage. The ratio U/I is always the same — it is the resistance: R = 4 Ω.',
    ),
    minRows: 3,
  },
  {
    id: 'lamp-rheostat',
    sim: 'lamp',
    group: 'grade7',
    topic: 56,
    practice: true,
    order: 5,
    title: L('Reostat yordamida tok kuchini rostlash', 'Регулирование силы тока реостатом', 'Adjusting the current with a rheostat'),
    summary: L(
      'Lampochka va reostatni ketma-ket ulang. Reostat surgichini siljitib, tok kuchi va lampaning yorqinligi qanday o‘zgarishini kuzating.',
      'Соедините лампочку и реостат последовательно. Передвигая ползунок, наблюдайте, как меняются сила тока и яркость лампы.',
      'Connect a bulb and a rheostat in series. Move the slider and watch how the current and the bulb’s brightness change.',
    ),
    task: L(
      'Reostatning kamida 3 xil qarshiligida tok kuchini o‘lchang va lampa yorqinligini kuzating.',
      'Измерьте силу тока хотя бы при 3 положениях реостата и наблюдайте яркость лампы.',
      'Measure the current at 3 or more rheostat settings and watch the bulb’s brightness.',
    ),
    goals: [
      L('Reostatni zanjirga to‘g‘ri ulashni o‘rganish', 'Научиться правильно включать реостат в цепь', 'Learn to connect a rheostat correctly'),
      L('Reostat bilan tok kuchini rostlash', 'Регулировать силу тока реостатом', 'Regulate the current with a rheostat'),
    ],
    theory: [
      L(
        '**Reostat** iste’molchi (lampochka) bilan **ketma-ket** ulanadi. Ketma-ket ulanganda zanjirning umumiy qarshiligi qo‘shiladi: R = Rₗ + Rᵣ.',
        '**Реостат** включают **последовательно** с потребителем (лампой). При последовательном соединении сопротивления складываются: R = Rₗ + Rᵣ.',
        'A **rheostat** is connected **in series** with the load (the bulb). In series the resistances add up: R = Rₗ + Rᵣ.',
      ),
      L(
        'Kuchlanish 6 V, lampa qarshiligi 4 Om. Reostat qarshiligini oshirsak, umumiy qarshilik oshadi, tok kamayadi va lampa xiraroq yonadi.',
        'Напряжение 6 В, сопротивление лампы 4 Ом. Увеличивая сопротивление реостата, увеличиваем общее сопротивление — ток уменьшается, лампа горит тусклее.',
        'The supply is 6 V and the bulb is 4 Ω. More rheostat resistance means more total resistance, less current and a dimmer bulb.',
      ),
    ],
    formula: 'I = U / (Rₗ + Rᵣ)',
    formulas: [
      fx('R = Rₗ + Rᵣ', L(
        'Ketma-ket ulanganda umumiy qarshilik qismlar qarshiliklari yig‘indisiga teng. Rₗ — lampochka (4 Ω), Rᵣ — reostat.',
        'При последовательном соединении общее сопротивление равно сумме сопротивлений. Rₗ — лампочка (4 Ом), Rᵣ — реостат.',
        'In series the total resistance is the sum of the resistances. Rₗ — the bulb (4 Ω), Rᵣ — the rheostat.',
      )),
      fx('I = U / (Rₗ + Rᵣ)', L(
        'Om qonuni butun zanjir uchun: U = 6 V. Reostat 8 Ω bo‘lsa, I = 6 / (4 + 8) = 0,5 A.',
        'Закон Ома для всей цепи: U = 6 В. При реостате 8 Ом I = 6 / (4 + 8) = 0,5 А.',
        'Ohm’s law for the whole circuit: U = 6 V. With the rheostat at 8 Ω, I = 6 / (4 + 8) = 0.5 A.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Reostat lampochka bilan qanday ulanadi, tokni rostlash uchun?',
        'Как включают реостат вместе с лампочкой, чтобы регулировать ток?',
        'How is a rheostat connected with a bulb to regulate the current?',
      ), [
        L('Parallel: lampochkaga parallel', 'Параллельно лампочке', 'In parallel with the bulb'),
        L('Ketma-ket: reostat qarshiligi o‘zgarganda tok ham o‘zgaradi', 'Последовательно: при изменении сопротивления реостата меняется и ток', 'In series: changing the rheostat changes the current'),
        L('Ulanmaydi, u faqat manbaga tutashadi', 'Не включается, он только соединяется с источником', 'It is not connected; it only touches the source'),
        L('Har qanday ulanish mumkin, farqi yo‘q', 'Любое включение годится, разницы нет', 'Any connection works equally well'),
      ], 1,
        L(
          'Reostat iste’molchi bilan ketma-ket ulanadi: uning qarshiligini o‘zgartirib, butun zanjirning tokini rostlaymiz.',
          'Реостат включают последовательно с потребителем: меняя его сопротивление, регулируют ток всей цепи.',
          'A rheostat is connected in series with the load: changing its resistance regulates the current in the whole circuit.',
        )),
      hwNum('hw2', L(
        'U = 6 V, lampochka Rₗ = 4 Ω, reostat Rᵣ = 8 Ω. Zanjirdagi tok kuchi (A)?',
        'U = 6 В, лампочка Rₗ = 4 Ом, реостат Rᵣ = 8 Ом. Чему равен ток в цепи (А)?',
        'U = 6 V, bulb Rₗ = 4 Ω, rheostat Rᵣ = 8 Ω. What is the current in the circuit (A)?',
      ), 0.5, 'A', 0.01, L(
        'R = 4 + 8 = 12 Ω; I = U / R = 6 / 12 = 0,5 A.',
        'R = 4 + 8 = 12 Ом; I = U / R = 6 / 12 = 0,5 А.',
        'R = 4 + 8 = 12 Ω; I = U / R = 6 / 12 = 0.5 A.',
      )),
      hwNum('hw3', L(
        'Reostat qarshiligi 20 Ω ga o‘rnatildi (Rₗ = 4 Ω, U = 6 V). Tok kuchi necha amper?',
        'Реостат установлен на 20 Ом (Rₗ = 4 Ом, U = 6 В). Какова сила тока (А)?',
        'The rheostat is set to 20 Ω (Rₗ = 4 Ω, U = 6 V). What is the current (A)?',
      ), 0.25, 'A', 0.01, L(
        'R = 4 + 20 = 24 Ω; I = 6 / 24 = 0,25 A.',
        'R = 4 + 20 = 24 Ом; I = 6 / 24 = 0,25 А.',
        'R = 4 + 20 = 24 Ω; I = 6 / 24 = 0.25 A.',
      )),
      hwOpen('hw4', L(
        'Reostat qarshiligi oshirilganda lampochka nega xiraydi?',
        'Почему лампочка тускнеет, когда увеличивают сопротивление реостата?',
        'Why does the bulb dim when the rheostat resistance is increased?',
      ), L(
        'Qarshilik ortganda umumiy qarshilik ham ortadi, shuning uchun tok kamayadi. Lampochkaning quvvati P = I²·Rₗ tok kvadratiga bog‘liq, shuning uchun u kamroq yorug‘lik chiqaradi.',
        'С ростом сопротивления растёт общее сопротивление, ток уменьшается. Мощность лампы P = I²·Rₗ зависит от квадрата тока, поэтому она светит слабее.',
        'As the resistance grows, the total resistance grows and the current falls. The bulb’s power P = I²·Rₗ depends on the square of the current, so it gives less light.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Reostat qarshiligi', 'Сопротивление реостата', 'Rheostat resistance'), symbol: 'Rᵣ', unit: U.Ohm, min: 0, max: 20, step: 4, initial: 8, digits: 0 },
    columns: [
      { key: 'Rr', symbol: 'Rᵣ', unit: U.Ohm, digits: 0 },
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
    ],
    measure: r => ({ Rr: r, R: LAMP_R + r, I: LAMP_U / (LAMP_R + r) }),
    conclusion: L(
      'Reostat qarshiligi oshgan sari zanjirning umumiy qarshiligi oshadi, tok kuchi kamayadi va lampa xiralashadi. Demak, reostat yordamida tok kuchini kerakli qiymatga rostlash mumkin.',
      'Чем больше сопротивление реостата, тем больше общее сопротивление цепи, меньше ток и тусклее лампа. Значит, реостатом можно регулировать силу тока.',
      'The more rheostat resistance, the more total resistance, the less current and the dimmer the bulb — so a rheostat lets you set the current you need.',
    ),
    minRows: 3,
  },
  {
    id: 'ohm-law',
    sim: 'rheostat',
    group: 'grade7',
    topic: 57,
    order: 6,
    title: L('Om qonunini o‘rganish', 'Изучение закона Ома', 'Studying Ohm’s law'),
    summary: L(
      'Kuchlanish o‘zgarmas (6 V) bo‘lganda reostat yordamida qarshilikni o‘zgartiring va tok kuchi qanday o‘zgarishini kuzating.',
      'При постоянном напряжении (6 В) меняйте сопротивление реостатом и наблюдайте, как меняется сила тока.',
      'Keep the voltage fixed (6 V), change the resistance with a rheostat and watch how the current changes.',
    ),
    task: L(
      'Kamida 3 xil qarshilikda tok kuchini o‘lchang va I·R ko‘paytmasini hisoblang.',
      'Измерьте силу тока хотя бы при 3 сопротивлениях и вычислите произведение I·R.',
      'Measure the current at 3 or more resistances and work out the product I·R.',
    ),
    goals: [
      L('Reostat bilan ishlashni o‘rganish', 'Научиться работать с реостатом', 'Learn to use a rheostat'),
      L('Tok kuchining qarshilikka bog‘liqligini aniqlash', 'Установить зависимость силы тока от сопротивления', 'Find how current depends on resistance'),
    ],
    theory: [
      L(
        '**Reostat** — qarshiligi o‘zgartiriladigan rezistor. Surgichni siljitsak, tok o‘tadigan sim uzunligi o‘zgaradi va zanjir qarshiligi ham o‘zgaradi.',
        '**Реостат** — резистор с переменным сопротивлением. Передвигая ползунок, меняют длину провода, по которому идёт ток, а значит и сопротивление цепи.',
        'A **rheostat** is a variable resistor. Moving the slider changes the length of wire the current flows through, and so the resistance.',
      ),
      L(
        '**Om qonuni:** zanjir qismidagi tok kuchi kuchlanishga to‘g‘ri, qarshilikka esa teskari proporsional. Kuchlanish o‘zgarmas bo‘lsa, qarshilik 2 marta oshganda tok 2 marta kamayadi.',
        '**Закон Ома:** сила тока на участке цепи прямо пропорциональна напряжению и обратно пропорциональна сопротивлению. При постоянном напряжении вдвое большее сопротивление даёт вдвое меньший ток.',
        '**Ohm’s law:** current is proportional to voltage and inversely proportional to resistance. At a fixed voltage, doubling the resistance halves the current.',
      ),
    ],
    formula: 'I = U / R',
    formulas: [
      fx('I = U / R', L(
        'U o‘zgarmas (6 V) bo‘lganda: R = 4 Ω → I = 1,5 A; R = 8 Ω → I = 0,75 A. Qarshilik 2 marta ortsa, tok 2 marta kamayadi.',
        'При постоянном U = 6 В: R = 4 Ом → I = 1,5 А; R = 8 Ом → I = 0,75 А. При двойном сопротивлении ток уменьшается вдвое.',
        'With a fixed U = 6 V: R = 4 Ω → I = 1.5 A; R = 8 Ω → I = 0.75 A. Doubling the resistance halves the current.',
      )),
      fx('I · R = U = const', L(
        'Kuchlanish o‘zgarmas bo‘lganda tok kuchi bilan qarshilikning ko‘paytmasi doim 6 V ga teng — bu manba kuchlanishi.',
        'При постоянном напряжении произведение I·R всегда равно 6 В — напряжению источника.',
        'At a fixed voltage the product I·R is always 6 V — the source voltage.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Kuchlanish o‘zgarmas, qarshilik 2 marta oshdi. Tok kuchi qanday o‘zgaradi?',
        'Напряжение постоянно, сопротивление возросло в 2 раза. Как изменится сила тока?',
        'The voltage stays fixed and the resistance doubles. How does the current change?',
      ), [
        L('2 marta ortadi', 'Возрастёт в 2 раза', 'It doubles'),
        L('O‘zgarmaydi', 'Не изменится', 'It stays the same'),
        L('2 marta kamayadi', 'Уменьшится в 2 раза', 'It halves'),
        L('4 marta kamayadi', 'Уменьшится в 4 раза', 'It falls to a quarter'),
      ], 2,
        L(
          'I = U / R: U o‘zgarmas, R 2 marta ortsa, I 2 marta kamayadi.',
          'I = U / R: при постоянном U и вдвое большем R ток уменьшается вдвое.',
          'I = U / R: with U fixed, doubling R halves I.',
        )),
      hwNum('hw2', L(
        'U = 6 V, R = 3 Ω. Tok kuchi (A)?',
        'U = 6 В, R = 3 Ом. Чему равна сила тока (А)?',
        'U = 6 V, R = 3 Ω. What is the current (A)?',
      ), 2, 'A', 0.01, L(
        'I = U / R = 6 / 3 = 2 A.',
        'I = U / R = 6 / 3 = 2 А.',
        'I = U / R = 6 / 3 = 2 A.',
      )),
      hwNum('hw3', L(
        'U = 6 V, R = 12 Ω. Tok kuchi (A)?',
        'U = 6 В, R = 12 Ом. Чему равна сила тока (А)?',
        'U = 6 V, R = 12 Ω. What is the current (A)?',
      ), 0.5, 'A', 0.01, L(
        'I = 6 / 12 = 0,5 A.',
        'I = 6 / 12 = 0,5 А.',
        'I = 6 / 12 = 0.5 A.',
      )),
      hwNum('hw4', L(
        'U = 6 V, tok kuchi 0,75 A. Qarshilik necha ohm?',
        'U = 6 В, сила тока 0,75 А. Чему равно сопротивление (Ом)?',
        'U = 6 V, the current is 0.75 A. What is the resistance (Ω)?',
      ), 8, 'Ω', 0.05, L(
        'R = U / I = 6 / 0,75 = 8 Ω.',
        'R = U / I = 6 / 0,75 = 8 Ом.',
        'R = U / I = 6 / 0.75 = 8 Ω.',
      )),
      hwOpen('hw5', L(
        'Nega reostat bilan tok kuchini o‘zgartirish mumkin?',
        'Почему реостатом можно менять силу тока?',
        'Why can a rheostat be used to change the current?',
      ), L(
        'Reostat — qarshiligi o‘zgaruvchan rezistor. Surgich siljiganda tok o‘tadigan sim uzunligi o‘zgaradi, zanjir qarshiligi o‘zgaradi va Om qonuniga ko‘ra tok kuchi rostlanadi.',
        'Реостат — резистор с переменным сопротивлением. Когда ползунок перемещается, меняется длина провода, по которому идёт ток, меняется сопротивление цепи, и по закону Ома регулируется сила тока.',
        'A rheostat is a variable resistor. Moving the slider changes the length of wire the current passes through, so the circuit resistance changes and by Ohm’s law the current is adjusted.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Qarshilik (reostat)', 'Сопротивление (реостат)', 'Resistance (rheostat)'), symbol: 'R', unit: U.Ohm, min: 2, max: 12, step: 2, initial: 4, digits: 0 },
    columns: [
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'IR', symbol: 'I·R', unit: U.V, digits: 1 },
    ],
    measure: r => ({ R: r, I: RHEOSTAT_U / r, IR: RHEOSTAT_U }),
    conclusion: L(
      'Qarshilik necha marta oshsa, tok kuchi shuncha marta kamayadi; I·R ko‘paytmasi esa doim 6 V ga — manba kuchlanishiga teng. Bu natijalar Om qonunini beradi: I = U / R.',
      'Во сколько раз растёт сопротивление, во столько раз уменьшается сила тока; произведение I·R всегда равно 6 В — напряжению источника. Вместе с работой 51 это даёт закон Ома: I = U / R.',
      'As the resistance grows, the current falls by the same factor, and I·R always equals 6 V — the supply voltage. Together with lab 51 this gives Ohm’s law: I = U / R.',
    ),
    minRows: 3,
  },
  {
    id: 'mirror',
    sim: 'mirror',
    group: 'grade7',
    topic: 62,
    practice: true,
    order: 7,
    title: L('Yorug‘likning yassi ko‘zgudan qaytishi', 'Отражение света от плоского зеркала', 'Reflection of light from a plane mirror'),
    summary: L(
      'Ko‘zguga turli burchak ostida yorug‘lik nuri yo‘naltiring va tushish hamda qaytish burchaklarini transportir bilan o‘lchang.',
      'Направляйте луч на зеркало под разными углами и измеряйте транспортиром углы падения и отражения.',
      'Shine a ray at the mirror at different angles and measure the angles of incidence and reflection with a protractor.',
    ),
    task: L(
      'Kamida 3 xil tushish burchagida qaytish burchagini o‘lchang va ularni solishtiring.',
      'Измерьте угол отражения хотя бы при 3 углах падения и сравните их.',
      'Measure the reflection angle for 3 or more angles of incidence and compare them.',
    ),
    goals: [
      L('Yorug‘likning qaytish qonunini tajribada tekshirish', 'Проверить на опыте закон отражения света', 'Check the law of reflection by experiment'),
      L('Burchaklarni normaldan o‘lchashni o‘rganish', 'Научиться отсчитывать углы от перпендикуляра', 'Learn to measure angles from the normal'),
    ],
    theory: [
      L(
        'Nur ko‘zguga tushgan nuqtada ko‘zgu sirtiga **perpendikulyar** (normal) o‘tkaziladi. **Tushish burchagi** α — tushuvchi nur va perpendikulyar orasidagi burchak; **qaytish burchagi** β — qaytgan nur va perpendikulyar orasidagi burchak.',
        'В точке падения к зеркалу проводят **перпендикуляр** (нормаль). **Угол падения** α — между падающим лучом и перпендикуляром; **угол отражения** β — между отражённым лучом и перпендикуляром.',
        'At the point where the ray hits the mirror draw the **normal** (perpendicular). The **angle of incidence** α is between the incoming ray and the normal; the **angle of reflection** β is between the reflected ray and the normal.',
      ),
      L(
        '**Qaytish qonuni:** tushuvchi nur, qaytgan nur va perpendikulyar bir tekislikda yotadi; qaytish burchagi tushish burchagiga teng: β = α.',
        '**Закон отражения:** падающий луч, отражённый луч и перпендикуляр лежат в одной плоскости; угол отражения равен углу падения: β = α.',
        '**Law of reflection:** the incoming ray, the reflected ray and the normal lie in one plane, and the angle of reflection equals the angle of incidence: β = α.',
      ),
    ],
    formula: 'β = α',
    formulas: [
      fx('β = α', L(
        'α — tushish burchagi, β — qaytish burchagi (ikkalasi ham normal bilan o‘lchanadi). Masalan, α = 30° bo‘lsa, β = 30°.',
        'α — угол падения, β — угол отражения (оба отсчитываются от перпендикуляра). Например, α = 30° — β = 30°.',
        'α — angle of incidence, β — angle of reflection (both measured from the normal). For example, α = 30° gives β = 30°.',
      )),
      fx('φ = 90° − α', L(
        'φ — burchak nur bilan ko‘zgu sirti orasida. Tushish burchagi 30° bo‘lsa, φ = 60°.',
        'φ — угол между лучом и поверхностью зеркала. При угле падения 30° φ = 60°.',
        'φ — angle between the ray and the mirror surface. For an angle of incidence of 30°, φ = 60°.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Tushish burchagi 30° bo‘lsa, qaytish burchagi necha grad?',
        'Угол падения 30°. Чему равен угол отражения?',
        'The angle of incidence is 30°. What is the angle of reflection?',
      ), [
        L('60°', '60°', '60°'),
        L('30°', '30°', '30°'),
        L('90°', '90°', '90°'),
        L('15°', '15°', '15°'),
      ], 1,
        L(
          'Qaytish qonuniga ko‘ra β = α = 30°. 60° — bu nur bilan ko‘zgu sirti orasidagi burchak, normal bilan emas.',
          'По закону отражения β = α = 30°. 60° — это угол между лучом и поверхностью зеркала, а не с перпендикуляром.',
          'By the law of reflection β = α = 30°. 60° is the angle between the ray and the mirror surface, not with the normal.',
        )),
      hwNum('hw2', L(
        'Nur ko‘zgu sirti bilan 60° burchak hosil qiladi. Tushish burchagini normalga nisbatan toping (°).',
        'Луч образует с поверхностью зеркала угол 60°. Найдите угол падения относительно перпендикуляра (°).',
        'A ray makes a 60° angle with the mirror surface. Find the angle of incidence measured from the normal (°).',
      ), 30, '°', 0.5, L(
        'Normal sirtga perpendikulyar: α = 90° − 60° = 30°.',
        'Перпендикуляр перпендикулярен поверхности: α = 90° − 60° = 30°.',
        'The normal is perpendicular to the surface: α = 90° − 60° = 30°.',
      )),
      hwNum('hw3', L(
        'Tushish burchagi 35°. Tushuvchi va qaytgan nurlar orasidagi burchak necha grad?',
        'Угол падения 35°. Чему равен угол между падающим и отражённым лучами (°)?',
        'The angle of incidence is 35°. What is the angle between the incident and the reflected rays (°)?',
      ), 70, '°', 0.5, L(
        'Har bir nur normal bilan 35° hosil qiladi, shuning uchun nurlar orasidagi burchak 2 · 35° = 70°.',
        'Каждый луч образует с перпендикуляром 35°, поэтому угол между лучами равен 2 · 35° = 70°.',
        'Each ray makes 35° with the normal, so the angle between the rays is 2 · 35° = 70°.',
      )),
      hwNum('hw4', L(
        'Nur ko‘zguga 15° tushish burchagi bilan tushdi. Qaytgan nur bilan ko‘zgu sirti orasidagi burchak necha grad?',
        'Луч падает на зеркало под углом 15° к перпендикуляру. Какой угол образует отражённый луч с поверхностью зеркала (°)?',
        'A ray hits the mirror at 15° to the normal. What angle does the reflected ray make with the mirror surface (°)?',
      ), 75, '°', 0.5, L(
        'Qaytgan nur ham normal bilan 15° hosil qiladi, shuning uchun sirt bilan burchak 90° − 15° = 75°.',
        'Отражённый луч тоже образует с перпендикуляром 15°, поэтому с поверхностью он образует 90° − 15° = 75°.',
        'The reflected ray also makes 15° with the normal, so with the surface the angle is 90° − 15° = 75°.',
      )),
      hwOpen('hw5', L(
        'Nega ko‘zgu sirti silliq bo‘lishi kerak?',
        'Почему поверхность зеркала должна быть гладкой?',
        'Why must the surface of a mirror be smooth?',
      ), L(
        'Silliq sirtda nurlar bir tomonga qaytadi va yassi ko‘zgu aniq tasvir beradi. G‘adir-budur sirtda nurlar turli tomonga sochiladi (tarqaladi), aniq tasvir hosil bo‘lmaydi.',
        'На гладкой поверхности лучи отражаются в одну сторону, и плоское зеркало даёт чёткое изображение. На шероховатой поверхности лучи рассеиваются в разные стороны, и чёткого изображения нет.',
        'On a smooth surface the rays reflect in one direction, so a plane mirror gives a clear image. On a rough surface the rays scatter in many directions and no clear image forms.',
      )),
    ],
    durationMin: 10,
    level: 'basic',
    param: { label: L('Tushish burchagi', 'Угол падения', 'Angle of incidence'), symbol: 'α', unit: U.deg, min: 10, max: 80, step: 10, initial: 30, digits: 0 },
    columns: [
      { key: 'a', symbol: 'α', unit: U.deg, digits: 0 },
      { key: 'b', symbol: 'β', unit: U.deg, digits: 0 },
    ],
    measure: a => ({ a, b: a }),
    conclusion: L(
      'Har bir tajribada qaytish burchagi tushish burchagiga teng chiqdi: β = α. Bu yorug‘likning qaytish qonunidir.',
      'В каждом опыте угол отражения оказался равен углу падения: β = α. Это закон отражения света.',
      'In every trial the angle of reflection equalled the angle of incidence: β = α. This is the law of reflection.',
    ),
    minRows: 3,
  },
]

const extraLabs: PhysicsLab[] = [
  {
    id: 'pendulum',
    sim: 'pendulum',
    group: 'extra',
    order: 1,
    title: L('Mayatnik davri', 'Период маятника', 'Pendulum period'),
    summary: L(
      'Ip uzunligini o‘zgartiring va mayatnikning bir to‘liq tebranish vaqtini o‘lchang.',
      'Меняйте длину нити и измеряйте время одного полного колебания маятника.',
      'Change the string length and measure the time of one full swing.',
    ),
    task: L(
      'Kamida 3 xil uzunlikda davrni o‘lchang va ular orasidagi bog‘lanishni toping.',
      'Измерьте период хотя бы при 3 разных длинах и найдите зависимость.',
      'Measure the period for at least 3 different lengths and find the relation.',
    ),
    goals: [
      L('Tebranish davri tushunchasini o‘rganish', 'Понять, что такое период колебаний', 'Learn what an oscillation period is'),
      L('Davrning ip uzunligiga bog‘liqligini aniqlash', 'Установить зависимость периода от длины нити', 'Find how the period depends on the length'),
    ],
    theory: [
      L(
        '**Matematik mayatnik** — uzun, yengil ipga osilgan kichik og‘ir jism. Bir to‘liq tebranish uchun ketgan vaqt **davr (T)** deyiladi.',
        '**Математический маятник** — небольшое тяжёлое тело на длинной лёгкой нити. Время одного полного колебания называется **периодом (T)**.',
        'A **simple pendulum** is a small heavy bob on a long light string. The time of one full swing is the **period (T)**.',
      ),
      L(
        'Kichik og‘ishlarda davr faqat ip uzunligi va erkin tushish tezlanishiga bog‘liq. Yuk massasi davrga ta’sir qilmaydi.',
        'При малых отклонениях период зависит только от длины нити и ускорения свободного падения. Масса груза на период не влияет.',
        'For small swings the period depends only on the length and on g. The mass of the bob does not matter.',
      ),
    ],
    formula: 'T = 2π√(l / g)',
    formulas: [
      fx('T = 2π√(l / g)', L(
        'T — davr (s), l — ip uzunligi (m), g ≈ 9,8 m/s². Masalan, l = 1 m bo‘lsa, T ≈ 2,01 s.',
        'T — период (с), l — длина нити (м), g ≈ 9,8 м/с². Например, при l = 1 м T ≈ 2,01 с.',
        'T — period (s), l — string length (m), g ≈ 9.8 m/s². For example, for l = 1 m, T ≈ 2.01 s.',
      )),
      fx('T = t / N', L(
        't — vaqt (s), N — tebranishlar soni. Agar 20 ta tebranish 40 s da bo‘lsa, T = 40 / 20 = 2 s.',
        't — время (с), N — число колебаний. Если 20 колебаний заняли 40 с, T = 40 / 20 = 2 с.',
        't — time (s), N — number of swings. If 20 swings take 40 s, T = 40 / 20 = 2 s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Matematik mayatnikning davri nimaga bog‘liq?',
        'От чего зависит период математического маятника?',
        'What does the period of a simple pendulum depend on?',
      ), [
        L('Yuk massasiga va tebranish amplitudasiga', 'От массы груза и амплитуды', 'On the mass of the bob and the amplitude'),
        L('Ip uzunligiga va erkin tushish tezlanishiga', 'От длины нити и ускорения свободного падения', 'On the string length and the free-fall acceleration'),
        L('Faqat yuk massasiga', 'Только от массы груза', 'Only on the mass of the bob'),
        L('Mayatnik osilgan joy balandligiga', 'От высоты точки подвеса', 'On the height of the support point'),
      ], 1,
        L(
          'T = 2π√(l / g): davr faqat uzunlik va g ga bog‘liq. Kichik tebranishlarda massa va amplituda davrga ta’sir qilmaydi.',
          'T = 2π√(l / g): период зависит только от длины и g. При малых колебаниях масса и амплитуда на период не влияют.',
          'T = 2π√(l / g): the period depends only on the length and g. For small swings the mass and the amplitude do not affect it.',
        )),
      hwNum('hw2', L(
        'Ip uzunligi l = 1,0 m. Mayatnikning davrini toping (s). (g = 9,8 m/s²)',
        'Длина нити l = 1,0 м. Найдите период маятника (с). (g = 9,8 м/с²)',
        'The string length is l = 1.0 m. Find the pendulum’s period (s). (g = 9.8 m/s²)',
      ), 2.01, 's', 0.01, L(
        'T = 2π√(1,0 / 9,8) ≈ 2,01 s.',
        'T = 2π√(1,0 / 9,8) ≈ 2,01 с.',
        'T = 2π√(1.0 / 9.8) ≈ 2.01 s.',
      )),
      hwNum('hw3', L(
        'Ip uzunligi 0,4 m. Davr necha sekund?',
        'Длина нити 0,4 м. Чему равен период (с)?',
        'The string is 0.4 m long. What is the period (s)?',
      ), 1.27, 's', 0.01, L(
        'T = 2π√(0,4 / 9,8) ≈ 1,27 s.',
        'T = 2π√(0,4 / 9,8) ≈ 1,27 с.',
        'T = 2π√(0.4 / 9.8) ≈ 1.27 s.',
      )),
      hwNum('hw4', L(
        'Mayatnik 20 ta tebranishni 40 s da bajardi. Uning davri necha sekund?',
        'Маятник совершил 20 колебаний за 40 с. Чему равен его период (с)?',
        'A pendulum makes 20 swings in 40 s. What is its period (s)?',
      ), 2, 's', 0.01, L(
        'T = t / N = 40 / 20 = 2 s.',
        'T = t / N = 40 / 20 = 2 с.',
        'T = t / N = 40 / 20 = 2 s.',
      )),
      hwOpen('hw5', L(
        'Ip uzunligi 4 marta oshsa, davr necha marta ortadi? Nega?',
        'Во сколько раз увеличится период, если длину нити увеличить в 4 раза? Почему?',
        'By how many times does the period grow if the string length is quadrupled? Why?',
      ), L(
        '2 marta. T = 2π√(l / g): davr uzunlikning kvadrat ildiziga proporsional, √4 = 2.',
        'В 2 раза. T = 2π√(l / g): период пропорционален квадратному корню из длины, √4 = 2.',
        'Twice. T = 2π√(l / g): the period is proportional to the square root of the length, and √4 = 2.',
      )),
    ],
    durationMin: 12,
    level: 'basic',
    param: { label: L('Ip uzunligi', 'Длина нити', 'String length'), symbol: 'l', unit: U.m, min: 0.2, max: 1.4, step: 0.1, initial: 0.4, digits: 1 },
    columns: [
      { key: 'l', symbol: 'l', unit: U.m, digits: 1 },
      { key: 't10', symbol: 't₁₀', unit: U.s, digits: 2 },
      { key: 'T', symbol: 'T', unit: U.s, digits: 2 },
    ],
    measure: l => {
      const T = 2 * Math.PI * Math.sqrt(l / g)
      return { l, t10: 10 * T, T }
    },
    conclusion: L(
      'Ip uzunligi oshsa, davr ham oshadi. Uzunlik 4 marta oshsa, davr 2 marta oshadi: T uzunlikning kvadrat ildiziga proporsional.',
      'С ростом длины нити период растёт. Если длина увеличивается в 4 раза, период растёт в 2 раза: T пропорционален корню из длины.',
      'A longer string gives a longer period. Four times the length gives twice the period: T is proportional to the square root of the length.',
    ),
    minRows: 3,
  },
  {
    id: 'spring',
    sim: 'spring',
    group: 'extra',
    order: 2,
    title: L('Prujinaning cho‘zilishi (Guk qonuni)', 'Растяжение пружины (закон Гука)', 'Stretching a spring (Hooke’s law)'),
    summary: L(
      'Prujinaga turli yuklar osib, uning cho‘zilishi kuchga qanday bog‘liqligini tekshiring.',
      'Подвешивайте к пружине разные грузы и проверьте, как удлинение зависит от силы.',
      'Hang different loads on a spring and check how the stretch depends on the force.',
    ),
    task: L(
      'Kamida 3 xil yuk bilan cho‘zilishni o‘lchang va prujinaning bikrligini hisoblang.',
      'Измерьте удлинение хотя бы с 3 разными грузами и вычислите жёсткость пружины.',
      'Measure the stretch with at least 3 loads and work out the spring stiffness.',
    ),
    goals: [
      L('Elastiklik kuchi bilan tanishish', 'Познакомиться с силой упругости', 'Get to know the elastic force'),
      L('Prujina bikrligini tajribada topish', 'Найти жёсткость пружины на опыте', 'Find the spring stiffness by experiment'),
    ],
    theory: [
      L(
        'Prujinaga osilgan yukning og‘irlik kuchi **F = mg** prujinani cho‘zadi. Cho‘zilgan prujinada unga teng **elastiklik kuchi** paydo bo‘ladi.',
        'Сила тяжести груза **F = mg** растягивает пружину. В растянутой пружине возникает равная ей **сила упругости**.',
        'The weight of the load **F = mg** stretches the spring. The stretched spring pulls back with an equal **elastic force**.',
      ),
      L(
        '**Guk qonuni:** kichik deformatsiyalarda cho‘zilish kuchga to‘g‘ri proporsional. Proporsionallik koeffitsienti **k** — prujinaning bikrligi.',
        '**Закон Гука:** при малых деформациях удлинение прямо пропорционально силе. Коэффициент **k** — жёсткость пружины.',
        '**Hooke’s law:** for small deformations the stretch is proportional to the force. The constant **k** is the spring stiffness.',
      ),
    ],
    formula: 'F = k · x',
    formulas: [
      fx('F = k · x', L(
        'F — elastiklik kuchi (N), k — prujina bikrligi (N/m), x — cho‘zilish (m). k = 25 N/m, x = 0,04 m bo‘lsa, F = 1 N.',
        'F — сила упругости (Н), k — жёсткость пружины (Н/м), x — удлинение (м). При k = 25 Н/м и x = 0,04 м F = 1 Н.',
        'F — elastic force (N), k — spring stiffness (N/m), x — stretch (m). For k = 25 N/m and x = 0.04 m, F = 1 N.',
      )),
      fx('F = m · g', L(
        'Yukning og‘irligi (N): m — massa (kg), g ≈ 9,8 m/s². m = 0,1 kg bo‘lsa, F ≈ 0,98 N.',
        'Вес груза (Н): m — масса (кг), g ≈ 9,8 м/с². При m = 0,1 кг F ≈ 0,98 Н.',
        'The weight of the load (N): m — mass (kg), g ≈ 9.8 m/s². For m = 0.1 kg, F ≈ 0.98 N.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Yuk 2 marta ortsa, prujinaning cho‘zilishi qanday o‘zgaradi (elastik chegarada)?',
        'Груз увеличили в 2 раза. Как изменится удлинение пружины (в пределах упругости)?',
        'The load is doubled. How does the spring’s stretch change (within the elastic limit)?',
      ), [
        L('2 marta kamayadi', 'Уменьшится в 2 раза', 'It halves'),
        L('4 marta ortadi', 'Увеличится в 4 раза', 'It quadruples'),
        L('2 marta ortadi', 'Увеличится в 2 раза', 'It doubles'),
        L('O‘zgarmaydi', 'Не изменится', 'It does not change'),
      ], 2,
        L(
          'Guk qonuniga ko‘ra F = kx: cho‘zilish kuchga to‘g‘ri proporsional. Kuch 2 marta ortsa, cho‘zilish ham 2 marta ortadi.',
          'По закону Гука F = kx: удлинение пропорционально силе. Сила выросла вдвое — удлинение тоже вдвое.',
          'By Hooke’s law F = kx: the stretch is proportional to the force. The force doubles, so the stretch doubles.',
        )),
      hwNum('hw2', L(
        'Prujinaga m = 200 g yuk osildi, k = 25 N/m. Cho‘zilish necha sm?',
        'К пружине подвесили груз 200 г, k = 25 Н/м. Каково удлинение (см)?',
        'A 200 g load hangs on a spring with k = 25 N/m. What is the stretch (cm)?',
      ), 7.84, 'cm', 0.05, L(
        'F = m · g = 0,2 · 9,8 = 1,96 N; x = F / k = 1,96 / 25 = 0,0784 m = 7,84 sm.',
        'F = m · g = 0,2 · 9,8 = 1,96 Н; x = F / k = 1,96 / 25 = 0,0784 м = 7,84 см.',
        'F = m · g = 0.2 · 9.8 = 1.96 N; x = F / k = 1.96 / 25 = 0.0784 m = 7.84 cm.',
      )),
      hwNum('hw3', L(
        'Prujinaga m = 100 g yuk osildi (k = 25 N/m). Cho‘zilish necha sm?',
        'К пружине подвесили груз 100 г (k = 25 Н/м). Каково удлинение (см)?',
        'A 100 g load hangs on the spring (k = 25 N/m). What is the stretch (cm)?',
      ), 3.92, 'cm', 0.05, L(
        'F = 0,1 · 9,8 = 0,98 N; x = 0,98 / 25 = 0,0392 m = 3,92 sm.',
        'F = 0,1 · 9,8 = 0,98 Н; x = 0,98 / 25 = 0,0392 м = 3,92 см.',
        'F = 0.1 · 9.8 = 0.98 N; x = 0.98 / 25 = 0.0392 m = 3.92 cm.',
      )),
      hwNum('hw4', L(
        'Prujina 5 sm cho‘zilgan (k = 25 N/m). Elastiklik kuchi necha N?',
        'Пружина растянута на 5 см (k = 25 Н/м). Чему равна сила упругости (Н)?',
        'The spring is stretched by 5 cm (k = 25 N/m). What is the elastic force (N)?',
      ), 1.25, 'N', 0.01, L(
        'F = k · x = 25 · 0,05 = 1,25 N.',
        'F = k · x = 25 · 0,05 = 1,25 Н.',
        'F = k · x = 25 · 0.05 = 1.25 N.',
      )),
      hwOpen('hw5', L(
        'Nega Guk qonuni faqat kichik deformatsiyalar uchun o‘rinli?',
        'Почему закон Гука справедлив только для малых деформаций?',
        'Why does Hooke’s law hold only for small deformations?',
      ), L(
        'Katta cho‘zilishda prujina elastik xossalarini yo‘qotadi (elastiklik chegarasi o‘tiladi), shuning uchun cho‘zilish kuchga endi proporsional bo‘lmaydi va prujina qaytmay qolishi mumkin.',
        'При большом растяжении пружина теряет упругие свойства (превышен предел упругости): удлинение перестаёт быть пропорциональным силе, и пружина может не вернуться в исходное состояние.',
        'With a large stretch the spring loses its elastic properties (the elastic limit is passed): the stretch is no longer proportional to the force and the spring may not return to its original length.',
      )),
    ],
    durationMin: 12,
    level: 'basic',
    param: { label: L('Yuk massasi', 'Масса груза', 'Load mass'), symbol: 'm', unit: U.g, min: 50, max: 300, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.g, digits: 0 },
      { key: 'F', symbol: 'F', unit: U.N, digits: 2 },
      { key: 'x', symbol: 'x', unit: U.cm, digits: 1 },
      { key: 'k', symbol: 'k', unit: U.Nm, digits: 0 },
    ],
    measure: m => {
      const F = (m / 1000) * g
      const x = (F / SPRING_K) * 100
      return { m, F, x, k: F / (x / 100) }
    },
    conclusion: L(
      'Yuk 2 marta oshsa, cho‘zilish ham 2 marta oshadi. F/x nisbati o‘zgarmaydi — bu prujinaning bikrligi: k ≈ 25 N/m.',
      'Груз вдвое больше — удлинение вдвое больше. Отношение F/x не меняется — это жёсткость пружины: k ≈ 25 Н/м.',
      'Doubling the load doubles the stretch. The ratio F/x stays the same — it is the spring stiffness: k ≈ 25 N/m.',
    ),
    minRows: 3,
  },
  {
    id: 'archimedes',
    sim: 'archimedes',
    group: 'extra',
    order: 3,
    title: L('Arximed kuchi', 'Сила Архимеда', 'Buoyant force'),
    summary: L(
      'Alyuminiy jismni dinamometrga osib, havoda va suvda tortib ko‘ring. Farq — itaruvchi kuch.',
      'Взвесьте алюминиевое тело на динамометре в воздухе и в воде. Разница — выталкивающая сила.',
      'Weigh an aluminium body on a spring scale in air and in water. The difference is the buoyant force.',
    ),
    task: L(
      'Kamida 3 xil hajmli jism uchun Arximed kuchini toping va uning hajmga bog‘liqligini aniqlang.',
      'Найдите силу Архимеда хотя бы для 3 тел разного объёма и установите её зависимость от объёма.',
      'Find the buoyant force for at least 3 volumes and see how it depends on volume.',
    ),
    goals: [
      L('Dinamometr bilan ishlashni o‘rganish', 'Научиться работать с динамометром', 'Learn to use a spring scale'),
      L('Arximed kuchining jism hajmiga bog‘liqligini aniqlash', 'Установить зависимость силы Архимеда от объёма тела', 'Find how the buoyant force depends on volume'),
    ],
    theory: [
      L(
        'Suyuqlikka botirilgan jismga yuqoriga yo‘nalgan **itaruvchi (Arximed) kuchi** ta’sir qiladi. Shuning uchun suvda jism yengilroq tuyuladi.',
        'На тело в жидкости действует направленная вверх **выталкивающая (архимедова) сила**. Поэтому в воде тело кажется легче.',
        'A body in a liquid feels an upward **buoyant force**. That is why things seem lighter in water.',
      ),
      L(
        'Arximed kuchi jism siqib chiqargan suyuqlikning og‘irligiga teng: u suyuqlik zichligi va jism hajmiga bog‘liq.',
        'Сила Архимеда равна весу вытесненной жидкости: она зависит от плотности жидкости и объёма тела.',
        'The buoyant force equals the weight of the liquid pushed aside: it depends on the liquid density and the body volume.',
      ),
    ],
    formula: 'Fₐ = ρ · g · V',
    formulas: [
      fx('Fₐ = ρ · g · V', L(
        'Fₐ — Arximed kuchi (N), ρ — suyuqlik zichligi (suv uchun 1000 kg/m³), g ≈ 9,8 m/s², V — suvga botgan qism hajmi (m³). V = 100 sm³ = 0,0001 m³ bo‘lsa, Fₐ = 0,98 N.',
        'Fₐ — сила Архимеда (Н), ρ — плотность жидкости (для воды 1000 кг/м³), g ≈ 9,8 м/с², V — объём погружённой части (м³). При V = 100 см³ = 0,0001 м³ Fₐ = 0,98 Н.',
        'Fₐ — buoyant force (N), ρ — liquid density (1000 kg/m³ for water), g ≈ 9.8 m/s², V — submerged volume (m³). For V = 100 cm³ = 0.0001 m³, Fₐ = 0.98 N.',
      )),
      fx('P = P₀ − Fₐ', L(
        'P — jismning suvdagi og‘irligi (dinamometr ko‘rsatkichi), P₀ — havodagi og‘irligi, Fₐ — Arximed kuchi. P₀ = 2,65 N va Fₐ = 0,98 N bo‘lsa, P = 1,67 N.',
        'P — вес тела в воде (показание динамометра), P₀ — вес в воздухе, Fₐ — сила Архимеда. При P₀ = 2,65 Н и Fₐ = 0,98 Н получаем P = 1,67 Н.',
        'P — weight in water (the spring scale reading), P₀ — weight in air, Fₐ — buoyant force. With P₀ = 2.65 N and Fₐ = 0.98 N, P = 1.67 N.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Arximed kuchi nimaga teng?',
        'Чему равна сила Архимеда?',
        'What is the buoyant force equal to?',
      ), [
        L('Jism massasiga', 'Массе тела', 'The mass of the body'),
        L('Jism siqib chiqargan suyuqlikning og‘irligiga', 'Весу вытесненной жидкости', 'The weight of the liquid the body displaces'),
        L('Jismning og‘irligiga', 'Весу тела', 'The weight of the body'),
        L('Suyuqlik balandligiga', 'Высоте уровня жидкости', 'The height of the liquid'),
      ], 1,
        L(
          'Arximed qonuni: suyuqlikka botirilgan jismga yuqoriga yo‘nalgan kuch ta’sir qiladi va u jism siqib chiqargan suyuqlik og‘irligiga teng.',
          'Закон Архимеда: на погружённое в жидкость тело действует сила, направленная вверх, равная весу вытесненной жидкости.',
          'Archimedes’ law: a body in a liquid feels an upward force equal to the weight of the liquid it displaces.',
        )),
      hwNum('hw2', L(
        'Hajmi 100 sm³ bo‘lgan jism to‘liq suvga botirildi. Arximed kuchini toping (N). (ρ = 1000 kg/m³, g = 9,8 m/s²)',
        'Тело объёмом 100 см³ полностью погружено в воду. Найдите силу Архимеда (Н). (ρ = 1000 кг/м³, g = 9,8 м/с²)',
        'A body of volume 100 cm³ is fully immersed in water. Find the buoyant force (N). (ρ = 1000 kg/m³, g = 9.8 m/s²)',
      ), 0.98, 'N', 0.01, L(
        'Fₐ = ρ · g · V = 1000 · 9,8 · 0,0001 = 0,98 N.',
        'Fₐ = ρ · g · V = 1000 · 9,8 · 0,0001 = 0,98 Н.',
        'Fₐ = ρ · g · V = 1000 · 9.8 · 0.0001 = 0.98 N.',
      )),
      hwNum('hw3', L(
        'Alyuminiy jism havoda dinamometrda 2,65 N ko‘rsatadi. Hajmi 100 sm³, suvga to‘liq botirilgan. Suvda dinamometr necha N ko‘rsatadi?',
        'Алюминиевое тело весит в воздухе 2,65 Н. Его объём 100 см³, оно полностью погружено в воду. Что покажет динамометр в воде (Н)?',
        'An aluminium body weighs 2.65 N in air. Its volume is 100 cm³ and it is fully immersed in water. What does the spring scale read in water (N)?',
      ), 1.67, 'N', 0.01, L(
        'P = P₀ − Fₐ = 2,65 − 0,98 = 1,67 N.',
        'P = P₀ − Fₐ = 2,65 − 0,98 = 1,67 Н.',
        'P = P₀ − Fₐ = 2.65 − 0.98 = 1.67 N.',
      )),
      hwNum('hw4', L(
        'Hajmi 250 sm³ bo‘lgan jism to‘liq suvga botirildi. Arximed kuchi necha N?',
        'Тело объёмом 250 см³ полностью погружено в воду. Чему равна сила Архимеда (Н)?',
        'A body of volume 250 cm³ is fully immersed in water. What is the buoyant force (N)?',
      ), 2.45, 'N', 0.01, L(
        'Fₐ = 1000 · 9,8 · 0,00025 = 2,45 N.',
        'Fₐ = 1000 · 9,8 · 0,00025 = 2,45 Н.',
        'Fₐ = 1000 · 9.8 · 0.00025 = 2.45 N.',
      )),
      hwOpen('hw5', L(
        'Nega suvda jism yengilroq tuyuladi?',
        'Почему в воде тело кажется легче?',
        'Why does a body feel lighter in water?',
      ), L(
        'Suvga botirilgan jismga yuqoriga Arximed kuchi ta’sir qiladi. Dinamometr esa og‘irlik va Arximed kuchi orasidagi farqni ko‘rsatadi, shuning uchun jism yengilroq tuyuladi.',
        'На погружённое тело действует выталкивающая сила Архимеда. Динамометр показывает разность между весом и этой силой, поэтому тело кажется легче.',
        'A body submerged in water feels an upward Archimedes force. The spring scale shows the difference between the weight and this force, so the body feels lighter.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Jism hajmi', 'Объём тела', 'Body volume'), symbol: 'V', unit: U.cm3, min: 50, max: 250, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'V', symbol: 'V', unit: U.cm3, digits: 0 },
      { key: 'Pair', symbol: 'P₁', unit: U.N, digits: 2 },
      { key: 'Pwater', symbol: 'P₂', unit: U.N, digits: 2 },
      { key: 'Fa', symbol: 'Fₐ', unit: U.N, digits: 2 },
    ],
    measure: v => {
      const vol = v * 1e-6
      const Pair = ALUMINIUM_RHO * g * vol
      const Fa = WATER_RHO * g * vol
      return { V: v, Pair, Pwater: Pair - Fa, Fa }
    },
    conclusion: L(
      'Jism hajmi necha marta oshsa, Arximed kuchi ham shuncha marta oshadi. 100 sm³ hajmli jismga suvda taxminan 0,98 N itaruvchi kuch ta’sir qiladi.',
      'Во сколько раз растёт объём тела, во столько же растёт сила Архимеда. На тело объёмом 100 см³ в воде действует около 0,98 Н.',
      'The buoyant force grows in proportion to the volume. A 100 cm³ body in water feels about 0.98 N.',
    ),
    minRows: 3,
  },
  {
    id: 'freefall',
    sim: 'freefall',
    group: 'extra',
    order: 4,
    title: L('Erkin tushish', 'Свободное падение', 'Free fall'),
    summary: L(
      'Sharchani turli balandlikdan tashlang va tushish vaqti hamda yerga urilish tezligini o‘lchang.',
      'Бросайте шарик с разной высоты и измеряйте время падения и скорость у земли.',
      'Drop a ball from different heights and measure the fall time and landing speed.',
    ),
    task: L(
      'Kamida 3 xil balandlikda tushish vaqtini o‘lchang va erkin tushish tezlanishini tekshiring.',
      'Измерьте время падения хотя бы с 3 высот и проверьте ускорение свободного падения.',
      'Measure the fall time from at least 3 heights and check the free-fall acceleration.',
    ),
    goals: [
      L('Tekis tezlanuvchan harakatni kuzatish', 'Наблюдать равноускоренное движение', 'Observe uniformly accelerated motion'),
      L('Erkin tushish tezlanishini tajribada tekshirish', 'Проверить ускорение свободного падения на опыте', 'Check the free-fall acceleration by experiment'),
    ],
    theory: [
      L(
        'Havo qarshiligi bo‘lmaganda barcha jismlar bir xil **g ≈ 9,8 m/s²** tezlanish bilan tushadi. Tezlik har soniyada 9,8 m/s ga oshadi.',
        'Без сопротивления воздуха все тела падают с одинаковым ускорением **g ≈ 9,8 м/с²**. Скорость растёт на 9,8 м/с каждую секунду.',
        'Without air resistance every body falls with the same acceleration **g ≈ 9.8 m/s²**. The speed grows by 9.8 m/s every second.',
      ),
      L(
        'Tinch holatdan tushayotgan jism bosib o‘tgan yo‘l vaqt kvadratiga proporsional.',
        'Путь тела, падающего из состояния покоя, пропорционален квадрату времени.',
        'The distance fallen from rest is proportional to the square of the time.',
      ),
    ],
    formula: 'h = g · t² / 2',
    formulas: [
      fx('h = g · t² / 2', L(
        'h — balandlik (m), g ≈ 9,8 m/s², t — tushish vaqti (s). Masalan, t = 2 s bo‘lsa, h = 19,6 m.',
        'h — высота (м), g ≈ 9,8 м/с², t — время падения (с). Например, при t = 2 с h = 19,6 м.',
        'h — height (m), g ≈ 9.8 m/s², t — fall time (s). For example, if t = 2 s then h = 19.6 m.',
      )),
      fx('v = g · t', L(
        'v — tezlik (m/s), t — tushish vaqti (s). Tinch holatdan tushgan jism 1,5 s dan keyin v = 14,7 m/s tezlikka ega bo‘ladi.',
        'v — скорость (м/с), t — время падения (с). Тело, упавшее с состояния покоя, через 1,5 с имеет скорость v = 14,7 м/с.',
        'v — speed (m/s), t — fall time (s). A body dropped from rest has v = 14.7 m/s after 1.5 s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Havo qarshiligi hisobga olinmasa, og‘ir tosh va yengil pat bir xil balandlikdan tushganda nima bo‘ladi?',
        'Что происходит, если сопротивлением воздуха пренебречь, и камень и перо падают с одной высоты?',
        'If air resistance is ignored, what happens when a heavy stone and a light feather fall from the same height?',
      ), [
        L('Tosh past tezlanish bilan tushadi', 'Камень падает с меньшим ускорением', 'The stone falls with a smaller acceleration'),
        L('Pat tezroq tushadi', 'Перо падает быстрее', 'The feather falls faster'),
        L('Ikkalasi bir xil g tezlanish bilan tushadi va bir vaqtda yerga yetadi', 'Оба падают с одинаковым ускорением g и одновременно достигают земли', 'Both fall with the same acceleration g and reach the ground together'),
        L('Tosh og‘irroq bo‘lgani uchun yerga 2 marta tez yetadi', 'Камень тяжелее, поэтому достигает земли вдвое быстрее', 'The stone, being heavier, reaches the ground twice as fast'),
      ], 2,
        L(
          'Erkin tushishda barcha jismlar massasidan qat’i nazar bir xil g ≈ 9,8 m/s² tezlanish bilan tushadi. Patning sekin tushishi havo qarshiligi tufayli.',
          'При свободном падении все тела, независимо от массы, падают с одинаковым ускорением g ≈ 9,8 м/с². Перо падает медленнее из-за сопротивления воздуха.',
          'In free fall all bodies, whatever their mass, fall with the same acceleration g ≈ 9.8 m/s². The feather falls slowly only because of air resistance.',
        )),
      hwNum('hw2', L(
        'Balandlik 5 m. Jism necha sekundda tushadi? (g = 9,8 m/s²)',
        'Высота 5 м. За сколько секунд тело упадёт? (g = 9,8 м/с²)',
        'The height is 5 m. How many seconds does the body take to fall? (g = 9.8 m/s²)',
      ), 1.01, 's', 0.01, L(
        't = √(2h / g) = √(10 / 9,8) ≈ 1,01 s.',
        't = √(2h / g) = √(10 / 9,8) ≈ 1,01 с.',
        't = √(2h / g) = √(10 / 9.8) ≈ 1.01 s.',
      )),
      hwNum('hw3', L(
        'Jism 2 s davomida tushdi. U qancha balandlikdan tushgan (m)?',
        'Тело падало 2 с. С какой высоты оно упало (м)?',
        'A body fell for 2 s. From what height did it fall (m)?',
      ), 19.6, 'm', 0.05, L(
        'h = g · t² / 2 = 9,8 · 4 / 2 = 19,6 m.',
        'h = g · t² / 2 = 9,8 · 4 / 2 = 19,6 м.',
        'h = g · t² / 2 = 9.8 · 4 / 2 = 19.6 m.',
      )),
      hwNum('hw4', L(
        'Tinch holatdan tushayotgan jismning 1,5 s dan keyin tezligi necha m/s?',
        'Тело, падающее из состояния покоя, через 1,5 с имеет скорость (м/с)?',
        'A body falling from rest has what speed (m/s) after 1.5 s?',
      ), 14.7, 'm/s', 0.05, L(
        'v = g · t = 9,8 · 1,5 = 14,7 m/s.',
        'v = g · t = 9,8 · 1,5 = 14,7 м/с.',
        'v = g · t = 9.8 · 1.5 = 14.7 m/s.',
      )),
      hwOpen('hw5', L(
        'Balandlik 4 marta oshsa, tushish vaqti nega 2 marta ortadi?',
        'Почему при увеличении высоты в 4 раза время падения возрастает вдвое?',
        'Why does the fall time double when the height is increased four times?',
      ), L(
        'h = g·t²/2 ⇒ t = √(2h/g). Balandlik 4 marta ortsa, t² ham 4 marta ortadi, shuning uchun t = √4 = 2 marta ortadi.',
        'h = g·t²/2 ⇒ t = √(2h/g). При увеличении высоты в 4 раза t² тоже растёт в 4 раза, поэтому t возрастает в √4 = 2 раза.',
        'h = g·t²/2 ⇒ t = √(2h/g). If the height grows 4 times, t² also grows 4 times, so t grows √4 = 2 times.',
      )),
    ],
    durationMin: 12,
    level: 'intermediate',
    param: { label: L('Balandlik', 'Высота', 'Height'), symbol: 'h', unit: U.m, min: 0.5, max: 5, step: 0.5, initial: 1, digits: 1 },
    columns: [
      { key: 'h', symbol: 'h', unit: U.m, digits: 1 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 1 },
      { key: 'g', symbol: '2h/t²', unit: L('m/s²', 'м/с²', 'm/s²'), digits: 1 },
    ],
    measure: h => {
      const t = Math.sqrt((2 * h) / g)
      return { h, t, v: g * t, g: (2 * h) / (t * t) }
    },
    conclusion: L(
      'Balandlik 4 marta oshsa, tushish vaqti 2 marta oshadi. 2h/t² nisbati har doim ≈ 9,8 m/s² — bu erkin tushish tezlanishi.',
      'Высота в 4 раза больше — время падения в 2 раза больше. Отношение 2h/t² всегда ≈ 9,8 м/с² — это ускорение свободного падения.',
      'Four times the height gives twice the fall time. The ratio 2h/t² is always ≈ 9.8 m/s² — the free-fall acceleration.',
    ),
    minRows: 3,
  },
]

export const physicsLabs: PhysicsLab[] = [...grade7Labs, ...extraLabs, ...grade8Labs, ...grade9Labs, ...grade10Labs, ...grade11Labs]

/** Grade of the older extra labs (free fall and the pendulum are 9th-grade mechanics). */
const EXTRA_GRADE: Record<string, Grade> = { pendulum: 9, freefall: 9, spring: 7, archimedes: 7 }
export const physicsGradeOf = (lab: PhysicsLab): Grade => lab.grade ?? (lab.group === 'grade7' ? 7 : EXTRA_GRADE[lab.id] ?? 7)
/** Textbook labs first, in textbook (topic) order; then the extra experiments by `order`. */
const fromBook = (l: PhysicsLab) => l.group !== 'extra'
export const physicsLabsOfGrade = (g: Grade): PhysicsLab[] =>
  physicsLabs.filter(l => physicsGradeOf(l) === g).sort((a, b) =>
    fromBook(a) !== fromBook(b) ? (fromBook(a) ? -1 : 1) : fromBook(a) ? (a.topic ?? a.order) - (b.topic ?? b.order) : a.order - b.order)

/** Progress ids are prefixed so they never collide with chemistry lesson ids. */
export const physicsProgressId = (labId: string) => `physics-${labId}`
