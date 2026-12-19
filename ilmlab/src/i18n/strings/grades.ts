// Area: subject → grade → labs navigation, and the "Qiziqarli tajribalar" demo section.
import type { LocalizedText } from '../../contracts/types'

export default {
  'grade.n': { uz: '{n}-sinf', ru: '{n} класс', en: 'Grade {n}' },
  'grade.pick': { uz: 'Sinfni tanlang', ru: 'Выберите класс', en: 'Choose a grade' },
  'grade.pickLead': { uz: 'Har bir sinfda darslik bo‘yicha laboratoriya ishlari, nazariya, formulalar va uyga vazifa bor.', ru: 'В каждом классе — лабораторные работы по учебнику, теория, формулы и домашнее задание.', en: 'Every grade has textbook lab works, theory, formulas and homework.' },
  'grade.enter': { uz: 'Kirish', ru: 'Открыть', en: 'Open' },
  'grade.soon': { uz: 'Tez orada', ru: 'Скоро', en: 'Coming soon' },
  'grade.labs': { uz: '{n} ta laboratoriya', ru: 'Лабораторных: {n}', en: '{n} labs' },
  'grade.doneOf': { uz: '{done} / {total} bajarildi', ru: 'Выполнено {done} из {total}', en: '{done} of {total} done' },
  'grade.labsTitle': { uz: 'Laboratoriya ishlari', ru: 'Лабораторные работы', en: 'Lab works' },
  'grade.allGrades': { uz: 'Barcha sinflar', ru: 'Все классы', en: 'All grades' },
  'grade.empty': { uz: 'Bu sinf laboratoriyalari tayyorlanmoqda.', ru: 'Лабораторные этого класса готовятся.', en: 'The labs of this grade are being prepared.' },
  'grade.homework': { uz: 'Uyga vazifa', ru: 'Домашнее задание', en: 'Homework' },
  'grade.homeworkDone': { uz: 'Vazifa: {right}/{total}', ru: 'ДЗ: {right}/{total}', en: 'Homework: {right}/{total}' },

  'grade.chem.7': { uz: 'Kimyoga kirish: moddalar, aralashmalar, kislorod, vodorod, oksidlar', ru: 'Введение в химию: вещества, смеси, кислород, водород, оксиды', en: 'Intro to chemistry: substances, mixtures, oxygen, hydrogen, oxides' },
  'grade.chem.8': { uz: 'Anorganik birikmalar sinflari, eritmalar, ion almashinish reaksiyalari', ru: 'Классы неорганических соединений, растворы, ионный обмен', en: 'Classes of inorganic compounds, solutions, ion exchange' },
  'grade.chem.9': { uz: 'Metallmaslar va metallar, ionlarni aniqlash, faollik qatori', ru: 'Неметаллы и металлы, качественные реакции, ряд активности', en: 'Non-metals and metals, ion tests, the activity series' },
  'grade.phys.7': { uz: 'Harakat, zichlik, issiqlik almashinuvi, elektr toki, yorug‘lik', ru: 'Движение, плотность, теплообмен, электрический ток, свет', en: 'Motion, density, heat exchange, electric current, light' },
  'grade.phys.8': { uz: 'Issiqlik hodisalari, elektr zanjirlari, tok manbalari, elektromagnit, optika', ru: 'Тепловые явления, электрические цепи, источники тока, электромагнит, оптика', en: 'Thermal phenomena, electric circuits, current sources, the electromagnet, optics' },
  'grade.phys.9': { uz: 'Molekulyar fizika: molekula o‘lchami, sirt taranglik, havo namligi; mexanika: kuch, impuls, energiya', ru: 'Молекулярная физика: размер молекул, поверхностное натяжение, влажность; механика: сила, импульс, энергия', en: 'Molecular physics: size of molecules, surface tension, humidity; mechanics: force, momentum, energy' },
  'grade.chem.10': { uz: 'Organik kimyo: uglevodorodlar, spirtlar, karbon kislotalar', ru: 'Органическая химия: углеводороды, спирты, карбоновые кислоты', en: 'Organic chemistry: hydrocarbons, alcohols, carboxylic acids' },
  'grade.chem.11': { uz: 'Umumiy kimyo: elektroliz, tezlik va muvozanat, metallar', ru: 'Общая химия: электролиз, скорость и равновесие, металлы', en: 'General chemistry: electrolysis, rate and equilibrium, metals' },
  'grade.phys.10': { uz: 'Mexanika, tebranishlar, gaz qonunlari, o‘zgarmas tok va yarim o‘tkazgichlar', ru: 'Механика, колебания, газовые законы, постоянный ток и полупроводники', en: 'Mechanics, oscillations, gas laws, direct current and semiconductors' },
  'grade.phys.11': { uz: 'Elektromagnit induksiya, o‘zgaruvchan tok, to‘lqin optikasi, fotometriya', ru: 'Электромагнитная индукция, переменный ток, волновая оптика, фотометрия', en: 'Electromagnetic induction, alternating current, wave optics, photometry' },

  'demo.title': { uz: 'Qiziqarli tajribalar', ru: 'Занимательные опыты', en: 'Fun experiments' },
  'demo.lead': { uz: 'Margansovka va boshqa moddalar bilan qisqa, ko‘rgazmali tajribalar: rang o‘zgaradi, gaz ajraladi, eritma “jonlanadi”.', ru: 'Короткие наглядные опыты с марганцовкой и другими веществами: меняется цвет, выделяется газ, раствор «оживает».', en: 'Short show experiments with permanganate and more: colours change, gas bubbles out, the solution “comes alive”.' },
  'demo.badge': { uz: 'Ko‘rgazmali', ru: 'Демонстрация', en: 'Demo' },
  'demo.n': { uz: '{n}-tajriba', ru: 'Опыт {n}', en: 'Experiment {n}' },
} satisfies Record<string, LocalizedText>
