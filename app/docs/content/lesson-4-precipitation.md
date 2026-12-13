# Dars 4 — Cho‘kma hosil bo‘lishi: mis(II) gidroksid

> ru: Образование осадка: гидроксид меди(II) · en: Forming a precipitate: copper(II) hydroxide
> id: `precipitation` · tartib: 4 · davomiyligi: 20 daqiqa · daraja: o‘rta (`intermediate`)
> Maʼlumotlar manbai (engine shu faylni o‘qiydi): `src/content/chemistry/lessons/precipitation.ts`. Bu hujjat undan yaratilgan va u bilan bir xil; ru/en matnlar TS faylda.

## 1. Maqsad
Mis(II) sulfat eritmasiga ishqor qo‘shib havorang Cu(OH)₂ cho‘kmasini olasiz, so‘ng uni qizdirib qora CuO ga aylantirasiz.

Shtativ qisqichidagi probirkada 2 ml 0,1 mol/l CuSO₄ (ko‘k). O‘quvchi 1 mol/l NaOH ni tomchilab qo‘shib havorang Cu(OH)₂ cho‘kmasini oladi, so‘ng probirkani qisqich bilan ushlab, ko‘k alangada ohista qizdiradi va cho‘kma qora CuO ga aylanadi.

## 2. Taʼlimiy natijalar
Dars oxirida o‘quvchi:
- Cho‘kma tushish reaksiyasini kuzatish va tushuntirish
- Ion almashinish reaksiyasi tenglamasini yozish
- Erimaydigan asoslar qizdirilganda parchalanishini ko‘rish
- Probirkani xavfsiz qizdirish

## 3. Jihozlar
| EquipmentKind | Nomi | Soni | Vazifasi | O‘lchami (w×h) |
|---|---|---|---|---|
| `labCoat` | laboratoriya xalati | 1 | SHHV — kiyim va terini himoya qiladi | 120×140 |
| `goggles` | himoya ko‘zoynagi | 1 | SHHV — ko‘zni himoya qiladi | 120×60 |
| `gloves` | qo‘lqop (nitril) | 1 | SHHV — qo‘lni kimyoviy moddalardan himoya qiladi (issiqdan emas!) | 110×90 |
| `retortStand` | shtativ (lapka va halqa bilan) | 1 | probirkani qisqichda ushlab turadi | 300×560 |
| `testTube` | probirka (25 ml) | 1 | oz miqdordagi moddalar bilan tajriba | 44×230 |
| `reagentBottle` | reagent shishasi (100 ml) | 1 | reaktiv manbai (tomizgich shu yerdan to‘ldiriladi) | 80×150 |
| `dropper` | tomizgich (pipetka, 2 ml) | 1 | tomchilab qo‘shish, 1 tomchi = 0,05 ml | 30×160 |
| `bunsenBurner` | gaz gorelka | 1 | issiqlik manbai (ko‘k alanga ≈250 W, sariq ≈120 W) | 120×160 |
| `igniter` | o‘t oldirgich (pyezo) | 1 | gorelkani yoqish | 40×190 |
| `tongs` | qisqich | 1 | issiq idishni ushlash | 60×240 |

## 4. Reagentlar
Oldindan to‘ldirilgan idishlar (`BenchItem.contents`):

| Idish (id) | Modda | Formula | Hajm | Konsentratsiya | Holati |
|---|---|---|---|---|---|
| tube | Mis(II) sulfat | CuSO₄ | 2 ml | 0,1 mol/l | suvli eritma |
| bottleNaoh | Natriy gidroksid | NaOH | 50 ml | 1 mol/l | suvli eritma |

Reagentlar javoni (`reagents`): Mis(II) sulfat (CuSO₄), Natriy gidroksid (NaOH), Suv (H₂O).

## 5. Stol joylashuvi (`bench`)
Sahna 1600×900, stol sathi y = 760. Stolda turgan buyum: y = 760 − h. Buyumlar x = 0–1100 oralig‘ida, bir-birini qoplamaydi (istisno: gorelka uchoyoq ostida — ataylab). Biriktirilgan buyumlarning x/y taxminiy, engine ularni ota-buyum anchori bo‘yicha qayta hisoblaydi. x, y — buyumning chap yuqori burchagi.

| id | kind | x | y | w×h | Biriktirilgan (attachedTo) | Tarkibi | Yorliq |
|---|---|---|---|---|---|---|---|
| coat | `labCoat` | 20 | 620 | 120×140 | stolda | — | — |
| goggles | `goggles` | 150 | 700 | 120×60 | stolda | — | — |
| gloves | `gloves` | 280 | 670 | 110×90 | stolda | — | — |
| stand | `retortStand` | 400 | 200 | 300×560 | stolda | — | — |
| tube | `testTube` | 588 | 374 | 44×230 | stand · `clamp` | CuSO₄: 2 ml, 0,1 mol/l | CuSO₄ 0,1 M |
| bottleNaoh | `reagentBottle` | 710 | 610 | 80×150 | stolda | NaOH: 50 ml, 1 mol/l | NaOH 1 M |
| dropper | `dropper` | 800 | 600 | 30×160 | stolda | — | — |
| burner | `bunsenBurner` | 850 | 600 | 120×160 | stolda | — | — |
| igniter | `igniter` | 990 | 570 | 40×190 | stolda | — | — |
| tongs | `tongs` | 1040 | 520 | 60×240 | stolda | — | — |

## 6. Qadamlar
Har bir qadamning `goal` maydoni engine tomonidan har tikda tekshiriladi (faqat `StepGoal` turlari).

| # | id · sarlavha | Ko‘rsatma | Goal (mashina tekshiruvi) | Xavfsizlik | Maslahat | Kuzatuv (bajarilganda) |
|---|---|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying. | `{"type":"wear","items":["labCoat","goggles","gloves"]}`<br>kiyilgan: labCoat, goggles, gloves | ⚠ Albatta ko‘zoynak taqing: NaOH ko‘zga tushsa, og‘ir kimyoviy kuyish beradi.<br>⚠ Mis tuzlari zaharli — qo‘lqopda ishlang va ishdan keyin qo‘lingizni yuving. | Uchala buyumni yon paneldagi SHHV joyiga sudrab olib boring. | Siz himoyalandingiz. Bu darsda o‘yuvchi ishqor va alanga bilan ishlaysiz — ehtiyot bo‘ling. |
| 2 | `inspect` · Reaktivlarni ko‘zdan kechiring | Shtativdagi probirka va NaOH shishasi ustida kursorni ushlab, ularning tarkibini o‘qing. | `{"type":"inspect","kinds":["testTube","reagentBottle"]}`<br>kursor bilan ko‘rilgan: testTube, reagentBottle | ⚠ Hech qachon reaktiv shishasini ochiq qoldirmang va qopqoqlarini almashtirmang. | Probirka shtativ qisqichiga mahkamlangan. | Probirkada 2 ml 0,1 mol/l mis(II) sulfat — ko‘k eritma. Shishada 1 mol/l NaOH — rangsiz, lekin o‘yuvchi. |
| 3 | `precipitate` · Ishqor qo‘shing | Tomizgich bilan NaOH eritmasidan oling va probirkaga 2–3 tomchi tomizing. | `{"type":"reaction","reaction":"cuso4-naoh-precipitation"}`<br>reaksiya sodir bo‘ldi: cuso4-naoh-precipitation | ⚠ Tomizgichni probirka og‘zidan biroz yuqorida tuting, ichiga tushirmang.<br>⚠ NaOH sachrasa, darhol ko‘p suv bilan yuving va o‘qituvchiga ayting. | Tomizgichni NaOH shishasi og‘zida bosib turing — u to‘ladi; so‘ng probirka og‘zida bosing. | Tomchilar tushgan joyda havorang iviqsimon cho‘kma paydo bo‘ldi — bu mis(II) gidroksid Cu(OH)₂. U suvda erimaydi, shuning uchun eritmadan ajralib chiqadi. |
| 4 | `complete` · Misni to‘liq cho‘ktiring | Yana NaOH qo‘shing — jami 10 tomchi bo‘lsin, cho‘kma ustidagi eritma rangsizlanguncha. | `{"type":"add","substance":"naoh","to":"testTube","minDrops":10}`<br>NaOH → testTube, ≥10 tomchi (jami qo‘shilgan) | ⚠ Ortiqcha ishqor qo‘shmang — 10 tomchi yetarli; ishqor chiqindisi ham xavfli. | Maʼlumot oynasida probirkaga qo‘shilgan NaOH miqdorini kuzating. | Barcha Cu²⁺ ionlari cho‘kmaga o‘tdi: eritma rangsiz, tagida havorang cho‘kma. 0,2 mmol CuSO₄ uchun 0,4 mmol NaOH (8 tomchi) kerak edi. |
| 5 | `light` · Gorelkani yoqing | Gaz ventilini oching va gorelkani o‘t oldirgich bilan yoqing. | `{"type":"burner","state":"lit"}`<br>gorelka holati: lit | ⚠ Gorelkani reaktiv shishalaridan uzoqroqda, barqaror joyda yoqing.<br>⚠ Hech qachon yoqayotganda gorelka ustiga egilmang. | Avval ventil dastagini bosing, so‘ng 5 soniya ichida o‘t oldirgichni gorelka og‘ziga keltirib bosing. | Gorelka yondi. Hozircha alanga sariq — bunday alangada qizdirilgan probirka qurum bilan qorayadi. |
| 6 | `blue-flame` · Ko‘k alanga hosil qiling | Havo teshigini ochib, o‘rtacha ko‘k alanga hosil qiling. | `{"type":"burner","state":"blueFlame"}`<br>gorelka holati: blueFlame | ⚠ Probirkani kuchsiz ko‘k alangada qizdiring — juda kuchli alangada suyuqlik otilib chiqadi. | Gorelka trubkasidagi havo halqasini bosing. | Ko‘k alanga qurumsiz va issiq — probirkani qizdirish uchun mos. |
| 7 | `tongs` · Probirkani qisqich bilan oling | Qisqichni probirkaga olib borib qo‘ying — u probirkani ushlaydi. So‘ng probirkani shtativdan oling. | `{"type":"hold","kind":"testTube","with":"tongs"}`<br>testTube ushlangan: tongs | ⚠ Hech qachon qizdiriladigan probirkani qo‘l bilan ushlamang. | Qisqichni probirkaning yuqori qismiga tashlang. | Probirka qisqichda mahkam turibdi. Qisqich uzun — qo‘lingiz alangadan uzoqda bo‘ladi. |
| 8 | `heat` · Cho‘kmani qizdiring | Probirkani qisqichda tutib, ko‘k alanga ustida ohista qizdiring — cho‘kma qorayguncha. | `{"type":"reaction","reaction":"cuoh2-decomposition"}`<br>reaksiya sodir bo‘ldi: cuoh2-decomposition | ⚠ Probirka og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.<br>⚠ Probirkani alangada biroz harakatlantirib, bir tekis qizdiring — aks holda suyuqlik otilib chiqadi. | Probirka tagini alanga uchiga yaqinlashtiring. Kerak bo‘lsa vaqtni 5× ga tezlashtiring. | ≈80 °C dan yuqorida havorang cho‘kma qoraydi: Cu(OH)₂ → CuO + H₂O. Qora modda — mis(II) oksid. |
| 9 | `off` · Probirkani qaytaring va gorelkani o‘chiring | Issiq probirkani qisqich bilan shtativ qisqichiga qaytaring va gaz ventilini yopib, gorelkani o‘chiring. | `{"type":"burner","state":"off"}`<br>gorelka holati: off | ⚠ Hech qachon issiq probirkani stolga yoki sovuq suvga qo‘ymang — u yoriladi. | Probirkani shtativ qisqichiga yaqinlashtiring — u o‘z joyiga tushadi. Keyin gaz ventili dastagini bosing. | Gorelka o‘chdi. Probirka asta soviydi, qora CuO cho‘kmasi probirka tagiga cho‘kadi. |
| 10 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}`<br>test topshirildi | ⚠ Albatta mis birikmalari chiqindisini maxsus idishga to‘king — ular suv havzalari uchun zaharli. | Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing. | Barakalla! Siz cho‘kma olishni, ion almashinish tenglamasini yozishni va probirkani xavfsiz qizdirishni o‘rgandingiz. |

## 7. Nazariya
**Ion almashinish reaksiyalari.** Tuz va ishqor eritmalari aralashtirilganda ionlar “sherik almashadi”. Hosil bo‘lgan moddalardan biri suvda erimasa, u **cho‘kma** bo‘lib tushadi (tenglamada ↓ bilan belgilanadi).

Mis(II) sulfat eritmasi Cu²⁺ ionlari tufayli ko‘k rangda. NaOH qo‘shilganda Cu²⁺ va OH⁻ ionlari birikib, erimaydigan havorang **mis(II) gidroksid** hosil qiladi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Na⁺ va SO₄²⁻ ionlari eritmada qoladi.

**Miqdorlar.** Probirkada 2 ml 0,1 mol/l CuSO₄, yaʼni 0,2 mmol Cu²⁺ bor. Uni to‘liq cho‘ktirish uchun 0,4 mmol NaOH kerak — bu 1 mol/l eritmadan 0,4 ml (8 tomchi). Biz 10 tomchi qo‘shamiz: ozgina ortiqcha ishqor barcha misni cho‘ktiradi.

**Erimaydigan asoslar qizdirilganda parchalanadi.** Mis(II) gidroksid ≈80 °C dan yuqorida suv ajratib, qora **mis(II) oksidga** aylanadi: Cu(OH)₂ → CuO + H₂O. Ishqorlar (masalan, NaOH) esa qizdirilganda parchalanmaydi.

**Probirkani qizdirish qoidalari:** suyuqlik probirka hajmining 1/3 qismidan oshmasin; qisqichni probirkaning yuqori qismiga qo‘ying; avval butun probirkani alangada bir tekis isiting, keyin suyuqlikni yuqoridan pastga qarab qizdiring; og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.

## 8. Tenglamalar
- `CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄`
- `Cu²⁺ + 2OH⁻ → Cu(OH)₂↓`
- `Cu(OH)₂ → CuO + H₂O  (t° > 80 °C)`

## 9. Test (5 savol)
1. **CuSO₄ eritmasiga NaOH qo‘shilganda qanday cho‘kma hosil bo‘ladi?** (`q1`)
   - a) Oq NaCl
   - b) Havorang Cu(OH)₂ ✔
   - c) Qora CuO
   - d) Ko‘k CuSO₄
   - *Izoh:* Cu²⁺ va OH⁻ ionlari erimaydigan havorang mis(II) gidroksid hosil qiladi. Qora CuO faqat qizdirilganda hosil bo‘ladi.
2. **Koeffitsiyentni tanlang: CuSO₄ + ?NaOH → Cu(OH)₂↓ + Na₂SO₄** (`q2`)
   - a) 1
   - b) 2 ✔
   - c) 3
   - d) 4
   - *Izoh:* Cu(OH)₂ da 2 ta OH guruhi, Na₂SO₄ da 2 ta Na atomi bor — demak 2NaOH kerak.
3. **Havorang cho‘kma qizdirilganda nega qorayadi?** (`q3`)
   - a) Probirka shishasi kuyadi
   - b) Cu(OH)₂ parchalanib, qora CuO hosil bo‘ladi ✔
   - c) Alangadan qurum tushadi
   - d) Mis metall holatga o‘tadi
   - *Izoh:* Mis(II) gidroksid beqaror: ≈80 °C dan yuqorida Cu(OH)₂ → CuO + H₂O reaksiyasi boradi, CuO qora rangda.
4. **Probirkani qizdirishda qaysi qoida to‘g‘ri?** (`q4`)
   - a) Og‘zini o‘zingizga qarating — yaxshi ko‘rinadi
   - b) Probirkani to‘la quyib qizdiring
   - c) Og‘zini odamlardan uzoqqa qaratib, qisqichda bir tekis qizdiring ✔
   - d) Probirkani qo‘lda ushlab qizdiring
   - *Izoh:* Qizigan suyuqlik to‘satdan otilib chiqishi mumkin, shuning uchun og‘zini odamlardan uzoqqa qaratamiz, qisqich ishlatamiz va bir tekis qizdiramiz.
5. **Reaksiyadan keyin eritmada qaysi ionlar qoladi?** (`q5`)
   - a) Cu²⁺ va OH⁻
   - b) Na⁺ va SO₄²⁻ ✔
   - c) Cu²⁺ va SO₄²⁻
   - d) Hech qanday ion qolmaydi
   - *Izoh:* Cu²⁺ va OH⁻ cho‘kmaga o‘tdi; Na⁺ va SO₄²⁻ ionlari eritmada natriy sulfat sifatida qoladi.

## 10. O‘qituvchi uchun eslatmalar
- Hisob: 2 ml × 0,1 mol/l = 0,2 mmol Cu²⁺ → 0,4 mmol NaOH = 0,4 ml 1 mol/l = 8 tomchi. Dars 10 tomchi so‘raydi (0,5 mmol, ozgina ortiqcha). Cu(OH)₂ ≈ 19,5 mg, CuO ≈ 15,9 mg.
- Bu darsda NaOH 1 mol/l (3-darsdagidan 10 marta kuchli) — o‘yuvchi, ko‘zoynak shart.
- Haqiqatda NaOH yetishmaganda dastlab yashilroq asosli mis sulfat hosil bo‘lishi mumkin; ortiqcha NaOH bilan sof havorang Cu(OH)₂. Simulyatsiya faqat Cu(OH)₂ ni ko‘rsatadi.
- Ishqoriy suspenziyada Cu(OH)₂ ≈60–80 °C da qoraya boshlaydi, qaynashga yaqin tez qorayadi. Engine chegarasi: minTempC = 80.
- Qizdirishdan keyin issiq probirka shtativ qisqichiga qaytariladi — stolga emas.
- ΔH izohi: Cu(OH)₂ → CuO + H₂O uchun ≈ +50 kJ (suv bug‘ holida); suv suyuq qolsa ≈ +7 kJ. Probirkada issiqlik effekti sezilmaydi.

## 11. Ko‘p uchraydigan xatolar
- Probirka og‘zini o‘ziga yoki qo‘shnisiga qaratish.
- Probirkani qo‘lda ushlab qizdirish.
- Sariq alangada qizdirish — probirka qurum bilan qorayadi.
- Faqat probirka tagini kuchli qizdirish — suyuqlik otilib chiqadi.
- Havorang Cu(OH)₂ cho‘kmasini ko‘k CuSO₄ eritmasi yoki qora CuO bilan chalkashtirish.
- Tenglamada NaOH oldidagi 2 koeffitsiyentini unutish.
- Issiq probirkani stolga yotqizish yoki sovuq suvga tushirish.

## 12. Dasturchi uchun tekshiruv ro‘yxati
- Probirka `stand` ning `clamp` anchoriga biriktirilgan.
- `reaction` cuso4-naoh-precipitation birinchi NaOH tomchisida bajariladi; keyingi qadam `add` naoh ≥ 10 tomchi (jami, dars boshidan).
- `hold` testTube with tongs: qisqich probirkaga tashlanganda probirka qisqichdan (clamp) ajraladi va qisqich bilan ko‘chadi.
- Probirka alangada qisqichda ushlanganda samarali quvvat ≈40 W (250 W emas): 2,5 ml 80 °C ga 1× da ≈10–20 soniyada yetadi.
- `reaction` cuoh2-decomposition: Cu(OH)₂ bor va harorat ≥ 80 °C.
- Qadamlar soni: 10; har qadamda ≥ 1 xavfsizlik qatori, maslahat va kuzatuv bor; test: 5 savol × 4 variant.
