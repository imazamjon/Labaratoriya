# Dars 5 — Suv hosil bo‘lishi: vodorodning yonishi

> ru: Образование воды: горение водорода · en: Making water: burning hydrogen
> id: `water-synthesis` · tartib: 5 · davomiyligi: 20 daqiqa · daraja: yuqori (`advanced`)
> Maʼlumotlar manbai (engine shu faylni o‘qiydi): `src/content/chemistry/lessons/water-synthesis.ts`. Bu hujjat undan yaratilgan va u bilan bir xil; ru/en matnlar TS faylda.

## 1. Maqsad
Probirkani vodorod va kislorod aralashmasi (2 : 1) bilan to‘ldirib, yonayotgan cho‘p bilan yondirasiz: “paq” ovozi chiqadi va suv tomchilari hosil bo‘ladi.

O‘quvchi probirkani vodorod (≈2/3) va kislorod (≈1/3) bilan ballonlardan to‘ldiradi, qisqich bilan ushlaydi, gorelkada cho‘pni yoqib, probirka og‘ziga yaqinlashtiradi — “paq” ovozi eshitiladi, probirka devorida suv tomchilari paydo bo‘ladi (≈0,012 g).

## 2. Taʼlimiy natijalar
Dars oxirida o‘quvchi:
- Vodorod va kislorod xossalarini bilish
- Vodorodning yonishini kuzatish va tenglamasini yozish
- Reaksiya mahsuloti suv ekanini isbotlash
- Qaldiroq gaz bilan xavfsiz ishlash qoidalarini bilish

## 3. Jihozlar
| EquipmentKind | Nomi | Soni | Vazifasi | O‘lchami (w×h) |
|---|---|---|---|---|
| `labCoat` | laboratoriya xalati | 1 | SHHV — kiyim va terini himoya qiladi | 120×140 |
| `goggles` | himoya ko‘zoynagi | 1 | SHHV — ko‘zni himoya qiladi | 120×60 |
| `gasCylinderH2` | vodorod ballon | 1 | H₂ manbai (ventil + naycha) | 110×420 |
| `gasCylinderO2` | kislorod ballon | 1 | O₂ manbai (ventil + naycha) | 110×420 |
| `testTubeRack` | probirka tagligi (6 uya) | 1 | probirkalarni tik saqlaydi | 260×150 |
| `testTube` | probirka (25 ml) | 1 | oz miqdordagi moddalar bilan tajriba | 44×230 |
| `tongs` | qisqich | 1 | issiq idishni ushlash | 60×240 |
| `splint` | cho‘p (luchina) | 1 | yondirish uchun | 14×200 |
| `bunsenBurner` | gaz gorelka | 1 | issiqlik manbai (ko‘k alanga ≈250 W, sariq ≈120 W) | 120×160 |
| `igniter` | o‘t oldirgich (pyezo) | 1 | gorelkani yoqish | 40×190 |

## 4. Reagentlar
Oldindan to‘ldirilgan idishlar (`BenchItem.contents`):

| Idish (id) | Modda | Formula | Hajm | Konsentratsiya | Holati |
|---|---|---|---|---|---|
| — | — | — | — | — | — |

Reagentlar javoni (`reagents`): Vodorod (H₂), Kislorod (O₂).

## 5. Stol joylashuvi (`bench`)
Sahna 1600×900, stol sathi y = 760. Stolda turgan buyum: y = 760 − h. Buyumlar x = 0–1100 oralig‘ida, bir-birini qoplamaydi (istisno: gorelka uchoyoq ostida — ataylab). Biriktirilgan buyumlarning x/y taxminiy, engine ularni ota-buyum anchori bo‘yicha qayta hisoblaydi. x, y — buyumning chap yuqori burchagi.

| id | kind | x | y | w×h | Biriktirilgan (attachedTo) | Tarkibi | Yorliq |
|---|---|---|---|---|---|---|---|
| coat | `labCoat` | 10 | 620 | 120×140 | stolda | — | — |
| goggles | `goggles` | 138 | 700 | 120×60 | stolda | — | — |
| cylH2 | `gasCylinderH2` | 266 | 340 | 110×420 | stolda | — | — |
| cylO2 | `gasCylinderO2` | 410 | 340 | 110×420 | stolda | — | — |
| rack | `testTubeRack` | 555 | 610 | 260×150 | stolda | — | — |
| tube | `testTube` | 563 | 505 | 44×230 | rack · `slot1` | — | — |
| tongs | `tongs` | 825 | 520 | 60×240 | stolda | — | — |
| splint | `splint` | 893 | 560 | 14×200 | stolda | — | — |
| burner | `bunsenBurner` | 917 | 600 | 120×160 | stolda | — | — |
| igniter | `igniter` | 1047 | 570 | 40×190 | stolda | — | — |

## 6. Qadamlar
Har bir qadamning `goal` maydoni engine tomonidan har tikda tekshiriladi (faqat `StepGoal` turlari).

| # | id · sarlavha | Ko‘rsatma | Goal (mashina tekshiruvi) | Xavfsizlik | Maslahat | Kuzatuv (bajarilganda) |
|---|---|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati va himoya ko‘zoynagini kiying. | `{"type":"wear","items":["labCoat","goggles"]}`<br>kiyilgan: labCoat, goggles | ⚠ Albatta ko‘zoynak taqing: portlashda probirka sinsa, ko‘zni himoya qiladi.<br>⚠ Ish joyida ortiqcha yonuvchi narsalar (qog‘oz, spirt) bo‘lmasin. | Xalat va ko‘zoynakni yon paneldagi SHHV joyiga sudrab olib boring. | Siz himoyalandingiz. Bu darsdagi tajriba portlash bilan boradi — barcha qoidalarga qatʼiy amal qiling. |
| 2 | `inspect` · Ballonlar bilan tanishing | Vodorod ballon, kislorod ballon va cho‘p ustida kursorni ushlab, maʼlumotni o‘qing. | `{"type":"inspect","kinds":["gasCylinderH2","gasCylinderO2","splint"]}`<br>kursor bilan ko‘rilgan: gasCylinderH2, gasCylinderO2, splint | ⚠ Hech qachon ballon ventilini yog‘li qo‘l bilan ushlamang — kislorodda yog‘ yonib ketadi. | Ballonlar stolning chap tomonida, cho‘p gorelka yonida. | H₂ ballonda — yonuvchi gaz, O₂ ballonda — yonishni quvvatlovchi gaz. Ular alohida saqlanadi va faqat probirkada oz miqdorda aralashtiriladi. |
| 3 | `fill-h2` · Vodorod bilan to‘ldiring | Probirka og‘zini H₂ ballon naychasi ostiga keltiring va ventilni qisqa oching. Probirkaning ≈2/3 qismi (≈17 ml) to‘lgach, ventilni yoping. | `{"type":"add","substance":"h2","to":"testTube","minMl":12}`<br>H₂ → testTube, ≥12 ml (jami qo‘shilgan) | ⚠ Vodorod bilan ishlaganda yaqinda alanga bo‘lmasin — gorelka o‘chiq turishi shart.<br>⚠ Albatta ventilni ishdan keyin darhol yoping. | Ventil g‘ildiragini bosing — gaz oqa boshlaydi. Probirka ustiga kursorni olib borib, H₂ hajmini kuzating. | Probirkada ≈17 ml vodorod. Gaz ko‘rinmaydi — uning miqdorini faqat maʼlumot oynasida ko‘rish mumkin. |
| 4 | `fill-o2` · Kislorod qo‘shing | Probirkani O₂ ballon naychasi ostiga keltiring va qolgan ≈1/3 qismini (≈8 ml) kislorod bilan to‘ldiring. So‘ng ventilni yoping. | `{"type":"add","substance":"o2","to":"testTube","minMl":5}`<br>O₂ → testTube, ≥5 ml (jami qo‘shilgan) | ⚠ Albatta ikkala ballon ventili yopiqligini tekshiring — gaz sizib chiqmasin.<br>⚠ Hosil bo‘lgan qaldiroq gazni ko‘rsatma berilmaguncha olovga yaqinlashtirmang. | Kislorod ballonining ventil g‘ildiragini bosing, 1/3 to‘lgach yana bosing. | Probirkada H₂ va O₂ 2 : 1 nisbatda — qaldiroq gaz. U rangsiz va tashqaridan havodan farq qilmaydi, ammo juda portlovchi. |
| 5 | `tongs` · Probirkani qisqich bilan oling | Qisqichni probirkaga olib borib qo‘ying — u probirkani ushlaydi. | `{"type":"hold","kind":"testTube","with":"tongs"}`<br>testTube ushlangan: tongs | ⚠ Probirkani qisqich bilan qo‘l uzunligida, yuzingizdan uzoqda tuting. | Qisqichni probirkaning yuqori qismiga tashlang. | Qisqich qo‘lingizni probirkadan uzoqlashtiradi — “paq” paytida bu xavfsizroq. |
| 6 | `light` · Gorelkani yoqing | Ballonlardan uzoqda turgan gorelkani o‘t oldirgich bilan yoqing. | `{"type":"burner","state":"lit"}`<br>gorelka holati: lit | ⚠ Gorelkani faqat ikkala ballon ventili yopilgandan keyin yoqing.<br>⚠ Hech qachon yoqayotganda gorelka ustiga egilmang. | Gaz ventilini oching va 5 soniya ichida o‘t oldirgichni gorelka og‘ziga keltirib bosing. | Gorelka yondi. Ballonlar yopiq va undan uzoqda — xavfsiz. |
| 7 | `pop` · “Paq” sinovi | Cho‘pni gorelka alangasida yoqing va yonib turgan cho‘pni probirka og‘ziga yaqinlashtiring. | `{"type":"reaction","reaction":"h2-o2-combustion"}`<br>reaksiya sodir bo‘ldi: h2-o2-combustion | ⚠ Probirka og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.<br>⚠ Hech qachon qaldiroq gazni katta idishda (kolba, shisha) yondirmang — faqat bitta probirkada. | Cho‘p uchini alangaga tekkizing — u yonadi. Keyin uni probirka og‘ziga yaqin olib boring. | Qattiq “paq!” — aralashma bir zumda yonib ketdi: 2H₂ + O₂ → 2H₂O. Probirka ichi xiralashdi — bu hosil bo‘lgan suv bug‘ining kondensatsiyasi. |
| 8 | `water` · Hosil bo‘lgan suvni o‘lchang | Probirka ustida kursorni ushlab, hosil bo‘lgan suv miqdorini o‘qing. | `{"type":"inspect","kinds":["testTube"]}`<br>kursor bilan ko‘rilgan: testTube | ⚠ Probirka biroz isigan — uni qisqichdan chiqarmasdan taglikka qo‘ying. | Maʼlumot oynasida H₂O qatorini toping. | Suv ≈0,012 g (≈0,012 ml) — devorlardagi mayda tomchilar. Gaz hajmi katta bo‘lsa ham, suv juda oz: 1 mol gaz ≈24 l, 1 mol suv esa atigi 18 ml. |
| 9 | `off` · Gorelkani o‘chiring | Gaz ventilini yopib, gorelkani o‘chiring. | `{"type":"burner","state":"off"}`<br>gorelka holati: off | ⚠ Albatta ballon ventillari yopiqligini yana bir bor tekshiring.<br>⚠ Cho‘p to‘liq o‘chganiga ishonch hosil qiling. | Gaz ventili dastagini bosing. | Gorelka o‘chdi, ballonlar yopiq. Tajriba xavfsiz yakunlandi. |
| 10 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}`<br>test topshirildi | ⚠ Albatta ish joyini tartibga keltiring va qo‘lingizni sovunlab yuving. | Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing. | Tabriklaymiz! Siz vodorod yonganda suv hosil bo‘lishini isbotladingiz va barcha 5 darsni yakunladingiz. |

## 7. Nazariya
**Vodorod (H₂)** — eng yengil gaz (havodan ≈14 marta yengil), rangsiz va hidsiz. U kislorodda yonib, faqat suv hosil qiladi — shuning uchun uni “ekologik toza yoqilg‘i” deyishadi.

**Qaldiroq gaz.** Vodorod va kislorodning 2 : 1 hajmiy nisbatdagi aralashmasi yondirilganda bir zumda portlab yonadi: 2H₂ + O₂ → 2H₂O. Bu eng xavfli nisbat — kichik probirkada ham qattiq “paq” ovozi chiqaradi. Havoda vodorod ulushi 4 % dan 75 % gacha bo‘lsa, aralashma yonganda portlaydi.

**Nega 2 : 1?** Tenglama bo‘yicha 2 molekula H₂ ga 1 molekula O₂ kerak. Bir xil sharoitda gazlar hajmlari ularning mollari kabi nisbatda bo‘ladi (Avogadro qonuni). Shuning uchun probirkaning 2/3 qismi vodorod, 1/3 qismi kislorod bilan to‘ldiriladi.

**Qancha suv hosil bo‘ladi?** 25 ml probirkada ≈16,7 ml H₂ bor; 22 °C da bu 16,7 / 24 200 ≈ 0,00069 mol. Shuncha mol suv hosil bo‘ladi: 0,00069 × 18 ≈ 0,012 g, yaʼni atigi ≈0,012 ml — devorlardagi mayda tomchilar. Ammo issiqlik bir lahzada ajraladi (≈0,17 kJ), shuning uchun “paq” qattiq eshitiladi.

**Xavfsizlik.** Qaldiroq gaz bilan faqat kichik hajmda (bitta probirka) ishlanadi, hech qachon kolba yoki shishada emas. Ko‘zoynak shart, probirka qisqich bilan yuzdan uzoqda tutiladi. Vodorod bilan ishlaganda yaqinda alanga bo‘lmasligi kerak; ballon ventillari ishdan keyin darhol yopiladi. Kislorod ballonga yog‘ tekkizilmaydi — yog‘ kislorodda o‘z-o‘zidan yonib ketishi mumkin.

## 8. Tenglamalar
- `2H₂ + O₂ → 2H₂O`
- `V(H₂) : V(O₂) = 2 : 1`

## 9. Test (5 savol)
1. **Vodorod kislorodda yonganda qanday modda hosil bo‘ladi?** (`q1`)
   - a) Suv ✔
   - b) Karbonat angidrid
   - c) Vodorod peroksid
   - d) Ozon
   - *Izoh:* 2H₂ + O₂ → 2H₂O: vodorod kislorod bilan birikib, faqat suv hosil qiladi. Uglerod yo‘q — demak CO₂ ham hosil bo‘lmaydi.
2. **Qaldiroq gazda vodorod va kislorod hajmlari nisbati qanday?** (`q2`)
   - a) 1 : 1
   - b) 2 : 1 ✔
   - c) 1 : 2
   - d) 3 : 1
   - *Izoh:* Tenglamada 2H₂ ga 1O₂ to‘g‘ri keladi; Avogadro qonuniga ko‘ra hajmlar ham 2 : 1 nisbatda.
3. **Nega qaldiroq gazni faqat kichik probirkada yondirish mumkin?** (`q3`)
   - a) Katta idishda reaksiya bormaydi
   - b) Katta hajmda portlash kuchli bo‘lib, idishni parchalaydi ✔
   - c) Kichik probirkada suv ko‘proq hosil bo‘ladi
   - d) Kislorod katta idishda yonmaydi
   - *Izoh:* Ajraladigan issiqlik gaz miqdoriga mutanosib. Kolba yoki shishada portlash shishani parchalab, odamlarni jarohatlashi mumkin.
4. **Yondirishdan keyin probirka devorlarida nima paydo bo‘ladi?** (`q4`)
   - a) Qurum
   - b) Suv tomchilari ✔
   - c) Oq kukun
   - d) Hech narsa
   - *Izoh:* Reaksiyada hosil bo‘lgan suv bug‘i sovuq shisha devorda kondensatsiyalanib, mayda tomchilarga aylanadi.
5. **25 ml probirkadagi qaldiroq gazdan taxminan qancha suv hosil bo‘ladi?** (`q5`)
   - a) ≈0,012 g ✔
   - b) ≈1,2 g
   - c) ≈12 g
   - d) ≈25 g
   - *Izoh:* 16,7 ml H₂ ≈ 0,00069 mol → shuncha mol suv: 0,00069 × 18 ≈ 0,012 g. Gaz hajmi katta, lekin modda miqdori juda oz.

## 10. O‘qituvchi uchun eslatmalar
- Haqiqiy maktabda qaldiroq gaz tajribasi odatda o‘qituvchi tomonidan namoyish qilinadi; simulyatsiya xavfsiz mashq imkonini beradi.
- Haqiqatda vodorod havodan yengil bo‘lgani uchun to‘ntarilgan (og‘zi pastga) probirkaga yoki suv ostida (pnevmatik vanna) yig‘iladi. Simulyatsiyada soddalashtirilgan: probirka og‘zi ballon naychasi ostida.
- Ballon ranglari: rassom chizmasida H₂ — qizil, O₂ — ko‘k belbog‘ (Yevropa uslubi). MDH standartida (GOST 949) vodorod ballon — to‘q yashil, qizil yozuvli; kislorod — havorang, qora yozuvli.
- Sof vodorod havo bilan yonganda sekin “chiyillagan paq” beradi (vodorodni aniqlash sinovi); 2 : 1 kislorodli aralashma esa qattiq “paq” beradi.
- Hisob: 16,7 ml H₂ / 24 200 ml/mol ≈ 0,69 mmol → 0,69 mmol H₂O ≈ 0,012 g; ajralgan issiqlik ≈ 0,69 mmol × 241,8 kJ/mol ≈ 0,17 kJ.
- Generator yoki ballondan olingan vodorodni yondirishdan oldin tozaligi tekshiriladi — havo aralashgan vodorod qurilma ichida portlashi mumkin.

## 11. Ko‘p uchraydigan xatolar
- Ballondan gaz olayotganda gorelkani yoqib qo‘yish — engine ogohlantirishi kerak.
- Ballon ventillarini ochiq qoldirish.
- Noto‘g‘ri nisbat (masalan, ko‘p O₂): “paq” kuchsizroq, ortiqcha gaz qoladi (cheklovchi reagent bo‘yicha).
- Yonayotgan cho‘pni probirkaga yaqinlashtirganda yuzni og‘izga yaqin tutish.
- Ko‘p suv hosil bo‘ladi deb kutish — aslida bir necha mayda tomchi.
- Qaldiroq gazni katta idishda yondirishni taklif qilish.

## 12. Dasturchi uchun tekshiruv ro‘yxati
- Ballon kind bo‘yicha gaz manbai (gasCylinderH2 → h2, gasCylinderO2 → o2); `contents` berilmagan.
- `add` h2 ≥ 12 ml, o2 ≥ 5 ml — gaz mL 22 °C da (Vm = 24 220 ml/mol, `MOLAR_VOLUME_ML`). Probirka sig‘imi 25 ml.
- `hold` testTube with tongs — keyin cho‘pni yoqish uchun gorelka yoqiladi (`burner lit`).
- `reaction` h2-o2-combustion: yonayotgan cho‘p uchi probirka og‘ziga 30 birlik ichida, ichida H₂ + O₂ bor → pop + flash + condensation; mahsulot `water` (suyuq).
- `inspect` testTube — inspektorda H₂O ≈ 0,012 g ko‘rinishi kerak.
- Qadamlar soni: 10; har qadamda ≥ 1 xavfsizlik qatori, maslahat va kuzatuv bor; test: 5 savol × 4 variant.
