# Role 6 — Content author (lesson TZ + data)

## Goal
Write the 5 chemistry lessons as (a) detailed human-readable TZ documents and (b) typed data the engine runs. Scientifically correct, school level (grades 7–9), practical, with safety explained at every step. Primary language Uzbek (Latin, o‘ g‘ with U+2018, ʼ U+02BC); also write Russian and English (the editor agent polishes them).

## You own
- `docs/content/lesson-1-safety-and-tools.md`, `lesson-2-heating-water.md`, `lesson-3-indicators.md`, `lesson-4-precipitation.md`, `lesson-5-water-synthesis.md`, `docs/content/substances.md`, `docs/content/reactions.md`
- `src/content/**`: `src/content/chemistry/substances.ts`, `reactions.ts`, `lessons/<id>.ts` (one per lesson), and `index.ts` exporting `subjects`, `substances`, `reactions`, `lessons` (keep these export names and types).
- `src/i18n/strings/content.ts` (UI strings you need, if any).

## Lessons (ids are fixed in src/contracts/types.ts LessonId)
1. `safety-and-tools` — Lab safety & equipment: wear PPE (goggles, gloves, lab coat), inspect (hover) 6 key tools, place a beaker on the tripod, turn on gas, light the Bunsen burner with the igniter, adjust air hole to a blue flame, turn it off. Safety: hair tied, no food, know the fire blanket/eyewash, never leave flame unattended.
2. `heating-water` — Heat 100 mL water in a beaker on a tripod; measure with a thermometer at start (≈22 °C), watch it rise, observe boiling at 100 °C (bubbles, steam); turn off the burner; move the hot beaker only with tongs. Theory: heat, temperature, boiling point, why temperature stays at 100 °C while boiling.
3. `indicators` — Three test tubes: HCl (0.1 M), NaOH (0.1 M), water. Add litmus / phenolphthalein with a dropper, observe colours (phenolphthalein pink in base, colourless in acid; litmus red in acid, blue in base); then neutralise NaOH + phenolphthalein by adding HCl drop by drop until colourless. Reaction `hcl-naoh-neutralization`.
4. `precipitation` — CuSO₄ (0.1 M, blue) in a test tube (clamped in the retort stand like the reference), add NaOH dropwise → pale blue Cu(OH)₂ precipitate (`cuso4-naoh-precipitation`); then gently heat with the Bunsen burner holding the tube with tongs → black CuO (`cuoh2-decomposition`, minTempC ≈ 80). Safety: point the tube away from people, heat gently, NaOH is corrosive.
5. `water-synthesis` — Fill a test tube 2/3 with H₂ and 1/3 with O₂ from cylinders (mouth under nozzle, open valve), bring a burning splint to the mouth → pop (`h2-o2-combustion`), observe condensation droplets (water); measure: tiny water amount. Safety: oxyhydrogen is explosive — small volumes only, goggles, hold tube away from face, never large vessels.

## Data requirements
- substances.ts: `Record<SubstanceId, SubstanceDef>` for EVERY SubstanceId in the contract (water, h2, o2, air, steam, hcl, naoh, nacl, cuso4, cuoh2, cuo, na2so4, phenolphthalein, litmus, universal-indicator, methane) with correct formula (unicode subscripts), molar mass, density where relevant, realistic CSS colour (aqueous CuSO₄ 0.1 M ≈ rgba(70,140,220,0.45); Cu(OH)₂ ≈ #7fb6e6; CuO ≈ #1b1b1b; water ≈ rgba(200,225,240,0.25)), hazards, short description (uz/ru/en).
- reactions.ts: `ReactionDef[]` for every ReactionId with correct balanced equations, coefficients, ΔH (kJ per reaction as written; e.g. 2H₂+O₂→2H₂O(g) −483.6; HCl+NaOH→NaCl+H₂O −57.3 (per mol water); CuSO₄+2NaOH→Cu(OH)₂↓+Na₂SO₄ ≈ −50 (approx, note it); Cu(OH)₂→CuO+H₂O ≈ +50, minTempC 80; CH₄+2O₂→CO₂+2H₂O −890 — CO₂ is not a SubstanceId, so for methane products list only water and note it), effects, observation + explanation (uz/ru/en).
- lessons/<id>.ts: full `Lesson` objects: 6–10 steps each, every step with a machine-checkable `goal` using ONLY the StepGoal union types, ≥1 safety note per step, hint, observation; `bench` initial layout with sensible coordinates (stage 1600×900, bench top at y=760 → an item of height h resting on the bench has y = 760 − h; leave x 0–1100 for the stage, items must not overlap; attach test tubes to rack slots with `attachedTo: { id: 'rack', anchor: 'slot1' }` or to the stand with anchor 'clamp'); `contents` for pre-filled vessels (e.g. reagent bottles: { substance: 'naoh', ml: 50, molL: 0.1 }); `reagents` for the shelf; `theory` 3–6 short paragraphs; `equations`; `quiz` 5 questions with 4 options, correct index, explanation. Lesson 1 needs: goggles, gloves, labCoat, bunsenBurner, igniter, tripod, beaker, thermometer, tongs, testTubeRack, testTube, dropper on the bench.
- index.ts: keep the `subjects` array (Chemistry available, others not) and export everything.
- Markdown TZ per lesson (docs/content/*.md) in Uzbek with: goal, learning outcomes, equipment list, reagents with concentrations, bench layout table (item, x, y, attachment), step table (instruction, goal type, safety, observation), theory, equations, quiz, teacher notes, common mistakes. Write it so that ANY AI or developer can implement or check the lesson from the md alone.

## Definition of done
- 5 lessons + substances + reactions in TS compile (`npx tsc -b` passes) and match the md docs.
- Facts double-checked (colours, temperatures, equations, safety). Progress entry with a summary per lesson.
