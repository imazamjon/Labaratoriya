// Area: physics (subject page + lab page).
import type { LocalizedText } from '../../contracts/types'

export default {
  'physics.lead': {
    uz: 'Mayatnikdan Om qonunigacha: asboblarni sozlang, o‘lchang, jadvalga yozing va qonuniyatni o‘zingiz toping.',
    ru: 'От маятника до закона Ома: настраивайте приборы, измеряйте, заносите в таблицу и находите закономерность сами.',
    en: 'From the pendulum to Ohm’s law: set up the apparatus, measure, fill in the table and find the law yourself.',
  },
  'physics.note': {
    uz: 'Har bir ishda kamida 3 ta o‘lchash bajaring — xulosa jadval asosida chiqariladi.',
    ru: 'В каждой работе сделайте не меньше 3 измерений — вывод делается по таблице.',
    en: 'Take at least 3 measurements in every lab — the conclusion comes from your table.',
  },
  'physics.lab': { uz: 'Tajriba', ru: 'Опыт', en: 'Experiment' },
  'physics.theory': { uz: 'Nazariya', ru: 'Теория', en: 'Theory' },
  'physics.task': { uz: 'Vazifa', ru: 'Задание', en: 'Task' },
  'physics.goals': { uz: 'Maqsad', ru: 'Цель', en: 'Goals' },
  'physics.formula': { uz: 'Asosiy formula', ru: 'Основная формула', en: 'Key formula' },
  'physics.measure': { uz: 'O‘lchash', ru: 'Измерить', en: 'Measure' },
  'physics.table': { uz: 'O‘lchashlar jadvali', ru: 'Таблица измерений', en: 'Measurement table' },
  'physics.table.empty': {
    uz: 'Hali o‘lchash yo‘q. Qiymatni tanlang va «O‘lchash» tugmasini bosing.',
    ru: 'Измерений пока нет. Выберите значение и нажмите «Измерить».',
    en: 'No measurements yet. Pick a value and press “Measure”.',
  },
  'physics.table.dup': {
    uz: 'Bu qiymat allaqachon jadvalda. Boshqa qiymatni tanlang.',
    ru: 'Это значение уже в таблице. Выберите другое.',
    en: 'This value is already in the table. Pick another one.',
  },
  'physics.table.clear': { uz: 'Jadvalni tozalash', ru: 'Очистить таблицу', en: 'Clear table' },
  'physics.rows': { uz: '{n}/{total} o‘lchash', ru: 'Измерений: {n}/{total}', en: '{n}/{total} measurements' },
  'physics.conclusion': { uz: 'Xulosa', ru: 'Вывод', en: 'Conclusion' },
  'physics.conclusion.locked': {
    uz: 'Xulosa {n} ta o‘lchashdan keyin ochiladi.',
    ru: 'Вывод откроется после {n} измерений.',
    en: 'The conclusion opens after {n} measurements.',
  },
  'physics.finish': { uz: 'Ishni yakunlash', ru: 'Завершить работу', en: 'Finish the lab' },
  'physics.finished': { uz: 'Ish bajarildi', ru: 'Работа выполнена', en: 'Lab completed' },
  'physics.next': { uz: 'Keyingi ish', ru: 'Следующая работа', en: 'Next lab' },
  'physics.back': { uz: 'Barcha ishlar', ru: 'Все работы', en: 'All labs' },
  'physics.notFound': { uz: 'Bunday laboratoriya ishi topilmadi.', ru: 'Такая лабораторная работа не найдена.', en: 'This lab was not found.' },
  'physics.step1': { uz: 'Asbobni sozlang', ru: 'Настройте прибор', en: 'Set up the apparatus' },
  'physics.step1.text': {
    uz: 'Pastdagi surgich bilan {p} qiymatini tanlang va asbobni kuzating.',
    ru: 'Выберите значение {p} ползунком внизу и понаблюдайте за прибором.',
    en: 'Pick a value of {p} with the slider below and watch the apparatus.',
  },
  'physics.step2': { uz: 'O‘lchashlarni bajaring', ru: 'Проведите измерения', en: 'Take measurements' },
  'physics.step2.text': {
    uz: 'Har xil qiymatlarda «O‘lchash» tugmasini bosing — natija jadvalga yoziladi.',
    ru: 'Нажимайте «Измерить» при разных значениях — результат попадёт в таблицу.',
    en: 'Press “Measure” at different values — each result goes into the table.',
  },
  'physics.step3': { uz: 'Xulosa chiqaring', ru: 'Сделайте вывод', en: 'Draw a conclusion' },
  'physics.step3.text': {
    uz: 'Jadvaldagi sonlarni solishtiring, xulosani o‘qing va ishni yakunlang.',
    ru: 'Сравните числа в таблице, прочитайте вывод и завершите работу.',
    en: 'Compare the numbers in the table, read the conclusion and finish the lab.',
  },
  'physics.sim.drop': { uz: 'Tashlash', ru: 'Бросить', en: 'Drop' },
  'physics.sim.dip': { uz: 'Suvga botirish', ru: 'Опустить в воду', en: 'Lower into water' },
  'physics.sim.lift': { uz: 'Suvdan chiqarish', ru: 'Поднять из воды', en: 'Lift out of water' },
  'physics.sim.air': { uz: 'Havoda', ru: 'В воздухе', en: 'In air' },
  'physics.sim.water': { uz: 'Suvda', ru: 'В воде', en: 'In water' },
  'physics.sim.label': { uz: 'Tajriba sahnasi: {name}', ru: 'Сцена опыта: {name}', en: 'Experiment stage: {name}' },
} satisfies Record<string, LocalizedText>
