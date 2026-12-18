/**
 * Grade-8 chemistry ids. Owned by the grade-8 content work: ONLY ADD members here.
 * Every id must also be defined in src/content/chemistry/grade8/ (substances, reactions, lessons).
 */
export type Grade8SubstanceId =
  // acids (lab 1)
  | 'h2so4' | 'znso4'
  // amphoteric zinc hydroxide and zincate (lab 3)
  | 'znoh2' | 'na2znoh4'
export type Grade8ReactionId =
  // acids (lab 1)
  | 'g8-zn-h2so4' | 'g8-cuo-h2so4' | 'g8-na2co3-h2so4'
  // amphoteric zinc hydroxide (lab 3)
  | 'g8-zncl2-naoh' | 'g8-znoh2-naoh' | 'g8-znoh2-hcl'
  // salts (lab 4)
  | 'g8-zn-cuso4'
export type Grade8LessonId =
  // labs 1–6 (acids, bases, amphoteric zinc hydroxide, salts, mass fraction, ion exchange)
  | 'g8-acids' | 'g8-bases' | 'g8-amphoteric-zinc' | 'g8-salts' | 'g8-mass-fraction' | 'g8-ion-exchange'
