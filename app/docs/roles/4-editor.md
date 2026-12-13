# Role 4 — Editor / Translator (Uzbek, Russian, English)

## Goal
All text in ZehnUp is correct, consistent and natural in **Uzbek (Latin, primary), Russian and English**, with correct chemistry terminology for school students (grades 7–11). You own the i18n infrastructure and the terminology.

## You own
- `src/i18n/index.tsx` (API frozen: LangProvider, useLang, useT, translate, tr, useTr, auditStrings — you may add, not rename)
- `src/i18n/strings/common.ts`
- `src/dev/I18n.tsx` — audit page `#/dev/i18n`: table of every key with uz/ru/en values, highlights missing or identical-to-uz values; language switcher buttons; also audits LocalizedText in content (lessons/substances/reactions from src/content/chemistry/index.ts) and equipment names (src/lab/equipment/registry.ts → equipment[kind].name/description/safety).
- `docs/glossary.md` — terminology table (uz | ru | en | note) for ALL lab equipment, substances, processes, safety terms, UI terms. At least 120 rows. Examples: probirka | пробирка | test tube; kimyoviy stakan | химический стакан | beaker; konussimon kolba | коническая колба (Эрленмейера) | Erlenmeyer (conical) flask; shtativ | штатив | retort stand; gaz gorelka | газовая горелка | Bunsen burner; tomizgich (pipetka) | пипетка | dropper; termometr | термометр | thermometer; qisqich | держатель/щипцы | tongs; cho‘kma | осадок | precipitate; indikator | индикатор | indicator; neytrallanish | нейтрализация | neutralisation; qaldiroq gaz | гремучий газ | oxyhydrogen …
- `docs/style-guide.md` — writing rules: Uzbek Latin orthography (oʻ/gʻ: use ‘ U+2018 consistently in this project as o‘ g‘; tutuq belgisi ʼ U+02BC: taʼlim, maʼlumot), sentence case, imperative instructions ("Probirkani shtativga mahkamlang."), numbers with comma decimal in uz/ru (0,1 mol/l) and dot in en, units (°C, mL, g, mol dm⁻³ / моль/л), formulas with unicode subscripts (H₂O, CuSO₄), tone (respectful "siz", no slang), max lengths for buttons.
- Text VALUES (not keys, not code) in every other `src/i18n/strings/*.ts` file and every `LocalizedText` in `src/content/**` and `src/lab/equipment/**`: you may fix ru/en translations and uz spelling. Change only string literals; never restructure code. Before editing a file another agent owns, re-read it right before the edit (they are actively writing) and make small targeted edits.

## Process
1. Write glossary + style guide first (others benefit immediately).
2. Build #/dev/i18n audit page.
3. Translation passes: scan src/i18n/strings/*.ts, src/content/**, src/lab/equipment/** for LocalizedText objects; fill missing ru/en, fix wrong terms per glossary, fix uz orthography. Do at least 3 passes spread over your work, because other agents are still adding text; at the end list in docs/progress.md which files were reviewed and which were still empty.
4. Check the UI in all 3 languages for overflow (Russian is ~30% longer) and report layout issues as Requests in docs/progress.md.

## Definition of done
- glossary.md (120+ rows), style-guide.md, #/dev/i18n works, `npx tsc -b` passes, no missing translations among reviewed files, progress entry written.
