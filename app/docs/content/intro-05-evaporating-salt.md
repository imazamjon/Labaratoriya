# Laboratoriya ishi 5 — Bug‘latish orqali tuzni ajratib olish

> ru: Выделение соли выпариванием · en: Recovering salt by evaporation
> id: `evaporating-salt` · tartib: 5 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-05-evaporating-salt.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Osh tuzi eritmasini qizdirib suvni bug‘latasiz va kristallar paydo bo‘lishini kuzatasiz.

- Bug‘latish usulini tushuntirish
- Gaz gorelka bilan xavfsiz ishlash
- Isitishni o‘z vaqtida to‘xtatish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| tripod | `tripod` | — | — |
| burner | `bunsenBurner` | — | — |
| igniter | `igniter` | — | — |
| beaker | `beaker` | NaCl 10 ml 1 M | NaCl 1 M |
| tongs | `tongs` | — | — |

Reagentlar javoni: —

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `place` · Stakanni uchoyoqqa qo‘ying | Tuz eritmasi solingan stakanni uchoyoqdagi sim to‘r ustiga qo‘ying. | `{"type":"place","kind":"beaker","on":"tripod","anchor":"top"}` | Stakan alanga ustida, markazda turibdi. |
| 3 | `light` · Gorelkani yoqing | Gaz ventilini oching va o‘t oldirgich bilan gorelkani darhol yoqing. | `{"type":"burner","state":"lit"}` | Gorelka yondi. |
| 4 | `blue` · Alangani ko‘k qiling | Havo teshigini oching — alanga ko‘k va eng issiq bo‘lsin. | `{"type":"burner","state":"blueFlame"}` | Ko‘k alanga to‘liq yonish alangasi — u tez va qurumsiz isitadi. |
| 5 | `evaporate` · Suvni bug‘lating | Eritmani qaynatib, suvni bug‘lating. Tubida kristallar paydo bo‘lishini kuzating. | `{"type":"saltPhase","phase":"crystals"}` | Suv deyarli bug‘landi, eritma to‘yindi va tubida oq tuz kristallari paydo bo‘ldi. Endi darhol isitishni to‘xtating! |
| 6 | `off` · Gorelkani o‘chiring | Gaz ventilini yoping. | `{"type":"burner","state":"off"}` | Gorelka o‘chdi. Qolgan oz suv issiq shishadan bug‘lanadi, tuz kristallari qoladi. |
| 7 | `tongs` · Stakanni qisqich bilan oling | Issiq stakanni qisqich bilan uchoyoqdan olib, stolga qo‘ying. | `{"type":"hold","kind":"beaker","with":"tongs"}` | Stakan stolda soviydi. Tubida oq osh tuzi qoldi — suv bug‘ bo‘lib ketdi. |
| 8 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Ajoyib! Siz bug‘latish orqali eritmadan tuz ajratib oldingiz. |

## Nazariya
- **Bug‘latish** — eritmadagi erituvchini (suvni) qizdirib bug‘ga aylantirish. Erigan qattiq modda (tuz) bug‘lanmaydi va idishda qoladi. Shu yo‘l bilan dengiz va ko‘l suvidan osh tuzi olinadi.
- **To‘yingan eritma.** 20 °C da 100 g suvda ≈36 g NaCl eriydi. Suv kamayganda eritma to‘yinadi va ortiqcha tuz kristall holida ajraladi. Kristallar paydo bo‘lishi bilan isitishni to‘xtating — qolgan suv idish issiqligidan bug‘lanadi.
- **Nega quruq holgacha qizdirilmaydi?** Suv tugaganda tuz kristallari “chirsillab” sachraydi, shisha esa ortiqcha qizib darz ketishi mumkin. Shuning uchun tubida ozgina eritma qolganda gorelka o‘chiriladi.

## Test
1. Tuzli suv qizdirilganda nima bug‘lanadi? — **Suv**
2. Qachon isitishni to‘xtatish kerak? — **Kristallar paydo bo‘lishi bilan**
3. Bug‘latish qaysi aralashmani ajratadi? — **Tuz eritmasi**
4. Issiq stakan qanday olinadi? — **Qisqich bilan**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
