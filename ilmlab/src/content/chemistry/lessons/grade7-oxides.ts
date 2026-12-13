/**
 * Grade-7 practical — Getting oxides and studying their properties:
 * 1) copper powder heated in air (tube held in tongs over a blue flame) turns black: 2Cu + O₂ → 2CuO ('cu-oxidation', ≥ 300 °C);
 * 2) a basic oxide dissolves in acid: black CuO + HCl → blue-green CuCl₂ ('cuo-hcl').
 * Tube 1: 0.03 g Cu + 24 mL of air — the air limits the oxidation, ≈85 % of the copper turns black.
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'
import { blueFlameStep, burnerOffStep, lightBurnerStep } from './grade7-burner'

export const oxides: Lesson = {
  id: 'oxides',
  order: 23,
  title: t('Oksidlarning olinishi va xossalari', 'Получение и свойства оксидов', 'Making oxides and their properties'),
  summary: t(
    'Mis kukunini havoda qizdirib qora mis(II) oksid olasiz, so‘ng oksidning xlorid kislotada erib, ko‘k-yashil eritma hosil qilishini kuzatasiz.',
    'Нагреете медный порошок на воздухе и получите чёрный оксид меди(II), затем увидите, как оксид растворяется в соляной кислоте с образованием сине-зелёного раствора.',
    'Heat copper powder in air to make black copper(II) oxide, then watch the oxide dissolve in hydrochloric acid to give a blue-green solution.',
  ),
  goals: [
    t('Oksid tushunchasini bilish', 'Знать, что такое оксид', 'Know what an oxide is'),
    t('Metallni havoda qizdirib oksid olish', 'Получать оксид нагреванием металла на воздухе', 'Make an oxide by heating a metal in air'),
    t('Asosli oksidning kislota bilan reaksiyasini kuzatish', 'Наблюдать реакцию основного оксида с кислотой', 'Watch a basic oxide react with an acid'),
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    t(
      '**Oksid** — ikki elementdan tashkil topgan, ulardan biri kislorod bo‘lgan murakkab modda: CuO, MgO, CO₂, H₂O. Ko‘p moddalar kislorodda yoki havoda yonganda (qizdirilganda) oksidlar hosil bo‘ladi.',
      '**Оксид** — сложное вещество из двух элементов, один из которых кислород: CuO, MgO, CO₂, H₂O. Многие вещества при горении (нагревании) в кислороде или на воздухе образуют оксиды.',
      'An **oxide** is a compound of two elements, one of which is oxygen: CuO, MgO, CO₂, H₂O. Many substances form oxides when they burn (or are heated) in oxygen or air.',
    ),
    t(
      '**Misning oksidlanishi.** Qizg‘ish mis havoda qizdirilganda sirti qorayadi: 2Cu + O₂ → 2CuO. Qora qatlam — mis(II) oksid.',
      '**Окисление меди.** Красноватая медь при нагревании на воздухе чернеет: 2Cu + O₂ → 2CuO. Чёрный налёт — оксид меди(II).',
      '**Copper oxidising.** Reddish copper heated in air turns black: 2Cu + O₂ → 2CuO. The black layer is copper(II) oxide.',
    ),
    t(
      '**Asosli va kislotali oksidlar.** Metall oksidlari (CuO, MgO) odatda **asosli**: ular kislotalar bilan tuz va suv hosil qiladi: CuO + 2HCl → CuCl₂ + H₂O. Metallmaslar oksidlari (CO₂, SO₂) odatda **kislotali**: suv bilan kislota hosil qiladi.',
      '**Основные и кислотные оксиды.** Оксиды металлов (CuO, MgO) обычно **основные**: с кислотами дают соль и воду: CuO + 2HCl → CuCl₂ + H₂O. Оксиды неметаллов (CO₂, SO₂) обычно **кислотные**: с водой дают кислоту.',
      '**Basic and acidic oxides.** Metal oxides (CuO, MgO) are usually **basic**: with acids they give a salt and water: CuO + 2HCl → CuCl₂ + H₂O. Non-metal oxides (CO₂, SO₂) are usually **acidic**: with water they give an acid.',
    ),
  ],
  equations: ['2Cu + O₂ → 2CuO', 'CuO + 2HCl → CuCl₂ + H₂O'],
  bench: [
    ...PPE_BENCH,
    { id: 'stand', kind: 'retortStand', x: 330, y: 200 },
    { id: 'tube1', kind: 'testTube', x: 518, y: 374, attachedTo: { id: 'stand', anchor: 'clamp' }, label: 'Cu', contents: [{ substance: 'cu', g: 0.03 }, { substance: 'air', ml: 24 }] },
    { id: 'burner', kind: 'bunsenBurner', x: 640, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 770, y: 570 },
    { id: 'tongs', kind: 'tongs', x: 820, y: 520 },
    ...rackWithTubes(900, [{ id: 'tube2', label: 'CuO', contents: [{ substance: 'water', ml: 2 }, { substance: 'cuo', g: 0.02 }] }]),
    { id: 'bottleHcl', kind: 'reagentBottle', x: 1160, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropper', kind: 'dropper', x: 1250, y: 600 },
  ],
  reagents: ['cu', 'cuo', 'hcl'],
  steps: [
    ppeStep(t('Albatta qizdirilgan probirkani faqat qisqich bilan ushlang.', 'Обязательно держите нагретую пробирку только щипцами.', 'Always hold a heated tube only with tongs.')),
    step({
      id: 'inspect',
      title: t('Moddalarni ko‘zdan kechiring', 'Осмотрите вещества', 'Look at the substances'),
      instruction: t('Ikkala probirka va kislota shishasi ustida kursorni ushlab, ularda nima borligini o‘qing.', 'Наведите курсор на обе пробирки и склянку с кислотой и прочитайте, что в них.', 'Hover over both tubes and the acid bottle and read what they hold.'),
      safety: [t('Moddalarni qo‘l bilan ushlamang.', 'Не трогайте вещества руками.', 'Do not touch the substances with your hands.')],
      observation: t('Shtativdagi probirkada qizg‘ish mis kukuni, tagdondagi probirkada suv va qora CuO kukuni, shishada 1 M xlorid kislota.', 'В пробирке на штативе красноватый медный порошок, в пробирке на подставке — вода и чёрный порошок CuO, в склянке 1 М соляная кислота.', 'The tube on the stand holds reddish copper powder, the tube in the rack water and black CuO powder, the bottle 1 M hydrochloric acid.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    lightBurnerStep(),
    blueFlameStep(),
    step({
      id: 'tongs',
      title: t('Mis probirkasini qisqich bilan oling', 'Возьмите пробирку с медью щипцами', 'Take the copper tube with tongs'),
      instruction: t('Qisqichni shtativdagi probirkaga olib borib qo‘ying — u probirkani ushlaydi. So‘ng probirkani shtativdan oling.', 'Поднесите щипцы к пробирке на штативе и отпустите — они захватят её. Затем выньте пробирку из лапки.', 'Bring the tongs to the tube on the stand and drop them on it — they grip it. Then take the tube out of the clamp.'),
      safety: [t('Hech qachon qizdiriladigan probirkani qo‘l bilan ushlamang.', 'Никогда не держите нагреваемую пробирку рукой.', 'Never hold a test tube you are heating in your hand.')],
      hint: t('Qisqichni probirkaning yuqori qismiga tashlang.', 'Отпустите щипцы у верхней части пробирки.', 'Drop the tongs near the top of the tube.'),
      observation: t('Probirka qisqichda mahkam turibdi.', 'Пробирка надёжно держится в щипцах.', 'The tube is held firmly in the tongs.'),
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    }),
    step({
      id: 'heat',
      title: t('Misni havoda qizdiring', 'Нагрейте медь на воздухе', 'Heat the copper in air'),
      instruction: t('Probirkani qisqichda tutib, mis kukuni qorayguncha ko‘k alanga uchida qizdiring.', 'Держа пробирку щипцами, нагревайте её в верхушке голубого пламени, пока медь не почернеет.', 'Holding the tube in the tongs, heat it at the tip of the blue flame until the copper turns black.'),
      safety: [t('Probirka og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.', 'Направляйте отверстие пробирки от себя и от других.', 'Point the mouth of the tube away from yourself and others.')],
      hint: t('Probirka tagini alanga uchiga yaqinlashtiring. Kerak bo‘lsa vaqtni tezlashtiring.', 'Поднесите дно пробирки к верхушке пламени. При необходимости ускорьте время.', 'Bring the bottom of the tube to the tip of the flame. Speed time up if needed.'),
      observation: t('≈300 °C dan yuqorida qizg‘ish mis qoraydi: 2Cu + O₂ → 2CuO. Mis havodagi kislorod bilan birikib, oksid hosil qildi.', 'Выше ≈300 °C красноватая медь почернела: 2Cu + O₂ → 2CuO. Медь соединилась с кислородом воздуха и образовала оксид.', 'Above about 300 °C the reddish copper turned black: 2Cu + O₂ → 2CuO. The copper combined with the oxygen of the air to form an oxide.'),
      goal: { type: 'reaction', reaction: 'cu-oxidation' },
    }),
    burnerOffStep(t(
      'Gorelka o‘chdi. Issiq probirkani shtativ qisqichiga qaytaring va sovishini kuting.',
      'Горелка погашена. Верните горячую пробирку в лапку штатива и дайте ей остыть.',
      'The burner is off. Put the hot tube back in the stand clamp and let it cool.',
    )),
    step({
      id: 'acid',
      title: t('Oksidga kislota qo‘shing', 'Добавьте кислоту к оксиду', 'Add acid to the oxide'),
      instruction: t('Tomizgich bilan xlorid kislota oling va tagdondagi CuO probirkasiga 10 tomchigacha tomizing.', 'Наберите пипеткой соляную кислоту и добавьте до 10 капель в пробирку с CuO на подставке.', 'Draw up hydrochloric acid with the dropper and add up to 10 drops to the CuO tube in the rack.'),
      safety: [t('Albatta kislotani tomchilab qo‘shing, quymang.', 'Обязательно добавляйте кислоту по каплям, не лейте.', 'Always add the acid drop by drop, never pour it.')],
      hint: t('Tomizgichni shisha og‘zida bosing, keyin CuO probirkasi ustida bosing.', 'Нажмите пипеткой у горлышка склянки, затем над пробиркой с CuO.', 'Click the dropper at the bottle neck, then over the CuO tube.'),
      observation: t('Qora kukun erib, eritma ko‘k-yashil bo‘ldi: CuO + 2HCl → CuCl₂ + H₂O. Mis(II) oksid — asosli oksid: kislota bilan tuz va suv hosil qiladi.', 'Чёрный порошок растворился, раствор стал сине-зелёным: CuO + 2HCl → CuCl₂ + H₂O. Оксид меди(II) — основный оксид: с кислотой даёт соль и воду.', 'The black powder dissolved and the solution turned blue-green: CuO + 2HCl → CuCl₂ + H₂O. Copper(II) oxide is a basic oxide: with an acid it gives a salt and water.'),
      goal: { type: 'reaction', reaction: 'cuo-hcl' },
    }),
    quizStep(t('Ajoyib! Siz oksid oldingiz va uning kislota bilan reaksiyasini kuzatdingiz.', 'Отлично! Вы получили оксид и увидели его реакцию с кислотой.', 'Great! You made an oxide and watched it react with an acid.')),
  ],
  quiz: [
    q('q1', t('Oksid nima?', 'Что такое оксид?', 'What is an oxide?'),
      [t('Biri kislorod bo‘lgan ikki elementdan iborat murakkab modda', 'Сложное вещество из двух элементов, один из которых кислород', 'A compound of two elements, one of them oxygen'), t('Har qanday kislota', 'Любая кислота', 'Any acid'), t('Kislorodli gaz aralashmasi', 'Смесь газов с кислородом', 'A gas mixture with oxygen'), t('Faqat metallar', 'Только металлы', 'Metals only')],
      0, t('Masalan, CuO, MgO, CO₂, H₂O.', 'Например, CuO, MgO, CO₂, H₂O.', 'For example CuO, MgO, CO₂, H₂O.')),
    q('q2', t('Mis havoda qizdirilganda qanday rangga kiradi?', 'Каким становится цвет меди при нагревании на воздухе?', 'What colour does copper turn when heated in air?'),
      [t('Oq', 'Белым', 'White'), t('Qora', 'Чёрным', 'Black'), t('Yashil', 'Зелёным', 'Green'), t('O‘zgarmaydi', 'Не меняется', 'It does not change')],
      1, same('2Cu + O₂ → 2CuO')),
    q('q3', t('CuO xlorid kislota bilan reaksiyaga kirganda nima hosil bo‘ladi?', 'Что образуется при реакции CuO с соляной кислотой?', 'What forms when CuO reacts with hydrochloric acid?'),
      [t('Tuz va suv', 'Соль и вода', 'A salt and water'), t('Vodorod', 'Водород', 'Hydrogen'), t('Kislorod', 'Кислород', 'Oxygen'), t('Hech narsa', 'Ничего', 'Nothing')],
      0, same('CuO + 2HCl → CuCl₂ + H₂O')),
    q('q4', t('Qaysi oksid kislotali oksid?', 'Какой оксид кислотный?', 'Which oxide is acidic?'),
      [same('CuO'), same('MgO'), same('CO₂'), same('Na₂O')],
      2, t('Metallmaslar oksidlari (CO₂, SO₂) odatda kislotali.', 'Оксиды неметаллов (CO₂, SO₂) обычно кислотные.', 'Non-metal oxides (CO₂, SO₂) are usually acidic.')),
  ],
}
