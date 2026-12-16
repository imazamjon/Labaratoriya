import type { LocalizedText } from '../../contracts/types'

// Area: design (owner: designer). UI-kit labels, Dashboard, Subject page.
// Uzbek: o‘ g‘ use U+2018, the glottal stop uses U+02BC (taʼlim).
export default {
  // ── UI kit ──
  'ui.breadcrumb': { uz: 'Sahifa yo‘li', ru: 'Навигационная цепочка', en: 'Breadcrumb' },
  'ui.loading': { uz: 'Yuklanmoqda…', ru: 'Загрузка…', en: 'Loading…' },
  'ui.notifications': { uz: 'Bildirishnomalar', ru: 'Уведомления', en: 'Notifications' },
  'ui.selected': { uz: 'Tanlangan', ru: 'Выбрано', en: 'Selected' },
  'ui.empty.title': { uz: 'Hozircha bo‘sh', ru: 'Пока пусто', en: 'Nothing here yet' },

  'ui.safety': { uz: 'Ehtiyot choralari', ru: 'Меры предосторожности', en: 'Safety precautions' },
  'ui.safety.count': { uz: 'Ehtiyot choralari ({n})', ru: 'Меры предосторожности ({n})', en: 'Safety precautions ({n})' },
  'ui.step.n': { uz: '{n}-qadam', ru: 'Шаг {n}', en: 'Step {n}' },
  'ui.step.todo': { uz: 'Navbatda', ru: 'Предстоит', en: 'Up next' },
  'ui.step.active': { uz: 'Joriy qadam', ru: 'Текущий шаг', en: 'Current step' },

  'ui.inspector.empty': { uz: 'Idish bo‘sh', ru: 'Сосуд пуст', en: 'The vessel is empty' },
  'ui.inspector.substance': { uz: 'Modda', ru: 'Вещество', en: 'Substance' },
  'ui.inspector.amount': { uz: 'Miqdori', ru: 'Количество', en: 'Amount' },
  'ui.inspector.state': { uz: 'Holati', ru: 'Состояние', en: 'State' },
  'ui.inspector.hazards': { uz: 'Xavf belgilari', ru: 'Опасность', en: 'Hazards' },
  // Shared words (levels, hazards, matter states, units, lang names, close) come from common.ts.

  // ── Dashboard ──
  'dash.greeting': { uz: 'Xush kelibsiz!', ru: 'Добро пожаловать!', en: 'Welcome!' },
  'dash.title': { uz: 'Tajriba qiling, kuzating, tushuning', ru: 'Экспериментируйте, наблюдайте, понимайте', en: 'Experiment, observe, understand' },
  'dash.lead': {
    uz: 'Haqiqiy laboratoriya asboblari bilan xavfsiz virtual tajribalar. Internet shart emas — hammasi brauzeringizda ishlaydi.',
    ru: 'Безопасные виртуальные опыты с настоящим лабораторным оборудованием. Интернет не нужен — всё работает прямо в браузере.',
    en: 'Safe virtual experiments with real lab equipment. No internet needed — everything runs right in your browser.',
  },
  'dash.cta': { uz: 'Kimyo laboratoriyasiga kirish', ru: 'Войти в химическую лабораторию', en: 'Enter the chemistry lab' },
  'dash.stat.langs': { uz: '3 til', ru: '3 языка', en: '3 languages' },
  'dash.stat.offline': { uz: 'Oflayn ishlaydi', ru: 'Работает офлайн', en: 'Works offline' },
  'dash.subjects': { uz: 'Fanlar', ru: 'Предметы', en: 'Subjects' },
  'dash.subjects.lead': {
    uz: 'Kimyo va fizika laboratoriyalari ochiq. Biologiya, odam anatomiyasi va matematika tez orada qo‘shiladi.',
    ru: 'Лаборатории химии и физики открыты. Биология, анатомия человека и математика появятся позже.',
    en: 'Chemistry and physics labs are open. Biology, human anatomy and mathematics are coming soon.',
  },
  'dash.continue': { uz: 'To‘xtagan joyingizdan davom eting', ru: 'Продолжите с того места, где остановились', en: 'Pick up where you left off' },
  'dash.continue.step': { uz: '{total} ta qadamdan {n}-qadam', ru: 'Шаг {n} из {total}', en: 'Step {n} of {total}' },
  'dash.completed': { uz: '{done}/{total} bajarildi', ru: 'Пройдено {done} из {total}', en: '{done} of {total} completed' },
  'dash.locked': { uz: 'Hali yopiq', ru: 'Пока закрыто', en: 'Not yet available' },
  'dash.footer': { uz: 'IlmLab.uz — fanni tajriba orqali o‘rganing.', ru: 'IlmLab.uz — изучайте науку на опыте.', en: 'IlmLab.uz — learn science by doing.' },
  'dash.footer.private': {
    uz: 'Barcha maʼlumotlar faqat qurilmangizda saqlanadi.',
    ru: 'Все данные хранятся только на вашем устройстве.',
    en: 'All data stays on your device.',
  },

  // ── Subject page ──
  'subject.chemistry.lead': {
    uz: 'Laboratoriya xavfsizligidan boshlab haqiqiy reaksiyalargacha: isitish va o‘lchash, indikatorlar, cho‘kma hosil bo‘lishi va suv sintezi.',
    ru: 'От техники безопасности до настоящих реакций: нагревание и измерения, индикаторы, образование осадка и синтез воды.',
    en: 'From lab safety to real reactions: heating and measuring, indicators, precipitation and the synthesis of water.',
  },
  'subject.totalTime': { uz: 'Jami {n} daqiqa', ru: 'Всего {n} мин', en: '{n} min in total' },
  'subject.status.new': { uz: 'Yangi', ru: 'Новый', en: 'New' },
  'subject.status.inProgress': { uz: 'Davom etmoqda', ru: 'В процессе', en: 'In progress' },
  'subject.status.done': { uz: 'Tugallandi', ru: 'Пройден', en: 'Completed' },
  'subject.repeat': { uz: 'Takrorlash', ru: 'Повторить', en: 'Review' },
  'subject.loading': { uz: 'Darslar tayyorlanmoqda…', ru: 'Уроки готовятся…', en: 'Lessons are being prepared…' },
  'subject.safetyNote': {
    uz: 'Har bir darsda ehtiyot choralari bosqichma-bosqich tushuntiriladi.',
    ru: 'В каждом уроке меры предосторожности объясняются шаг за шагом.',
    en: 'Every lesson explains the safety precautions step by step.',
  },
} satisfies Record<string, LocalizedText>
