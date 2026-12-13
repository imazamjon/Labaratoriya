# Sinov — Amaliy sinov: nomaʼlum eritmalarni aniqlash

> ru: Практический зачёт: определение неизвестных растворов · en: Practical test: identifying unknown solutions
> id: `practical-test` · tartib: 21 · davomiyligi: 25 daqiqa · daraja: murakkab (`advanced`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/practical-test.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
SINOV. To‘rtta yorliqsiz probirkada HCl, NaOH, NaCl va Na₂CO₃ bor. Indikator va reaksiyalar yordamida har birini aniqlang. 100 balldan baholanadi, xavfsizlik xatolari uchun ball ayiriladi.

- Kislota, ishqor, tuz va karbonatni tajribada aniqlash
- Indikator, cho‘kma va gaz sinovlarini rejalashtirish
- Xavfsizlik qoidalariga mustaqil rioya qilish

## Baholash
100 ball: har bir test savoli 25 ball (birinchi urinish hisoblanadi), har bir xavfsizlik ogohlantirishi (jurnaldagi warn/danger) uchun −10 ball. O‘tish bali — 60. Natija yakunda “N / 100” ko‘rinishida, tafsilotlari bilan (`src/lab/ExamScore.tsx`).

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tubeA | `testTube` | NaOH 3 ml 0,1 M | A |
| tubeB | `testTube` | NaCl 3 ml 0,1 M | B |
| tubeC | `testTube` | Na₂CO₃ 3 ml 0,1 M | C |
| tubeD | `testTube` | HCl 3 ml 0,1 M | D |
| bottleUi | `reagentBottle` | HIn 50 ml 0,01 M | — |
| dropperUi | `dropper` | — | — |
| bottleCu | `reagentBottle` | CuSO₄ 50 ml 0,1 M | CuSO₄ 0,1 M |
| dropperCu | `dropper` | — | — |
| bottleHcl | `reagentBottle` | HCl 50 ml 1 M | HCl 1 M |
| dropperHcl | `dropper` | — | — |

Reagentlar javoni: —

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `ui-A` · A probirka: indikator | A probirkaga 1–2 tomchi universal indikator tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":1,"target":"tubeA"}` | Kuzatgan rangingizni yozib oling. |
| 3 | `ui-B` · B probirka: indikator | B probirkaga 1–2 tomchi universal indikator tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":1,"target":"tubeB"}` | Kuzatgan rangingizni yozib oling. |
| 4 | `ui-C` · C probirka: indikator | C probirkaga 1–2 tomchi universal indikator tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":1,"target":"tubeC"}` | Kuzatgan rangingizni yozib oling. |
| 5 | `ui-D` · D probirka: indikator | D probirkaga 1–2 tomchi universal indikator tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":1,"target":"tubeD"}` | Kuzatgan rangingizni yozib oling. |
| 6 | `precipitate` · Cho‘kma sinovi | CuSO₄ eritmasi yordamida ishqorni toping: unda havorang cho‘kma tushadi. | `{"type":"reaction","reaction":"cuso4-naoh-precipitation"}` | Havorang Cu(OH)₂ cho‘kmasi hosil bo‘lgan probirkani belgilang. |
| 7 | `gas` · Gaz sinovi | 1 M HCl yordamida karbonatni toping: u gaz ajratadi. | `{"type":"reaction","reaction":"na2co3-hcl-gas"}` | Gaz pufakchalari chiqqan probirkani belgilang. |
| 8 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Sinov yakunlandi. Natijangiz “Tajriba” bo‘limida ko‘rsatilgan. |

## Nazariya
- **Sinov qoidalari.** Bu — baholanadigan amaliy ish. Har bir to‘g‘ri aniqlangan eritma uchun 25 ball (jami 100). Har bir xavfsizlik ogohlantirishi (himoya vositasisiz ishlash, qo‘lqopsiz o‘yuvchi modda, issiq idishni qo‘l bilan olish va h.k.) uchun 10 ball ayiriladi. O‘tish bali — 60. Testga birinchi urinishdagi javoblar hisoblanadi.
- **Yordamchi maʼlumot.** Universal indikator: qizil — kislota, yashil — neytral, ko‘k-binafsha — ishqoriy muhit. Karbonatlar kislota bilan CO₂ gazini ajratadi. Mis(II) tuzlari ishqor bilan havorang Cu(OH)₂ cho‘kmasini, soda bilan esa ko‘kimtir-yashil cho‘kmani beradi.

## Test
1. A probirkada qaysi modda bor? — **NaOH**
2. B probirkada qaysi modda bor? — **NaCl**
3. C probirkada qaysi modda bor? — **Na₂CO₃**
4. D probirkada qaysi modda bor? — **HCl**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
