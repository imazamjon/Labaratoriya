// Area: homework (auto-checked tasks after every lab) and the formula list of a lesson.
import type { LocalizedText } from '../../contracts/types'

export default {
  'hw.tab': { uz: 'Vazifa', ru: 'ДЗ', en: 'Homework' },
  'hw.title': { uz: 'Uyga vazifa', ru: 'Домашнее задание', en: 'Homework' },
  'hw.lead': { uz: 'Javoblaringizni yozing va “Tekshirish”ni bosing. Natija saqlanadi, o‘qituvchingiz ham ko‘radi.', ru: 'Запишите ответы и нажмите «Проверить». Результат сохранится, его увидит и учитель.', en: 'Write your answers and press “Check”. The result is saved and your teacher sees it too.' },
  'hw.taskN': { uz: '{n}-topshiriq', ru: 'Задание {n}', en: 'Task {n}' },
  'hw.kind.choice': { uz: 'Test', ru: 'Тест', en: 'Choice' },
  'hw.kind.number': { uz: 'Masala', ru: 'Задача', en: 'Problem' },
  'hw.kind.open': { uz: 'Erkin javob', ru: 'Свободный ответ', en: 'Open answer' },
  'hw.answer': { uz: 'Javob', ru: 'Ответ', en: 'Answer' },
  'hw.openPlaceholder': { uz: 'Javobingizni o‘z so‘zlaringiz bilan yozing…', ru: 'Напишите ответ своими словами…', en: 'Write your answer in your own words…' },
  'hw.check': { uz: 'Tekshirish', ru: 'Проверить', en: 'Check' },
  'hw.retry': { uz: 'Qayta yechish', ru: 'Решить заново', en: 'Try again' },
  'hw.fillAll': { uz: 'Avval barcha topshiriqlarga javob bering', ru: 'Сначала ответьте на все задания', en: 'Answer every task first' },
  'hw.right': { uz: 'To‘g‘ri', ru: 'Верно', en: 'Correct' },
  'hw.wrong': { uz: 'Noto‘g‘ri', ru: 'Неверно', en: 'Incorrect' },
  'hw.correctIs': { uz: 'To‘g‘ri javob: {answer}', ru: 'Правильный ответ: {answer}', en: 'Correct answer: {answer}' },
  'hw.sample': { uz: 'Namunaviy javob — o‘zingiznikini solishtiring', ru: 'Образец ответа — сравните со своим', en: 'Model answer — compare it with yours' },
  'hw.score': { uz: '{right} / {total} to‘g‘ri', ru: '{right} из {total} верно', en: '{right} of {total} correct' },
  'hw.scoreLead': { uz: 'Erkin javoblar ballga qo‘shilmaydi — ularni namunaviy javob bilan solishtiring.', ru: 'Свободные ответы не входят в балл — сравните их с образцом.', en: 'Open answers are not scored — compare them with the model answer.' },
  'hw.done': { uz: 'Bajarildi', ru: 'Выполнено', en: 'Done' },
  'hw.count': { uz: '{n} ta topshiriq', ru: 'Заданий: {n}', en: '{n} tasks' },
  'hw.empty': { uz: 'Bu dars uchun uyga vazifa hali qo‘shilmagan.', ru: 'Для этого урока домашнее задание ещё не добавлено.', en: 'No homework has been added for this lesson yet.' },
  'hw.formulas': { uz: 'Formulalar', ru: 'Формулы', en: 'Formulas' },
} satisfies Record<string, LocalizedText>
