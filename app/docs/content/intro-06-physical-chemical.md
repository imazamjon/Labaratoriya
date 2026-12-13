# Laboratoriya ishi 6 — Fizik va kimyoviy hodisalarni farqlash

> ru: Различение физических и химических явлений · en: Physical and chemical changes
> id: `physical-chemical-changes` · tartib: 6 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-06-physical-chemical.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Suvni qaynatib (fizik hodisa) va mis(II) sulfatga ishqor qo‘shib (kimyoviy hodisa) ularning farqini ko‘rasiz.

- Fizik va kimyoviy hodisalarni taʼriflash
- Hodisa turini kuzatish asosida aniqlash
- Probirkani alangada xavfsiz qizdirish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube1 | `testTube` | H₂O 3 ml | H₂O |
| tube2 | `testTube` | CuSO₄ 2 ml 0,1 M | CuSO₄ |
| bottleNaoh | `reagentBottle` | NaOH 50 ml 1 M | NaOH 1 M |
| dropper | `dropper` | — | — |
| burner | `bunsenBurner` | — | — |
| igniter | `igniter` | — | — |
| tongs | `tongs` | — | — |

Reagentlar javoni: NaOH

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `light` · Gorelkani yoqing | Gaz ventilini oching va o‘t oldirgich bilan gorelkani yoqing. | `{"type":"burner","state":"lit"}` | Gorelka yondi. Gazning yonishi ham kimyoviy hodisa: metan va kislorod CO₂ va suvga aylanadi. |
| 3 | `tongs` · Suvli probirkani oling | Qisqich bilan suvli probirkani (H₂O) ushlang. | `{"type":"hold","kind":"testTube","with":"tongs"}` | Probirka qisqichda. |
| 4 | `boil` · Suvni qaynating | Probirka tagini alanga uchidan sal yuqorida ushlab, suvni qaynaguncha isiting. | `{"type":"heat","kind":"testTube","toC":100}` | Suv qaynadi, bug‘ chiqdi va probirkaning sovuq yuqori qismida tomchilarga aylandi. Modda o‘sha — suv: bu fizik hodisa. |
| 5 | `off` · Gorelkani o‘chiring | Probirkani alangadan oling va gaz ventilini yoping. | `{"type":"burner","state":"off"}` | Gorelka o‘chdi. Issiq probirkani qisqich bilan taglikka qaytaring. |
| 6 | `chemical` · Kimyoviy hodisani kuzating | Tomizgichni NaOH bilan to‘ldiring va CuSO₄ probirkasiga 5–10 tomchi tomizing. | `{"type":"reaction","reaction":"cuso4-naoh-precipitation"}` | Havorang iviqsimon cho‘kma tushdi — bu yangi modda Cu(OH)₂. Yangi modda hosil bo‘ldi: bu kimyoviy hodisa. |
| 7 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Zo‘r! Siz fizik va kimyoviy hodisalarni farqlay olasiz. |

## Nazariya
- **Fizik hodisa** — moddaning shakli, o‘lchami yoki agregat holati o‘zgaradi, lekin tarkibi o‘zgarmaydi: muzning erishi, suvning qaynashi, bug‘ning kondensatsiyasi, shakarning erishi.
- **Kimyoviy hodisa (kimyoviy reaksiya)** — bir moddadan yangi xossali boshqa moddalar hosil bo‘ladi: yonish, zanglash, sutning achishi, cho‘kma tushishi.
- **Bu tajribada:** qaynagan suv bug‘ga aylanadi va sovuq devorda yana suvga aylanadi — u o‘sha suv (H₂O). CuSO₄ ga NaOH qo‘shilganda esa yangi modda — havorang Cu(OH)₂ cho‘kmasi hosil bo‘ladi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.

## Tenglamalar
- H₂O(s) → H₂O(l) → H₂O(g)
- CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄

## Test
1. Qaysi biri kimyoviy hodisa? — **Temirning zanglashi**
2. Suv qaynaganda qanday modda hosil bo‘ladi? — **Suv bug‘i (o‘sha H₂O)**
3. CuSO₄ + NaOH tajribasida kimyoviy reaksiya belgisi qaysi? — **Cho‘kma tushishi**
4. Reaksiya tenglamasini tanlang. — **CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
