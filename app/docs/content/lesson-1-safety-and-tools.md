# Dars 1 — Laboratoriya xavfsizligi va asboblar

> ru: Техника безопасности и оборудование · en: Lab safety and equipment
> id: `safety-and-tools` · tartib: 1 · davomiyligi: 15 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai (engine shu faylni o‘qiydi): `src/content/chemistry/lessons/safety-and-tools.ts`. Bu hujjat undan yaratilgan va u bilan bir xil; ru/en matnlar TS faylda.

## 1. Maqsad
Himoya vositalarini kiyasiz, asosiy asboblar bilan tanishasiz va gaz gorelkani to‘g‘ri yoqish, sozlash va o‘chirishni o‘rganasiz.

Birinchi dars — kirish. O‘quvchi SHHV kiyadi, asosiy asboblarni hover inspektor orqali tanib oladi, stakanni uchoyoqqa qo‘yadi va gaz gorelkani to‘g‘ri tartibda yoqadi, ko‘k alangaga o‘tkazadi va o‘chiradi.

## 2. Taʼlimiy natijalar
Dars oxirida o‘quvchi:
- Laboratoriyada xavfsiz ishlash qoidalarini bilish
- Shaxsiy himoya vositalarini to‘g‘ri kiyish
- Asosiy asboblarni nomi va vazifasi bo‘yicha tanish
- Gaz gorelkani yoqish, alangani sozlash va o‘chirish

## 3. Jihozlar
| EquipmentKind | Nomi | Soni | Vazifasi | O‘lchami (w×h) |
|---|---|---|---|---|
| `labCoat` | laboratoriya xalati | 1 | SHHV — kiyim va terini himoya qiladi | 120×140 |
| `goggles` | himoya ko‘zoynagi | 1 | SHHV — ko‘zni himoya qiladi | 120×60 |
| `gloves` | qo‘lqop (nitril) | 1 | SHHV — qo‘lni kimyoviy moddalardan himoya qiladi (issiqdan emas!) | 110×90 |
| `tripod` | uchoyoq (sim to‘r bilan) | 1 | idishni alanga ustida tutadi | 180×200 |
| `bunsenBurner` | gaz gorelka | 1 | issiqlik manbai (ko‘k alanga ≈250 W, sariq ≈120 W) | 120×160 |
| `igniter` | o‘t oldirgich (pyezo) | 1 | gorelkani yoqish | 40×190 |
| `beaker` | kimyoviy stakan (250 ml) | 1 | suyuqlikni isitish | 120×150 |
| `thermometer` | termometr (−10…110 °C) | 1 | haroratni o‘lchash | 24×300 |
| `tongs` | qisqich | 1 | issiq idishni ushlash | 60×240 |
| `testTubeRack` | probirka tagligi (6 uya) | 1 | probirkalarni tik saqlaydi | 260×150 |
| `testTube` | probirka (25 ml) | 1 | oz miqdordagi moddalar bilan tajriba | 44×230 |
| `dropper` | tomizgich (pipetka, 2 ml) | 1 | tomchilab qo‘shish, 1 tomchi = 0,05 ml | 30×160 |

## 4. Reagentlar
Oldindan to‘ldirilgan idishlar (`BenchItem.contents`):

| Idish (id) | Modda | Formula | Hajm | Konsentratsiya | Holati |
|---|---|---|---|---|---|
| beaker | Suv | H₂O | 50 ml | — | suyuq |

Reagentlar javoni (`reagents`): Suv (H₂O).

## 5. Stol joylashuvi (`bench`)
Sahna 1600×900, stol sathi y = 760. Stolda turgan buyum: y = 760 − h. Buyumlar x = 0–1100 oralig‘ida, bir-birini qoplamaydi (istisno: gorelka uchoyoq ostida — ataylab). Biriktirilgan buyumlarning x/y taxminiy, engine ularni ota-buyum anchori bo‘yicha qayta hisoblaydi. x, y — buyumning chap yuqori burchagi.

| id | kind | x | y | w×h | Biriktirilgan (attachedTo) | Tarkibi | Yorliq |
|---|---|---|---|---|---|---|---|
| coat | `labCoat` | 20 | 620 | 120×140 | stolda | — | — |
| goggles | `goggles` | 150 | 700 | 120×60 | stolda | — | — |
| gloves | `gloves` | 280 | 670 | 110×90 | stolda | — | — |
| tripod | `tripod` | 400 | 560 | 180×200 | stolda | — | — |
| burner | `bunsenBurner` | 420 | 600 | 120×160 | stolda | — | — |
| igniter | `igniter` | 590 | 570 | 40×190 | stolda | — | — |
| beaker | `beaker` | 640 | 610 | 120×150 | stolda | H₂O: 50 ml | — |
| thermo | `thermometer` | 688 | 447 | 24×300 | beaker · `mouth` | — | — |
| tongs | `tongs` | 770 | 520 | 60×240 | stolda | — | — |
| rack | `testTubeRack` | 840 | 610 | 260×150 | stolda | — | — |
| tube1 | `testTube` | 848 | 505 | 44×230 | rack · `slot1` | — | — |
| dropper | `dropper` | 855 | 350 | 30×160 | tube1 · `mouth` | — | — |

## 6. Qadamlar
Har bir qadamning `goal` maydoni engine tomonidan har tikda tekshiriladi (faqat `StepGoal` turlari).

| # | id · sarlavha | Ko‘rsatma | Goal (mashina tekshiruvi) | Xavfsizlik | Maslahat | Kuzatuv (bajarilganda) |
|---|---|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["labCoat","goggles","gloves"]}`<br>kiyilgan: labCoat, goggles, gloves | ⚠ Albatta xalat tugmalarini qadang va uzun sochni yig‘ib bog‘lang.<br>⚠ Hech qachon laboratoriyada ovqatlanmang va ichimlik ichmang. | Buyumlarni bittadan SHHV joyiga olib boring yoki “Kiyish” tugmasini bosing. Kiyilgan buyum xira ko‘rinadi. | Siz himoyalandingiz: ko‘zoynak ko‘zni sachrashdan, xalat kiyimni, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect-main` · Asosiy asboblar bilan tanishing | Gaz gorelka, o‘t oldirgich, uchoyoq, kimyoviy stakan, termometr va qisqich ustida kursorni ushlab turing va maʼlumot oynasini o‘qing. | `{"type":"inspect","kinds":["bunsenBurner","igniter","tripod","beaker","thermometer","tongs"]}`<br>kursor bilan ko‘rilgan: bunsenBurner, igniter, tripod, beaker, thermometer, tongs | ⚠ Hech qachon notanish asbobni ishlatmang — avval uning vazifasini bilib oling.<br>⚠ Albatta shisha idishni ehtiyot bilan ushlang; darz ketgan idishni ishlatmang. | Sensorli ekranda buyumni bosib turing. Klaviaturada buyumlar orasida Tab tugmasi bilan o‘ting. | Gorelka issiqlik beradi, o‘t oldirgich uni yoqadi, uchoyoq idishni alanga ustida tutadi, termometr haroratni o‘lchaydi, qisqich esa issiq idishni olish uchun kerak. |
| 3 | `inspect-small` · Probirka va tomizgich bilan tanishing | Probirka, probirka tagligi va tomizgich ustida kursorni ushlab turing. | `{"type":"inspect","kinds":["testTube","testTubeRack","dropper"]}`<br>kursor bilan ko‘rilgan: testTube, testTubeRack, dropper | ⚠ Probirkani faqat taglikda yoki qisqichda saqlang — stolga yotqizsangiz, dumalab tushib sinadi. | Tomizgich probirka ichida turibdi, probirka esa taglikning birinchi uyasida. | Probirkada oz miqdordagi moddalar bilan tajriba qilinadi, taglik probirkalarni tik ushlaydi, tomizgich esa suyuqlikni tomchilab qo‘shadi (1 tomchi ≈ 0,05 ml). |
| 4 | `beaker-on-tripod` · Stakanni uchoyoqqa qo‘ying | Suvli kimyoviy stakanni sudrab, uchoyoqdagi sim to‘r ustiga qo‘ying. | `{"type":"place","kind":"beaker","on":"tripod","anchor":"top"}`<br>beaker → tripod (top) | ⚠ Hech qachon bo‘sh shisha idishni qizdirmang — shuning uchun stakanda suv bor.<br>⚠ Albatta idishni sim to‘rning o‘rtasiga qo‘ying, aks holda u ag‘darilishi mumkin. | Stakanni uchoyoqning yuqori qismiga yaqinlashtiring — u o‘z joyiga o‘zi tushadi. Termometr stakan bilan birga ko‘chadi. | Stakan sim to‘r ustida barqaror turibdi. Sim to‘r alanga issiqligini idish tagiga bir tekis taqsimlaydi va shishani yorilishdan saqlaydi. |
| 5 | `gas-on` · Gazni oching | Havo teshigi yopiqligini tekshiring, so‘ng gorelkaning gaz ventilini oching. | `{"type":"burner","state":"gasOn"}`<br>gorelka holati: gasOn | ⚠ Gazni ochgach, 5 soniya ichida yoqing; yonmasa, ventilni yoping va xonani shamollating.<br>⚠ Gaz hidini sezsangiz, darhol ventilni yoping va o‘qituvchiga xabar bering. | Gorelka asosidagi ventil dastagini bosing. Gaz ochilganda shivillagan ovoz eshitiladi. | Gaz shlang orqali gorelkaga oqmoqda. Metan rangsiz, uni ko‘rib bo‘lmaydi — uni darhol yoqish kerak. |
| 6 | `light` · Gorelkani yoqing | O‘t oldirgichni gorelka og‘ziga yaqinlashtiring va uchqun chiqarish uchun bosing. | `{"type":"burner","state":"lit"}`<br>gorelka holati: lit | ⚠ Hech qachon gorelka ustiga egilmang; yoqayotganda boshingizni chetda tuting.<br>⚠ Albatta himoya ko‘zoynagida yoqing. | O‘t oldirgich uchini gorelka og‘ziga deyarli tekkizing, so‘ng bosing. Gaz ochiq bo‘lishi kerak. | Sariq, nurli alanga yondi. Havo teshigi yopiq — gazga havo kam aralashadi, yonish to‘liq emas, cho‘g‘langan qurum zarralari sariq nur sochadi. |
| 7 | `blue-flame` · Ko‘k alanga hosil qiling | Havo teshigini asta-sekin oching — alanga ko‘k va shovqinli bo‘lsin. | `{"type":"burner","state":"blueFlame"}`<br>gorelka holati: blueFlame | ⚠ Ko‘k alanga yaxshi ko‘rinmaydi — hech qachon qo‘lingizni gorelka ustidan o‘tkazmang.<br>⚠ Qizdirmayotgan paytda havo teshigini yopib qo‘ying — sariq alanga yaxshi ko‘rinadi. | Gorelka trubkasidagi havo halqasini bosing — har bosishda teshik kengroq ochiladi. | Alanga ko‘k bo‘ldi, ichida och ko‘k konus ko‘rinmoqda. Havo yetarli — metan to‘liq yonadi; eng issiq joy ichki konus uchidan sal yuqorida (≈1500 °C). |
| 8 | `off` · Gorelkani o‘chiring | Gaz ventilini to‘liq yopib, gorelkani o‘chiring. | `{"type":"burner","state":"off"}`<br>gorelka holati: off | ⚠ Hech qachon yonib turgan gorelkani qarovsiz qoldirmang.<br>⚠ O‘chirilgan gorelka, uchoyoq va stakan hali issiq — ularni qo‘l bilan ushlamang. | Gaz ventili dastagini yana bir marta bosing. | Gaz oqimi to‘xtadi va alanga o‘chdi. Yonish uchun yoqilg‘i, kislorod va issiqlik kerak — yoqilg‘ini to‘xtatish alangani o‘chirishning eng xavfsiz yo‘li. |
| 9 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}`<br>test topshirildi | ⚠ Albatta ish joyini tartibga keltiring va qo‘lingizni sovunlab yuving. | Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing. | Tabriklaymiz! Siz laboratoriyada xavfsiz ishlash asoslarini o‘zlashtirdingiz. |

## 7. Nazariya
**Laboratoriya qoidalari.** Laboratoriyada ovqatlanish, ichish va moddalarni tatib ko‘rish qatʼiyan man etiladi. Uzun sochni yig‘ib bog‘lang, sumkalarni stoldan olib qo‘ying. Tajribani faqat o‘qituvchi ruxsati bilan va ko‘rsatmani oxirigacha o‘qib boshlang.

**Shaxsiy himoya vositalari (SHHV).** Himoya ko‘zoynagi ko‘zni sachrashdan, laboratoriya xalati kiyim va terini, qo‘lqop esa qo‘lni kimyoviy moddalardan saqlaydi. Oddiy nitril qo‘lqop issiqdan himoya qilmaydi — issiq idishni faqat qisqich bilan oling.

**Favqulodda vaziyatlar.** O‘t o‘chirgich, yong‘inga qarshi adyol, ko‘z yuvish moslamasi va birinchi yordam qutisi qayerda ekanini oldindan biling. Ko‘zga modda tushsa, kamida 15 daqiqa toza suv bilan yuving. Har qanday hodisa haqida o‘qituvchiga darhol xabar bering.

**Gaz gorelka** tabiiy gaz (metan) va havo aralashmasini yoqadi. Havo teshigi yopiq bo‘lsa, alanga sariq, nurli (≈1000 °C) va qurumli bo‘ladi; u yaxshi ko‘rinadi, shuning uchun “kutish alangasi” sifatida ishlatiladi. Havo teshigi ochilsa, yonish to‘liq bo‘ladi: alanga ko‘k, shovqinli va eng issiq (ichki konus uchidan sal yuqorida ≈1500 °C).

**Gorelkani yoqish tartibi:** havo teshigini yoping → gaz ventilini oching → darhol (5 soniya ichida) o‘t oldirgichni gorelka og‘ziga keltirib yoqing → havo teshigini ochib, alangani ko‘k qiling. O‘chirish uchun gaz ventilini to‘liq yoping. Yonib turgan gorelkani hech qachon qarovsiz qoldirmang.

## 8. Tenglamalar
- `CH₄ + 2O₂ → CO₂ + 2H₂O`

## 9. Test (5 savol)
1. **Tajribani boshlashdan oldin birinchi navbatda nima qilinadi?** (`q1`)
   - a) Gorelkani yoqish
   - b) Ko‘zoynak, xalat va qo‘lqopni kiyish ✔
   - c) Reaktivlarni hidlab ko‘rish
   - d) Idishlarni yuvish
   - *Izoh:* SHHV tajriba boshlanishidan oldin kiyiladi: sachrash yoki alanga istalgan paytda bo‘lishi mumkin.
2. **Gaz gorelkaning qaysi alangasi eng issiq?** (`q2`)
   - a) Sariq nurli alanga (havo teshigi yopiq)
   - b) Ko‘k alanga (havo teshigi ochiq) ✔
   - c) Ikkalasi bir xil
   - d) Qizil alanga
   - *Izoh:* Havo teshigi ochiq bo‘lsa, gaz to‘liq yonadi: ko‘k alanga ≈1500 °C gacha qiziydi, sariq alanga esa ≈1000 °C atrofida va qurum chiqaradi.
3. **Gaz gorelkani yoqishning to‘g‘ri tartibi qaysi?** (`q3`)
   - a) Havo teshigini yopish → gazni ochish → darhol yoqish ✔
   - b) Gazni ochish → 1 daqiqa kutish → yoqish
   - c) Havo teshigini to‘liq ochish → gazni ochish → yoqish
   - d) Gazni ochish → gorelka ustiga egilib tekshirish → yoqish
   - *Izoh:* Havo teshigi yopiq bo‘lsa, gorelka oson yonadi, alanga ko‘rinadi va trubka ichiga “sakrab” o‘tmaydi. Yonmagan gaz uzoq oqsa, portlovchi aralashma hosil bo‘ladi.
4. **Qizdirilgan stakanni qanday olish kerak?** (`q4`)
   - a) Nitril qo‘lqopdagi qo‘l bilan
   - b) Qisqich bilan ✔
   - c) Ho‘l latta bilan
   - d) Termometrdan ushlab
   - *Izoh:* Issiq shisha tashqi ko‘rinishidan sovuq shishadan farq qilmaydi, ammo qattiq kuydiradi. Nitril qo‘lqop issiqdan himoya qilmaydi, ho‘l latta esa bug‘ bilan kuydiradi.
5. **Ko‘zga kimyoviy modda sachrasa, nima qilish kerak?** (`q5`)
   - a) Ko‘zni ishqalash
   - b) Kamida 15 daqiqa suv bilan yuvish va o‘qituvchiga aytish ✔
   - c) Hech narsa qilmaslik — o‘zi o‘tib ketadi
   - d) Ko‘zni yopib, ishni davom ettirish
   - *Izoh:* Ko‘p miqdordagi toza suv moddani yuvib, suyultiradi. Ishqalash zararni kuchaytiradi; o‘qituvchi birinchi yordam ko‘rsatadi.

## 10. O‘qituvchi uchun eslatmalar
- Darsni haqiqiy laboratoriyadagi o‘t o‘chirgich, yong‘inga qarshi adyol, ko‘z yuvish moslamasi va birinchi yordam qutisi qayerdaligini ko‘rsatishdan boshlang.
- Gorelka boshidanoq uchoyoq ostida turibdi (bu ataylab: uchoyoq oyoqlari ochiq). Stakan qo‘yilgach u alanga ustida bo‘ladi.
- Stakanda 50 ml suv bor — “bo‘sh shisha idishni qizdirmang” qoidasini ko‘rsatish uchun. Termometr stakanga biriktirilgan va u bilan birga ko‘chadi.
- Tomizgich probirka ichida turibdi (testTube.mouth anchor) — bu stolda joy tejash uchun.
- Yoqish tartibi turli maktablarda biroz farq qilishi mumkin (baʼzan avval olov, keyin gaz). Simulyatsiyada: havo teshigi yopiq → gaz → 5 soniya ichida o‘t oldirgich. Buni o‘quvchilarga aniq aytib bering.
- Sariq alanga ≈1000 °C va qurumli, ko‘k alanga ichki konus uchidan sal yuqorida ≈1500 °C. Qizdirmayotganda gorelka sariq “kutish alangasi”da qoldiriladi.
- Nitril qo‘lqop issiqdan himoya qilmaydi — bu fikr 2- va 4-darslarda ham takrorlanadi.

## 11. Ko‘p uchraydigan xatolar
- Gazni ochib, uzoq kutish (5 soniyadan ortiq yonmagan gaz) — engine ogohlantiradi.
- Ko‘zoynaksiz gorelka yoqish — engine ogohlantiradi.
- Havo teshigi to‘liq ochiq holda yoqish — alanga trubka ichiga “sakrab” o‘tishi (strike back) mumkin.
- Ko‘k alangani ko‘rinmagani uchun “o‘chgan” deb o‘ylab, qo‘lni gorelka ustidan o‘tkazish.
- Gorelkani o‘chirmay darsni tugatish.
- Qizigan stakan, uchoyoq yoki gorelka trubkasini qo‘l bilan ushlash.

## 12. Dasturchi uchun tekshiruv ro‘yxati
- `inspect` qadami: 6 ta tur (bunsenBurner, igniter, tripod, beaker, thermometer, tongs) har biri kamida bir marta hover/fokus qilinganda bajariladi.
- `place` beaker → tripod `top`: termometr (beaker `mouth`ga biriktirilgan) stakan bilan birga ko‘chishi kerak.
- Gorelka holatlari ketma-ket: `gasOn` → `lit` → `blueFlame` → `off`. `off` faqat shu qadam faol bo‘lganda tekshiriladi (dars boshida gorelka ham o‘chiq).
- Gorelka yonib turganda stakandagi 50 ml suv biroz isiydi — bu normal.
- Qadamlar soni: 9; har qadamda ≥ 1 xavfsizlik qatori, maslahat va kuzatuv bor; test: 5 savol × 4 variant.
