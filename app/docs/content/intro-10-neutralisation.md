# Laboratoriya ishi 10 — Neytrallanish reaksiyasi

> ru: Реакция нейтрализации · en: The neutralisation reaction
> id: `neutralisation-basic` · tartib: 10 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-10-neutralisation.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Ishqor eritmasiga kislotani tomchilab qo‘shasiz va universal indikator rangi bo‘yicha neytrallanish nuqtasini topasiz.

- Neytrallanish reaksiyasini taʼriflash
- Neytrallanish nuqtasini indikator bilan aniqlash
- Reaksiya tenglamasini yozish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube | `testTube` | NaOH 1 ml 0,1 M | NaOH 0,1 M |
| bottleUi | `reagentBottle` | HIn 50 ml 0,01 M | — |
| dropperUi | `dropper` | — | — |
| bottleHcl | `reagentBottle` | HCl 50 ml 0,1 M | HCl 0,1 M |
| dropperHcl | `dropper` | — | — |

Reagentlar javoni: NaOH, HCl, HIn

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `indicator` · Indikator qo‘shing | Universal indikatordan NaOH probirkasiga 2 tomchi tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":2,"target":"tube"}` | Eritma binafsha — pH ≈13, kuchli ishqoriy muhit. |
| 3 | `start` · Kislota qo‘shishni boshlang | HCl tomizgichini to‘ldiring va probirkaga 10 tomchi xlorid kislota qo‘shing. | `{"type":"add","substance":"hcl","to":"testTube","minDrops":10,"target":"tube"}` | Rang hali binafsha: kislota ishqorning yarmini neytrallandi, lekin ishqor hali ortiqcha. |
| 4 | `neutral` · Neytrallanish nuqtasini toping | Kislotani bittadan tomchilab, rang yashil bo‘lguncha qo‘shing (jami ≈20 tomchi). | `{"type":"add","substance":"hcl","to":"testTube","minDrops":20,"target":"tube"}` | Eritma yashil — pH = 7. Ishqor to‘liq neytrallandi: probirkada osh tuzi eritmasi (NaCl) va suv. |
| 5 | `excess` · Ortiqcha kislota | Yana 1 tomchi HCl qo‘shing va rang qanday o‘zgarishini kuzating. | `{"type":"add","substance":"hcl","to":"testTube","minDrops":21,"target":"tube"}` | Bitta ortiqcha tomchidan eritma to‘q sariq rangga kirdi — endi muhit kislotali (pH ≈2,6). Neytrallanish nuqtasi juda aniq. |
| 6 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Ajoyib! Siz neytrallanish reaksiyasini o‘tkazdingiz va uning nuqtasini aniq topdingiz. |

## Nazariya
- **Neytrallanish** — kislota va ishqor o‘zaro taʼsirlashib tuz va suv hosil qiladigan reaksiya: HCl + NaOH → NaCl + H₂O. Mohiyati: H⁺ + OH⁻ → H₂O. Natijada kislota ham, ishqor ham o‘z xossalarini yo‘qotadi.
- **Miqdorlar.** Reaksiya 1 : 1 nisbatda boradi. 1 ml 0,1 mol/l NaOH da 0,0001 mol ishqor bor — uni 1 ml (20 tomchi) 0,1 mol/l HCl to‘liq neytrallaydi. Oxirgi tomchilarda rang keskin o‘zgaradi, shuning uchun ularni bittadan qo‘shing.
- **Hayotda.** Oshqozon kislotaligi oshganda ishqoriy dori ichiladi; nordon tuproqqa ohak solinadi; ari chaqqanda (kislota) sovunli suv bilan yuviladi — bularning hammasi neytrallanish.

## Tenglamalar
- HCl + NaOH → NaCl + H₂O
- H⁺ + OH⁻ → H₂O

## Test
1. Neytrallanishda nima hosil bo‘ladi? — **Tuz va suv**
2. Neytrallanish nuqtasida universal indikator rangi qanday? — **Yashil**
3. 1 ml 0,1 mol/l NaOH uchun 0,1 mol/l HCl dan qancha kerak? — **1 ml**
4. Neytrallanishning ionli mohiyati qaysi? — **H⁺ + OH⁻ → H₂O**
5. Ari chaqqan joy (kislota) nima bilan yuviladi? — **Sovunli suv bilan**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
