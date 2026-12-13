# Reaksiyalar (`ReactionDef`)

> Maʼlumotlar manbai: `src/content/chemistry/reactions.ts`. `deltaH_kJ` — yozilgan tenglama bo‘yicha 1 mol reaksiya uchun entalpiya (manfiy = ekzotermik). Bu hujjat TS fayldan yaratilgan.

## `h2-o2-combustion` — 2H₂ + O₂ → 2H₂O

| Maydon | Qiymat |
|---|---|
| Dastlabki moddalar | 2 × H₂ (`h2`), 1 × O₂ (`o2`) |
| Mahsulotlar | 2 × H₂O (`water`) |
| Sharoit | `{"ignition":true}` |
| ΔH, kJ | -483,6 (ekzotermik) |
| Effektlar | `pop` (“paq” ovozi), `flash` (chaqnash), `heat` (issiqlik), `condensation` (kondensatsiya (tomchilar)) |

**Kuzatuv:** Keskin “paq” ovozi eshitiladi va qisqa chaqnash ko‘rinadi; probirkaning ichki devori terlaydi — mayda suv tomchilari paydo bo‘ladi.

**Tushuntirish:** Vodorod kislorod bilan juda tez birikadi (portlab yonadi): 2H₂ + O₂ → 2H₂O. Ko‘p issiqlik ajraladi (483,6 kJ), hosil bo‘lgan suv bug‘i sovuq shishada kondensatsiyalanadi.

**Izohlar:**
- ΔH = −483,6 kJ suv **bug‘** holida hosil bo‘lganda (2 × −241,8). Suyuq suv uchun −571,6 kJ.
- Mahsulot `water` (suyuq) deb yozilgan: bug‘ sovuq shishada tomchilarga aylanadi.
- 25 ml probirka, 2 : 1 aralashma, 22 °C: 16,7 ml H₂ = 0,69 mmol → 0,69 mmol H₂O ≈ 0,012 g; issiqlik ≈ 0,17 kJ.
- Engine: yonayotgan cho‘p yoki o‘t oldirgich uchi H₂ + O₂ bor idish og‘ziga 30 birlik ichida → pop tovushi, PopFlash, kondensatsiya. Cheklovchi reagent bo‘yicha hisoblanadi.
- Darsda ishlatiladi: 5-dars (`water-synthesis`).

## `hcl-naoh-neutralization` — HCl + NaOH → NaCl + H₂O

| Maydon | Qiymat |
|---|---|
| Dastlabki moddalar | 1 × HCl (`hcl`), 1 × NaOH (`naoh`) |
| Mahsulotlar | 1 × NaCl (`nacl`), 1 × H₂O (`water`) |
| Sharoit | `{"inSolution":true}` |
| ΔH, kJ | -57,3 (ekzotermik) |
| Effektlar | `heat` (issiqlik), `colorChange` (rang o‘zgarishi) |

**Kuzatuv:** Tashqi o‘zgarish deyarli sezilmaydi, eritma biroz iliydi. Fenolftalein bo‘lsa, oxirgi tomchidan keyin pushti rang yo‘qoladi.

**Tushuntirish:** Kislotaning H⁺ ionlari ishqorning OH⁻ ionlari bilan suv hosil qiladi: H⁺ + OH⁻ → H₂O. Miqdorlar teng bo‘lganda muhit neytral (pH = 7), eritmada osh tuzi qoladi.

**Izohlar:**
- Kuchli kislota + kuchli ishqor: H⁺ + OH⁻ → H₂O, ΔH ≈ −57,3 kJ (1 mol suv uchun, darslik qiymati).
- 2 ml 0,1 mol/l NaOH (0,2 mmol) → ≈11 J → 4 ml eritma 1 °C dan kam isiydi (sezilmaydi).
- Rang o‘zgarishi indikator orqali (fenolftalein pH ≤ 8,2 da rangsiz).
- Darsda ishlatiladi: 3-dars (`indicators`).

## `cuso4-naoh-precipitation` — CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄

| Maydon | Qiymat |
|---|---|
| Dastlabki moddalar | 1 × CuSO₄ (`cuso4`), 2 × NaOH (`naoh`) |
| Mahsulotlar | 1 × Cu(OH)₂ (`cuoh2`), 1 × Na₂SO₄ (`na2so4`) |
| Sharoit | `{"inSolution":true}` |
| ΔH, kJ | -52 (ekzotermik) |
| Effektlar | `precipitate` (cho‘kma), `colorChange` (rang o‘zgarishi) |

**Kuzatuv:** Tomchi tushgan joyda darhol havorang iviqsimon cho‘kma hosil bo‘ladi; NaOH yetarli bo‘lsa, eritmaning ko‘k rangi yo‘qoladi.

**Tushuntirish:** Cu²⁺ ionlari OH⁻ ionlari bilan suvda erimaydigan mis(II) gidroksid hosil qiladi: Cu²⁺ + 2OH⁻ → Cu(OH)₂↓. Na⁺ va SO₄²⁻ ionlari eritmada qoladi.

**Izohlar:**
- ΔH ≈ −52 kJ (taxminiy) — standart hosil bo‘lish entalpiyalaridan: CuSO₄(aq) −844,5; NaOH(aq) −470,1; Cu(OH)₂(s) −449,8; Na₂SO₄(aq) −1387,1 kJ/mol. Ion tenglama bo‘yicha ≈ −55 kJ.
- 2 ml 0,1 mol/l CuSO₄ (0,2 mmol) uchun 0,4 mmol NaOH kerak = 8 tomchi 1 mol/l NaOH.
- Engine: eritmada reagentlar uchrashganda darhol, cheklovchi reagent bo‘yicha; Cu(OH)₂ — erimaydigan qattiq modda → `precipitate`, `cloudiness`.
- Darsda ishlatiladi: 4-dars (`precipitation`).

## `cuoh2-decomposition` — Cu(OH)₂ → CuO + H₂O

| Maydon | Qiymat |
|---|---|
| Dastlabki moddalar | 1 × Cu(OH)₂ (`cuoh2`) |
| Mahsulotlar | 1 × CuO (`cuo`), 1 × H₂O (`water`) |
| Sharoit | `{"minTempC":80}` |
| ΔH, kJ | 50 (endotermik) |
| Effektlar | `colorChange` (rang o‘zgarishi), `precipitate` (cho‘kma) |

**Kuzatuv:** Qizdirilganda havorang cho‘kma asta-sekin qorayadi — qora mis(II) oksid hosil bo‘ladi.

**Tushuntirish:** Mis(II) gidroksid beqaror asos: ≈80 °C dan yuqorida suv ajratib parchalanadi: Cu(OH)₂ → CuO + H₂O. Reaksiya issiqlik yutadi (endotermik).

**Izohlar:**
- ΔH ≈ +50 kJ suv bug‘ bo‘lib chiqqanda (−157,3 − 241,8 + 449,8 ≈ +51). Suv suyuq qolsa ≈ +7 kJ. Ikkala holda ham probirkadagi issiqlik effekti juda kichik.
- Sharoit: minTempC = 80 (Cu(OH)₂ ≈80 °C dan parchalanadi; ishqoriy suspenziyada qaynashga yaqin tez qorayadi).
- Engine: idishda Cu(OH)₂ bor va harorat ≥ 80 °C bo‘lsa, asta-sekin CuO ga aylantiradi (cho‘kma rangi #7fb6e6 → #1b1b1b).
- Darsda ishlatiladi: 4-dars (`precipitation`).

## `methane-combustion` — CH₄ + 2O₂ → CO₂ + 2H₂O

| Maydon | Qiymat |
|---|---|
| Dastlabki moddalar | 1 × CH₄ (`methane`), 2 × O₂ (`o2`) |
| Mahsulotlar | 2 × H₂O (`water`) |
| Sharoit | `{"ignition":true}` |
| ΔH, kJ | -890 (ekzotermik) |
| Effektlar | `heat` (issiqlik), `condensation` (kondensatsiya (tomchilar)) |

**Kuzatuv:** Gorelkada barqaror alanga yonadi; sovuq stakan tagi dastlab terlaydi — suv tomchilari paydo bo‘ladi.

**Tushuntirish:** Metan havo kislorodida yonadi: CH₄ + 2O₂ → CO₂ + 2H₂O, bunda 890 kJ issiqlik ajraladi. Havo teshigi ochiq bo‘lsa yonish to‘liq — alanga ko‘k va eng issiq bo‘ladi.

**Izohlar:**
- To‘liq tenglama: CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −890 kJ (suyuq suv; bug‘ holida −802 kJ).
- **CO₂ `SubstanceId` emas**, shuning uchun `products` da faqat suv (2 mol) ko‘rsatilgan — ataylab; CO₂ havoga chiqib ketadi deb hisoblanadi. Shu sababli bu reaksiyada atomlar balansi maʼlumotlar darajasida to‘liq emas.
- Bu gorelka gazining yonishi; idish ichidagi reaksiya emas. Kuzatuv: sovuq stakan tagi dastlab terlaydi.
- Darsda ishlatiladi: 1- va 2-dars nazariyasi (gorelka).

## Qo‘shimcha reaksiyalar (kirish laboratoriya ishlari, 2026-12-10)
| ReactionId | Tenglama | ΔH, kJ | Belgilar | Izoh |
|---|---|---|---|---|
| `na2co3-hcl-gas` | Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑ | ≈ −2 | gaz | kislota ortiqcha bo‘lganda; ΔfH° (aq) bo‘yicha |
| `agno3-nacl-precipitation` | AgNO₃ + NaCl → AgCl↓ + NaNO₃ | −65,4 | oq cho‘kma | xloridlarga sifat reaksiyasi |
| `cuso4-na2co3-precipitation` | 2CuSO₄ + 2Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + 2Na₂SO₄ + CO₂↑ | ≈ +70 | ko‘kimtir-yashil cho‘kma, gaz | sinov ishida soda + CuSO₄ aralashtirilsa |
