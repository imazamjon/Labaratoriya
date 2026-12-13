# Moddalar (`SubstanceDef`)

> Maʼlumotlar manbai: `src/content/chemistry/substances.ts` (engine shu faylni o‘qiydi). Bu hujjat undan yaratilgan.

## Kelishuvlar
- **molarMass** — g/mol (IUPAC atom massalari, 0,01 gacha yaxlitlangan).
- **density** — g/ml. Suyuq/qattiq moddalar 20–25 °C da. **Gazlar 22 °C va 101,3 kPa da** (molyar hajm 24220 ml/mol, `MOLAR_VOLUME_ML`), shuning uchun `ml = mol × M / density` gazlar uchun ham to‘g‘ri. Suvli eritmadagi moddalarda density yo‘q — engine erigan modda mol + suv ml ni alohida hisoblaydi (`contents: { ml, molL }`).
- **color** — idishdagi rangi. Rangsiz erigan moddalar suv rangini oladi (`WATER_COLOR`), shuning uchun aralashma rang bermaydi. CuSO₄ rangi ≈0,1 mol/l uchun. Cho‘kmalar (Cu(OH)₂, CuO) — qattiq rang + `opacity`.
- **indicatorColors** (qo‘shimcha maydon) — indikator rangi pH bo‘yicha: pH ≤ upToPH bo‘lgan birinchi oraliq. Indikator intensiv bo‘yoq — 1 tomchidan rang to‘liq ko‘rinadi.
- **acidBase** (qo‘shimcha maydon) — kuchli kislota/ishqor: 1 mol moddadan ajraladigan H⁺ yoki OH⁻ mol soni (pH hisoblash uchun).

## Jadval
| id | Formula | uz | ru | en | Holati | M, g/mol | Zichlik, g/ml | Rang (CSS) | Xavflar |
|---|---|---|---|---|---|---|---|---|---|
| `water` | H₂O | Suv | Вода | Water | suyuq | 18,02 | 0,998 | `rgba(200,225,240,0.25)` | — |
| `h2` | H₂ | Vodorod | Водород | Hydrogen | gaz | 2,016 | 0,0000832 | `rgba(255,255,255,0)` | yonuvchan, portlovchi |
| `o2` | O₂ | Kislorod | Кислород | Oxygen | gaz | 32 | 0,001321 | `rgba(255,255,255,0)` | oksidlovchi |
| `air` | N₂ + O₂ | Havo | Воздух | Air | gaz | 28,96 | 0,001196 | `rgba(255,255,255,0)` | — |
| `steam` | H₂O | Suv bug‘i | Водяной пар | Steam (water vapour) | gaz | 18,02 | 0,000588 | `rgba(245,248,250,0.6)` | issiq |
| `hcl` | HCl | Xlorid kislota | Соляная кислота | Hydrochloric acid | suvli eritma | 36,46 | — | `rgba(200,225,240,0.25)` | o‘yuvchi, taʼsirlovchi |
| `naoh` | NaOH | Natriy gidroksid | Гидроксид натрия | Sodium hydroxide | suvli eritma | 40 | — | `rgba(200,225,240,0.25)` | o‘yuvchi |
| `nacl` | NaCl | Natriy xlorid (osh tuzi) | Хлорид натрия (поваренная соль) | Sodium chloride (table salt) | suvli eritma | 58,44 | — | `rgba(200,225,240,0.25)` | — |
| `cuso4` | CuSO₄ | Mis(II) sulfat | Сульфат меди(II) | Copper(II) sulfate | suvli eritma | 159,61 | — | `rgba(70,140,220,0.45)` | zaharli, taʼsirlovchi |
| `cuoh2` | Cu(OH)₂ | Mis(II) gidroksid | Гидроксид меди(II) | Copper(II) hydroxide | qattiq | 97,56 | 3,37 | `#7fb6e6` (opacity 0,85) | zaharli, taʼsirlovchi |
| `cuo` | CuO | Mis(II) oksid | Оксид меди(II) | Copper(II) oxide | qattiq | 79,55 | 6,31 | `#1b1b1b` (opacity 0,95) | zaharli |
| `na2so4` | Na₂SO₄ | Natriy sulfat | Сульфат натрия | Sodium sulfate | suvli eritma | 142,04 | — | `rgba(200,225,240,0.25)` | — |
| `phenolphthalein` | C₂₀H₁₄O₄ | Fenolftalein | Фенолфталеин | Phenolphthalein | suvli eritma | 318,33 | — | `rgba(200,225,240,0.25)` | zaharli, yonuvchan |
| `litmus` | HLit | Lakmus | Лакмус | Litmus | suvli eritma | 212 | — | `rgba(120,70,160,0.55)` | — |
| `universal-indicator` | HIn | Universal indikator | Универсальный индикатор | Universal indicator | suvli eritma | 300 | — | `rgba(60,160,80,0.55)` | yonuvchan |
| `methane` | CH₄ | Metan (tabiiy gaz) | Метан (природный газ) | Methane (natural gas) | gaz | 16,04 | 0,000662 | `rgba(255,255,255,0)` | yonuvchan, portlovchi |

## Tavsiflar (inspektor uchun, uz)
- **Suv (H₂O)** — Rangsiz, hidsiz suyuqlik. Normal bosimda 100 °C da qaynaydi, 0 °C da muzlaydi; ko‘p moddalar uchun erituvchi.
- **Vodorod (H₂)** — Eng yengil gaz, rangsiz va hidsiz. Havo yoki kislorod bilan aralashmasi yondirilganda portlaydi (qaldiroq gaz).
- **Kislorod (O₂)** — Rangsiz, hidsiz gaz, havoning taxminan 21 foizini tashkil qiladi. O‘zi yonmaydi, lekin yonishni kuchli quvvatlaydi.
- **Havo (N₂ + O₂)** — Gazlar aralashmasi: taxminan 78 % azot (N₂) va 21 % kislorod (O₂). “Bo‘sh” idishlar aslida havo bilan to‘la.
- **Suv bug‘i (H₂O)** — Gaz holatidagi suv. Haqiqiy bug‘ ko‘rinmaydi; oq “bulut” — havoda sovib kondensatsiyalangan mayda tomchilar. Bug‘ qattiq kuydiradi!
- **Xlorid kislota (HCl)** — Vodorod xloridning suvdagi eritmasi, kuchli kislota. Darsda 0,1 mol/l suyultirilgan eritma ishlatiladi; ko‘z va teriga tegmasin.
- **Natriy gidroksid (NaOH)** — Kuchli ishqor (o‘yuvchi natriy). Suyultirilgan eritmasi ham ko‘zga juda xavfli — tekkan joyni darhol ko‘p suv bilan yuving.
- **Natriy xlorid (osh tuzi) (NaCl)** — Osh tuzi. Kislota ishqor bilan neytrallanganda eritmada hosil bo‘ladi; eritmasi rangsiz.
- **Mis(II) sulfat (CuSO₄)** — Ko‘k eritma beradigan tuz (ko‘k rang — Cu²⁺ ionlari rangi). Yutilsa zararli, ko‘z va terini taʼsirlaydi.
- **Mis(II) gidroksid (Cu(OH)₂)** — Havorang iviqsimon cho‘kma, suvda erimaydi. Qizdirilganda (≈80 °C dan yuqori) qora CuO va suvga parchalanadi.
- **Mis(II) oksid (CuO)** — Qora kukun, suvda erimaydi. Mis(II) gidroksid qizdirilganda hosil bo‘ladi.
- **Natriy sulfat (Na₂SO₄)** — Rangsiz, suvda yaxshi eriydigan tuz. Cho‘kma tushish reaksiyasida eritmada qoladi.
- **Fenolftalein (C₂₀H₁₄O₄)** — Indikator: kislotali va neytral muhitda rangsiz, ishqoriy muhitda (pH > 8,2) pushti-malina rang. Spirtli eritma; yutmang.
- **Lakmus (HLit)** — Tabiiy indikator (lishayniklardan olinadi): kislotada qizil, ishqorda ko‘k, neytral muhitda binafsha rang.
- **Universal indikator (HIn)** — Bir nechta indikator aralashmasi: rangi pH ga qarab qizildan (kuchli kislota) yashil (neytral) orqali binafshagacha (kuchli ishqor) o‘zgaradi.
- **Metan (tabiiy gaz) (CH₄)** — Tabiiy gazning asosiy qismi, gaz gorelkada yonadi. O‘zi hidsiz — sizishni sezish uchun gazga maxsus hidli modda qo‘shiladi.

## Indikator ranglari
### Fenolftalein
| pH ≤ | Rang |
|---|---|
| 8,2 | `rgba(200,225,240,0.25)` |
| 10 | `rgba(240,90,170,0.55)` |
| 14 | `rgba(205,30,120,0.72)` |

### Lakmus
| pH ≤ | Rang |
|---|---|
| 4,5 | `rgba(214,40,57,0.6)` |
| 8,3 | `rgba(120,70,160,0.55)` |
| 14 | `rgba(40,80,200,0.6)` |

### Universal indikator
| pH ≤ | Rang |
|---|---|
| 2,5 | `rgba(220,40,40,0.6)` |
| 4,5 | `rgba(240,130,30,0.6)` |
| 6,5 | `rgba(235,200,40,0.6)` |
| 7,5 | `rgba(60,160,80,0.6)` |
| 10,5 | `rgba(40,90,200,0.6)` |
| 14 | `rgba(110,50,160,0.65)` |

## Kislota/ishqor
- HCl: kuchli kislota, n = 1
- NaOH: kuchli ishqor, n = 1

## Izohlar
- Lakmus va universal indikator — bo‘yoqlar aralashmasi; ularning molyar massasi simulyatsiya uchun shartli (212 va 300 g/mol). Formula belgisi: lakmus `HLit` (HLit ⇌ H⁺ + Lit⁻), universal indikator `HIn`.
- Fenolftalein — 1 % spirtli eritma (≈0,03 mol/l); spirt tufayli yonuvchan, fenolftaleinning o‘zi zararli (yutmang).
- Suv bug‘i (steam) ko‘rinmaydi; oq rang — havoda kondensatsiyalangan tomchilar (vizual uchun).
- Metan — gorelka gazi (tabiiy gaz). Uning yonishida CO₂ ham hosil bo‘ladi, lekin CO₂ `SubstanceId` emas (reactions.md ga qarang).

## Qo‘shimcha moddalar (kirish laboratoriya ishlari, 2026-12-10)
| SubstanceId | Formula | Nomi | Holati | M, g/mol | Rangi | Izoh |
|---|---|---|---|---|---|---|
| `na2co3` | Na₂CO₃ | natriy karbonat (soda) | aqueous | 105,99 | rangsiz | kuchsiz asos: `acidBase` n = 0,04 (0,1 M → pH ≈11,6) |
| `co2` | CO₂ | karbonat angidrid | gas | 44,01 | rangsiz | zichlik 22 °C da 0,001817 g/ml |
| `agno3` | AgNO₃ | kumush nitrat | aqueous | 169,87 | rangsiz | o‘yuvchi, oksidlovchi; Cl⁻ ga reaktiv |
| `agcl` | AgCl | kumush xlorid | solid | 143,32 | oq | ivib turgan oq cho‘kma |
| `nano3` | NaNO₃ | natriy nitrat | aqueous | 84,99 | rangsiz | |
| `sand` | SiO₂ | qum | solid | 60,08 | #cdb27a | erimaydi, zichlik 2,65 |
| `red-cabbage` | C₁₅H₁₁O₆⁺ | qizil karam sharbati (antotsianlar) | aqueous | 449 (nominal) | binafsha | indikator: ≤3 qizil, ≤6 pushti-binafsha, ≤7,5 binafsha, ≤9,5 ko‘k, ≤12,5 yashil, >12,5 sariq |
| `cu2oh2co3` | Cu₂(OH)₂CO₃ | mis(II) gidroksokarbonat | solid | 221,12 | ko‘kimtir-yashil | malaxit tarkibi |
