# Laboratoriya ishi 9 — Indikatorlar yordamida kislota va ishqorlarni aniqlash

> ru: Определение кислот и щелочей с помощью индикаторов · en: Telling acids and alkalis apart with indicators
> id: `indicators-basic` · tartib: 9 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-09-indicators-basic.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Universal indikator va qizil karam sharbati bilan kislota, suv va ishqorning rangini solishtirasiz va pH shkalasi bilan tanishasiz.

- Indikator nima ekanini tushuntirish
- pH shkalasidan foydalanish
- Tabiiy indikator bilan ishlash

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| rack | `testTubeRack` | — | — |
| tube1 | `testTube` | HCl 2 ml 0,1 M | HCl |
| tube2 | `testTube` | H₂O 2 ml | H₂O |
| tube3 | `testTube` | NaOH 2 ml 0,1 M | NaOH |
| tube4 | `testTube` | HCl 2 ml 0,1 M | HCl |
| tube5 | `testTube` | H₂O 2 ml | H₂O |
| tube6 | `testTube` | NaOH 2 ml 0,1 M | NaOH |
| bottleUi | `reagentBottle` | HIn 50 ml 0,01 M | — |
| dropperUi | `dropper` | — | — |
| bottleCabbage | `reagentBottle` | C₁₅H₁₁O₆⁺ 50 ml 0,002 M | — |
| dropperCabbage | `dropper` | — | — |

Reagentlar javoni: HIn, C₁₅H₁₁O₆⁺

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `ui-acid` · Universal indikator kislotada | Universal indikatordan 1-probirkaga (HCl) 2 tomchi tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":2,"target":"tube1"}` | Eritma qizil — pH ≈1, muhit kuchli kislotali. |
| 3 | `ui-water` · Universal indikator suvda | 2-probirkaga (suv) 2 tomchi universal indikator tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":2,"target":"tube2"}` | Eritma yashil — pH = 7, muhit neytral. |
| 4 | `ui-base` · Universal indikator ishqorda | 3-probirkaga (NaOH) 2 tomchi universal indikator tomizing. | `{"type":"add","substance":"universal-indicator","to":"testTube","minDrops":2,"target":"tube3"}` | Eritma binafsha — pH ≈13, muhit kuchli ishqoriy. |
| 5 | `cabbage-acid` · Karam sharbati kislotada | Karam sharbati tomizgichi bilan 4-probirkaga (HCl) 3 tomchi tomizing. | `{"type":"add","substance":"red-cabbage","to":"testTube","minDrops":3,"target":"tube4"}` | Binafsha sharbat kislotada qizil rangga kirdi. |
| 6 | `cabbage-base` · Karam sharbati ishqorda | 6-probirkaga (NaOH) 3 tomchi karam sharbati tomizing. Xohlasangiz, 5-probirkaga (suv) ham tomizib solishtiring. | `{"type":"add","substance":"red-cabbage","to":"testTube","minDrops":3,"target":"tube6"}` | Ishqorda sharbat sariq-yashil rangga kirdi, suvda esa binafsha qoldi. Tabiiy indikator ham kislota va ishqorni farqlaydi. |
| 7 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Barakalla! Endi siz kislota va ishqorni indikator yordamida aniqlay olasiz. |

## Nazariya
- **Kislotalar** (xlorid kislota, limon sharbati, sirka) nordon, **ishqorlar** (natriy gidroksid, sovun eritmasi) sovunsimon. Lekin laboratoriyada moddalarni hech qachon tatib ko‘rmaymiz — buning uchun **indikatorlar** bor: ular muhitga qarab rangini o‘zgartiradi.
- **pH shkalasi** 0 dan 14 gacha: pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — ishqoriy. **Universal indikator** butun shkala bo‘yicha rang beradi: qizil (kuchli kislota) → sariq → yashil (neytral) → ko‘k → binafsha (kuchli ishqor).
- **Tabiiy indikatorlar.** Qizil karam, lavlagi, qora smorodina tarkibidagi **antotsianlar** ham indikator: qizil karam sharbati kislotada qizil, neytral muhitda binafsha, kuchsiz ishqorda ko‘k-yashil, kuchli ishqorda sariq bo‘ladi.

## Tenglamalar
- HCl → H⁺ + Cl⁻
- NaOH → Na⁺ + OH⁻

## Test
1. pH = 7 qanday muhit? — **Neytral**
2. Universal indikator NaOH eritmasida qanday rangda? — **Binafsha**
3. Qizil karam sharbati kislotada qanday rangga kiradi? — **Qizil**
4. Nega laboratoriyada kislotani tatib ko‘rib aniqlab bo‘lmaydi? — **U zaharli va o‘yuvchi bo‘lishi mumkin**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
