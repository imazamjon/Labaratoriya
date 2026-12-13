# Laboratoriya ishi 4 — Aralashmalarni ajratish: tindirish va quyib olish

> ru: Разделение смесей: отстаивание и декантация · en: Separating mixtures: settling and decanting
> id: `separating-mixtures` · tartib: 4 · davomiyligi: 12 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-04-separating-mixtures.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Qum va suv aralashmasini tayyorlaysiz, uni tindirasiz va tiniq suvni boshqa stakanga ehtiyotlik bilan quyib olasiz.

- Toza modda va aralashmani farqlash
- Tindirish va dekantatsiya usulini bajarish
- Filtrlash qachon kerakligini tushuntirish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| mix | `beaker` | SiO₂ 3 g | SiO₂ |
| water | `reagentBottle` | H₂O 80 ml | H₂O |
| clean | `beaker` | — | — |

Reagentlar javoni: H₂O

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect` · Aralashma tarkibiy qismlarini ko‘ring | Qumli stakan va suv shishasi ustida kursorni ushlab, ularning tarkibini o‘qing. | `{"type":"inspect","kinds":["beaker","reagentBottle"]}` | Qum — suvda erimaydigan qattiq modda (SiO₂), zichligi suvnikidan ≈2,6 marta katta. |
| 3 | `mix` · Aralashma tayyorlang | Suv shishasidan qumli stakanga kamida 30 ml suv quying. | `{"type":"add","substance":"water","to":"beaker","minMl":30,"target":"mix"}` | Suv loyqalandi: qum zarrachalari suv ichida tarqaldi. Bu — aralashma, qum erimadi. |
| 4 | `settle` · Aralashmani tindiring | Stakanni qimirlatmang va qum cho‘kishini kuting (model vaqti bo‘yicha 30 soniya). | `{"type":"settle","seconds":30}` | Qum tubga cho‘kdi, ustidagi suv tiniqlashdi. Og‘ir zarrachalar og‘irlik kuchi taʼsirida cho‘kadi. |
| 5 | `decant` · Suvni quyib oling | Qumli stakanni ehtiyotlik bilan toza stakan ustiga olib borib, kamida 20 ml tiniq suvni quyib oling. Cho‘kmani chayqatmang. | `{"type":"add","substance":"water","to":"beaker","minMl":20,"target":"clean"}` | Ikkinchi stakanda deyarli tiniq suv, birinchisida qum qoldi. Juda mayda zarrachalar qolgan bo‘lsa, suvni filtrlash kerak. |
| 6 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Barakalla! Siz aralashmani tindirish va dekantatsiya yordamida ajratdingiz. |

## Nazariya
- **Toza modda va aralashma.** Toza modda bir xil zarrachalardan iborat va doimiy xossalarga ega (distillangan suv). Aralashma ikki yoki undan ortiq moddadan iborat; har bir modda o‘z xossalarini saqlaydi (loyqa suv, tuzli suv, havo).
- **Tindirish** — erimaydigan og‘ir zarrachalarning (qum, loy) og‘irlik kuchi taʼsirida idish tubiga cho‘kishi. **Dekantatsiya** — cho‘kma ustidagi tiniq suyuqlikni cho‘kmani chayqatmasdan ehtiyotlik bilan boshqa idishga quyib olish.
- **Filtrlash** mayda zarrachalarni ham ushlab qoladi: aralashma filtr qog‘ozli voronka orqali o‘tkaziladi, qattiq modda qog‘ozda qoladi, tiniq suyuqlik — **filtrat** — pastga oqadi. Dekantatsiyadan keyin qolgan loyqa odatda filtrlanadi.
- **Eruvchan moddalar** (tuz, shakar) tindirish yoki filtrlash bilan ajralmaydi — ular eritma bilan birga o‘tadi. Ularni ajratish uchun suv bug‘latiladi (keyingi tajriba).

## Test
1. Qaysi biri aralashma? — **Loyqa suv**
2. Dekantatsiya nima? — **Cho‘kma ustidagi suyuqlikni quyib olish**
3. Tuzli suvdan tuzni filtrlash bilan ajratish mumkinmi? — **Yo‘q, tuz eritmada filtrdan o‘tadi**
4. Nega qum suvda tez cho‘kadi? — **Uning zichligi suvnikidan katta**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
