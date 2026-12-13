import type { LocalizedText } from '../contracts/types'

type SimSubject = 'physics' | 'biology'
const L = (uz: string, ru: string, en: string): LocalizedText => ({ uz, ru, en })

export interface Simulation {
  id: string
  title: LocalizedText
  task: LocalizedText
  input: LocalizedText
  output: LocalizedText
  conclusion: LocalizedText
  range: readonly [minimum: number, maximum: number, step: number]
  measure: (value: number) => number
  illustrative?: boolean
}

const record = (id: string, title: LocalizedText, task: LocalizedText, input: LocalizedText, output: LocalizedText,
  conclusion: LocalizedText, range: Simulation['range'], measure: Simulation['measure'], illustrative = false): Simulation =>
  ({ id, title, task, input, output, conclusion, range, measure, illustrative })

export const simulations: Record<SimSubject, Simulation[]> = {
  physics: [
    record('pendulum', L('Mayatnik davri', 'Период маятника', 'Pendulum period'),
      L('Ip uzunligini o‘zgartiring. Qisqa va uzun mayatnikning bir to‘liq tebranish vaqtini solishtiring.', 'Измените длину нити и сравните период короткого и длинного маятника.', 'Change the string length and compare the time for one swing cycle.'),
      L('Ip uzunligi (m)', 'Длина нити (м)', 'String length (m)'), L('Davr (s)', 'Период (с)', 'Period (s)'),
      L('Kichik burchaklarda davr uzunlikning kvadrat ildiziga mutanosib: T = 2π√(L/g).', 'При малых углах период пропорционален квадратному корню из длины: T = 2π√(L/g).', 'At small angles, the period is proportional to the square root of length: T = 2π√(L/g).'),
      [.1, 2, .1], (length) => 2 * Math.PI * Math.sqrt(length / 9.81)),
    record('spring', L('Prujinaning cho‘zilishi', 'Растяжение пружины', 'Spring extension'),
      L('Yuk kuchini ikki baravar oshiring va cho‘zilish qanday o‘zgarishini tekshiring.', 'Удвойте силу и проверьте, как меняется удлинение.', 'Double the force and observe how the extension changes.'),
      L('Kuch (N)', 'Сила (Н)', 'Force (N)'), L('Cho‘zilish (cm)', 'Удлинение (см)', 'Extension (cm)'),
      L('Elastiklik chegarasida x = F/k. Modelda k = 100 N/m.', 'В пределах упругости x = F/k. В модели k = 100 Н/м.', 'Within the elastic limit, x = F/k. Here k = 100 N/m.'),
      [0, 10, 1], (force) => force),
    record('electric-current', L('Om qonuni', 'Закон Ома', 'Ohm’s law'),
      L('Kuchlanishni o‘zgartirib, 10 Ω rezistordan o‘tayotgan tokni solishtiring.', 'Изменяйте напряжение и сравнивайте ток через резистор 10 Ом.', 'Change the voltage and compare the current through a 10 Ω resistor.'),
      L('Kuchlanish (V)', 'Напряжение (В)', 'Voltage (V)'), L('Tok (A)', 'Ток (А)', 'Current (A)'),
      L('Qarshilik doimiy bo‘lsa, tok kuchlanishga mutanosib: I = U/R.', 'При постоянном сопротивлении ток пропорционален напряжению: I = U/R.', 'At constant resistance, current is proportional to voltage: I = V/R.'),
      [0, 12, .5], (voltage) => voltage / 10),
    record('uniform-motion', L('Tekis harakat', 'Равномерное движение', 'Uniform motion'),
      L('Mashina tezligi 4 m/s. Ikki xil vaqt uchun bosib o‘tilgan masofani taqqoslang.', 'Скорость машины 4 м/с. Сравните расстояния за два промежутка времени.', 'The car moves at 4 m/s. Compare distances traveled over two durations.'),
      L('Vaqt (s)', 'Время (с)', 'Time (s)'), L('Masofa (m)', 'Расстояние (м)', 'Distance (m)'),
      L('Tezlik doimiy bo‘lsa, yo‘l vaqtga mutanosib: s = vt.', 'При постоянной скорости путь пропорционален времени: s = vt.', 'At constant speed, distance is proportional to time: d = vt.'),
      [0, 15, 1], (time) => 4 * time),
    record('density', L('Jism zichligi', 'Плотность тела', 'Object density'),
      L('Hajmi 100 cm³ bo‘lgan jismlarning massasini o‘zgartiring va qaysi holatda zichlik 1 g/cm³ dan ortishini toping.', 'Изменяйте массу тела объёмом 100 см³ и найдите, когда плотность превышает 1 г/см³.', 'Change the mass of a 100 cm³ object and find when its density exceeds 1 g/cm³.'),
      L('Massa (g)', 'Масса (г)', 'Mass (g)'), L('Zichlik (g/cm³)', 'Плотность (г/см³)', 'Density (g/cm³)'),
      L('Bir xil hajmda massa ortsa, zichlik ham ortadi: ρ = m/V.', 'При одинаковом объёме с ростом массы растёт плотность: ρ = m/V.', 'At fixed volume, density increases with mass: ρ = m/V.'),
      [20, 250, 10], (mass) => mass / 100),
  ],
  biology: [
    record('seedling-growth', L('Urug‘dan niholgacha', 'От семени к проростку', 'From seed to seedling'),
      L('Kunlarni almashtirib, loviya niholining qaysi oraliqda tezroq o‘sganini toping.', 'Сравните дни и найдите интервал самого быстрого роста проростка фасоли.', 'Compare days to find when the bean seedling grows fastest.'),
      L('Kuzatuv kuni', 'День наблюдения', 'Observation day'), L('Nihol bo‘yi (cm)', 'Высота проростка (см)', 'Shoot height (cm)'),
      L('Nihol o‘sishi bir xil tezlikda kechmaydi. Haqiqiy o‘sish tur va sharoitga bog‘liq.', 'Проросток растёт неравномерно. Реальный рост зависит от вида и условий.', 'Seedlings do not grow at a constant rate. Real growth depends on species and conditions.'),
      [1, 7, 1], (day) => [0, 0, .4, 1.2, 2.7, 4.2, 5.4][day - 1], true),
    record('photosynthesis', L('Yorug‘lik va fotosintez', 'Свет и фотосинтез', 'Light and photosynthesis'),
      L('Yorug‘lik darajasini oshiring. Javob dastlab va yuqori darajada qanday o‘zgaradi?', 'Увеличьте освещённость. Как меняется ответ в начале и при высоком уровне света?', 'Increase light. How does the response differ at low and high light levels?'),
      L('Yorug‘lik darajasi (%)', 'Освещённость (%)', 'Light level (%)'), L('Fotosintez indeksi (shartli birlik)', 'Индекс фотосинтеза (усл. ед.)', 'Photosynthesis index (arbitrary units)'),
      L('Yorug‘lik cheklovchi omil bo‘lsa, fotosintez tezlashadi. Keyin boshqa omillar tezlikni cheklashi mumkin.', 'Когда свет ограничивает фотосинтез, его увеличение повышает скорость. Затем могут ограничивать другие факторы.', 'More light increases photosynthesis while light is limiting. Other factors can eventually limit the rate.'),
      [0, 100, 5], (light) => 100 * light / (light + 30), true),
    record('transpiration', L('Namlik va transpiratsiya', 'Влажность и транспирация', 'Humidity and transpiration'),
      L('Havo namligini o‘zgartirib, bir xil haroratda bargdan suv yo‘qolishini solishtiring.', 'Измените влажность и сравните потери воды листом при постоянной температуре.', 'Change humidity and compare leaf water loss at constant temperature.'),
      L('Nisbiy namlik (%)', 'Относительная влажность (%)', 'Relative humidity (%)'), L('Suv yo‘qotish indeksi (shartli birlik)', 'Индекс потери воды (усл. ед.)', 'Water-loss index (arbitrary units)'),
      L('Boshqa sharoitlar bir xil bo‘lsa, nam havo bug‘lanish uchun farqni kamaytiradi.', 'При прочих равных влажный воздух уменьшает градиент, определяющий испарение.', 'All else equal, humid air reduces the gradient driving evaporation.'),
      [10, 100, 5], (humidity) => 100 - humidity, true),
    record('microscope', L('Mikroskopda kattalashtirish', 'Увеличение микроскопа', 'Microscope magnification'),
      L('Okulyar 10×. Obyektivni almashtirib, vegetativ to‘qima tasvirining umumiy kattalashtirishini toping.', 'Окуляр 10×. Меняйте объектив и найдите общее увеличение изображения растительной ткани.', 'The eyepiece is 10×. Change the objective and find the total magnification of a plant tissue image.'),
      L('Obyektiv tartib raqami (4×, 10×, 40×)', 'Номер объектива (4×, 10×, 40×)', 'Objective number (4×, 10×, 40×)'), L('Umumiy kattalashtirish (×)', 'Общее увеличение (×)', 'Total magnification (×)'),
      L('Umumiy kattalashtirish okulyar va obyektiv kattalashtirishlarining ko‘paytmasiga teng.', 'Общее увеличение равно произведению увеличений окуляра и объектива.', 'Multiply the eyepiece magnification by the objective magnification.'),
      [1, 3, 1], (objective) => [40, 100, 400][objective - 1]),
    record('stomata', L('Barg og‘izchalarini sanash', 'Подсчёт устьиц листа', 'Counting leaf stomata'),
      L('Bir xil o‘lchamdagi beshta kuzatuv maydonini tekshiring. Qaysisida og‘izchalar eng ko‘p?', 'Сравните пять полей зрения одинаковой площади. В каком больше всего устьиц?', 'Compare five equal-area fields of view. Which contains the most stomata?'),
      L('Kuzatuv maydoni raqami', 'Номер поля зрения', 'Field of view number'), L('Og‘izchalar soni', 'Число устьиц', 'Stomata count'),
      L('Og‘izchalar soni bargning joyiga qarab farq qilishi mumkin. Bir nechta maydonni solishtirish foydali.', 'Число устьиц может отличаться в разных участках листа. Сравнивайте несколько полей.', 'Stomata counts can vary across a leaf. Compare several fields of equal area.'),
      [1, 5, 1], (field) => [11, 15, 9, 17, 13][field - 1], true),
  ],
}
