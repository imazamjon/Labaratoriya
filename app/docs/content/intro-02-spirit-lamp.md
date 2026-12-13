# Laboratoriya ishi 2 — Spirt lampa alangasining tuzilishini o‘rganish

> ru: Изучение строения пламени спиртовки · en: The structure of a spirit-lamp flame
> id: `spirit-lamp-flame` · tartib: 2 · davomiyligi: 12 daqiqa · daraja: boshlang‘ich (`basic`)
> Maʼlumotlar manbai: `src/content/chemistry/lessons/intro-02-spirit-lamp.ts` (bu hujjat undan yaratilgan; ru/en matnlar TS faylda).

## Maqsad
Spirt lampani xavfsiz yoqasiz, alanga qismlarini cho‘p bilan tekshirasiz va probirkadagi suvni alanganing eng issiq qismida isitasiz.

- Spirt lampani yoqish va o‘chirish qoidalarini bilish
- Alanganing uch qismini ajrata olish
- Probirkani qisqich bilan to‘g‘ri isitish

## Stol (`bench`)
| id | kind | tarkibi | yorliq |
|---|---|---|---|
| coat | `labCoat` | — | — |
| goggles | `goggles` | — | — |
| gloves | `gloves` | — | — |
| lamp | `spiritLamp` | — | — |
| igniter | `igniter` | — | — |
| splint | `splint` | — | — |
| rack | `testTubeRack` | — | — |
| tube | `testTube` | H₂O 2 ml | H₂O |
| tongs | `tongs` | — | — |

Reagentlar javoni: —

## Qadamlar
| # | id · sarlavha | Ko‘rsatma | Goal | Kuzatuv |
|---|---|---|---|---|
| 1 | `ppe` · Himoya vositalarini kiying | Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring. | `{"type":"wear","items":["goggles","gloves","labCoat"]}` | Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi. |
| 2 | `inspect` · Spirt lampani ko‘zdan kechiring | Spirt lampa, o‘t oldirgich va cho‘p ustida kursorni ushlab, ularning vazifasini o‘qing. | `{"type":"inspect","kinds":["spiritLamp","igniter","splint"]}` | Spirt lampa pilik orqali spirt bug‘ini yoqadi; o‘t oldirgich uni xavfsiz yoqadi; cho‘p alanga qismlarini tekshirish uchun. |
| 3 | `light` · Spirt lampani yoqing | O‘t oldirgich uchini pilikka olib boring va uni bosing. | `{"type":"burner","state":"lit"}` | Pilikda tinch, deyarli tutunsiz alanga yonmoqda. Unda uch qism ko‘rinadi: pastda qorong‘i, o‘rtada yorqin, yuqorida och rangli. |
| 4 | `splint` · Alangani cho‘p bilan tekshiring | Cho‘p uchini alangaga bir necha soniya kiriting va qaysi joyda tezroq qorayishini kuzating. | `{"type":"bring","tool":"splint","target":"lamp"}` | Cho‘p alanganing yuqori qismida tezroq qorayadi va yonib ketadi — bu qism eng issiq. Pilik yonidagi qorong‘i qismda cho‘p deyarli qoraymaydi. |
| 5 | `tongs` · Probirkani qisqich bilan oling | Qisqich bilan suvli probirkani og‘zidan uchdan bir qismida ushlang. | `{"type":"hold","kind":"testTube","with":"tongs"}` | Probirka qisqichda mahkam ushlandi. |
| 6 | `heat` · Suvni isiting | Probirka tagini alanganing yuqori qismida ushlab, suvni kamida 60 °C gacha isiting. | `{"type":"heat","kind":"testTube","toC":60}` | Suv tez qizidi: alanganing yuqori qismida spirt to‘liq yonadi va eng ko‘p issiqlik beradi. |
| 7 | `back` · Probirkani joyiga qo‘ying | Issiq probirkani qisqich bilan taglikka qaytaring. | `{"type":"place","kind":"testTube","on":"testTubeRack","anchor":"slot1"}` | Probirka taglikda soviydi. |
| 8 | `off` · Spirt lampani o‘chiring | Spirt lampani bosing — u qalpoq bilan yopiladi. | `{"type":"burner","state":"off"}` | Qalpoq havo kirishini to‘xtatdi va alanga o‘chdi: yonish uchun kislorod kerak. |
| 9 | `quiz` · Testni topshiring | “Test” bo‘limini oching va savollarga javob bering. | `{"type":"quizPassed"}` | Zo‘r! Siz alanga tuzilishini bilasiz va spirt lampa bilan xavfsiz ishlay olasiz. |

## Nazariya
- **Spirt lampa** — idish, pilik va qalpoqdan iborat isitish asbobi. Unda etil spirti (C₂H₅OH) yonadi: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. Spirt pilik bo‘ylab ko‘tariladi va uning uchida bug‘lanib yonadi.
- **Alanganing uch qismi.** Pastki qorong‘i qism (pilik atrofi) — yonmagan spirt bug‘i, eng sovuq. O‘rta yorqin qism — to‘liq yonmagan, ≈600–800 °C. Yuqori, deyarli ko‘rinmas tashqi qism havo kislorodi bilan to‘liq yonadi — **eng issiq qism**. Shuning uchun idish alanganing yuqori qismida isitiladi.
- **Xavfsizlik.** Spirt lampani faqat o‘t oldirgich yoki gugurt bilan yoqing — hech qachon boshqa yonib turgan spirt lampadan yoqmang. Yonib turgan lampaga spirt quymang va uni ko‘chirmang. O‘chirish uchun qalpoq bilan yoping — puflamang.
- **Probirkani isitish.** Probirkani qisqich bilan og‘zidan uchdan bir qismida ushlang, avval butun probirkani bir tekis iliting, so‘ng alanganing yuqori qismida isiting. Probirka og‘zini o‘zingizga va boshqalarga qaratmang.

## Tenglamalar
- C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O

## Test
1. Alanganing qaysi qismi eng issiq? — **Yuqori tashqi qism**
2. Spirt lampa qanday o‘chiriladi? — **Qalpoq bilan yopib**
3. Spirt lampada qaysi modda yonadi? — **Etil spirti**
4. Nega spirt lampani boshqa yonib turgan lampadan yoqib bo‘lmaydi? — **Spirt to‘kilib yong‘in chiqishi mumkin**

## Tekshiruv
Bosqichlar headless simulyatsiyada (store + physics tick) oxirigacha o‘tkazilgan: barcha goallar bajariladi, ogohlantirishlarsiz.
