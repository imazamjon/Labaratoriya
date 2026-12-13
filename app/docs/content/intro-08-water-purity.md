# Laboratoriya ishi 8 — Suvning tozaligini tekshirish

> ru: Проверка чистоты воды · en: Testing the purity of water
> id: `water-purity` · tartib: 8 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-08-water-purity.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Distillangan va vodoprovod suvini indikator va kumush nitrat bilan sinab, ulardagi erigan tuzlarni aniqlaysiz.

- Toza suv va tabiiy suv farqini tushuntirish
- Xlorid ionlariga sifat reaksiyasini o‘tkazish
- Nazorat namunasi bilan solishtirish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube1 | `testTube` | — | №1 |
| tube2 | `testTube` | — | №2 |
| bottle1 | `reagentBottle` | H₂O 60 ml | №1 H₂O |
| bottle2 | `reagentBottle` | NaCl 60 ml 0,005 M | №2 H₂O |
| bottleUi | `reagentBottle` | HIn 50 ml 0,01 M | — |
| dropperUi | `dropper` | — | — |
| bottleAg | `reagentBottle` | AgNO₃ 50 ml 0,05 M | AgNO₃ 0,05 M |
| dropperAg | `dropper` | — | — |

Reagentlar javoni: H₂O, HIn, AgNO₃

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect` · Namunalarni ko‘zdan kechiring | Shishalar ustida kursorni ushlab turing: №1 — distillangan suv, №2 — vodoprovod suvi. | `{"type":"inspect","kinds":["reagentBottle"]}` | Ikkala namuna rangsiz va tiniq. №2 da oz miqdorda erigan tuz (NaCl) bor — uni ko‘z bilan ko‘rib bo‘lmaydi. |
| 3 | `pour1` · №1 namunani quying | №1 shishadan №1 probirkaga taxminan 2 ml suv quying. | `{"type":"add","substance":"water","to":"testTube","minMl":2,"target":"tube1"}` | №1 probirkada distillangan suv. |
| 4 | `pour2` · №2 namunani quying | №2 shishadan №2 probirkaga taxminan 2 ml suv quying. | `{"type":"add","substance":"nacl","to":"testTube","minMl":2,"target":"tube2"}` | №2 probirkada vodoprovod suvi. |
| 5 | `indicator` · Muhitni tekshiring | Universal indikatordan ikkala probirkaga 2 tomchidan tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":2,"target":"tube2"}` | Ikkalasi ham yashil — pH ≈7, muhit neytral. Indikator osh tuzini sezmaydi: kerakli tekshiruv boshqa. |
| 6 | `silver1` · Nazorat: №1 ga AgNO₃ | Kumush nitrat tomizgichi bilan №1 probirkaga 2–3 tomchi tomizing. | `{"type":"add","substance":"agno3","to":"testTube","minDrops":2,"target":"tube1"}` | Distillangan suv tiniq qoldi — unda xlorid ionlari yo‘q. |
| 7 | `silver2` · №2 ga AgNO₃ | Endi №2 probirkaga 2–3 tomchi kumush nitrat tomizing va №1 bilan solishtiring. | `{"type":"reaction","reaction":"agno3-nacl-precipitation"}` | №2 probirkada oq loyqa paydo bo‘ldi — AgCl. Vodoprovod suvida xloridlar bor, u toza modda emas. |
| 8 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Yaxshi! Siz suvda erigan xloridlarni aniqlashni o‘rgandingiz. |

## Nazariya
- **Tabiiy suv** — aralashma: unda erigan tuzlar (xloridlar, sulfatlar, kalsiy va magniy tuzlari) va gazlar bor. **Distillangan suv** bug‘latib, so‘ng kondensatsiyalab olinadi — unda tuzlar deyarli yo‘q, u toza modda.
- **Indikator** suvning muhitini ko‘rsatadi: toza suv neytral (pH = 7), universal indikator yashil. Lekin neytral tuzlar (NaCl) pH ni o‘zgartirmaydi, shuning uchun indikator ularni sezmaydi.
- **Xlorid ionlariga sifat reaksiyasi:** kumush nitrat Cl⁻ ionlari bilan oq cho‘kma beradi: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Juda oz miqdorda ham suv oqarib loyqalanadi. Distillangan suv — **nazorat namunasi**: unda loyqa bo‘lmasligi kerak.

## Tenglamalar
- AgNO₃ + NaCl → AgCl↓ + NaNO₃
- Ag⁺ + Cl⁻ → AgCl↓

## Test
1. Qaysi suv toza modda hisoblanadi? — **Distillangan suv**
2. Xlorid ionlarini qaysi reaktiv aniqlaydi? — **Kumush nitrat**
3. Nega universal indikator ikkala namunada bir xil rang berdi? — **NaCl neytral tuz — pH ni o‘zgartirmaydi**
4. Reaksiya tenglamasini tanlang. — **AgNO₃ + NaCl → AgCl↓ + NaNO₃**
5. №1 probirka (distillangan suv) nima uchun kerak edi? — **Nazorat namunasi sifatida solishtirish uchun**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
