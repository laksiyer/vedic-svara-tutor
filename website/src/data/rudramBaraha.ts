/**
 * Rudram Baraha source conversion utilities.
 *
 * Canonical source:
 * - q : anudātta marker in the Baraha source
 * - # : svarita marker
 * - $ : dīrgha-svarita marker
 * - H : visarga
 *
 * The browser display does NOT place a Unicode combining accent after visarga.
 * Instead, visarga accent metadata is rendered with CSS to avoid dotted-circle artifacts.
 */

export type BarahaAccent = 'none' | 'anudatta' | 'svarita' | 'dirgha-svarita'

export interface ParsedBarahaUnit {
  raw: string
  base: string
  accent: BarahaAccent
  hasVisarga: boolean
}

export function parseBarahaUnit(raw: string): ParsedBarahaUnit {
  const hasVisarga = raw.includes('H')

  let accent: BarahaAccent = 'none'
  if (raw.includes('$')) accent = 'dirgha-svarita'
  else if (raw.includes('#')) accent = 'svarita'
  else if (raw.includes('q')) accent = 'anudatta'

  return {
    raw,
    base: raw.replace(/[q#$]/g, ''),
    accent,
    hasVisarga,
  }
}

/**
 * Canonical exercise records derived from the user's Baraha source.
 * Devanāgarī display is stored separately for now so we do not rely on
 * an incomplete general-purpose transliterator for all Baraha syntax.
 */
export interface RudramBarahaRecord {
  id: string
  tsRef: string
  baraha: string
  devanagariPlain: string
  devanagariDisplay: string
  accentPosition: 'initial' | 'medial' | 'final' | 'all-anudatta'
  lessonOneSafe: boolean
  note?: string
}

export const rudramBarahaRecords: RudramBarahaRecord[] = [
  {
    id: 'namah',
    tsRef: 'TS 4.5.1.1',
    baraha: 'nama#H',
    devanagariPlain: 'नमः',
    devanagariDisplay: 'नमः',
    accentPosition: 'initial',
    lessonOneSafe: true,
    note: 'Svarita belongs to the final visarga-bearing unit and is drawn by the UI.',
  },
  {
    id: 'ishave',
    tsRef: 'TS 4.5.1.1',
    baraha: 'iSha#ve',
    devanagariPlain: 'इषवे',
    devanagariDisplay: 'इष॑वे',
    accentPosition: 'initial',
    lessonOneSafe: true,
  },
  {
    id: 'dhanvane',
    tsRef: 'TS 4.5.1.1',
    baraha: 'dhanva#ne',
    devanagariPlain: 'धन्वने',
    devanagariDisplay: 'धन्व॑ने',
    accentPosition: 'initial',
    lessonOneSafe: true,
  },
  {
    id: 'jagat',
    tsRef: 'TS 4.5.1.2',
    baraha: 'jaga#t',
    devanagariPlain: 'जगत्',
    devanagariDisplay: 'जग॑त्',
    accentPosition: 'initial',
    lessonOneSafe: true,
  },
  {
    id: 'babhuva',
    tsRef: 'TS 4.5.1.1',
    baraha: 'baqBUva#',
    devanagariPlain: 'बभूव',
    devanagariDisplay: 'ब॒भूव॑',
    accentPosition: 'medial',
    lessonOneSafe: true,
  },
  {
    id: 'shivena',
    tsRef: 'TS 4.5.1.2',
    baraha: 'Siqvena#',
    devanagariPlain: 'शिवेन',
    devanagariDisplay: 'शि॒वेन॑',
    accentPosition: 'medial',
    lessonOneSafe: true,
  },
  {
    id: 'uta',
    tsRef: 'TS 4.5.1.1',
    baraha: 'uqta',
    devanagariPlain: 'उत',
    devanagariDisplay: 'उ॒त',
    accentPosition: 'final',
    lessonOneSafe: true,
  },
  {
    id: 'shivam',
    tsRef: 'TS 4.5.1.1',
    baraha: 'Siqvam',
    devanagariPlain: 'शिवम्',
    devanagariDisplay: 'शि॒वम्',
    accentPosition: 'final',
    lessonOneSafe: true,
  },
  {
    id: 'shiva',
    tsRef: 'TS 4.5.1.1',
    baraha: 'SiqvA',
    devanagariPlain: 'शिवा',
    devanagariDisplay: 'शि॒वा',
    accentPosition: 'final',
    lessonOneSafe: true,
  },
  {
    id: 'te',
    tsRef: 'TS 4.5.1.1',
    baraha: 'teq',
    devanagariPlain: 'ते',
    devanagariDisplay: 'ते॒',
    accentPosition: 'all-anudatta',
    lessonOneSafe: true,
  },
  {
    id: 'rudra',
    tsRef: 'TS 4.5.1.1',
    baraha: 'ruqdraq',
    devanagariPlain: 'रुद्र',
    devanagariDisplay: 'रु॒द्र॒',
    accentPosition: 'all-anudatta',
    lessonOneSafe: true,
  },
  {
    id: 'astu',
    tsRef: 'TS 4.5.1.1',
    baraha: 'aqstuq',
    devanagariPlain: 'अस्तु',
    devanagariDisplay: 'अ॒स्तु॒',
    accentPosition: 'all-anudatta',
    lessonOneSafe: true,
  },
]
