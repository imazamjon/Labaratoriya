// Area: biology (grade 7) and human anatomy (grade 8): subject pages + lab page.
import type { LocalizedText } from '../../contracts/types'

export default {
  'bio.lead.biology': {
    uz: '7-sinf biologiya darsligidagi laboratoriya ishlari va amaliy mashg‘ulotlar: mikroskopda preparat tayyorlang, tajriba o‘tkazing, modellarni yig‘ing va xulosa chiqaring.',
    ru: 'Лабораторные и практические работы учебника биологии 7 класса: готовьте микропрепараты, ставьте опыты, собирайте модели и делайте выводы.',
    en: 'The labs and practicals of the 7th-grade biology textbook: prepare slides, run experiments, build models and draw conclusions.',
  },
  'bio.lead.anatomy': {
    uz: '8-sinf «Odam va uning salomatligi» darsligidagi laboratoriya mashg‘ulotlari: suyak, yurak, nafas, hazm, ovqatlanish, nerv sistemasi va ko‘rishni o‘zingiz tekshiring.',
    ru: 'Лабораторные занятия учебника 8 класса «Человек и его здоровье»: кости, сердце, дыхание, пищеварение, питание, нервная система и зрение.',
    en: 'The lab sessions of the 8th-grade “Human and health” textbook: bone, heart, breathing, digestion, diet, nervous system and vision.',
  },
  'bio.note': {
    uz: 'Avval asboblarni joyiga qo‘ying, keyin tajriba qiling — har bir ish oxirida 3 ta savolli test bor.',
    ru: 'Сначала расставьте приборы, потом проводите опыт — в конце каждой работы тест из 3 вопросов.',
    en: 'Set out the apparatus first, then run the experiment — every lab ends with a 3-question quiz.',
  },
  'bio.group.biology': { uz: '7-sinf laboratoriya ishlari va amaliy mashg‘ulotlar', ru: 'Лабораторные и практические работы 7 класса', en: 'Grade 7 labs and practicals' },
  'bio.group.biology.lead': {
    uz: 'Darslik mavzulari tartibida: tuzilish, hayot jarayonlari va organizmlar xilma-xilligi.',
    ru: 'В порядке тем учебника: строение, жизненные процессы и многообразие организмов.',
    en: 'In textbook order: structure, life processes and the diversity of organisms.',
  },
  'bio.group.anatomy': { uz: '8-sinf laboratoriya mashg‘ulotlari', ru: 'Лабораторные занятия 8 класса', en: 'Grade 8 lab sessions' },
  'bio.group.anatomy.lead': {
    uz: 'Darslikdagi 7 ta laboratoriya mashg‘uloti — tayanch-harakat, qon aylanish, nafas, hazm, modda almashinuvi, nerv sistemasi va sezgi a’zolari.',
    ru: '7 лабораторных занятий учебника — опора и движение, кровообращение, дыхание, пищеварение, обмен веществ, нервная система и органы чувств.',
    en: 'The textbook’s 7 lab sessions — support and movement, circulation, breathing, digestion, metabolism, nervous system and the senses.',
  },
  'bio.group.extra': { uz: 'Qo‘shimcha simulyatsiyalar', ru: 'Дополнительные симуляции', en: 'Extra simulations' },
  'bio.group.extra.lead': {
    uz: 'Bitta parametrni o‘zgartirib, natijani kuzatadigan qisqa tajribalar.',
    ru: 'Короткие опыты: меняйте один параметр и наблюдайте результат.',
    en: 'Short experiments: change one value and watch the result.',
  },
  'bio.topicN': { uz: '§{n}', ru: '§{n}', en: '§{n}' },
  'bio.labN': { uz: '{n}-laboratoriya mashg‘uloti', ru: 'Лабораторное занятие {n}', en: 'Lab session {n}' },
  'bio.labWork': { uz: 'Laboratoriya ishi', ru: 'Лабораторная работа', en: 'Lab work' },
  'bio.practice': { uz: 'Amaliy mashg‘ulot', ru: 'Практическая работа', en: 'Practical' },
  'bio.back.biology': { uz: 'Biologiya', ru: 'Биология', en: 'Biology' },
  'bio.back.anatomy': { uz: 'Odam anatomiyasi', ru: 'Анатомия человека', en: 'Human anatomy' },
  'bio.notFound': { uz: 'Bunday laboratoriya ishi topilmadi', ru: 'Такая работа не найдена', en: 'Lab not found' },
  'bio.stage.label': { uz: '«{name}» tajribasi', ru: 'Опыт «{name}»', en: '“{name}” experiment' },
  'bio.measure': { uz: 'Kuzatish', ru: 'Наблюдать', en: 'Observe' },
  'bio.observation': { uz: 'Kuzatuv', ru: 'Наблюдение', en: 'Observation' },
  'bio.key': { uz: 'Asosiy g‘oya', ru: 'Главная идея', en: 'Key idea' },
  'bio.table.empty': {
    uz: 'Qiymatni tanlab, «Kuzatish» tugmasini bosing — natija jadvalga yoziladi.',
    ru: 'Выберите значение и нажмите «Наблюдать» — результат попадёт в таблицу.',
    en: 'Pick a value and press “Observe” — the result goes into the table.',
  },
  'bio.conclusion.lockedBuild': {
    uz: 'Barcha qismlarni o‘z joyiga qo‘ygach, xulosa ochiladi.',
    ru: 'Вывод откроется, когда все части будут на своих местах.',
    en: 'The conclusion opens once every part is in its place.',
  },
  'bio.quiz': { uz: 'Test', ru: 'Тест', en: 'Quiz' },
  'bio.quiz.locked': { uz: 'Tajribani tugatgach, savollar ochiladi.', ru: 'Вопросы откроются после опыта.', en: 'The questions open after the experiment.' },
  'bio.quiz.retry': { uz: 'Qaytadan javob berish', ru: 'Ответить заново', en: 'Try again' },
  'bio.step.assemble': { uz: 'Asboblarni joylang', ru: 'Расставьте приборы', en: 'Set up the apparatus' },
  'bio.step.assemble.text': {
    uz: 'Javondan stolga olib keling: {parts}.',
    ru: 'Перенесите с полки на стол: {parts}.',
    en: 'Bring from the shelf to the bench: {parts}.',
  },
  'bio.step.build': { uz: 'Har birini o‘z joyiga qo‘ying', ru: 'Разместите всё по местам', en: 'Put each one in its place' },
  'bio.step.build.text': {
    uz: 'Kartochkani tegishli joyga sudrang yoki bosib qo‘ying: {parts}.',
    ru: 'Перетащите или поставьте каждую карточку на её место: {parts}.',
    en: 'Drag or tap each card into its place: {parts}.',
  },
  'bio.step.measure': { uz: 'Tajriba o‘tkazing', ru: 'Проведите опыт', en: 'Run the experiment' },
  'bio.step.measure.text': {
    uz: '{p}ni o‘zgartirib, kamida {n} ta natijani jadvalga yozing.',
    ru: 'Меняйте параметр «{p}» и запишите не меньше {n} результатов.',
    en: 'Change the {p} and record at least {n} results.',
  },
  'bio.step.conclusion': { uz: 'Xulosa chiqaring', ru: 'Сделайте вывод', en: 'Draw a conclusion' },
  'bio.step.conclusion.text': {
    uz: 'Natijalarni xulosa bilan solishtiring.',
    ru: 'Сравните результаты с выводом.',
    en: 'Compare your results with the conclusion.',
  },
  'bio.step.quiz': { uz: 'Testni yeching', ru: 'Пройдите тест', en: 'Take the quiz' },
  'bio.step.quiz.text': { uz: '{n} ta savolga javob bering va ishni yakunlang.', ru: 'Ответьте на {n} вопроса и завершите работу.', en: 'Answer {n} questions and finish the lab.' },
} satisfies Record<string, LocalizedText>
