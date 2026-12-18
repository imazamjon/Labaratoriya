/**
 * Grade-9 chemistry ids. Owned by the grade-9 content work: ONLY ADD members here.
 * Every id must also be defined in src/content/chemistry/grade9/ (substances, reactions, lessons).
 * Write each union as `never` while it has no members.
 */
export type Grade9SubstanceId =
  // halides (lab 1)
  | 'kbr' | 'ki' | 'agbr' | 'agi' | 'kno3'
  // sulfate test (lab 2)
  | 'bacl2' | 'baso4' | 'baco3'
  // ammonia and ammonium salts (lab 3)
  | 'nh4cl' | 'nh3' | 'nh4oh'
  // carbonates, limewater, water hardness (labs 4, 7)
  | 'caco3' | 'caoh2' | 'cacl2' | 'cahco32'
  // metals and iron ions (labs 5, 6)
  | 'mg' | 'mgcl2' | 'fe' | 'fecl2' | 'feso4' | 'fecl3' | 'feoh2' | 'feoh3' | 'kscn' | 'fescn3' | 'kcl'
export type Grade9ReactionId =
  | 'g9-agno3-kbr' | 'g9-agno3-ki'
  | 'g9-bacl2-na2so4' | 'g9-bacl2-cuso4' | 'g9-bacl2-na2co3' | 'g9-baco3-hcl'
  | 'g9-nh4cl-naoh' | 'g9-nh3-release'
  | 'g9-caco3-hcl' | 'g9-caoh2-co2'
  | 'g9-mg-hcl' | 'g9-fe-hcl' | 'g9-fe-cuso4'
  | 'g9-feso4-naoh' | 'g9-fecl3-naoh' | 'g9-fecl3-kscn'
  | 'g9-cahco32-heat' | 'g9-cacl2-na2co3'
export type Grade9LessonId =
  // labs 1–3 (halide ions, sulfate ion, ammonia)
  | 'g9-halide-ions' | 'g9-sulfate-ion' | 'g9-ammonia'
  // labs 4–6 (carbonates, metal activity, iron ions) — reserved for the labs 4–6 lesson files
  | 'g9-carbonates' | 'g9-metal-activity' | 'g9-iron-ions'
  // optional lab 7 (water hardness)
  | 'g9-water-hardness'
