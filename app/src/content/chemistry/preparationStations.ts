import type { Lesson } from '../../contracts/types'
export const actions = {
  filter: ['Filtrlash','Фильтровать','Filter'],
  heat: ['Isitish','Нагреть','Heat'],
  dry: ['Kristallarni ajratish','Отделить кристаллы','Collect crystals'],
  extract: ['Sharbat olish','Извлечь сок','Extract juice'],
  syrup: ['Siropni quyultirish','Сгустить сироп','Concentrate syrup'],
  dissolve: ['Eritish','Растворить','Dissolve'],
  cool: ['Filtrlash va sovitish','Фильтровать и охладить','Filter and cool'],
  latex: ['Kauchukni ajratish','Выделить каучук','Separate rubber'],
  shape: ['Aralashtirish va shakl berish','Смешать и сформовать','Blend and shape'],
  cure: ['Vulkanizatsiya','Вулканизация','Vulcanise'],
  mix: ['Suv bilan aralashtirish','Размешать с водой','Mix with water'],
  spread: ['Qog‘ozga surtish','Нанести на бумагу','Spread on paper'],
}
type Station = { operations: (keyof typeof actions)[]; colours: string[]; levels: number[] }
export const stations: Partial<Record<Lesson['id'], Station>> = {
  'table-salt': { operations:['filter','heat','dry'], colours:['#aaafa1','#b8e1ed','#b8e1ed',''], levels:[.74,.72,.28,0] },
  'beet-sugar': { operations:['extract','syrup','dry'], colours:['','#d4ad75','#b97b36','#ad7538'], levels:[0,.72,.34,.12] },
  'potassium-sulfate': { operations:['dissolve','cool','dry'], colours:['','#bfdfea','#c8e2ec',''], levels:[0,.72,.63,0] },
  rubber: { operations:['latex','shape','cure'], colours:['#fff9e9','#e9dab7','',''], levels:[.7,.22,0,0] },
  'starch-paste': { operations:['mix','heat','spread'], colours:['','#eae8d9','#efe9c8','#efe9c8'], levels:[0,.68,.6,.46] },
}

