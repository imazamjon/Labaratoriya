import type { LocalizedText } from '../../contracts/types'

// Area: lab safety + reaction panel (owner: coder). Journal keys are stored without the 'lab.' prefix.
// Uzbek: o‘ g‘ = U+2018, tutuq = U+02BC (docs/style-guide.md).
export default {
  // ── broken glass: card, journal, bench puddle ──
  'lab.spill.title': { uz: 'Shisha sindi — xavfsizlik ko‘rsatmalari', ru: 'Стекло разбито — правила безопасности', en: 'Glass broken — safety steps' },
  'lab.spill.spilled': { uz: 'To‘kilgan: {f}, taxminan {ml} {u}', ru: 'Пролито: {f}, около {ml} {u}', en: 'Spilled: {f}, about {ml} {u}' },
  'lab.spill.none': { uz: 'Suyuqlik to‘kilmadi.', ru: 'Жидкость не пролилась.', en: 'No liquid was spilled.' },
  'lab.spill.toast': { uz: 'Shisha sindi! Ishni to‘xtating va o‘qituvchiga xabar bering.', ru: 'Стекло разбито! Прекратите работу и сообщите учителю.', en: 'Glass broken! Stop work and tell your teacher.' },
  'lab.spill.step.stop': { uz: 'Ishni darhol to‘xtating. Gorelka va isitgichlarni o‘chiring.', ru: 'Немедленно прекратите работу. Выключите горелку и нагреватели.', en: 'Stop work at once. Turn off burners and heaters.' },
  'lab.spill.step.teacher': { uz: 'O‘qituvchiga xabar bering.', ru: 'Сообщите учителю.', en: 'Tell your teacher.' },
  'lab.spill.step.away': { uz: 'Siniqlardan uzoqlashing va boshqalarni ham uzoqlashtiring. Yalang‘och oyoqda yurmang.', ru: 'Отойдите от осколков и отведите остальных. Не ходите босиком.', en: 'Step back from the glass and move others away. Do not walk barefoot.' },
  'lab.spill.step.hands': { uz: 'Siniqlarga qo‘l bilan tegmang.', ru: 'Не трогайте осколки руками.', en: 'Do not touch the glass with your hands.' },
  'lab.spill.step.gloves': { uz: 'Qalin qo‘lqop kiying.', ru: 'Наденьте толстые перчатки.', en: 'Put on thick gloves.' },
  'lab.spill.step.sweep': { uz: 'Siniqlarni cho‘tka va sovok bilan yig‘ing; yirik bo‘laklarni qisqich bilan oling.', ru: 'Соберите осколки щёткой и совком; крупные куски возьмите щипцами.', en: 'Sweep up the glass with a brush and dustpan; pick up large pieces with tongs.' },
  'lab.spill.step.acid': { uz: 'Kislota to‘kilgan: natriy gidrokarbonat (soda) eritmasi bilan neytrallang, so‘ng suv bilan artib tozalang.', ru: 'Пролита кислота: нейтрализуйте раствором гидрокарбоната натрия (пищевой соды), затем вытрите водой.', en: 'Acid spilled: neutralise with sodium bicarbonate (baking soda) solution, then wipe with water.' },
  'lab.spill.step.base': { uz: 'Ishqor to‘kilgan: suyultirilgan sirka kislota bilan neytrallang, so‘ng suv bilan artib tozalang.', ru: 'Пролита щёлочь: нейтрализуйте разбавленной уксусной кислотой, затем вытрите водой.', en: 'Alkali spilled: neutralise with dilute acetic acid (vinegar), then wipe with water.' },
  'lab.spill.step.flammable': { uz: 'Yonuvchan modda to‘kilgan: barcha olovni o‘chiring, quruq qum yoki mato bilan shimdiring.', ru: 'Пролито горючее: погасите всё пламя, впитайте сухим песком или тканью.', en: 'Flammable liquid spilled: put out all flames, absorb with dry sand or cloth.' },
  'lab.spill.step.other': { uz: 'To‘kilgan suyuqlikni qog‘oz yoki mato bilan shimdiring, so‘ng suv bilan artib tozalang.', ru: 'Впитайте пролитую жидкость салфеткой или тканью, затем вытрите водой.', en: 'Soak up the spilled liquid with paper or cloth, then wipe with water.' },
  'lab.spill.step.toxic': { uz: 'Zaharli modda: bug‘ini hidlamang, xonani shamollating.', ru: 'Токсичное вещество: не вдыхайте пары, проветрите помещение.', en: 'Toxic substance: do not inhale the vapour, ventilate the room.' },
  'lab.spill.step.hot': { uz: 'Suyuqlik issiq: kuygan joyni 5 daqiqa sovuq suv ostida ushlab turing.', ru: 'Жидкость горячая: ожог держите 5 минут под холодной водой.', en: 'The liquid is hot: hold any burn under cold water for 5 minutes.' },
  'lab.spill.step.bin': { uz: 'Sinig‘ini va ishlatilgan matoni maxsus chiqindi idishiga soling, oddiy axlat qutisiga emas.', ru: 'Осколки и использованные салфетки — в специальный контейнер, не в обычную корзину.', en: 'Put the glass and used cloths into the special waste container, not the ordinary bin.' },
  'lab.spill.step.wash': { uz: 'Qo‘lingizni sovun bilan yuvib, o‘qituvchi bilan voqeani muhokama qiling.', ru: 'Вымойте руки с мылом и вместе с учителем разберите случившееся.', en: 'Wash your hands with soap, then review what happened with your teacher.' },
  'lab.spill.close': { uz: 'Yopish', ru: 'Свернуть', en: 'Hide' },
  'lab.spill.reopen': { uz: 'Xavfsizlik ko‘rsatmalari', ru: 'Правила безопасности', en: 'Safety steps' },
  'lab.spill.gate': { uz: 'Darsni qayta boshlashdan oldin barcha qadamlarni bajaring.', ru: 'Прежде чем начать заново, выполните все шаги.', en: 'Complete all steps before restarting the lesson.' },
  'lab.spill.restart': { uz: 'Darsni qayta boshlash', ru: 'Начать урок заново', en: 'Restart lesson' },

  // ── reaction panel (top-left of the bench) ──
  'lab.rx.title': { uz: 'Jarayon', ru: 'Процесс', en: 'Process' },
  'lab.rx.chip': { uz: 'Reaksiya', ru: 'Реакция', en: 'Reaction' },
  'lab.rx.show': { uz: 'Reaksiyani ko‘rsatish', ru: 'Показать реакцию', en: 'Show reaction' },
  'lab.rx.hide': { uz: 'Yig‘ish', ru: 'Свернуть', en: 'Collapse' },
  // dev test mode (Ctrl+Shift+R): sample reaction for layout checks
  'lab.rx.devSummary': { uz: 'Kuchsiz asos va kuchli kislota o‘zaro taʼsirlashib suv va osh tuzi hosil qiladi (issiqlik ajraladi).', ru: 'Сильное основание и сильная кислота реагируют, образуя воду и поваренную соль (выделяется тепло).', en: 'A strong base and a strong acid react to form water and table salt (heat is released).' },
  'lab.rx.devOn': { uz: 'Test rejimi: reaksiya paneli yoqildi', ru: 'Тестовый режим: панель реакции включена', en: 'Test mode: reaction panel on' },
  'lab.rx.devOff': { uz: 'Test rejimi: reaksiya paneli o‘chirildi', ru: 'Тестовый режим: панель реакции выключена', en: 'Test mode: reaction panel off' },
} satisfies Record<string, LocalizedText>
