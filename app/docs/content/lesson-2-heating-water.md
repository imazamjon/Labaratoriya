# Dars 2 — Suvni isitish

> ru: Нагревание воды · en: Heating water
> id: `heating-water` · tartib: 2 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai (engine shu faylni o‘qiydi): `src/content/chemistry/lessons/heating-water.ts`. Bu hujjat undan yaratilgan va u bilan bir xil; ru/en matnlar TS faylda.

## 1. Maqsad
100 ml suvni gaz gorelkada qaynaguncha isitasiz, haroratni termometr bilan kuzatasiz va qaynash harorati nima ekanini bilib olasiz.

O‘quvchi 100 ml suvni uchoyoqdagi stakanda gaz gorelka bilan isitadi, termometr bilan boshlang‘ich haroratni (≈22 °C), ko‘tarilishini va 100 °C da qaynashni kuzatadi, gorelkani o‘chiradi va issiq stakanni faqat qisqich bilan oladi.

## 2. Taʼlimiy natijalar
Dars oxirida o‘quvchi:
- Termometr bilan haroratni to‘g‘ri o‘lchash
- Issiqlik va harorat farqini tushunish
- Qaynash vaqtida harorat nega o‘zgarmasligini tushuntirish
- Issiq idishni qisqich bilan xavfsiz ko‘chirish

## 3. Jihozlar
| EquipmentKind | Nomi | Soni | Vazifasi | O‘lchami (w×h) |
|---|---|---|---|---|
| `labCoat` | laboratoriya xalati | 1 | SHHV — kiyim va terini himoya qiladi | 120×140 |
| `goggles` | himoya ko‘zoynagi | 1 | SHHV — ko‘zni himoya qiladi | 120×60 |
| `tripod` | uchoyoq (sim to‘r bilan) | 1 | idishni alanga ustida tutadi | 180×200 |
| `bunsenBurner` | gaz gorelka | 1 | issiqlik manbai (ko‘k alanga ≈250 W, sariq ≈120 W) | 120×160 |
| `igniter` | o‘t oldirgich (pyezo) | 1 | gorelkani yoqish | 40×190 |
| `beaker` | kimyoviy stakan (250 ml) | 1 | suyuqlikni isitish | 120×150 |
| `thermometer` | termometr (−10…110 °C) | 1 | haroratni o‘lchash | 24×300 |
| `tongs` | qisqich | 1 | issiq idishni ushlash | 60×240 |

## 4. Reagentlar
Oldindan to‘ldirilgan idishlar (`BenchItem.contents`):

| Idish (id) | Modda | Formula | Hajm | Konsentratsiya | Holati |
|---|---|---|---|---|---|
| beaker | Suv | H₂O | 100 ml | — | suyuq |

Reagentlar javoni (`reagents`): Suv (H₂O).

## 5. Stol joylashuvi (`bench`)
Sahna 1600×900, stol sathi y = 760. Stolda turgan buyum: y = 760 − h. Buyumlar x = 0–1100 oralig‘ida, bir-birini qoplamaydi (istisno: gorelka uchoyoq ostida — ataylab). Biriktirilgan buyumlarning x/y taxminiy, engine ularni ota-buyum anchori bo‘yicha qayta hisoblaydi. x, y — buyumning chap yuqori burchagi.

| id | kind | x | y | w×h | Biriktirilgan (attachedTo) | Tarkibi | Yorliq |
|---|---|---|---|---|---|---|---|
| coat | `labCoat` | 20 | 620 | 120×140 | stolda | — | — |
| goggles | `goggles` | 150 | 700 | 120×60 | stolda | — | — |
| tripod | `tripod` | 320 | 560 | 180×200 | stolda | — | — |
| burner | `bunsenBurner` | 340 | 600 | 120×160 | stolda | — | — |
| igniter | `igniter` | 530 | 570 | 40×190 | stolda | — | — |
| beaker | `beaker` | 610 | 610 | 120×150 | stolda | H₂O: 100 ml | — |
| thermo | `thermometer` | 780 | 460 | 24×300 | stolda | — | — |
| tongs | `tongs` | 850 | 520 | 60×240 | stolda | — | — |

## 6. Qadamlar
Har bir qadamning `goal` maydoni engine tomonidan har tikda tekshiriladi (faqat `StepGoal` turlari).

| # | id · sarlavha | Ko‘rsatma | Goal (mashina tekshiruvi) | Xavfsizlik | Maslahat | Kuzatuv (bajarilganda) |
|---|---|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati va himoya ko‘zoynagini kiying. | `{"type":"wear","items":["labCoat","goggles"]}`<br>kiyilgan: labCoat, goggles | ⚠ Albatta uzun sochni yig‘ib bog‘lang — u alangaga tegib ketishi mumkin.<br>⚠ Bu darsda qo‘lqop kerak emas: nitril qo‘lqop issiqdan himoya qilmaydi. | Xalat va ko‘zoynakni yon paneldagi SHHV joyiga sudrab olib boring. | Ko‘zoynak qaynoq suv sachrasa ko‘zni, xalat esa kiyim va terini himoya qiladi. |
| 2 | `beaker-on-tripod` · Stakanni uchoyoqqa qo‘ying | 100 ml suvli kimyoviy stakanni uchoyoqdagi sim to‘r ustiga qo‘ying. | `{"type":"place","kind":"beaker","on":"tripod","anchor":"top"}`<br>beaker → tripod (top) | ⚠ Albatta idishni gorelka yoqilmasidan oldin joylashtiring.<br>⚠ Stakan sim to‘rning o‘rtasida tursin — chetda ag‘darilishi mumkin. | Stakanni uchoyoq tepasiga yaqinlashtiring — u o‘z joyiga o‘zi tushadi. | Stakan alanga ustida, markazda turibdi — issiqlik uning tagiga bir tekis tushadi. |
| 3 | `measure-start` · Boshlang‘ich haroratni o‘lchang | Termometrni stakandagi suvga tushiring va boshlang‘ich haroratni o‘qing. | `{"type":"measure","minTempC":18,"maxTempC":26}`<br>termometr: 18–26 °C | ⚠ Termometr kolbachasi suvda bo‘lsin, lekin stakan tagiga tegmasin.<br>⚠ Hech qachon termometr bilan aralashtirmang — u sinishi mumkin. | Termometrni stakan og‘ziga olib boring — u o‘z joyiga tushadi. Ko‘rsatkich bir necha soniyada barqarorlashadi. | Termometr ≈22 °C ni ko‘rsatmoqda — bu xona harorati. Suv atrofdagi havo bilan bir xil haroratda. |
| 4 | `light` · Gorelkani yoqing | Gaz ventilini oching va gorelkani o‘t oldirgich bilan darhol yoqing. | `{"type":"burner","state":"lit"}`<br>gorelka holati: lit | ⚠ Gazni ochgach, 5 soniya ichida yoqing; yonmasa, ventilni yoping.<br>⚠ Hech qachon yoqayotganda gorelka ustiga egilmang. | Avval ventil dastagini bosing, so‘ng o‘t oldirgich uchini gorelka og‘ziga keltirib bosing. | Sariq alanga yondi. U yaxshi ko‘rinadi, lekin unchalik issiq emas va idish tagini qurum bilan qoraytiradi. |
| 5 | `blue-flame` · Ko‘k alangaga o‘tkazing | Havo teshigini oching — alanga ko‘k bo‘lsin. | `{"type":"burner","state":"blueFlame"}`<br>gorelka holati: blueFlame | ⚠ Stakan va uchoyoqqa tegmang — ular tez qiziydi. | Gorelka trubkasidagi havo halqasini bir necha marta bosing. | Ko‘k alanga eng issiq va qurumsiz. Sovuq stakan tagi dastlab terlashi mumkin — bu metan yonganda hosil bo‘lgan suv bug‘i. |
| 6 | `measure-rise` · Harorat ko‘tarilishini kuzating | Termometrni kuzating va harorat 60 °C dan oshguncha kuting. | `{"type":"measure","minTempC":60}`<br>termometr: 60–… °C | ⚠ Hech qachon isitilayotgan idish ustiga egilmang. | Vaqtni tezlashtirish uchun 5× yoki 20× tugmasini bosing. | Harorat bir tekis ko‘tarilmoqda: har soniyada alanga suvga ≈250 J issiqlik beradi. Idish tagidagi mayda pufakchalar — suvdan ajralayotgan erigan havo. |
| 7 | `boil` · Suvni qaynating | Suvni qaynaguncha isiting va termometr ko‘rsatkichini kuzating. | `{"type":"heat","kind":"beaker","toC":100}`<br>beaker ≥ 100 °C | ⚠ Bug‘ qaynoq suvdan ham qattiqroq kuydiradi — qo‘lingizni stakan ustida tutmang.<br>⚠ Albatta suv qaynab tugab qolmasligini kuzating — quruq stakanni qizdirmang. | Qaynash 100 °C da boshlanadi. Vaqtni 20× ga tezlashtiring. | Suv qaynadi: butun hajmda katta pufakchalar, ustida bug‘. Termometr 100 °C da to‘xtadi — issiqlik endi suvni bug‘ga aylantirishga sarflanmoqda. |
| 8 | `off` · Gorelkani o‘chiring | Gaz ventilini yopib, gorelkani o‘chiring. | `{"type":"burner","state":"off"}`<br>gorelka holati: off | ⚠ Hech qachon qaynayotgan suvni qarovsiz qoldirmang. | Gaz ventili dastagini yana bir marta bosing. | Qaynash to‘xtadi, harorat asta-sekin pasaymoqda. Stakan hali ham juda issiq — tashqi ko‘rinishidan buni bilib bo‘lmaydi! |
| 9 | `tongs` · Issiq stakanni qisqich bilan oling | Qisqichni stakanga olib boring va issiq stakanni u bilan ushlang. | `{"type":"hold","kind":"beaker","with":"tongs"}`<br>beaker ushlangan: tongs | ⚠ Issiq shisha sovuq shishadan farq qilmaydi — har doim qisqich bilan oling.<br>⚠ Hech qachon issiq stakanni sovuq yoki ho‘l yuzaga qo‘ymang — shisha yorilishi mumkin. | Qisqichni sudrab, stakan ustiga tashlang — qisqich stakanni ushlab oladi. | Qisqich stakanni mahkam ushladi. Endi uni xavfsiz ko‘chirish mumkin: qo‘lingiz issiq shishaga tegmaydi. |
| 10 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}`<br>test topshirildi | ⚠ Albatta stakan to‘liq sovigandan keyingina uni yuving. | Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing. | Ajoyib! Siz haroratni o‘lchashni, suvni xavfsiz isitishni va issiq idish bilan ishlashni o‘rgandingiz. |

## 7. Nazariya
**Issiqlik va harorat.** Harorat moddaning qanchalik issiq ekanini ko‘rsatadi (°C). Issiqlik esa issiq jismdan sovuq jismga o‘tadigan energiya (J). Alanga suvga issiqlik beradi, shuning uchun suvning harorati ko‘tariladi.

**Qancha issiqlik kerak?** 1 g suvni 1 °C ga isitish uchun 4,18 J kerak (solishtirma issiqlik sig‘imi). 100 g suvni 22 °C dan 100 °C gacha isitish uchun Q = 100 × 4,18 × 78 ≈ 32 600 J ≈ 33 kJ kerak. Ko‘k alangali gorelka stakanga soniyasiga ≈250 J beradi, demak bu ≈2–3 daqiqa davom etadi.

**Qaynash.** 100 °C da (normal bosimda) suvning butun hajmida bug‘ pufakchalari hosil bo‘lib, yuzaga ko‘tariladi — bu qaynash. Qaynashdan oldin idish tagida mayda pufakchalar paydo bo‘ladi: bu suvda erigan havo.

**Nega harorat 100 °C da to‘xtaydi?** Qaynash vaqtida alanga bergan barcha issiqlik suvni bug‘ga aylantirishga sarflanadi (1 g suv uchun 2260 J). Shuning uchun gorelka yonib tursa ham, termometr 100 °C ni ko‘rsatib turadi, suv esa asta-sekin kamayadi.

**Bosim va qaynash.** Qaynash harorati havo bosimiga bog‘liq: tog‘da bosim past, suv 100 °C dan pastroqda qaynaydi. Toshkentda (dengiz sathidan ≈450 m balandda) suv taxminan 98,5 °C da qaynaydi. Simulyatsiyada normal bosim (101,3 kPa) olingan.

## 8. Tenglamalar
- `Q = m · c · Δt`
- `H₂O(l) → H₂O(g)  (100 °C)`
- `CH₄ + 2O₂ → CO₂ + 2H₂O`

## 9. Test (5 savol)
1. **Normal bosimda suv necha gradusda qaynaydi?** (`q1`)
   - a) 50 °C
   - b) 90 °C
   - c) 100 °C ✔
   - d) 120 °C
   - *Izoh:* Normal atmosfera bosimida (101,3 kPa) suv 100 °C da qaynaydi. Bosim pasaysa (tog‘da), qaynash harorati ham pasayadi.
2. **Suv qaynayotganda gorelka yonib tursa ham harorat nega oshmaydi?** (`q2`)
   - a) Termometr buzilgan
   - b) Issiqlik suvni bug‘ga aylantirishga sarflanadi ✔
   - c) Alanga sovib qoladi
   - d) Suv issiqlikni o‘tkazmaydi
   - *Izoh:* Qaynash paytida har bir gramm suvni bug‘ga aylantirish uchun 2260 J kerak — alanga bergan barcha issiqlik shunga ketadi.
3. **Suv haroratini termometr bilan qanday to‘g‘ri o‘lchash kerak?** (`q3`)
   - a) Kolbachasini suvga botirib, idish tagiga tekkizmasdan ✔
   - b) Termometrni stakan tagiga tirab qo‘yib
   - c) Termometr bilan suvni aralashtirib
   - d) Termometrni bug‘ ustida ushlab
   - *Izoh:* Idish tagi alanga tomonidan qiziydi va suvdan issiqroq bo‘ladi. Kolbacha suv ichida bo‘lsa, termometr aynan suv haroratini ko‘rsatadi.
4. **100 g suvni 20 °C dan 30 °C gacha isitish uchun qancha issiqlik kerak? (c = 4,18 J/(g·°C))** (`q4`)
   - a) 41,8 J
   - b) 418 J
   - c) 4180 J ✔
   - d) 41 800 J
   - *Izoh:* Q = m · c · Δt = 100 g × 4,18 J/(g·°C) × 10 °C = 4180 J.
5. **Qaynab turgan suvli stakanni qanday olib qo‘yish kerak?** (`q5`)
   - a) Qo‘lqopdagi qo‘l bilan tezda
   - b) Gorelkani o‘chirib, qisqich bilan ✔
   - c) Ho‘l latta bilan
   - d) Stakanni sim to‘r ustida surib
   - *Izoh:* Avval issiqlik manbaini o‘chiring, keyin issiq idishni qisqich bilan oling. Nitril qo‘lqop issiqdan himoya qilmaydi, ho‘l latta esa bug‘ bilan kuydiradi.

## 10. O‘qituvchi uchun eslatmalar
- Hisob: 100 g suv 22 → 100 °C: 100 × 4,18 × 78 ≈ 32,6 kJ + shisha (≈100 g × 0,84 × 78 ≈ 6,5 kJ) ≈ 39 kJ. 250 W da ≈2,6 daqiqa, 20× tezlikda ≈8 soniya.
- Qaynashdan oldin idish tagida mayda pufakchalar — bu erigan havo, qaynash emas. Qaynash — butun hajmda katta bug‘ pufakchalari.
- Qaynash vaqtida harorat 100 °C da turadi (yashirin bug‘lanish issiqligi 2260 J/g). Suv sekin kamayadi.
- Toshkentda (≈450 m) suv ≈98,5 °C da qaynaydi; simulyatsiya normal bosim (101,3 kPa) bilan ishlaydi.
- Bu darsda qo‘lqop ataylab yo‘q: nitril qo‘lqop issiqdan himoya qilmaydi, issiq stakan faqat qisqich bilan olinadi.
- Termometr ko‘rsatkichi kechikish bilan (τ ≈ 3 s) suv haroratiga yetadi — o‘quvchilarga bir necha soniya kutishni ayting.

## 11. Ko‘p uchraydigan xatolar
- Termometr kolbachasini stakan tagiga tekkizish — ko‘rsatkich haqiqiydan yuqori bo‘ladi.
- Termometr bilan aralashtirish — sinishi mumkin.
- Qaynash paytida harorat ko‘tarilishda davom etadi deb kutish.
- Issiqlik va haroratni chalkashtirish.
- Issiq stakanni qo‘l bilan olishga urinish — engine rad etadi: “Issiq! Qisqich bilan oling”.
- Issiq stakanni sovuq/ho‘l yuzaga qo‘yish (shisha yoriladi).
- Gorelkani o‘chirishni unutish.

## 12. Dasturchi uchun tekshiruv ro‘yxati
- `measure` 18–26 °C: termometr stakandagi suvda bo‘lishi shart (vessel `mouth`).
- `measure` ≥ 60 °C: max chegara yo‘q.
- `heat` beaker ≥ 100 °C: qaynash paytida harorat aniq 100 °C da ushlab turiladi, tekshiruv `>=` bilan.
- `hold` beaker with tongs: qisqich stakanga tashlanganda `heldBy: 'tongs'`.
- Qaynash: `VesselVisual.boiling` va `steam` > 0, suv massasi 2260 J/g bilan kamayadi.
- Qadamlar soni: 10; har qadamda ≥ 1 xavfsizlik qatori, maslahat va kuzatuv bor; test: 5 savol × 4 variant.
