/**
 * Burner steps shared by the grade-7 practicals (oxygen, hydrogen, oxides): light → (blue flame) → off.
 */
import type { LessonStep } from '../../../contracts/types'
import { step, t } from './intro-kit'

export const lightBurnerStep = (): LessonStep => step({
  id: 'light',
  title: t('Gorelkani yoqing', 'Зажгите горелку', 'Light the burner'),
  instruction: t('Gaz ventilini oching va gorelkani o‘t oldirgich bilan yoqing.', 'Откройте газовый вентиль и зажгите горелку пьезозажигалкой.', 'Open the gas valve and light the burner with the igniter.'),
  safety: [t('Hech qachon yoqayotganda gorelka ustiga egilmang.', 'Никогда не наклоняйтесь над горелкой при зажигании.', 'Never lean over the burner while lighting it.')],
  hint: t(
    'Avval ventil dastagini bosing, so‘ng 5 soniya ichida o‘t oldirgichni gorelka og‘ziga keltirib bosing.',
    'Сначала нажмите на ручку вентиля, затем в течение 5 секунд поднесите зажигалку к трубке и нажмите.',
    'Click the valve knob first, then within 5 seconds bring the igniter to the barrel and click.',
  ),
  observation: t('Gorelka yondi.', 'Горелка зажглась.', 'The burner is lit.'),
  goal: { type: 'burner', state: 'lit' },
})

export const blueFlameStep = (): LessonStep => step({
  id: 'blue-flame',
  title: t('Ko‘k alanga hosil qiling', 'Получите голубое пламя', 'Make a blue flame'),
  instruction: t('Havo teshigini ochib, ko‘k alanga hosil qiling.', 'Откройте воздушное отверстие и получите голубое пламя.', 'Open the air hole to get a blue flame.'),
  safety: [t('Ko‘k alanga eng issiq va qurumsiz — probirka qoraymaydi.', 'Голубое пламя самое горячее и не коптит — пробирка не покроется сажей.', 'The blue flame is the hottest and soot-free — the tube will not blacken.')],
  hint: t('Gorelka trubkasidagi havo halqasini bosing.', 'Нажмите на кольцо-регулятор на трубке горелки.', 'Click the collar on the burner barrel.'),
  observation: t('Alanga ko‘k va issiq — qizdirish uchun tayyor.', 'Пламя голубое и горячее — можно нагревать.', 'The flame is blue and hot — ready for heating.'),
  goal: { type: 'burner', state: 'blueFlame' },
})

export const burnerOffStep = (observation = t('Gorelka o‘chdi, gaz yopildi.', 'Горелка погашена, газ перекрыт.', 'The burner is off and the gas is shut.')): LessonStep => step({
  id: 'off',
  title: t('Gorelkani o‘chiring', 'Погасите горелку', 'Turn off the burner'),
  instruction: t('Gaz ventilini yopib, gorelkani o‘chiring.', 'Закройте газовый вентиль и погасите горелку.', 'Close the gas valve to turn off the burner.'),
  safety: [t('Albatta ishdan keyin gazni darhol yoping.', 'Обязательно перекрывайте газ сразу после работы.', 'Always shut off the gas straight after use.')],
  hint: t('Gaz ventili dastagini bosing.', 'Нажмите на ручку газового вентиля.', 'Click the gas valve knob.'),
  observation,
  goal: { type: 'burner', state: 'off' },
})

/** Light a splint in the flame and bring it to the mouth of the tube with the gas. */
export const splintHint = t(
  'Cho‘pni gorelka alangasiga tekkizing — u yonadi. So‘ng yonayotgan cho‘p uchini probirka og‘ziga yaqinlashtiring.',
  'Коснитесь лучиной пламени горелки — она загорится. Затем поднесите горящий кончик к отверстию пробирки.',
  'Touch the splint to the burner flame — it catches fire. Then bring the burning tip to the mouth of the tube.',
)
