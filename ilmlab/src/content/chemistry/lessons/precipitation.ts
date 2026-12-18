/**
 * Lesson 4 — Formation of a precipitate. TZ: docs/content/lesson-4-precipitation.md
 * Bench: stage 1600×900, bench top y = 760 (resting item: y = 760 − h). Items use x 0–1100.
 * Amounts: tube = 2 mL CuSO₄ 0.1 M = 0.2 mmol Cu²⁺; needs 0.4 mmol NaOH = 0.4 mL of 1 M = 8 drops.
 * The lesson asks for 10 drops (0.5 mmol, small excess) → all copper precipitates as Cu(OH)₂ (19.5 mg),
 * on heating ≥ 80 °C → CuO (15.9 mg, black). Heating: tube held with tongs in a moderate blue flame (≈40 W).
 * After heating the hot tube goes back into the stand clamp (never on the bench).
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, same, t } from './intro-kit'

export const precipitation: Lesson = {
  id: 'precipitation',
  order: 14,
  grade: 7,
  title: { uz: 'Cho‘kma hosil bo‘lishi: mis(II) gidroksid', ru: 'Образование осадка: гидроксид меди(II)', en: 'Forming a precipitate: copper(II) hydroxide' },
  summary: {
    uz: 'Mis(II) sulfat eritmasiga ishqor qo‘shib havorang Cu(OH)₂ cho‘kmasini olasiz, so‘ng uni qizdirib qora CuO ga aylantirasiz.',
    ru: 'Добавив щёлочь к раствору сульфата меди(II), получите голубой осадок Cu(OH)₂, а затем нагреванием превратите его в чёрный CuO.',
    en: 'Add alkali to copper(II) sulfate solution to get a pale blue Cu(OH)₂ precipitate, then heat it to turn it into black CuO.',
  },
  goals: [
    { uz: 'Cho‘kma tushish reaksiyasini kuzatish va tushuntirish', ru: 'Наблюдать и объяснять реакцию осаждения', en: 'Observe and explain a precipitation reaction' },
    { uz: 'Ion almashinish reaksiyasi tenglamasini yozish', ru: 'Записывать уравнение реакции ионного обмена', en: 'Write the equation of an ion-exchange reaction' },
    { uz: 'Erimaydigan asoslar qizdirilganda parchalanishini ko‘rish', ru: 'Увидеть разложение нерастворимого основания при нагревании', en: 'See an insoluble base decompose on heating' },
    { uz: 'Probirkani xavfsiz qizdirish', ru: 'Безопасно нагревать пробирку', en: 'Heat a test tube safely' },
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    {
      uz: '**Ion almashinish reaksiyalari.** Tuz va ishqor eritmalari aralashtirilganda ionlar “sherik almashadi”. Hosil bo‘lgan moddalardan biri suvda erimasa, u **cho‘kma** bo‘lib tushadi (tenglamada ↓ bilan belgilanadi).',
      ru: '**Реакции ионного обмена.** При сливании растворов соли и щёлочи ионы «меняются партнёрами». Если одно из образующихся веществ нерастворимо в воде, оно выпадает в **осадок** (в уравнении обозначается ↓).',
      en: '**Ion-exchange reactions.** When solutions of a salt and an alkali are mixed, the ions “swap partners”. If one of the new substances does not dissolve in water, it comes out as a **precipitate** (marked ↓ in the equation).',
    },
    {
      uz: 'Mis(II) sulfat eritmasi Cu²⁺ ionlari tufayli ko‘k rangda. NaOH qo‘shilganda Cu²⁺ va OH⁻ ionlari birikib, erimaydigan havorang **mis(II) gidroksid** hosil qiladi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Na⁺ va SO₄²⁻ ionlari eritmada qoladi.',
      ru: 'Раствор сульфата меди(II) голубой из-за ионов Cu²⁺. При добавлении NaOH ионы Cu²⁺ и OH⁻ соединяются в нерастворимый голубой **гидроксид меди(II)**: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Ионы Na⁺ и SO₄²⁻ остаются в растворе.',
      en: 'Copper(II) sulfate solution is blue because of its Cu²⁺ ions. When NaOH is added, Cu²⁺ and OH⁻ ions join into insoluble pale blue **copper(II) hydroxide**: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. The Na⁺ and SO₄²⁻ ions stay in solution.',
    },
    {
      uz: '**Miqdorlar.** Probirkada 2 ml 0,1 mol/l CuSO₄, yaʼni 0,2 mmol Cu²⁺ bor. Uni to‘liq cho‘ktirish uchun 0,4 mmol NaOH kerak — bu 1 mol/l eritmadan 0,4 ml (8 tomchi). Biz 10 tomchi qo‘shamiz: ozgina ortiqcha ishqor barcha misni cho‘ktiradi.',
      ru: '**Количества.** В пробирке 2 мл CuSO₄ 0,1 моль/л, то есть 0,2 ммоль Cu²⁺. Для полного осаждения нужно 0,4 ммоль NaOH — это 0,4 мл (8 капель) раствора 1 моль/л. Мы добавим 10 капель: небольшой избыток щёлочи осадит всю медь.',
      en: '**Amounts.** The tube holds 2 mL of 0.1 mol/L CuSO₄, that is 0.2 mmol of Cu²⁺. Precipitating it all needs 0.4 mmol of NaOH — 0.4 mL (8 drops) of a 1 mol/L solution. We add 10 drops: a small excess of alkali precipitates all the copper.',
    },
    {
      uz: '**Erimaydigan asoslar qizdirilganda parchalanadi.** Mis(II) gidroksid ≈80 °C dan yuqorida suv ajratib, qora **mis(II) oksidga** aylanadi: Cu(OH)₂ → CuO + H₂O. Ishqorlar (masalan, NaOH) esa qizdirilganda parchalanmaydi.',
      ru: '**Нерастворимые основания разлагаются при нагревании.** Гидроксид меди(II) выше ≈80 °C теряет воду и превращается в чёрный **оксид меди(II)**: Cu(OH)₂ → CuO + H₂O. Щёлочи (например, NaOH) при нагревании не разлагаются.',
      en: '**Insoluble bases decompose on heating.** Above about 80 °C copper(II) hydroxide loses water and becomes black **copper(II) oxide**: Cu(OH)₂ → CuO + H₂O. Alkalis such as NaOH do not decompose on heating.',
    },
    {
      uz: '**Probirkani qizdirish qoidalari:** suyuqlik probirka hajmining 1/3 qismidan oshmasin; qisqichni probirkaning yuqori qismiga qo‘ying; avval butun probirkani alangada bir tekis isiting, keyin suyuqlikni yuqoridan pastga qarab qizdiring; og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.',
      ru: '**Правила нагревания пробирки:** жидкости — не больше 1/3 объёма; держатель закрепляют у верхней части пробирки; сначала равномерно прогрейте всю пробирку, затем нагревайте жидкость сверху вниз; отверстие направьте от себя и соседей.',
      en: '**Rules for heating a test tube:** fill it no more than one third; hold it near the top with the holder; first warm the whole tube evenly, then heat the liquid from the top downwards; point the mouth away from yourself and others.',
    },
  ],
  equations: ['CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓', 'Cu(OH)₂ → CuO + H₂O  (t° > 80 °C)'],
  bench: [
    { id: 'coat', kind: 'labCoat', x: 20, y: 620 },
    { id: 'goggles', kind: 'goggles', x: 150, y: 700 },
    { id: 'gloves', kind: 'gloves', x: 280, y: 670 },
    { id: 'stand', kind: 'retortStand', x: 400, y: 200 },
    { id: 'tube', kind: 'testTube', x: 588, y: 374, attachedTo: { id: 'stand', anchor: 'clamp' }, label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 710, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropper', kind: 'dropper', x: 800, y: 600 },
    { id: 'burner', kind: 'bunsenBurner', x: 850, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 990, y: 570 },
    { id: 'tongs', kind: 'tongs', x: 1040, y: 520 },
  ],
  reagents: ['cuso4', 'naoh', 'water'],
  steps: [
    {
      id: 'ppe',
      title: { uz: 'Himoya vositalarini kiying', ru: 'Наденьте средства защиты', en: 'Put on protective equipment' },
      instruction: {
        uz: 'Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying.',
        ru: 'Наденьте лабораторный халат, защитные очки и перчатки.',
        en: 'Put on the lab coat, safety goggles and gloves.',
      },
      safety: [
        { uz: 'Albatta ko‘zoynak taqing: NaOH ko‘zga tushsa, og‘ir kimyoviy kuyish beradi.', ru: 'Обязательно наденьте очки: NaOH, попав в глаз, вызывает тяжёлый химический ожог.', en: 'Always wear goggles: NaOH in the eye causes a serious chemical burn.' },
        { uz: 'Mis tuzlari zaharli — qo‘lqopda ishlang va ishdan keyin qo‘lingizni yuving.', ru: 'Соли меди ядовиты — работайте в перчатках и мойте руки после работы.', en: 'Copper salts are harmful — work in gloves and wash your hands afterwards.' },
      ],
      hint: {
        uz: 'Uchala buyumni yon paneldagi SHHV joyiga sudrab olib boring.',
        ru: 'Перетащите все три предмета в ячейку СИЗ на боковой панели.',
        en: 'Drag all three items onto the PPE slot in the side panel.',
      },
      observation: {
        uz: 'Siz himoyalandingiz. Bu darsda o‘yuvchi ishqor va alanga bilan ishlaysiz — ehtiyot bo‘ling.',
        ru: 'Вы защищены. На этом уроке вы работаете с едкой щёлочью и пламенем — будьте внимательны.',
        en: 'You are protected. In this lesson you work with a corrosive alkali and a flame — take care.',
      },
      goal: { type: 'wear', items: ['labCoat', 'goggles', 'gloves'] },
    },
    {
      id: 'inspect',
      title: { uz: 'Reaktivlarni ko‘zdan kechiring', ru: 'Осмотрите реактивы', en: 'Look at the reagents' },
      instruction: {
        uz: 'Shtativdagi probirka va NaOH shishasi ustida kursorni ushlab, ularning tarkibini o‘qing.',
        ru: 'Наведите курсор на пробирку в штативе и склянку с NaOH и прочитайте их содержимое.',
        en: 'Hover over the test tube in the stand and the NaOH bottle and read their contents.',
      },
      safety: [
        { uz: 'Hech qachon reaktiv shishasini ochiq qoldirmang va qopqoqlarini almashtirmang.', ru: 'Никогда не оставляйте склянку открытой и не путайте пробки.', en: 'Never leave a reagent bottle open or swap the caps.' },
      ],
      hint: {
        uz: 'Probirka shtativ qisqichiga mahkamlangan.',
        ru: 'Пробирка закреплена в лапке штатива.',
        en: 'The test tube is held in the clamp of the retort stand.',
      },
      observation: {
        uz: 'Probirkada 2 ml 0,1 mol/l mis(II) sulfat — ko‘k eritma. Shishada 1 mol/l NaOH — rangsiz, lekin o‘yuvchi.',
        ru: 'В пробирке 2 мл сульфата меди(II) 0,1 моль/л — голубой раствор. В склянке NaOH 1 моль/л — бесцветный, но едкий.',
        en: 'The tube holds 2 mL of 0.1 mol/L copper(II) sulfate — a blue solution. The bottle holds 1 mol/L NaOH — colourless but corrosive.',
      },
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    },
    {
      id: 'precipitate',
      title: { uz: 'Ishqor qo‘shing', ru: 'Добавьте щёлочь', en: 'Add the alkali' },
      instruction: {
        uz: 'Tomizgich bilan NaOH eritmasidan oling va probirkaga 2–3 tomchi tomizing.',
        ru: 'Наберите пипеткой раствор NaOH и добавьте в пробирку 2–3 капли.',
        en: 'Fill the dropper with NaOH solution and add 2–3 drops to the test tube.',
      },
      safety: [
        { uz: 'Tomizgichni probirka og‘zidan biroz yuqorida tuting, ichiga tushirmang.', ru: 'Держите пипетку чуть выше отверстия пробирки, не опускайте её внутрь.', en: 'Hold the dropper just above the mouth of the tube; do not put it inside.' },
        { uz: 'NaOH sachrasa, darhol ko‘p suv bilan yuving va o‘qituvchiga ayting.', ru: 'Если NaOH брызнул, сразу промойте большим количеством воды и скажите учителю.', en: 'If NaOH splashes, rinse at once with plenty of water and tell your teacher.' },
      ],
      hint: {
        uz: 'Tomizgichni NaOH shishasi og‘zida bosib turing — u to‘ladi; so‘ng probirka og‘zida bosing.',
        ru: 'Удерживайте пипетку над склянкой с NaOH — она наполнится; затем нажимайте над пробиркой.',
        en: 'Press and hold the dropper over the NaOH bottle to fill it, then click over the test tube.',
      },
      observation: {
        uz: 'Tomchilar tushgan joyda havorang iviqsimon cho‘kma paydo bo‘ldi — bu mis(II) gidroksid Cu(OH)₂. U suvda erimaydi, shuning uchun eritmadan ajralib chiqadi.',
        ru: 'В месте падения капель появился голубой студенистый осадок — гидроксид меди(II) Cu(OH)₂. Он нерастворим, поэтому выделяется из раствора.',
        en: 'A pale blue, jelly-like precipitate appeared where the drops fell — copper(II) hydroxide, Cu(OH)₂. It does not dissolve, so it comes out of the solution.',
      },
      goal: { type: 'reaction', reaction: 'cuso4-naoh-precipitation' },
    },
    {
      id: 'complete',
      title: { uz: 'Misni to‘liq cho‘ktiring', ru: 'Осадите всю медь', en: 'Precipitate all the copper' },
      instruction: {
        uz: 'Yana NaOH qo‘shing — jami 10 tomchi bo‘lsin, cho‘kma ustidagi eritma rangsizlanguncha.',
        ru: 'Добавьте ещё NaOH — всего 10 капель, пока раствор над осадком не обесцветится.',
        en: 'Add more NaOH — 10 drops in total — until the liquid above the precipitate is colourless.',
      },
      safety: [
        { uz: 'Ortiqcha ishqor qo‘shmang — 10 tomchi yetarli; ishqor chiqindisi ham xavfli.', ru: 'Не добавляйте лишнюю щёлочь — 10 капель достаточно; отходы щёлочи тоже опасны.', en: 'Do not add extra alkali — 10 drops are enough; alkaline waste is hazardous too.' },
      ],
      hint: {
        uz: 'Maʼlumot oynasida probirkaga qo‘shilgan NaOH miqdorini kuzating.',
        ru: 'Следите в карточке пробирки за количеством добавленного NaOH.',
        en: 'Watch the amount of NaOH added in the test tube’s inspector card.',
      },
      observation: {
        uz: 'Barcha Cu²⁺ ionlari cho‘kmaga o‘tdi: eritma rangsiz, tagida havorang cho‘kma. 0,2 mmol CuSO₄ uchun 0,4 mmol NaOH (8 tomchi) kerak edi.',
        ru: 'Все ионы Cu²⁺ перешли в осадок: раствор бесцветный, на дне голубой осадок. На 0,2 ммоль CuSO₄ требовалось 0,4 ммоль NaOH (8 капель).',
        en: 'All the Cu²⁺ ions are now in the precipitate: the liquid is colourless with a pale blue solid at the bottom. 0.2 mmol of CuSO₄ needed 0.4 mmol of NaOH (8 drops).',
      },
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 10 },
    },
    {
      id: 'light',
      title: { uz: 'Gorelkani yoqing', ru: 'Зажгите горелку', en: 'Light the burner' },
      instruction: {
        uz: 'Gaz ventilini oching va gorelkani o‘t oldirgich bilan yoqing.',
        ru: 'Откройте газовый вентиль и зажгите горелку пьезозажигалкой.',
        en: 'Open the gas valve and light the burner with the igniter.',
      },
      safety: [
        { uz: 'Gorelkani reaktiv shishalaridan uzoqroqda, barqaror joyda yoqing.', ru: 'Зажигайте горелку на устойчивом месте, подальше от склянок с реактивами.', en: 'Light the burner on a steady spot, away from the reagent bottles.' },
        { uz: 'Hech qachon yoqayotganda gorelka ustiga egilmang.', ru: 'Никогда не наклоняйтесь над горелкой при зажигании.', en: 'Never lean over the burner while lighting it.' },
      ],
      hint: {
        uz: 'Avval ventil dastagini bosing, so‘ng 5 soniya ichida o‘t oldirgichni gorelka og‘ziga keltirib bosing.',
        ru: 'Сначала нажмите на ручку вентиля, затем в течение 5 секунд поднесите зажигалку к трубке и нажмите.',
        en: 'Click the valve knob first, then within 5 seconds bring the igniter to the barrel and click.',
      },
      observation: {
        uz: 'Gorelka yondi. Hozircha alanga sariq — bunday alangada qizdirilgan probirka qurum bilan qorayadi.',
        ru: 'Горелка зажглась. Пока пламя жёлтое — в таком пламени пробирка покроется сажей.',
        en: 'The burner is lit. The flame is still yellow — a tube heated in it would be blackened with soot.',
      },
      goal: { type: 'burner', state: 'lit' },
    },
    {
      id: 'blue-flame',
      title: { uz: 'Ko‘k alanga hosil qiling', ru: 'Получите голубое пламя', en: 'Make a blue flame' },
      instruction: {
        uz: 'Havo teshigini ochib, o‘rtacha ko‘k alanga hosil qiling.',
        ru: 'Откройте воздушное отверстие и получите умеренное голубое пламя.',
        en: 'Open the air hole to get a moderate blue flame.',
      },
      safety: [
        { uz: 'Probirkani kuchsiz ko‘k alangada qizdiring — juda kuchli alangada suyuqlik otilib chiqadi.', ru: 'Нагревайте пробирку в умеренном голубом пламени — в слишком сильном жидкость выбрасывается.', en: 'Heat the tube in a moderate blue flame — in a fierce flame the liquid shoots out.' },
      ],
      hint: {
        uz: 'Gorelka trubkasidagi havo halqasini bosing.',
        ru: 'Нажмите на кольцо-регулятор на трубке горелки.',
        en: 'Click the collar on the burner barrel.',
      },
      observation: {
        uz: 'Ko‘k alanga qurumsiz va issiq — probirkani qizdirish uchun mos.',
        ru: 'Голубое пламя не коптит и горячее — подходит для нагревания пробирки.',
        en: 'The blue flame is soot-free and hot — right for heating a test tube.',
      },
      goal: { type: 'burner', state: 'blueFlame' },
    },
    {
      id: 'tongs',
      title: { uz: 'Probirkani qisqich bilan oling', ru: 'Возьмите пробирку щипцами', en: 'Take the tube with tongs' },
      instruction: {
        uz: 'Qisqichni probirkaga olib borib qo‘ying — u probirkani ushlaydi. So‘ng probirkani shtativdan oling.',
        ru: 'Поднесите щипцы к пробирке и отпустите — они захватят её. Затем выньте пробирку из лапки штатива.',
        en: 'Bring the tongs to the test tube and drop them on it — they grip it. Then take the tube out of the clamp.',
      },
      safety: [
        { uz: 'Hech qachon qizdiriladigan probirkani qo‘l bilan ushlamang.', ru: 'Никогда не держите нагреваемую пробирку рукой.', en: 'Never hold a test tube you are heating in your hand.' },
      ],
      hint: {
        uz: 'Qisqichni probirkaning yuqori qismiga tashlang.',
        ru: 'Отпустите щипцы у верхней части пробирки.',
        en: 'Drop the tongs near the top of the tube.',
      },
      observation: {
        uz: 'Probirka qisqichda mahkam turibdi. Qisqich uzun — qo‘lingiz alangadan uzoqda bo‘ladi.',
        ru: 'Пробирка надёжно держится в щипцах. Щипцы длинные — рука остаётся далеко от пламени.',
        en: 'The tube is held firmly in the tongs. They are long, so your hand stays far from the flame.',
      },
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    },
    {
      id: 'heat',
      title: { uz: 'Cho‘kmani qizdiring', ru: 'Нагрейте осадок', en: 'Heat the precipitate' },
      instruction: {
        uz: 'Probirkani qisqichda tutib, ko‘k alanga ustida ohista qizdiring — cho‘kma qorayguncha.',
        ru: 'Держа пробирку щипцами, осторожно нагревайте её над голубым пламенем, пока осадок не почернеет.',
        en: 'Holding the tube in the tongs, heat it gently over the blue flame until the precipitate turns black.',
      },
      safety: [
        { uz: 'Probirka og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.', ru: 'Направляйте отверстие пробирки от себя и от других.', en: 'Point the mouth of the tube away from yourself and others.' },
        { uz: 'Probirkani alangada biroz harakatlantirib, bir tekis qizdiring — aks holda suyuqlik otilib chiqadi.', ru: 'Слегка перемещайте пробирку в пламени, нагревая равномерно, — иначе жидкость выбросит.', en: 'Move the tube slightly in the flame to heat it evenly — otherwise the liquid can shoot out.' },
      ],
      hint: {
        uz: 'Probirka tagini alanga uchiga yaqinlashtiring. Kerak bo‘lsa vaqtni 5× ga tezlashtiring.',
        ru: 'Поднесите дно пробирки к верхушке пламени. При необходимости ускорьте время до 5×.',
        en: 'Bring the bottom of the tube close to the tip of the flame. Speed time up to 5× if needed.',
      },
      observation: {
        uz: '≈80 °C dan yuqorida havorang cho‘kma qoraydi: Cu(OH)₂ → CuO + H₂O. Qora modda — mis(II) oksid.',
        ru: 'Выше ≈80 °C голубой осадок почернел: Cu(OH)₂ → CuO + H₂O. Чёрное вещество — оксид меди(II).',
        en: 'Above about 80 °C the pale blue precipitate turned black: Cu(OH)₂ → CuO + H₂O. The black solid is copper(II) oxide.',
      },
      goal: { type: 'reaction', reaction: 'cuoh2-decomposition' },
    },
    {
      id: 'off',
      title: { uz: 'Probirkani qaytaring va gorelkani o‘chiring', ru: 'Верните пробирку и погасите горелку', en: 'Return the tube and turn off the burner' },
      instruction: {
        uz: 'Issiq probirkani qisqich bilan shtativ qisqichiga qaytaring va gaz ventilini yopib, gorelkani o‘chiring.',
        ru: 'Верните горячую пробирку щипцами в лапку штатива и погасите горелку, закрыв газовый вентиль.',
        en: 'Put the hot tube back into the stand clamp with the tongs, then close the gas valve to turn off the burner.',
      },
      safety: [
        { uz: 'Hech qachon issiq probirkani stolga yoki sovuq suvga qo‘ymang — u yoriladi.', ru: 'Никогда не кладите горячую пробирку на стол и не опускайте в холодную воду — она треснет.', en: 'Never put a hot test tube on the bench or into cold water — it will crack.' },
      ],
      hint: {
        uz: 'Probirkani shtativ qisqichiga yaqinlashtiring — u o‘z joyiga tushadi. Keyin gaz ventili dastagini bosing.',
        ru: 'Поднесите пробирку к лапке штатива — она встанет на место. Затем нажмите на ручку газового вентиля.',
        en: 'Bring the tube close to the stand clamp — it snaps in. Then click the gas valve knob.',
      },
      observation: {
        uz: 'Gorelka o‘chdi. Probirka asta soviydi, qora CuO cho‘kmasi probirka tagiga cho‘kadi.',
        ru: 'Горелка погашена. Пробирка медленно остывает, чёрный осадок CuO оседает на дно.',
        en: 'The burner is off. The tube slowly cools and the black CuO settles to the bottom.',
      },
      goal: { type: 'burner', state: 'off' },
    },
    {
      id: 'quiz',
      title: { uz: 'Testni topshiring', ru: 'Пройдите тест', en: 'Take the quiz' },
      instruction: {
        uz: '“Test” bo‘limini oching va savollarga javob bering.',
        ru: 'Откройте вкладку «Тест» и ответьте на вопросы.',
        en: 'Open the “Quiz” tab and answer the questions.',
      },
      safety: [
        { uz: 'Albatta mis birikmalari chiqindisini maxsus idishga to‘king — ular suv havzalari uchun zaharli.', ru: 'Обязательно сливайте отходы соединений меди в специальный контейнер — они ядовиты для водоёмов.', en: 'Always put copper waste into the special container — it is toxic to rivers and lakes.' },
      ],
      hint: {
        uz: 'Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing.',
        ru: 'Если сомневаетесь, перечитайте вкладку «Теория».',
        en: 'If unsure, re-read the “Theory” tab.',
      },
      observation: {
        uz: 'Barakalla! Siz cho‘kma olishni, ion almashinish tenglamasini yozishni va probirkani xavfsiz qizdirishni o‘rgandingiz.',
        ru: 'Молодцы! Вы научились получать осадок, записывать уравнение ионного обмена и безопасно нагревать пробирку.',
        en: 'Well done! You have learned to make a precipitate, write an ion-exchange equation and heat a test tube safely.',
      },
      goal: { type: 'quizPassed' },
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: { uz: 'CuSO₄ eritmasiga NaOH qo‘shilganda qanday cho‘kma hosil bo‘ladi?', ru: 'Какой осадок образуется при добавлении NaOH к раствору CuSO₄?', en: 'What precipitate forms when NaOH is added to CuSO₄ solution?' },
      options: [
        { uz: 'Oq NaCl', ru: 'Белый NaCl', en: 'White NaCl' },
        { uz: 'Havorang Cu(OH)₂', ru: 'Голубой Cu(OH)₂', en: 'Pale blue Cu(OH)₂' },
        { uz: 'Qora CuO', ru: 'Чёрный CuO', en: 'Black CuO' },
        { uz: 'Ko‘k CuSO₄', ru: 'Синий CuSO₄', en: 'Blue CuSO₄' },
      ],
      correct: 1,
      explanation: {
        uz: 'Cu²⁺ va OH⁻ ionlari erimaydigan havorang mis(II) gidroksid hosil qiladi. Qora CuO faqat qizdirilganda hosil bo‘ladi.',
        ru: 'Ионы Cu²⁺ и OH⁻ образуют нерастворимый голубой гидроксид меди(II). Чёрный CuO получается только при нагревании.',
        en: 'Cu²⁺ and OH⁻ ions form insoluble pale blue copper(II) hydroxide. Black CuO forms only on heating.',
      },
    },
    {
      id: 'q2',
      question: { uz: 'Koeffitsiyentni tanlang: CuSO₄ + ?NaOH → Cu(OH)₂↓ + Na₂SO₄', ru: 'Выберите коэффициент: CuSO₄ + ?NaOH → Cu(OH)₂↓ + Na₂SO₄', en: 'Choose the coefficient: CuSO₄ + ?NaOH → Cu(OH)₂↓ + Na₂SO₄' },
      options: [
        { uz: '1', ru: '1', en: '1' },
        { uz: '2', ru: '2', en: '2' },
        { uz: '3', ru: '3', en: '3' },
        { uz: '4', ru: '4', en: '4' },
      ],
      correct: 1,
      explanation: {
        uz: 'Cu(OH)₂ da 2 ta OH guruhi, Na₂SO₄ da 2 ta Na atomi bor — demak 2NaOH kerak.',
        ru: 'В Cu(OH)₂ две группы OH, в Na₂SO₄ два атома Na — значит, нужно 2NaOH.',
        en: 'Cu(OH)₂ has two OH groups and Na₂SO₄ has two Na atoms — so 2NaOH is needed.',
      },
    },
    {
      id: 'q3',
      question: { uz: 'Havorang cho‘kma qizdirilganda nega qorayadi?', ru: 'Почему голубой осадок чернеет при нагревании?', en: 'Why does the pale blue precipitate turn black on heating?' },
      options: [
        { uz: 'Probirka shishasi kuyadi', ru: 'Обгорает стекло пробирки', en: 'The glass of the tube gets burnt' },
        { uz: 'Cu(OH)₂ parchalanib, qora CuO hosil bo‘ladi', ru: 'Cu(OH)₂ разлагается с образованием чёрного CuO', en: 'Cu(OH)₂ decomposes into black CuO' },
        { uz: 'Alangadan qurum tushadi', ru: 'Из пламени попадает сажа', en: 'Soot from the flame gets in' },
        { uz: 'Mis metall holatga o‘tadi', ru: 'Медь превращается в металл', en: 'The copper turns into metal' },
      ],
      correct: 1,
      explanation: {
        uz: 'Mis(II) gidroksid beqaror: ≈80 °C dan yuqorida Cu(OH)₂ → CuO + H₂O reaksiyasi boradi, CuO qora rangda.',
        ru: 'Гидроксид меди(II) неустойчив: выше ≈80 °C идёт реакция Cu(OH)₂ → CuO + H₂O, а CuO чёрный.',
        en: 'Copper(II) hydroxide is unstable: above about 80 °C it reacts as Cu(OH)₂ → CuO + H₂O, and CuO is black.',
      },
    },
    {
      id: 'q4',
      question: { uz: 'Probirkani qizdirishda qaysi qoida to‘g‘ri?', ru: 'Какое правило нагревания пробирки верное?', en: 'Which rule for heating a test tube is correct?' },
      options: [
        { uz: 'Og‘zini o‘zingizga qarating — yaxshi ko‘rinadi', ru: 'Направить отверстие на себя — так лучше видно', en: 'Point the mouth at yourself to see better' },
        { uz: 'Probirkani to‘la quyib qizdiring', ru: 'Наполнить пробирку доверху и нагревать', en: 'Fill the tube to the top and heat it' },
        { uz: 'Og‘zini odamlardan uzoqqa qaratib, qisqichda bir tekis qizdiring', ru: 'Отверстие от людей, держать щипцами, греть равномерно', en: 'Mouth away from people, hold with tongs, heat evenly' },
        { uz: 'Probirkani qo‘lda ushlab qizdiring', ru: 'Держать пробирку рукой', en: 'Hold the tube in your hand' },
      ],
      correct: 2,
      explanation: {
        uz: 'Qizigan suyuqlik to‘satdan otilib chiqishi mumkin, shuning uchun og‘zini odamlardan uzoqqa qaratamiz, qisqich ishlatamiz va bir tekis qizdiramiz.',
        ru: 'Нагретая жидкость может внезапно выброситься, поэтому отверстие направляют от людей, используют щипцы и греют равномерно.',
        en: 'Hot liquid can suddenly shoot out, so the mouth points away from people, tongs are used and the tube is heated evenly.',
      },
    },
    {
      id: 'q5',
      question: { uz: 'Reaksiyadan keyin eritmada qaysi ionlar qoladi?', ru: 'Какие ионы остаются в растворе после реакции?', en: 'Which ions stay in solution after the reaction?' },
      options: [
        { uz: 'Cu²⁺ va OH⁻', ru: 'Cu²⁺ и OH⁻', en: 'Cu²⁺ and OH⁻' },
        { uz: 'Na⁺ va SO₄²⁻', ru: 'Na⁺ и SO₄²⁻', en: 'Na⁺ and SO₄²⁻' },
        { uz: 'Cu²⁺ va SO₄²⁻', ru: 'Cu²⁺ и SO₄²⁻', en: 'Cu²⁺ and SO₄²⁻' },
        { uz: 'Hech qanday ion qolmaydi', ru: 'Никаких ионов не остаётся', en: 'No ions remain' },
      ],
      correct: 1,
      explanation: {
        uz: 'Cu²⁺ va OH⁻ cho‘kmaga o‘tdi; Na⁺ va SO₄²⁻ ionlari eritmada natriy sulfat sifatida qoladi.',
        ru: 'Cu²⁺ и OH⁻ ушли в осадок; ионы Na⁺ и SO₄²⁻ остаются в растворе в виде сульфата натрия.',
        en: 'Cu²⁺ and OH⁻ went into the precipitate; Na⁺ and SO₄²⁻ stay dissolved as sodium sulfate.',
      },
    },
  ],
  formulas: [
    {
      formula: 'n = c · V',
      meaning: {
        uz: 'n — modda miqdori (mmol), c — konsentratsiya (mmol/ml; 0,1 mol/l = 0,1 mmol/ml), V — hajm (ml). Masalan, 2 ml 0,1 M CuSO₄ da 0,1 · 2 = 0,2 mmol Cu²⁺ bor.',
        ru: 'n — количество вещества (ммоль), c — концентрация (ммоль/мл; 0,1 моль/л = 0,1 ммоль/мл), V — объём (мл). Например, в 2 мл CuSO₄ 0,1 М: 0,1 · 2 = 0,2 ммоль Cu²⁺.',
        en: 'n — amount of substance (mmol), c — concentration (mmol/mL; 0.1 mol/L = 0.1 mmol/mL), V — volume (mL). For example, 2 mL of 0.1 M CuSO₄ holds 0.1 · 2 = 0.2 mmol of Cu²⁺.',
      },
    },
    {
      formula: 'm = n · M',
      meaning: {
        uz: 'm — massa (mg), n — modda miqdori (mmol), M — molyar massa (mg/mmol, son jihatidan g/mol bilan bir xil). Cu(OH)₂ uchun M = 63,5 + 2 · 17 = 97,5. Masalan, 0,2 mmol Cu(OH)₂ massasi 0,2 · 97,5 = 19,5 mg.',
        ru: 'm — масса (мг), n — количество (ммоль), M — молярная масса (мг/ммоль, численно равна г/моль). Для Cu(OH)₂: M = 63,5 + 2 · 17 = 97,5. Например, 0,2 ммоль Cu(OH)₂ весят 0,2 · 97,5 = 19,5 мг.',
        en: 'm — mass (mg), n — amount (mmol), M — molar mass (mg/mmol, the same number as g/mol). For Cu(OH)₂: M = 63.5 + 2 · 17 = 97.5. For example, 0.2 mmol of Cu(OH)₂ weighs 0.2 · 97.5 = 19.5 mg.',
      },
    },
    {
      formula: 'n(NaOH) = 2 · n(Cu²⁺)',
      meaning: {
        uz: 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓: 1 mmol Cu²⁺ uchun 2 mmol OH⁻ (ya’ni 2 mmol NaOH) kerak. Masalan, 0,2 mmol Cu²⁺ uchun 0,4 mmol NaOH, bu 0,4 ml 1 M eritma (8 tomchi).',
        ru: 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓: на 1 ммоль Cu²⁺ нужно 2 ммоль OH⁻ (то есть 2 ммоль NaOH). Например, для 0,2 ммоль Cu²⁺ нужно 0,4 ммоль NaOH — это 0,4 мл 1 М раствора (8 капель).',
        en: 'Cu²⁺ + 2OH⁻ → Cu(OH)₂↓: 1 mmol of Cu²⁺ needs 2 mmol of OH⁻ (that is 2 mmol of NaOH). For example, 0.2 mmol of Cu²⁺ needs 0.4 mmol of NaOH — 0.4 mL of 1 M solution (8 drops).',
      },
    },
  ],
  homework: [
    hwChoice('hw1', t('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄ reaksiyaning qisqa ionli tenglamasi qaysi?', 'Каково сокращённое ионное уравнение реакции CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄?', 'What is the short ionic equation of CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄?'),
      [same('Na⁺ + SO₄²⁻ → Na₂SO₄↓'), same('Cu²⁺ + 2OH⁻ → Cu(OH)₂↓'), same('Cu²⁺ + SO₄²⁻ → CuSO₄↓'), same('2Na⁺ + 2OH⁻ → 2NaOH↓')], 1,
      t('Ionlar sherik almashadi: faqat erimaydigan Cu(OH)₂ cho‘kmasi hosil bo‘ladi. Na⁺ va SO₄²⁻ ionlari eritmada o‘zgarmay qoladi, shuning uchun qisqa tenglamaga kirmaydi.', 'Ионы меняются партнёрами: образуется только нерастворимый Cu(OH)₂. Ионы Na⁺ и SO₄²⁻ остаются в растворе без изменений, поэтому в сокращённом уравнении их не пишут.', 'The ions swap partners: only the insoluble Cu(OH)₂ forms. The Na⁺ and SO₄²⁻ ions stay unchanged in solution, so they are left out of the short equation.')),
    hwNumber('hw2', t('0,2 mmol Cu²⁺ ni to‘liq cho‘ktirish uchun 1 mol/l NaOH dan necha ml kerak?', 'Сколько мл NaOH 1 моль/л нужно, чтобы полностью осадить 0,2 ммоль Cu²⁺?', 'How many mL of 1 mol/L NaOH are needed to precipitate 0.2 mmol of Cu²⁺ completely?'),
      0.4, 'ml', 0.01, t('n(NaOH) = 2 · 0,2 = 0,4 mmol; V = n / c = 0,4 / 1 = 0,4 ml (8 tomchi, 1 tomchi = 0,05 ml).', 'n(NaOH) = 2 · 0,2 = 0,4 ммоль; V = n / c = 0,4 / 1 = 0,4 мл (8 капель, 1 капля = 0,05 мл).', 'n(NaOH) = 2 · 0.2 = 0.4 mmol; V = n / c = 0.4 / 1 = 0.4 mL (8 drops, 1 drop = 0.05 mL).')),
    hwNumber('hw3', t('0,2 mmol Cu(OH)₂ ning massasini hisoblang. (Ar: Cu = 63,5, O = 16, H = 1)', 'Вычислите массу 0,2 ммоль Cu(OH)₂. (Ar: Cu = 63,5, O = 16, H = 1)', 'Calculate the mass of 0.2 mmol of Cu(OH)₂. (Ar: Cu = 63.5, O = 16, H = 1)'),
      19.5, 'mg', 0.1, t('M(Cu(OH)₂) = 63,5 + 2 · 17 = 97,5 mg/mmol; m = 0,2 · 97,5 = 19,5 mg.', 'M(Cu(OH)₂) = 63,5 + 2 · 17 = 97,5 мг/ммоль; m = 0,2 · 97,5 = 19,5 мг.', 'M(Cu(OH)₂) = 63.5 + 2 · 17 = 97.5 mg/mmol; m = 0.2 · 97.5 = 19.5 mg.')),
    hwNumber('hw4', t('Cu(OH)₂ → CuO + H₂O: 0,2 mmol Cu(OH)₂ qizdirilganda necha mg qora CuO hosil bo‘ladi? (Ar: Cu = 63,5, O = 16)', 'Cu(OH)₂ → CuO + H₂O: сколько мг чёрного CuO образуется из 0,2 ммоль Cu(OH)₂ при нагревании? (Ar: Cu = 63,5, O = 16)', 'Cu(OH)₂ → CuO + H₂O: how many mg of black CuO form from 0.2 mmol of Cu(OH)₂ on heating? (Ar: Cu = 63.5, O = 16)'),
      15.9, 'mg', 0.1, t('n(CuO) = n(Cu(OH)₂) = 0,2 mmol; M(CuO) = 63,5 + 16 = 79,5; m = 0,2 · 79,5 = 15,9 mg.', 'n(CuO) = n(Cu(OH)₂) = 0,2 ммоль; M(CuO) = 63,5 + 16 = 79,5; m = 0,2 · 79,5 = 15,9 мг.', 'n(CuO) = n(Cu(OH)₂) = 0.2 mmol; M(CuO) = 63.5 + 16 = 79.5; m = 0.2 · 79.5 = 15.9 mg.')),
    hwOpen('hw5', t('Nega tajribada 8 tomchi hisobiy miqdor bo‘lsa ham, 10 tomchi NaOH qo‘shamiz? Kam qo‘shilsa nima bo‘ladi?', 'Почему в опыте добавляют 10 капель NaOH, хотя расчётно хватает 8? Что будет, если добавить меньше?', 'Why do we add 10 drops of NaOH in the experiment when 8 drops is the calculated amount? What happens if less is added?'),
      t('Hisob bo‘yicha 8 tomchi (0,4 mmol NaOH) yetarli, ammo tomchi hajmi taxminiy bo‘lishi mumkin. 10 tomchi (0,5 mmol) biroz ortiqcha ishqor beradi, shuning uchun barcha Cu²⁺ kafolatli cho‘kadi. Kam qo‘shilsa, bir qism mis eritmada qoladi va cho‘kma to‘liq bo‘lmaydi.', 'По расчёту достаточно 8 капель (0,4 ммоль NaOH), но объём капли приблизителен. 10 капель (0,5 ммоль) дают небольшой избыток щёлочи, поэтому вся Cu²⁺ гарантированно выпадет в осадок. Если добавить меньше, часть меди останется в растворе, и осадок будет неполным.', 'By calculation 8 drops (0.4 mmol NaOH) is enough, but the volume of a drop is only approximate. 10 drops (0.5 mmol) give a small excess of alkali, so all the Cu²⁺ is sure to precipitate. With less alkali some copper would stay in solution and the precipitate would be incomplete.')),
  ],
}
