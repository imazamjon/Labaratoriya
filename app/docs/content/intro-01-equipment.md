# Laboratoriya ishi 1 — Laboratoriya jihozlari va xavfsizlik qoidalari bilan tanishish

> ru: Знакомство с лабораторным оборудованием и правилами безопасности · en: Lab equipment and safety rules
> id: `intro-equipment` · tartib: 1 · davomiyligi: 12 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-01-equipment.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Kimyo xonasidagi asosiy idishlar va asboblarni taniysiz, probirkani taglikka qo‘yasiz, suv quyasiz va termometr ko‘rsatkichini o‘qiysiz.

- Laboratoriyada xavfsiz ishlash qoidalarini bilish
- Kimyoviy idishlarni nomi va vazifasi bo‘yicha tanish
- Yuvgich va termometr bilan to‘g‘ri ishlash

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube | `testTube` | — | — |
| beaker | `beaker` | H₂O 60 ml | — |
| flask | `erlenmeyer` | — | — |
| thermo | `thermometer` | — | — |
| wash | `washBottle` | — | — |
| dropper | `dropper` | — | — |
| spatula | `spatula` | — | — |
| tongs | `tongs` | — | — |

Reagentlar javoni: H₂O

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect-glass` · Idishlar bilan tanishing | Probirka, probirka tagligi, kimyoviy stakan va konussimon kolba ustida kursorni ushlab turing va maʼlumotni o‘qing. | `{"type":"inspect","kinds":["testTube","testTubeRack","beaker","erlenmeyer"]}` | Probirka — kichik tajribalar uchun, stakan va kolba — kattaroq hajmlar uchun. Kolbaning tor bo‘yni chayqatganda suyuqlik sachrashini kamaytiradi. |
| 3 | `inspect-tools` · Asboblar bilan tanishing | Termometr, yuvgich, tomizgich, shpatel va qisqich ustida kursorni ushlab turing. | `{"type":"inspect","kinds":["thermometer","washBottle","dropper","spatula","tongs"]}` | Har bir asbobning o‘z vazifasi bor: termometr — harorat, yuvgich — toza suv, tomizgich — tomchilar, shpatel — kukunlar, qisqich — issiq idish uchun. |
| 4 | `tube-in-rack` · Probirkani taglikka qo‘ying | Stolda turgan probirkani probirka tagligining bo‘sh uyasiga qo‘ying. | `{"type":"place","kind":"testTube","on":"testTubeRack","anchor":"slot1"}` | Probirka tik va mahkam turibdi — endi unga suyuqlik quyish xavfsiz. |
| 5 | `water` · Yuvgichdan suv quying | Yuvgich uchini probirka og‘ziga olib boring va kamida 2 ml distillangan suv quying. | `{"type":"add","substance":"water","to":"testTube","minMl":2,"target":"tube"}` | Probirkada toza suv bor. Yuvgich distillangan suvni aniq va tejamli quyish uchun qulay. |
| 6 | `measure` · Haroratni o‘lchang | Termometrni stakandagi suvga tushiring va ko‘rsatkichni o‘qing. | `{"type":"measure","minTempC":15,"maxTempC":30}` | Termometr ≈22 °C ni ko‘rsatadi — suv xona haroratida. |
| 7 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Ajoyib! Siz kimyo xonasining asosiy jihozlarini va xavfsizlik qoidalarini bilasiz. |

## Nazariya
- **Kimyo xonasi qoidalari.** Laboratoriyada ovqatlanish, ichish va moddalarni tatib ko‘rish qatʼiyan man etiladi. Tajribani faqat o‘qituvchi ruxsati bilan, ko‘rsatmani oxirigacha o‘qib boshlang. Har bir idish yorlig‘ini o‘qing — yorliqsiz idishdagi moddani ishlatmang.
- **Shaxsiy himoya vositalari (SHHV):** himoya ko‘zoynagi ko‘zni sachrashdan, xalat kiyim va terini, qo‘lqop qo‘lni saqlaydi. Ular har bir tajribadan oldin kiyiladi va tajriba tugaguncha yechilmaydi.
- **Kimyoviy idishlar.** **Probirka** — oz miqdordagi moddalar bilan tajriba uchun; u faqat **probirka tagligida** tik turadi. **Kimyoviy stakan** va **konussimon kolba** kattaroq hajmdagi eritmalar uchun. Yupqa shisha idishlarni ehtiyot bilan ushlang; darz ketgan idishni ishlatmang.
- **Asboblar.** **Tomizgich** suyuqlikni tomchilab qo‘shadi (1 tomchi ≈ 0,05 ml). **Yuvgich** distillangan suv beradi. **Shpatel** qattiq moddalarni olish uchun. **Qisqich** issiq idishni ushlaydi. **Termometr** haroratni o‘lchaydi: kolbachasi suyuqlikda bo‘lsin, ko‘rsatkichni ko‘z darajasida o‘qing.

## Test
1. Qaysi biri laboratoriyada man etiladi? — **Moddalarni tatib ko‘rish**
2. Probirka qayerda saqlanadi? — **Probirka tagligida**
3. Suyuqlikni tomchilab qo‘shish uchun qaysi asbob kerak? — **Tomizgich**
4. Termometr ko‘rsatkichi qanday o‘qiladi? — **Ko‘z darajasida, kolbachasi suyuqlikda**
5. Probirka ko‘pi bilan qanchaga to‘ldiriladi? — **Uchdan bir qismigacha**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
