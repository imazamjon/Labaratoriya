import type { LocalizedText } from '../../contracts/types'

// Area: common (owner: editor). Other areas: design.ts, lab.ts, equipment.ts, anim.ts, content.ts
// Shared words any area may use (buttons, units, levels, hazards, matter states). Terms follow docs/glossary.md.
export default {
  'app.name': { uz: 'IlmLab.uz', ru: 'IlmLab.uz', en: 'IlmLab.uz' },
  'app.tagline': { uz: 'STEM fanlari uchun virtual laboratoriya', ru: 'Виртуальная лаборатория по STEM-предметам', en: 'A virtual lab for STEM subjects' },
  'nav.home': { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
  'nav.back': { uz: 'Orqaga', ru: 'Назад', en: 'Back' },
  'common.soon': { uz: 'Tez orada', ru: 'Скоро', en: 'Coming soon' },
  'common.start': { uz: 'Boshlash', ru: 'Начать', en: 'Start' },
  'common.continue': { uz: 'Davom ettirish', ru: 'Продолжить', en: 'Continue' },
  'common.minutes': { uz: '{n} daqiqa', ru: '{n} мин', en: '{n} min' },

  // ── language switcher ──
  'lang.uz': { uz: 'O‘zbekcha', ru: 'O‘zbekcha', en: 'O‘zbekcha' },
  'lang.ru': { uz: 'Русский', ru: 'Русский', en: 'Русский' },
  'lang.en': { uz: 'English', ru: 'English', en: 'English' },
  'lang.label': { uz: 'Til', ru: 'Язык', en: 'Language' },

  // ── common actions (buttons: ≤ 22 chars in ru) ──
  'common.next': { uz: 'Keyingi', ru: 'Далее', en: 'Next' },
  'common.prev': { uz: 'Oldingi', ru: 'Назад', en: 'Previous' },
  'common.check': { uz: 'Tekshirish', ru: 'Проверить', en: 'Check' },
  'common.finish': { uz: 'Yakunlash', ru: 'Завершить', en: 'Finish' },
  'common.restart': { uz: 'Qaytadan boshlash', ru: 'Начать заново', en: 'Restart' },
  'common.reset': { uz: 'Asl holatga qaytarish', ru: 'Сбросить', en: 'Reset' },
  'common.close': { uz: 'Yopish', ru: 'Закрыть', en: 'Close' },
  'common.open': { uz: 'Ochish', ru: 'Открыть', en: 'Open' },
  'common.retry': { uz: 'Yana urinish', ru: 'Попробовать снова', en: 'Try again' },
  'common.showHint': { uz: 'Maslahat', ru: 'Подсказка', en: 'Hint' },
  'common.done': { uz: 'Bajarildi', ru: 'Выполнено', en: 'Done' },
  'common.locked': { uz: 'Qulflangan', ru: 'Недоступно', en: 'Locked' },
  'common.on': { uz: 'Yoqilgan', ru: 'Вкл.', en: 'On' },
  'common.off': { uz: 'O‘chirilgan', ru: 'Выкл.', en: 'Off' },
  'common.yes': { uz: 'Ha', ru: 'Да', en: 'Yes' },
  'common.no': { uz: 'Yo‘q', ru: 'Нет', en: 'No' },
  'common.correct': { uz: 'To‘g‘ri!', ru: 'Верно!', en: 'Correct!' },
  'common.incorrect': { uz: 'Noto‘g‘ri', ru: 'Неверно', en: 'Incorrect' },
  'common.stepOf': { uz: 'Qadam {n}/{total}', ru: 'Шаг {n} из {total}', en: 'Step {n} of {total}' },
  'common.lessonN': { uz: '{n}-dars', ru: 'Урок {n}', en: 'Lesson {n}' },
  'common.lessonsCount': { uz: '{n} ta dars', ru: 'Уроков: {n}', en: 'Lessons: {n}' },

  // ── section names ──
  'common.lesson': { uz: 'Dars', ru: 'Урок', en: 'Lesson' },
  'common.lessons': { uz: 'Darslar', ru: 'Уроки', en: 'Lessons' },
  'common.subject': { uz: 'Fan', ru: 'Предмет', en: 'Subject' },
  'common.steps': { uz: 'Qadamlar', ru: 'Шаги', en: 'Steps' },
  'common.goals': { uz: 'Maqsadlar', ru: 'Цели', en: 'Goals' },
  'common.theory': { uz: 'Nazariya', ru: 'Теория', en: 'Theory' },
  'common.quiz': { uz: 'Test', ru: 'Тест', en: 'Quiz' },
  'common.safety': { uz: 'Xavfsizlik', ru: 'Безопасность', en: 'Safety' },
  'common.reagents': { uz: 'Reagentlar', ru: 'Реактивы', en: 'Reagents' },
  'common.equipment': { uz: 'Jihozlar', ru: 'Оборудование', en: 'Equipment' },
  'common.observation': { uz: 'Kuzatuv', ru: 'Наблюдение', en: 'Observation' },
  'common.explanation': { uz: 'Tushuntirish', ru: 'Объяснение', en: 'Explanation' },
  'common.hint': { uz: 'Maslahat', ru: 'Подсказка', en: 'Hint' },
  'common.progress': { uz: 'O‘zlashtirish', ru: 'Прогресс', en: 'Progress' },
  'common.duration': { uz: 'Davomiyligi', ru: 'Длительность', en: 'Duration' },
  'common.level': { uz: 'Daraja', ru: 'Уровень', en: 'Level' },
  'common.contents': { uz: 'Tarkibi', ru: 'Содержимое', en: 'Contents' },
  'common.temperature': { uz: 'Harorat', ru: 'Температура', en: 'Temperature' },
  'common.empty': { uz: 'Bo‘sh', ru: 'Пусто', en: 'Empty' },

  // ── lesson level (Lesson.level) ──
  'level.basic': { uz: 'Boshlang‘ich', ru: 'Базовый', en: 'Basic' },
  'level.intermediate': { uz: 'O‘rta', ru: 'Средний', en: 'Intermediate' },
  'level.advanced': { uz: 'Yuqori', ru: 'Продвинутый', en: 'Advanced' },

  // ── matter state (MatterState) ──
  'state.solid': { uz: 'qattiq', ru: 'твёрдое', en: 'solid' },
  'state.liquid': { uz: 'suyuq', ru: 'жидкость', en: 'liquid' },
  'state.gas': { uz: 'gaz', ru: 'газ', en: 'gas' },
  'state.aqueous': { uz: 'eritma', ru: 'раствор', en: 'solution' },

  // ── hazards (Hazard) ──
  'hazard.flammable': { uz: 'Yonuvchan', ru: 'Огнеопасно', en: 'Flammable' },
  'hazard.explosive': { uz: 'Portlovchi', ru: 'Взрывоопасно', en: 'Explosive' },
  'hazard.corrosive': { uz: 'O‘yuvchi', ru: 'Едкое', en: 'Corrosive' },
  'hazard.toxic': { uz: 'Zaharli', ru: 'Токсично', en: 'Toxic' },
  'hazard.oxidizer': { uz: 'Oksidlovchi', ru: 'Окислитель', en: 'Oxidiser' },
  'hazard.irritant': { uz: 'Taʼsirlovchi', ru: 'Раздражающее', en: 'Irritant' },
  'hazard.hot': { uz: 'Issiq', ru: 'Горячее', en: 'Hot' },

  // ── units (docs/style-guide.md §7) — use with formatNumber(): `${formatNumber(lang, v)} ${t('unit.ml')}` ──
  'unit.ml': { uz: 'ml', ru: 'мл', en: 'mL' },
  'unit.l': { uz: 'l', ru: 'л', en: 'L' },
  'unit.g': { uz: 'g', ru: 'г', en: 'g' },
  'unit.kg': { uz: 'kg', ru: 'кг', en: 'kg' },
  'unit.mol': { uz: 'mol', ru: 'моль', en: 'mol' },
  'unit.molL': { uz: 'mol/l', ru: 'моль/л', en: 'mol/L' },
  'unit.gmol': { uz: 'g/mol', ru: 'г/моль', en: 'g/mol' },
  'unit.c': { uz: '°C', ru: '°C', en: '°C' },
  'unit.j': { uz: 'J', ru: 'Дж', en: 'J' },
  'unit.kj': { uz: 'kJ', ru: 'кДж', en: 'kJ' },
  'unit.w': { uz: 'Vt', ru: 'Вт', en: 'W' },
  'unit.s': { uz: 's', ru: 'с', en: 's' },
  'unit.min': { uz: 'daq.', ru: 'мин', en: 'min' },
  'unit.drops': { uz: '{n} tomchi', ru: '{n} кап.', en: '{n} drops' },
} satisfies Record<string, LocalizedText>
