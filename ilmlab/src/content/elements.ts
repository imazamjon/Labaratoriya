/**
 * Periodic table data: all 118 elements.
 * Masses: IUPAC standard atomic weights (abridged); [n] = mass number of the longest-lived isotope (no stable isotope).
 * Electron configurations: ground state; for Z ≥ 104 they are predicted (the page marks Z ≥ 109, category 'unknown').
 * Phase: state at 25 °C and 1 atm; '?' = not known (only a few atoms ever made).
 */
import type { LocalizedText } from '../contracts/types'

export type ElementCategory =
  | 'alkali' | 'alkaline' | 'transition' | 'postTransition' | 'metalloid'
  | 'nonmetal' | 'halogen' | 'noble' | 'lanthanide' | 'actinide' | 'unknown'

export type ElementPhase = 'solid' | 'liquid' | 'gas' | 'unknown'

export interface ChemElement {
  z: number
  symbol: string
  name: LocalizedText
  /** standard atomic weight, or mass number of the most stable isotope (then `massIsotope` is true) */
  mass: number
  massIsotope: boolean
  category: ElementCategory
  /** e.g. "[Ar] 3d6 4s2" (plain digits; the page renders them as superscripts) */
  config: string
  phase: ElementPhase
  period: number
  /** 1–18; 3 for lanthanides / actinides */
  group: number
  /** grid position: column 1–18, row 1–7 main table, 9 = lanthanides, 10 = actinides */
  col: number
  row: number
}

// z | symbol | uz | ru | en | mass ("[n]" = isotope) | category | config
const RAW = `
1|H|Vodorod|Водород|Hydrogen|1.008|nonmetal|1s1
2|He|Geliy|Гелий|Helium|4.0026|noble|1s2
3|Li|Litiy|Литий|Lithium|6.94|alkali|[He] 2s1
4|Be|Berilliy|Бериллий|Beryllium|9.0122|alkaline|[He] 2s2
5|B|Bor|Бор|Boron|10.81|metalloid|[He] 2s2 2p1
6|C|Uglerod|Углерод|Carbon|12.011|nonmetal|[He] 2s2 2p2
7|N|Azot|Азот|Nitrogen|14.007|nonmetal|[He] 2s2 2p3
8|O|Kislorod|Кислород|Oxygen|15.999|nonmetal|[He] 2s2 2p4
9|F|Ftor|Фтор|Fluorine|18.998|halogen|[He] 2s2 2p5
10|Ne|Neon|Неон|Neon|20.180|noble|[He] 2s2 2p6
11|Na|Natriy|Натрий|Sodium|22.990|alkali|[Ne] 3s1
12|Mg|Magniy|Магний|Magnesium|24.305|alkaline|[Ne] 3s2
13|Al|Alyuminiy|Алюминий|Aluminium|26.982|postTransition|[Ne] 3s2 3p1
14|Si|Kremniy|Кремний|Silicon|28.085|metalloid|[Ne] 3s2 3p2
15|P|Fosfor|Фосфор|Phosphorus|30.974|nonmetal|[Ne] 3s2 3p3
16|S|Oltingugurt|Сера|Sulfur|32.06|nonmetal|[Ne] 3s2 3p4
17|Cl|Xlor|Хлор|Chlorine|35.45|halogen|[Ne] 3s2 3p5
18|Ar|Argon|Аргон|Argon|39.948|noble|[Ne] 3s2 3p6
19|K|Kaliy|Калий|Potassium|39.098|alkali|[Ar] 4s1
20|Ca|Kalsiy|Кальций|Calcium|40.078|alkaline|[Ar] 4s2
21|Sc|Skandiy|Скандий|Scandium|44.956|transition|[Ar] 3d1 4s2
22|Ti|Titan|Титан|Titanium|47.867|transition|[Ar] 3d2 4s2
23|V|Vanadiy|Ванадий|Vanadium|50.942|transition|[Ar] 3d3 4s2
24|Cr|Xrom|Хром|Chromium|51.996|transition|[Ar] 3d5 4s1
25|Mn|Marganes|Марганец|Manganese|54.938|transition|[Ar] 3d5 4s2
26|Fe|Temir|Железо|Iron|55.845|transition|[Ar] 3d6 4s2
27|Co|Kobalt|Кобальт|Cobalt|58.933|transition|[Ar] 3d7 4s2
28|Ni|Nikel|Никель|Nickel|58.693|transition|[Ar] 3d8 4s2
29|Cu|Mis|Медь|Copper|63.546|transition|[Ar] 3d10 4s1
30|Zn|Rux|Цинк|Zinc|65.38|transition|[Ar] 3d10 4s2
31|Ga|Galliy|Галлий|Gallium|69.723|postTransition|[Ar] 3d10 4s2 4p1
32|Ge|Germaniy|Германий|Germanium|72.630|metalloid|[Ar] 3d10 4s2 4p2
33|As|Mishyak|Мышьяк|Arsenic|74.922|metalloid|[Ar] 3d10 4s2 4p3
34|Se|Selen|Селен|Selenium|78.971|nonmetal|[Ar] 3d10 4s2 4p4
35|Br|Brom|Бром|Bromine|79.904|halogen|[Ar] 3d10 4s2 4p5
36|Kr|Kripton|Криптон|Krypton|83.798|noble|[Ar] 3d10 4s2 4p6
37|Rb|Rubidiy|Рубидий|Rubidium|85.468|alkali|[Kr] 5s1
38|Sr|Stronsiy|Стронций|Strontium|87.62|alkaline|[Kr] 5s2
39|Y|Ittriy|Иттрий|Yttrium|88.906|transition|[Kr] 4d1 5s2
40|Zr|Sirkoniy|Цирконий|Zirconium|91.224|transition|[Kr] 4d2 5s2
41|Nb|Niobiy|Ниобий|Niobium|92.906|transition|[Kr] 4d4 5s1
42|Mo|Molibden|Молибден|Molybdenum|95.95|transition|[Kr] 4d5 5s1
43|Tc|Texnetsiy|Технеций|Technetium|[98]|transition|[Kr] 4d5 5s2
44|Ru|Ruteniy|Рутений|Ruthenium|101.07|transition|[Kr] 4d7 5s1
45|Rh|Rodiy|Родий|Rhodium|102.91|transition|[Kr] 4d8 5s1
46|Pd|Palladiy|Палладий|Palladium|106.42|transition|[Kr] 4d10
47|Ag|Kumush|Серебро|Silver|107.87|transition|[Kr] 4d10 5s1
48|Cd|Kadmiy|Кадмий|Cadmium|112.41|transition|[Kr] 4d10 5s2
49|In|Indiy|Индий|Indium|114.82|postTransition|[Kr] 4d10 5s2 5p1
50|Sn|Qalay|Олово|Tin|118.71|postTransition|[Kr] 4d10 5s2 5p2
51|Sb|Surma|Сурьма|Antimony|121.76|metalloid|[Kr] 4d10 5s2 5p3
52|Te|Tellur|Теллур|Tellurium|127.60|metalloid|[Kr] 4d10 5s2 5p4
53|I|Yod|Иод|Iodine|126.90|halogen|[Kr] 4d10 5s2 5p5
54|Xe|Ksenon|Ксенон|Xenon|131.29|noble|[Kr] 4d10 5s2 5p6
55|Cs|Seziy|Цезий|Caesium|132.91|alkali|[Xe] 6s1
56|Ba|Bariy|Барий|Barium|137.33|alkaline|[Xe] 6s2
57|La|Lantan|Лантан|Lanthanum|138.91|lanthanide|[Xe] 5d1 6s2
58|Ce|Seriy|Церий|Cerium|140.12|lanthanide|[Xe] 4f1 5d1 6s2
59|Pr|Prazeodim|Празеодим|Praseodymium|140.91|lanthanide|[Xe] 4f3 6s2
60|Nd|Neodim|Неодим|Neodymium|144.24|lanthanide|[Xe] 4f4 6s2
61|Pm|Prometiy|Прометий|Promethium|[145]|lanthanide|[Xe] 4f5 6s2
62|Sm|Samariy|Самарий|Samarium|150.36|lanthanide|[Xe] 4f6 6s2
63|Eu|Yevropiy|Европий|Europium|151.96|lanthanide|[Xe] 4f7 6s2
64|Gd|Gadoliniy|Гадолиний|Gadolinium|157.25|lanthanide|[Xe] 4f7 5d1 6s2
65|Tb|Terbiy|Тербий|Terbium|158.93|lanthanide|[Xe] 4f9 6s2
66|Dy|Disproziy|Диспрозий|Dysprosium|162.50|lanthanide|[Xe] 4f10 6s2
67|Ho|Golmiy|Гольмий|Holmium|164.93|lanthanide|[Xe] 4f11 6s2
68|Er|Erbiy|Эрбий|Erbium|167.26|lanthanide|[Xe] 4f12 6s2
69|Tm|Tuliy|Тулий|Thulium|168.93|lanthanide|[Xe] 4f13 6s2
70|Yb|Itterbiy|Иттербий|Ytterbium|173.05|lanthanide|[Xe] 4f14 6s2
71|Lu|Lyutetsiy|Лютеций|Lutetium|174.97|lanthanide|[Xe] 4f14 5d1 6s2
72|Hf|Gafniy|Гафний|Hafnium|178.49|transition|[Xe] 4f14 5d2 6s2
73|Ta|Tantal|Тантал|Tantalum|180.95|transition|[Xe] 4f14 5d3 6s2
74|W|Volfram|Вольфрам|Tungsten|183.84|transition|[Xe] 4f14 5d4 6s2
75|Re|Reniy|Рений|Rhenium|186.21|transition|[Xe] 4f14 5d5 6s2
76|Os|Osmiy|Осмий|Osmium|190.23|transition|[Xe] 4f14 5d6 6s2
77|Ir|Iridiy|Иридий|Iridium|192.22|transition|[Xe] 4f14 5d7 6s2
78|Pt|Platina|Платина|Platinum|195.08|transition|[Xe] 4f14 5d9 6s1
79|Au|Oltin|Золото|Gold|196.97|transition|[Xe] 4f14 5d10 6s1
80|Hg|Simob|Ртуть|Mercury|200.59|transition|[Xe] 4f14 5d10 6s2
81|Tl|Talliy|Таллий|Thallium|204.38|postTransition|[Xe] 4f14 5d10 6s2 6p1
82|Pb|Qo‘rg‘oshin|Свинец|Lead|207.2|postTransition|[Xe] 4f14 5d10 6s2 6p2
83|Bi|Vismut|Висмут|Bismuth|208.98|postTransition|[Xe] 4f14 5d10 6s2 6p3
84|Po|Poloniy|Полоний|Polonium|[209]|postTransition|[Xe] 4f14 5d10 6s2 6p4
85|At|Astat|Астат|Astatine|[210]|halogen|[Xe] 4f14 5d10 6s2 6p5
86|Rn|Radon|Радон|Radon|[222]|noble|[Xe] 4f14 5d10 6s2 6p6
87|Fr|Fransiy|Франций|Francium|[223]|alkali|[Rn] 7s1
88|Ra|Radiy|Радий|Radium|[226]|alkaline|[Rn] 7s2
89|Ac|Aktiniy|Актиний|Actinium|[227]|actinide|[Rn] 6d1 7s2
90|Th|Toriy|Торий|Thorium|232.04|actinide|[Rn] 6d2 7s2
91|Pa|Protaktiniy|Протактиний|Protactinium|231.04|actinide|[Rn] 5f2 6d1 7s2
92|U|Uran|Уран|Uranium|238.03|actinide|[Rn] 5f3 6d1 7s2
93|Np|Neptuniy|Нептуний|Neptunium|[237]|actinide|[Rn] 5f4 6d1 7s2
94|Pu|Plutoniy|Плутоний|Plutonium|[244]|actinide|[Rn] 5f6 7s2
95|Am|Ameritsiy|Америций|Americium|[243]|actinide|[Rn] 5f7 7s2
96|Cm|Kyuriy|Кюрий|Curium|[247]|actinide|[Rn] 5f7 6d1 7s2
97|Bk|Berkliy|Берклий|Berkelium|[247]|actinide|[Rn] 5f9 7s2
98|Cf|Kaliforniy|Калифорний|Californium|[251]|actinide|[Rn] 5f10 7s2
99|Es|Eynshteyniy|Эйнштейний|Einsteinium|[252]|actinide|[Rn] 5f11 7s2
100|Fm|Fermiy|Фермий|Fermium|[257]|actinide|[Rn] 5f12 7s2
101|Md|Mendeleviy|Менделевий|Mendelevium|[258]|actinide|[Rn] 5f13 7s2
102|No|Nobeliy|Нобелий|Nobelium|[259]|actinide|[Rn] 5f14 7s2
103|Lr|Lourensiy|Лоуренсий|Lawrencium|[266]|actinide|[Rn] 5f14 7s2 7p1
104|Rf|Rezerfordiy|Резерфордий|Rutherfordium|[267]|transition|[Rn] 5f14 6d2 7s2
105|Db|Dubniy|Дубний|Dubnium|[268]|transition|[Rn] 5f14 6d3 7s2
106|Sg|Siborgiy|Сиборгий|Seaborgium|[269]|transition|[Rn] 5f14 6d4 7s2
107|Bh|Boriy|Борий|Bohrium|[270]|transition|[Rn] 5f14 6d5 7s2
108|Hs|Xassiy|Хассий|Hassium|[269]|transition|[Rn] 5f14 6d6 7s2
109|Mt|Meytneriy|Мейтнерий|Meitnerium|[278]|unknown|[Rn] 5f14 6d7 7s2
110|Ds|Darmshtadtiy|Дармштадтий|Darmstadtium|[281]|unknown|[Rn] 5f14 6d8 7s2
111|Rg|Rentgeniy|Рентгений|Roentgenium|[282]|unknown|[Rn] 5f14 6d9 7s2
112|Cn|Kopernitsiy|Коперниций|Copernicium|[285]|unknown|[Rn] 5f14 6d10 7s2
113|Nh|Nixoniy|Нихоний|Nihonium|[286]|unknown|[Rn] 5f14 6d10 7s2 7p1
114|Fl|Fleroviy|Флеровий|Flerovium|[289]|unknown|[Rn] 5f14 6d10 7s2 7p2
115|Mc|Moskoviy|Московий|Moscovium|[290]|unknown|[Rn] 5f14 6d10 7s2 7p3
116|Lv|Livermoriy|Ливерморий|Livermorium|[293]|unknown|[Rn] 5f14 6d10 7s2 7p4
117|Ts|Tennessin|Теннессин|Tennessine|[294]|unknown|[Rn] 5f14 6d10 7s2 7p5
118|Og|Oganesson|Оганесон|Oganesson|[294]|unknown|[Rn] 5f14 6d10 7s2 7p6
`

const GASES = new Set([1, 2, 7, 8, 9, 10, 17, 18, 36, 54, 86])
const LIQUIDS = new Set([35, 80])

const PERIOD_START = [1, 3, 11, 19, 37, 55, 87]

function position(z: number): { period: number; group: number; col: number; row: number } {
  let period = 1
  for (let i = 0; i < PERIOD_START.length; i++) if (z >= PERIOD_START[i]) period = i + 1
  if (period === 1) return { period, group: z === 1 ? 1 : 18, col: z === 1 ? 1 : 18, row: 1 }
  const off = z - PERIOD_START[period - 1]
  if (period <= 3) {
    const group = off < 2 ? off + 1 : off + 11
    return { period, group, col: group, row: period }
  }
  if (period <= 5) return { period, group: off + 1, col: off + 1, row: period }
  // periods 6–7: La–Lu / Ac–Lr go to the separate f-block rows below the table
  const fStart = period === 6 ? 57 : 89
  if (z >= fStart && z <= fStart + 14) return { period, group: 3, col: z - fStart + 3, row: period === 6 ? 9 : 10 }
  const group = off < 2 ? off + 1 : off - 13
  return { period, group, col: group, row: period }
}

export const elements: ChemElement[] = RAW.trim().split('\n').map(line => {
  const [z, symbol, uz, ru, en, mass, category, config] = line.split('|')
  const n = Number(z)
  const iso = mass.startsWith('[')
  return {
    z: n,
    symbol,
    name: { uz, ru, en },
    mass: Number(iso ? mass.slice(1, -1) : mass),
    massIsotope: iso,
    category: category as ElementCategory,
    config,
    phase: n >= 100 ? 'unknown' : GASES.has(n) ? 'gas' : LIQUIDS.has(n) ? 'liquid' : 'solid',
    ...position(n),
  }
})

export const elementByZ = (z: number) => elements[z - 1]

/** Expands "[Ar] 3d6 4s2" to full sub-shell list [{n:1,l:'s',e:2}, …]. */
function subshells(config: string): { n: number; e: number }[] {
  const out: { n: number; e: number }[] = []
  for (const part of config.split(' ')) {
    const core = part.match(/^\[(\w+)\]$/)
    if (core) {
      const el = elements.find(x => x.symbol === core[1])
      if (el) out.push(...subshells(el.config))
      continue
    }
    const m = part.match(/^(\d)([spdf])(\d+)$/)
    if (m) out.push({ n: Number(m[1]), e: Number(m[3]) })
  }
  return out
}

/** Electrons per shell (K, L, M, …), e.g. Fe → [2, 8, 14, 2]. */
export function shellCounts(el: ChemElement): number[] {
  const shells: number[] = []
  for (const { n, e } of subshells(el.config)) shells[n - 1] = (shells[n - 1] ?? 0) + e
  return Array.from(shells, v => v ?? 0)
}

export const ELEMENT_CATEGORIES: ElementCategory[] = [
  'alkali', 'alkaline', 'transition', 'postTransition', 'metalloid', 'nonmetal', 'halogen', 'noble', 'lanthanide', 'actinide', 'unknown',
]
