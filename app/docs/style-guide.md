# ZehnUp — yozuv qoidalari / правила написания / writing style guide

Owner: **Role 4 (editor)**. Applies to every visible string: `src/i18n/strings/*.ts` and every `LocalizedText`
in `src/content/**` and `src/lab/equipment/**`. Terminology: `docs/glossary.md`. The audit page `#/dev/i18n`
checks most of these rules automatically.

## 1. Languages and priority
- **Uzbek (uz)** — primary language, Latin script. Write `uz` first, then `ru`, then `en`. All three are required (never empty).
- **Russian (ru)** — school chemistry terminology as in Russian-language textbooks of Uzbekistan.
- **English (en)** — British spelling (*colour, neutralisation, vapour, litre, centre, fume cupboard*), but IUPAC
  *sulfate, sulfur* (not *sulphate*).
- A `ru`/`en` value identical to `uz` is allowed only for names that do not change (ZehnUp, formulas, `pH`, `×1,6`).

## 2. Uzbek orthography (Lotin yozuvi)
| Rule | Correct | Wrong |
|---|---|---|
| **o‘, g‘** — always U+2018 `‘` (left single quotation mark) | o‘lchash, g‘alvir, O‘zbekcha, cho‘kma, bug‘ | o'lchash (U+0027), oʻlchash (U+02BB), o’lchash (U+2019), o`lchash |
| **Tutuq belgisi** — U+02BC `ʼ` (modifier letter apostrophe) | taʼlim, maʼlumot, taʼsir, eʼtibor, qatʼiy, sunʼiy, baʼzi, maʼno | ta'lim, ta’lim, taʻlim |
| Capital letters | O‘ / G‘ (`O‘quvchi`), SH / CH in abbreviations (`SHHV`) | Oʻquvchi |
| Only Latin letters — no Cyrillic look-alikes inside Uzbek words (а, е, о, с, р, х) | `kolba` | `kоlba` (Cyrillic о) |
| `x` vs `h`: *xlorid, xavf, xalat, xulosa* but *harorat, hajm, havo, holat* | xlorid kislota, harorat | hlorid, xarorat |
| `q` vs `k`: *qizdirish, qisqich, qaynash, kislota, kolba* | qaynash, kislota | kaynash, qislota |
| Loanwords keep their Russian/international stem, `-tsiya` → `-siya` after a consonant/vowel per dictionary | reaksiya, konsentratsiya, neytrallanish, kondensatsiya, indikator | reaktsiya, kontsentratsiya |
| Uzbek words first: | harorat, daqiqa, soniya, idish, tajriba | temperatura, minut, sekund, sosud, opit |
| No plural after a number | 5 ta probirka, 3 tomchi, 10 daqiqa | 5 ta probirkalar, 3 tomchilar |

Typing tip (Windows): copy the characters from here: **‘** (o‘ g‘) and **ʼ** (taʼlim). In code you may also write
`‘` and `ʼ`, but literal characters are preferred for readability.

## 3. Capitalisation and punctuation
- **Sentence case everywhere** (uz, ru, en): only the first word and proper names are capitalised.
  ✔ “Suvni isitish” · “Нагревание воды” · “Heating water”  ✘ “Heating Water”, “Suvni Isitish”.
- Titles, buttons, tabs, labels — **no full stop**. Sentences (instructions, safety, descriptions, explanations) — **end with a full stop**.
- Quotation marks: uz “…” · ru «…» · en “…”. Apostrophe in English: ’ (U+2019) or ' — both fine, but never in Uzbek.
- Dash between clauses: “ — ” (em dash with spaces) in uz/ru; en may use “ – ” or “ — ”. Ranges use an en dash without spaces: `20–25 °C`, `pH 8–10`.
- Ellipsis: `…` (one character). Multiplication: `×`. Minus: `−` (U+2212) in numbers (`−10 °C`).
- Russian: always write **ё** in chemistry words (щёлочь, жёлтый, растворённый, твёрдый, объём).
- Exclamation marks only in warnings (“Ehtiyot bo‘ling!”). Never “!!”, never ALL CAPS sentences.

## 4. Tone and voice
- Address the student respectfully: uz **“siz”** form (*Yoqing, qo‘ying, kuzating*), ru **“вы”** (lower case: *наденьте, закрепите*),
  en neutral imperative. No slang, no jokes in safety text, no “sen”.
- Serious but friendly; short sentences (≤ 20 words). Explain *why* in theory/observation, not in the instruction.
- Praise is short and factual: “To‘g‘ri!” · “Верно!” · “Correct!”.

## 5. Instructions (LessonStep.instruction) and safety lines
- **Imperative, one action per sentence**, at most 2 sentences:
  - uz: “Probirkani shtativga mahkamlang.” · “Gaz jo‘mragini oching va gorelkani yoqing.”
  - ru: “Закрепите пробирку в лапке штатива.” · “Откройте газовый кран и зажгите горелку.”
  - en: “Clamp the test tube in the retort stand.” · “Open the gas tap and light the burner.”
- Name the object exactly as in the glossary (the student must find it on the bench).
- Safety lines start with a verb or with **Hech qachon / Никогда не / Never**, **Albatta / Обязательно / Always**:
  “Hech qachon berk idishni qizdirmang.” · “Никогда не нагревайте закрытый сосуд.” · “Never heat a closed container.”
- Observation text: present tense, what is seen first, then why. “Eritma pushti rangga kirdi — muhit ishqoriy.”

## 6. Numbers
| | uz | ru | en |
|---|---|---|---|
| Decimal separator | comma `0,1` | comma `0,1` | dot `0.1` |
| Thousands (≥ 10 000) | space `12 500` | space `12 500` | comma `12,500` |
| Number + unit | `25 ml`, `100 °C` (space, ideally U+00A0) | `25 мл`, `100 °C` | `25 mL`, `100 °C` |
| Percent | `5 %` | `5 %` | `5%` |
| Count + noun | `3 tomchi`, `5 ta dars` | `3 капли`, `5 уроков` | `3 drops`, `5 lessons` |

In code use `formatNumber(lang, value, digits)` / `useFormatNumber()` from `src/i18n` — it applies these separators.
Times: `{n} daqiqa` / `{n} мин` / `{n} min`.

## 7. Units
| Quantity | uz | ru | en |
|---|---|---|---|
| Temperature | °C | °C | °C |
| Volume | ml, l | мл, л | mL, L |
| Mass | g, kg | г, кг | g, kg |
| Amount | mol | моль | mol |
| Concentration | mol/l | моль/л | mol dm⁻³ (labels) or mol/L |
| Molar mass | g/mol | г/моль | g/mol |
| Energy | J, kJ | Дж, кДж | J, kJ |
| Power | Vt | Вт | W |
| Time | s, daq. | с, мин | s, min |

Ready-made unit strings are in `src/i18n/strings/common.ts` (`unit.ml`, `unit.g`, `unit.mol`, `unit.molL`, `unit.c`, `unit.kj`, `unit.w`, `unit.s`, `unit.min`, `unit.drops`).

## 8. Formulas and equations
- Unicode subscripts/superscripts only: H₂O, CuSO₄, Cu(OH)₂, Na₂SO₄, H⁺, OH⁻, Cu²⁺, dm⁻³. Never `H2O` or `<sub>`.
- Arrow `→` (U+2192); reversible `⇌`; precipitate `↓`; gas `↑`; heating over the arrow written as `→ (t°)` or `—t°→`.
- Hydrates with middle dot: CuSO₄·5H₂O. Oxidation state without a space: *mis(II) sulfat, сульфат меди(II), copper(II) sulfate*.
- Formulas are the same in all languages — never translate them.
- Example equations (as used in lessons):
  `HCl + NaOH → NaCl + H₂O` · `CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄` · `Cu(OH)₂ → CuO + H₂O` · `2H₂ + O₂ → 2H₂O`.

## 9. Placeholders, plurals, markup
- Placeholders `{n}`, `{total}`, `{name}` must appear **identically** in uz/ru/en; never translate the name inside braces.
- Avoid plural forms: uz needs none; ru — use abbreviations (`{n} мин`) or “Шаг {n} из {total}”; en — “Step {n} of {total}”.
  If unavoidable, create two keys (`….one`, `….other`).
- Theory paragraphs may use `**bold**` for the key term (one or two per paragraph).

## 10. Maximum lengths (characters, including spaces)
Russian is ~30 % longer than Uzbek/English — the limits below are for **ru**; designers must allow two-line wrapping
for everything except buttons and tabs.

| Element | max (ru) | Example |
|---|---|---|
| Button | 22 | “Начать заново” |
| Tab / segmented control | 14 | “Теория” |
| Badge / chip | 16 | “Продвинутый” |
| Lesson title | 56 (wraps to 2 lines) | “Определение кислот и щелочей индикаторами” |
| Lesson summary | 140 | |
| Step title | 40 | |
| Step instruction | 170 | |
| Safety line | 130 | |
| Toast / warning | 100 | |
| Equipment / substance name | 32 | “Коническая колба (Эрленмейера)” → in UI prefer the short name “Коническая колба” |
| Inspector description | 180 | |
| Quiz question | 140 | |
| Quiz option | 80 | |

## 11. Do not translate
ZehnUp · chemical formulas and symbols · `pH` · `×1,6` (only the decimal sign changes) · unit symbols except
`ml/мл/mL`, `l/л/L`, `g/г`, `kJ/кДж`, `Vt/Вт/W`, `s/с`, `daq./мин/min`.

## 12. Checklist before you commit text
1. All three languages filled; no `uz` copy left in `ru`/`en`.
2. Terms match `docs/glossary.md`.
3. Uzbek: `‘` U+2018 in o‘/g‘, `ʼ` U+02BC for tutuq; no `'`, `’`, `ʻ`, no Cyrillic letters.
4. Decimal comma in uz/ru, dot in en; space before units.
5. Sentence case; instructions are imperative; sentences end with a full stop, buttons do not.
6. Open `#/dev/i18n` — your keys show no red/amber cells.
