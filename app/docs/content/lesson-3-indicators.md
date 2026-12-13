# Dars 3 — Kislota va ishqorlarni indikatorlar bilan aniqlash

> ru: Определение кислот и щелочей индикаторами · en: Identifying acids and alkalis with indicators
> id: `indicators` · tartib: 3 · davomiyligi: 20 daqiqa · daraja: o‘rta (`intermediate`)
> Maʼlumotlar manbai (engine shu faylni o‘qiydi): `src/content/chemistry/lessons/indicators.ts`. Bu hujjat undan yaratilgan va u bilan bir xil; ru/en matnlar TS faylda.

## 1. Maqsad
Lakmus va fenolftalein yordamida kislota, ishqor va suvni farqlaysiz, so‘ng ishqorni kislota bilan tomchilab neytrallaysiz.

O‘quvchi 6 ta probirkadagi rangsiz eritmalarni (HCl, NaOH, suv) lakmus va fenolftalein bilan farqlaydi, so‘ng NaOH + fenolftalein probirkasiga HCl ni tomchilab qo‘shib, pushti rang yo‘qolguncha neytrallaydi.

## 2. Taʼlimiy natijalar
Dars oxirida o‘quvchi:
- Indikator nima ekanini tushuntirish
- Lakmus va fenolftalein ranglarini turli muhitda bilish
- Neytrallanish reaksiyasini o‘tkazish va tenglamasini yozish
- Tomizgich bilan tomchilab ishlash

## 3. Jihozlar
| EquipmentKind | Nomi | Soni | Vazifasi | O‘lchami (w×h) |
|---|---|---|---|---|
| `labCoat` | laboratoriya xalati | 1 | SHHV — kiyim va terini himoya qiladi | 120×140 |
| `goggles` | himoya ko‘zoynagi | 1 | SHHV — ko‘zni himoya qiladi | 120×60 |
| `gloves` | qo‘lqop (nitril) | 1 | SHHV — qo‘lni kimyoviy moddalardan himoya qiladi (issiqdan emas!) | 110×90 |
| `testTubeRack` | probirka tagligi (6 uya) | 1 | probirkalarni tik saqlaydi | 260×150 |
| `testTube` | probirka (25 ml) | 6 | oz miqdordagi moddalar bilan tajriba | 44×230 |
| `reagentBottle` | reagent shishasi (100 ml) | 3 | reaktiv manbai (tomizgich shu yerdan to‘ldiriladi) | 80×150 |
| `dropper` | tomizgich (pipetka, 2 ml) | 3 | tomchilab qo‘shish, 1 tomchi = 0,05 ml | 30×160 |

## 4. Reagentlar
Oldindan to‘ldirilgan idishlar (`BenchItem.contents`):

| Idish (id) | Modda | Formula | Hajm | Konsentratsiya | Holati |
|---|---|---|---|---|---|
| tube1 | Xlorid kislota | HCl | 2 ml | 0,1 mol/l | suvli eritma |
| tube2 | Natriy gidroksid | NaOH | 2 ml | 0,1 mol/l | suvli eritma |
| tube3 | Suv | H₂O | 2 ml | — | suyuq |
| tube4 | Xlorid kislota | HCl | 2 ml | 0,1 mol/l | suvli eritma |
| tube5 | Natriy gidroksid | NaOH | 2 ml | 0,1 mol/l | suvli eritma |
| tube6 | Suv | H₂O | 2 ml | — | suyuq |
| bottleLitmus | Lakmus | HLit | 50 ml | 0,01 mol/l | suvli eritma |
| bottlePhph | Fenolftalein | C₂₀H₁₄O₄ | 50 ml | 0,03 mol/l | suvli eritma |
| bottleHcl | Xlorid kislota | HCl | 50 ml | 0,1 mol/l | suvli eritma |

Reagentlar javoni (`reagents`): Xlorid kislota (HCl), Natriy gidroksid (NaOH), Suv (H₂O), Lakmus (HLit), Fenolftalein (C₂₀H₁₄O₄), Universal indikator (HIn).

## 5. Stol joylashuvi (`bench`)
Sahna 1600×900, stol sathi y = 760. Stolda turgan buyum: y = 760 − h. Buyumlar x = 0–1100 oralig‘ida, bir-birini qoplamaydi (istisno: gorelka uchoyoq ostida — ataylab). Biriktirilgan buyumlarning x/y taxminiy, engine ularni ota-buyum anchori bo‘yicha qayta hisoblaydi. x, y — buyumning chap yuqori burchagi.

| id | kind | x | y | w×h | Biriktirilgan (attachedTo) | Tarkibi | Yorliq |
|---|---|---|---|---|---|---|---|
| coat | `labCoat` | 20 | 620 | 120×140 | stolda | — | — |
| goggles | `goggles` | 150 | 700 | 120×60 | stolda | — | — |
| gloves | `gloves` | 280 | 670 | 110×90 | stolda | — | — |
| rack | `testTubeRack` | 410 | 610 | 260×150 | stolda | — | — |
| tube1 | `testTube` | 418 | 505 | 44×230 | rack · `slot1` | HCl: 2 ml, 0,1 mol/l | HCl |
| tube2 | `testTube` | 458 | 505 | 44×230 | rack · `slot2` | NaOH: 2 ml, 0,1 mol/l | NaOH |
| tube3 | `testTube` | 498 | 505 | 44×230 | rack · `slot3` | H₂O: 2 ml | H₂O |
| tube4 | `testTube` | 538 | 505 | 44×230 | rack · `slot4` | HCl: 2 ml, 0,1 mol/l | HCl |
| tube5 | `testTube` | 578 | 505 | 44×230 | rack · `slot5` | NaOH: 2 ml, 0,1 mol/l | NaOH |
| tube6 | `testTube` | 618 | 505 | 44×230 | rack · `slot6` | H₂O: 2 ml | H₂O |
| bottleLitmus | `reagentBottle` | 690 | 610 | 80×150 | stolda | HLit: 50 ml, 0,01 mol/l | — |
| dropperLitmus | `dropper` | 780 | 600 | 30×160 | stolda | — | — |
| bottlePhph | `reagentBottle` | 825 | 610 | 80×150 | stolda | C₂₀H₁₄O₄: 50 ml, 0,03 mol/l | — |
| dropperPhph | `dropper` | 915 | 600 | 30×160 | stolda | — | — |
| bottleHcl | `reagentBottle` | 960 | 610 | 80×150 | stolda | HCl: 50 ml, 0,1 mol/l | HCl 0,1 M |
| dropperHcl | `dropper` | 1050 | 600 | 30×160 | stolda | — | — |

## 6. Qadamlar
Har bir qadamning `goal` maydoni engine tomonidan har tikda tekshiriladi (faqat `StepGoal` turlari).

| # | id · sarlavha | Ko‘rsatma | Goal (mashina tekshiruvi) | Xavfsizlik | Maslahat | Kuzatuv (bajarilganda) |
|---|---|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying. | `{"type":"wear","items":["labCoat","goggles","gloves"]}`<br>kiyilgan: labCoat, goggles, gloves | ⚠ Albatta ko‘zoynak taqing: ishqor ko‘zga tushsa, ko‘rishga jiddiy zarar yetkazadi.<br>⚠ Hech qachon reaktivlarni tatib yoki yaqindan hidlab ko‘rmang. | Uchala buyumni yon paneldagi SHHV joyiga sudrab olib boring. | Siz himoyalandingiz. Kislota va ishqor eritmalari suyultirilgan bo‘lsa ham, ko‘z va teri uchun xavfli. |
| 2 | `inspect` · Eritmalarni ko‘zdan kechiring | Probirkalar va reagent shishalari ustida kursorni ushlab, ularning tarkibini o‘qing. Hamma eritmalar rangsiz ekaniga eʼtibor bering. | `{"type":"inspect","kinds":["testTube","reagentBottle"]}`<br>kursor bilan ko‘rilgan: testTube, reagentBottle | ⚠ Albatta har bir idish yorlig‘ini o‘qing — yorliqsiz idishdagi moddani ishlatmang. | Probirkalar taglikda: 1–3 lakmus uchun, 4–5 fenolftalein uchun, 6-probirka erkin tajriba uchun. | 1- va 4-probirkada HCl, 2- va 5-probirkada NaOH, 3- va 6-probirkada suv. Hammasi rangsiz — ularni faqat indikator yordamida farqlash mumkin. |
| 3 | `litmus-acid` · Lakmus kislotada | Lakmus tomizgichi bilan lakmus eritmasidan oling va 1-probirkaga (HCl) 2–3 tomchi tomizing. | `{"type":"add","substance":"litmus","to":"testTube","minDrops":2,"target":"tube1"}`<br>HLit → tube1, ≥2 tomchi (jami qo‘shilgan) | ⚠ Tomizgich uchini probirka devoriga va eritmaga tekkizmang — reaktiv ifloslanadi.<br>⚠ Albatta har bir reaktiv uchun alohida tomizgich ishlating. | Tomizgichni lakmus shishasi og‘ziga olib borib bosib turing — u to‘ladi. So‘ng 1-probirka og‘zida bosing — har bosishda 1 tomchi tushadi. | Lakmus qizil rangga kirdi — muhit kislotali (pH ≈1). Kislotaning H⁺ ionlari lakmusni qizil shaklga o‘tkazadi. |
| 4 | `litmus-base` · Lakmus ishqorda | Lakmusdan 2-probirkaga (NaOH) 2–3 tomchi tomizing. | `{"type":"add","substance":"litmus","to":"testTube","minDrops":2,"target":"tube2"}`<br>HLit → tube2, ≥2 tomchi (jami qo‘shilgan) | ⚠ NaOH o‘yuvchi: teriga tegsa, darhol ko‘p suv bilan yuving. | Lakmus tomizgichida eritma qolgan bo‘lsa, uni qayta to‘ldirish shart emas. | Lakmus ko‘k rangga kirdi — muhit ishqoriy (pH ≈13). OH⁻ ionlari lakmusni ko‘k shaklga o‘tkazadi. |
| 5 | `litmus-water` · Lakmus suvda | Lakmusdan 3-probirkaga (suv) 2–3 tomchi tomizing. | `{"type":"add","substance":"litmus","to":"testTube","minDrops":2,"target":"tube3"}`<br>HLit → tube3, ≥2 tomchi (jami qo‘shilgan) | ⚠ Probirkani yon tomondan, ko‘z darajasida kuzating — og‘ziga yuqoridan qaramang. | Rangni boshqa probirkalar bilan solishtiring. | Lakmus binafsha rangda qoldi — muhit neytral (pH = 7). Demak, suv kislota ham, ishqor ham emas. |
| 6 | `phph-acid` · Fenolftalein kislotada | Fenolftalein tomizgichi bilan 4-probirkaga (HCl) 2–3 tomchi fenolftalein tomizing. | `{"type":"add","substance":"phenolphthalein","to":"testTube","minDrops":2,"target":"tube4"}`<br>C₂₀H₁₄O₄ → tube4, ≥2 tomchi (jami qo‘shilgan) | ⚠ Fenolftalein spirtli eritma — uni alangadan uzoqda saqlang va yutmang. | Lakmus tomizgichini emas, fenolftalein tomizgichini oling. | Fenolftalein rangsiz qoldi — kislotali muhitda u rangini o‘zgartirmaydi. |
| 7 | `phph-base` · Fenolftalein ishqorda | 5-probirkaga (NaOH) 2–3 tomchi fenolftalein tomizing. | `{"type":"add","substance":"phenolphthalein","to":"testTube","minDrops":2,"target":"tube5"}`<br>C₂₀H₁₄O₄ → tube5, ≥2 tomchi (jami qo‘shilgan) | ⚠ Hech qachon probirka og‘zini barmoq bilan berkitib chayqatmang. | Fenolftalein tomizgichida eritma qolgan bo‘lsa, qayta to‘ldirmang. | Eritma pushti-malina rangga kirdi — muhit ishqoriy. Fenolftalein ishqorni aniqlashning eng qulay indikatori. |
| 8 | `neutralise` · Ishqorni neytrallang | HCl tomizgichi bilan 5-probirkaga xlorid kislotani tomchilab qo‘shing, pushti rang yo‘qolguncha (≈40 tomchi). | `{"type":"add","substance":"hcl","to":"testTube","minDrops":40,"target":"tube5"}`<br>HCl → tube5, ≥40 tomchi (jami qo‘shilgan) | ⚠ Oxirida kislotani bittadan tomchilang va har tomchidan keyin rangni kuzating.<br>⚠ Hech qachon kislota va ishqorni tez quymang — sachrashi mumkin. | Tomizgichga 2 ml (40 tomchi) sig‘adi. Probirka og‘zida bosib tursangiz, tomchilar ketma-ket tushadi. | Pushti rang yo‘qoldi — ishqor to‘liq neytrallandi: HCl + NaOH → NaCl + H₂O. Probirkada endi osh tuzining suvdagi eritmasi, pH ≈7. |
| 9 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}`<br>test topshirildi | ⚠ Albatta ishlatilgan eritmalarni chiqindi idishiga to‘king, lavaboga emas. | Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing. | Zo‘r! Endi siz kislota va ishqorni indikator yordamida aniqlay olasiz va neytrallanish nima ekanini bilasiz. |

## 7. Nazariya
**Kislota va ishqor.** Kislotalar suvda H⁺ ionlarini, ishqorlar (suvda eriydigan asoslar) esa OH⁻ ionlarini hosil qiladi: HCl → H⁺ + Cl⁻, NaOH → Na⁺ + OH⁻. Ikkalasining suyultirilgan eritmasi ham rangsiz va suvga o‘xshaydi — ularni ko‘z bilan farqlab bo‘lmaydi.

**pH shkalasi** muhitni 0 dan 14 gacha ko‘rsatadi: pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — ishqoriy. 0,1 mol/l HCl eritmasining pH i ≈1, 0,1 mol/l NaOH niki ≈13, toza suvniki 7.

**Indikatorlar** — muhitga qarab rangini o‘zgartiradigan moddalar. **Lakmus** kislotada qizil, neytral muhitda binafsha, ishqorda ko‘k. **Fenolftalein** kislotali va neytral muhitda rangsiz, ishqoriy muhitda (pH > 8,2) pushti-malina rangga kiradi.

**Neytrallanish** — kislota va ishqor o‘zaro taʼsirlashib tuz va suv hosil qilishi: HCl + NaOH → NaCl + H₂O. Asl mohiyati: H⁺ + OH⁻ → H₂O. Teng konsentratsiyali eritmalarning teng hajmlari bir-birini to‘liq neytrallaydi: 2 ml 0,1 mol/l NaOH ga 2 ml (40 tomchi) 0,1 mol/l HCl kerak.

**Nega oxirgi tomchi muhim?** Neytrallanish nuqtasi yaqinida pH keskin o‘zgaradi: bitta tomchi oxirgi ishqorni neytrallaydi va fenolftalein rangsizlanadi. Shuning uchun oxirida kislotani bittadan tomchilab qo‘shing va har tomchidan keyin rangni kuzating.

## 8. Tenglamalar
- `HCl → H⁺ + Cl⁻`
- `NaOH → Na⁺ + OH⁻`
- `HCl + NaOH → NaCl + H₂O`
- `H⁺ + OH⁻ → H₂O`

## 9. Test (5 savol)
1. **Fenolftalein ishqoriy eritmada qanday rangga kiradi?** (`q1`)
   - a) Rangsiz
   - b) Pushti-malina ✔
   - c) Ko‘k
   - d) Sariq
   - *Izoh:* Fenolftalein pH > 8,2 bo‘lganda pushti-malina rangga kiradi; kislotali va neytral muhitda rangsiz.
2. **Lakmus kislotada qanday rangda bo‘ladi?** (`q2`)
   - a) Qizil ✔
   - b) Ko‘k
   - c) Binafsha
   - d) Yashil
   - *Izoh:* Lakmus kislotada qizil, neytral muhitda binafsha, ishqorda ko‘k bo‘ladi.
3. **Neytrallanish reaksiyasining to‘g‘ri tenglamasini tanlang.** (`q3`)
   - a) HCl + NaOH → NaCl + H₂O ✔
   - b) HCl + NaOH → NaClO + H₂
   - c) 2HCl + NaOH → NaCl₂ + H₂O
   - d) HCl + H₂O → NaOH + Cl₂
   - *Izoh:* Kislota va ishqordan tuz (NaCl) va suv hosil bo‘ladi; tenglamada har bir element atomlari soni teng.
4. **Fenolftalein qo‘shilgan eritma rangsiz qoldi. Qaysi xulosa to‘g‘ri?** (`q4`)
   - a) Eritma albatta kislota
   - b) Eritma kislotali yoki neytral (pH < 8,2) ✔
   - c) Eritma albatta ishqor
   - d) Eritmada hech qanday modda yo‘q
   - *Izoh:* Fenolftalein faqat pH > 8,2 da rangli. Kislotani suvdan farqlash uchun lakmus yoki universal indikator kerak.
5. **2 ml 0,1 mol/l NaOH ni to‘liq neytrallash uchun 0,1 mol/l HCl dan qancha kerak?** (`q5`)
   - a) 1 ml
   - b) 2 ml ✔
   - c) 4 ml
   - d) 20 ml
   - *Izoh:* Reaksiya 1 : 1 nisbatda boradi: n(NaOH) = 0,002 l × 0,1 mol/l = 0,0002 mol. Shuncha HCl kerak — bu 2 ml (40 tomchi).

## 10. O‘qituvchi uchun eslatmalar
- Probirkalar: 1, 4 — HCl 0,1 mol/l; 2, 5 — NaOH 0,1 mol/l; 3, 6 — suv. Har birida 2 ml. 6-probirka — erkin tajriba (javondagi universal indikator bilan).
- 1 tomchi = 0,05 ml; tomizgich sig‘imi 2 ml = 40 tomchi. 2 ml 0,1 mol/l NaOH (0,2 mmol) uchun aynan 40 tomchi 0,1 mol/l HCl kerak — tenglik nuqtasi 40-tomchida.
- Ranglar (engine `indicatorColors`): lakmus — pH ≤ 4,5 qizil, ≤ 8,3 binafsha, aks holda ko‘k; fenolftalein — pH ≤ 8,2 rangsiz, ≤ 10 pushti, aks holda malina rang.
- Indikator intensiv bo‘yoq: 1–3 tomchida ham rang to‘liq ko‘rinadi.
- Haqiqatda juda kuchli ishqorda (pH > 13) fenolftalein asta-sekin rangsizlanadi; maktab darajasida va simulyatsiyada bu hisobga olinmaydi.
- Har bir reaktiv uchun alohida tomizgich (lakmus, fenolftalein, HCl) — ifloslanishning oldini olish.
- Neytrallanishda ajralgan issiqlik (0,2 mmol × 57,3 kJ/mol ≈ 11 J) 4 ml eritmani 1 °C dan kamroq isitadi — sezilmaydi.

## 11. Ko‘p uchraydigan xatolar
- Bitta tomizgichni barcha reaktivlar uchun ishlatish (reaktivlar ifloslanadi).
- HCl ni tez qo‘shib, tenglik nuqtasidan o‘tib ketish. Ortiqcha kislotada ham fenolftalein rangsiz — ortiqchani bilish uchun lakmus kerak.
- “Fenolftalein rangsiz — demak kislota” degan xato xulosa (neytral muhitda ham rangsiz).
- Tomizgich uchini eritmaga botirish yoki probirka devoriga tekkizish.
- Probirkaga yuqoridan qarash, og‘zini barmoq bilan berkitib chayqatish.

## 12. Dasturchi uchun tekshiruv ro‘yxati
- `add` qadamlarida `target` ishlatiladi (tube1…tube5): faqat shu probirkaga qo‘shilgani hisoblanadi. Engine `target`ni qo‘llab-quvvatlamasa ham qadam ishlaydi (istalgan probirka).
- `add` miqdori — dars boshidan shu idishga jami o‘tkazilgan miqdor; HCl NaOH bilan darhol reaksiyaga kirsa ham hisoblanadi.
- pH: `acidBase` (HCl acid n=1, NaOH base n=1) dan hisoblanadi; tenglik nuqtasida pH = 7 → fenolftalein rangsiz.
- Reaksiya `hcl-naoh-neutralization` birinchi HCl tomchisidayoq sodir bo‘ladi (qisman); qadam esa 40 tomchidan keyin bajariladi.
- Yorliqlar: probirkalarda `label` (HCl, NaOH, H₂O), HCl shishasida `HCl 0,1 M`. Indikator shishalarida yorliq yo‘q — engine moddaning lokal nomini ko‘rsatishi mumkin.
- Qadamlar soni: 9; har qadamda ≥ 1 xavfsizlik qatori, maslahat va kuzatuv bor; test: 5 savol × 4 variant.
