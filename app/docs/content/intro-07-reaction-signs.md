# Laboratoriya ishi 7 — Kimyoviy reaksiya belgilari

> ru: Признаки химических реакций · en: Signs of chemical reactions
> id: `reaction-signs` · tartib: 7 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-07-reaction-signs.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Uchta tajribada reaksiya belgilarini kuzatasiz: rang o‘zgarishi, cho‘kma tushishi va gaz ajralishi.

- Kimyoviy reaksiya belgilarini sanash
- Har bir belgini tajribada kuzatish
- Tomizgich bilan aniq ishlash

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube1 | `testTube` | NaOH 2 ml 0,1 M | NaOH |
| tube2 | `testTube` | CuSO₄ 2 ml 0,1 M | CuSO₄ |
| tube3 | `testTube` | HCl 2 ml 1 M | HCl 1 M |
| bottlePhph | `reagentBottle` | C₂₀H₁₄O₄ 50 ml 0,03 M | — |
| dropperPhph | `dropper` | — | — |
| bottleNaoh | `reagentBottle` | NaOH 50 ml 1 M | NaOH 1 M |
| dropperNaoh | `dropper` | — | — |
| bottleSoda | `reagentBottle` | Na₂CO₃ 50 ml 0,5 M | Na₂CO₃ 0,5 M |
| dropperSoda | `dropper` | — | — |

Reagentlar javoni: C₂₀H₁₄O₄, NaOH, Na₂CO₃, HCl

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect` · Reaktivlarni ko‘zdan kechiring | Probirkalar va reagent shishalari ustida kursorni ushlab, ularning tarkibini o‘qing. | `{"type":"inspect","kinds":["testTube","reagentBottle"]}` | 1-probirkada NaOH, 2-da CuSO₄ (ko‘k), 3-da xlorid kislota. Reaktivlar: fenolftalein, NaOH va soda eritmalari. |
| 3 | `colour` · 1-belgi: rang o‘zgarishi | Fenolftalein tomizgichi bilan 1-probirkaga (NaOH) 2–3 tomchi tomizing. | `{"type":"add","substance":"phenolphthalein","to":"testTube","minDrops":2,"target":"tube1"}` | Rangsiz eritma malina rangga kirdi — rang o‘zgarishi reaksiya belgisi. |
| 4 | `precipitate` · 2-belgi: cho‘kma tushishi | NaOH tomizgichi bilan 2-probirkaga (CuSO₄) bir necha tomchi NaOH tomizing. | `{"type":"reaction","reaction":"cuso4-naoh-precipitation"}` | Havorang cho‘kma Cu(OH)₂ tushdi — erimaydigan yangi modda hosil bo‘ldi. |
| 5 | `gas` · 3-belgi: gaz ajralishi | Soda tomizgichi bilan 3-probirkaga (HCl) bir necha tomchi Na₂CO₃ eritmasi tomizing. | `{"type":"reaction","reaction":"na2co3-hcl-gas"}` | Eritma ko‘piradi — karbonat angidrid (CO₂) gazi pufakchalari ajralmoqda. |
| 6 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Ajoyib! Siz kimyoviy reaksiyaning uchta asosiy belgisini kuzatdingiz. |

## Nazariya
- **Kimyoviy reaksiya belgilari:** rang o‘zgarishi, cho‘kma tushishi yoki erishi, gaz ajralishi, hid paydo bo‘lishi, issiqlik va yorug‘lik chiqishi (yoki yutilishi). Bitta belgi ham reaksiya borligini ko‘rsatadi.
- **Rang o‘zgarishi.** Fenolftalein ishqor bilan malina rangli shakl hosil qiladi. **Cho‘kma** — suvda erimaydigan modda: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.
- **Gaz ajralishi.** Soda (Na₂CO₃) kislota bilan karbonat angidrid gazini chiqaradi: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Pufakchalar — gaz belgisi. Oshxonada sodani sirka bilan so‘ndirish ham shu reaksiya.

## Tenglamalar
- CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄
- Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑

## Test
1. Qaysi biri kimyoviy reaksiya belgisi emas? — **Idishning boshqa joyga qo‘yilishi**
2. Soda va xlorid kislota reaksiyasida qanday gaz ajraladi? — **Karbonat angidrid**
3. Cu(OH)₂ cho‘kmasining rangi qanday? — **Havorang**
4. Fenolftalein NaOH eritmasida qanday rangga kiradi? — **Malina**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
