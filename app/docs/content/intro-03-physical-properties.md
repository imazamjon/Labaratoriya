# Laboratoriya ishi 3 — Moddalarning fizik xossalarini kuzatish

> ru: Наблюдение физических свойств веществ · en: Observing physical properties of substances
> id: `physical-properties` · tartib: 3 · davomiyligi: 12 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-03-physical-properties.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Moddalarning agregat holati, rangi va tiniqligini kuzatasiz, eritmani suyultirib rang qanday o‘zgarishini ko‘rasiz va haroratni o‘lchaysiz.

- Fizik xossalarni sanab bera olish
- Moddalarni tashqi belgilari bo‘yicha taqqoslash
- Suyultirishda modda o‘zgarmasligini tushunish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube1 | `testTube` | — | 1 |
| tube2 | `testTube` | — | 2 |
| bottleCu | `reagentBottle` | CuSO₄ 60 ml 0,5 M | CuSO₄ 0,5 M |
| bottleNacl | `reagentBottle` | NaCl 60 ml 0,5 M | NaCl 0,5 M |
| wash | `washBottle` | — | — |
| beaker | `beaker` | H₂O 60 ml | — |
| thermo | `thermometer` | — | — |

Reagentlar javoni: H₂O, CuSO₄, NaCl

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect` · Moddalarni ko‘zdan kechiring | Reagent shishalari va suvli stakan ustida kursorni ushlab, moddalarning holati va rangini o‘qing. | `{"type":"inspect","kinds":["reagentBottle","beaker"]}` | Uchala modda suyuq holatda (eritma va suv). CuSO₄ eritmasi ko‘k, NaCl eritmasi va suv rangsiz. |
| 3 | `pour-cu` · Mis(II) sulfat eritmasini quying | CuSO₄ shishasini 1-probirka ustiga olib borib, taxminan 2 ml quying. | `{"type":"add","substance":"cuso4","to":"testTube","minMl":2,"target":"tube1"}` | Probirkadagi eritma tiniq va to‘q ko‘k. |
| 4 | `pour-nacl` · Osh tuzi eritmasini quying | NaCl shishasidan 2-probirkaga taxminan 2 ml quying va uni suv bilan taqqoslang. | `{"type":"add","substance":"nacl","to":"testTube","minMl":2,"target":"tube2"}` | Tuz eritmasi suvdan farq qilmaydi: rangsiz va tiniq. Demak, rang va tiniqlik bo‘yicha bu moddalarni ajratib bo‘lmaydi. |
| 5 | `dilute` · Eritmani suyultiring | Yuvgich bilan 1-probirkaga suv qo‘shing, umumiy hajm ≈16 ml bo‘lguncha, va rangni kuzating. | `{"type":"add","substance":"water","to":"testTube","minMl":16,"target":"tube1"}` | Rang ancha ochardi, lekin ko‘kligicha qoldi: CuSO₄ o‘zgarmadi, faqat konsentratsiyasi kamaydi. Bu fizik hodisa. |
| 6 | `measure` · Suv haroratini o‘lchang | Termometrni stakandagi suvga tushiring va ko‘rsatkichni o‘qing. | `{"type":"measure","minTempC":15,"maxTempC":30}` | Suv ≈22 °C da suyuq. Suv 0 °C da muzlaydi va 100 °C da qaynaydi — bular ham uning fizik xossalari. |
| 7 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Yaxshi! Siz moddalarni fizik xossalari bo‘yicha tavsiflay olasiz. |

## Nazariya
- **Fizik xossalar** — moddani boshqa moddaga aylantirmasdan kuzatish yoki o‘lchash mumkin bo‘lgan belgilar: agregat holati (qattiq, suyuq, gaz), rangi, hidi, tiniqligi, zichligi, suyuqlanish va qaynash harorati, suvda eruvchanligi, issiqlik va elektr o‘tkazuvchanligi.
- **Rang va tiniqlik.** Mis(II) sulfat eritmasi ko‘k va tiniq, osh tuzi eritmasi va suv rangsiz va tiniq. Rangsiz eritmalarni ko‘z bilan farqlab bo‘lmaydi — buning uchun boshqa xossalar yoki reaksiyalar kerak.
- **Suyultirish** — eritmaga suv qo‘shish. Erigan modda o‘zgarmaydi, faqat konsentratsiyasi kamayadi, shuning uchun rang ochroq bo‘ladi. Bu fizik jarayon: yangi modda hosil bo‘lmaydi.
- **Hidni aniqlash qoidasi.** Moddani hech qachon to‘g‘ridan-to‘g‘ri hidlamang: idishni yuzdan uzoqroq tutib, qo‘l harakati bilan bug‘ni o‘zingizga tomon yelpiting.

## Test
1. Qaysi biri fizik xossa emas? — **Yonish qobiliyati**
2. CuSO₄ eritmasi suyultirilganda nima o‘zgaradi? — **Faqat konsentratsiya va rang jadalligi**
3. NaCl eritmasini suvdan ko‘z bilan farqlash mumkinmi? — **Yo‘q, ikkalasi rangsiz va tiniq**
4. Moddaning hidi qanday aniqlanadi? — **Bug‘ni qo‘l bilan o‘zingizga yelpitib**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
