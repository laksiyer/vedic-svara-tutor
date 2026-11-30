// Selected padas checked against the normalized Unicode master, revision 3.
export type AccentPosition = 'initial' | 'medial' | 'final' | 'all-anudatta'

export interface LessonOneExercise {
  id: string
  word: string
  syllables: string[]
  sourceMarkedSyllables: string[]
  markedPadaPatha: string
  udattaIndex: number | null
  position: AccentPosition
  sourceRef: string
  lessonOneSafe: boolean
  laterNote?: string
}

export const lessonOneExercises: LessonOneExercise[] = [
  // आद्य उदात्तम्
  {
    id: 'namah', word: 'नमः', syllables: ['न', 'मः'],
    sourceMarkedSyllables: ['न', 'मः॑'], markedPadaPatha: 'नमः॑',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'ishave', word: 'इषवे', syllables: ['इ', 'ष', 'वे'],
    sourceMarkedSyllables: ['इ', 'ष॑', 'वे'], markedPadaPatha: 'इष॑वे',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'dhanvane', word: 'धन्वने', syllables: ['ध', 'न्व', 'ने'],
    sourceMarkedSyllables: ['ध', 'न्व॑', 'ने'], markedPadaPatha: 'धन्व॑ने',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'ishuh', word: 'इषुः', syllables: ['इ', 'षुः'],
    sourceMarkedSyllables: ['इ', 'षुः॑'], markedPadaPatha: 'इषुः॑',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'dhanuh', word: 'धनुः', syllables: ['ध', 'नुः'],
    sourceMarkedSyllables: ['ध', 'नुः॑'], markedPadaPatha: 'धनुः॑',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'aghora', word: 'अघोरा', syllables: ['अ', 'घो', 'रा'],
    sourceMarkedSyllables: ['अ', 'घो॑', 'रा'], markedPadaPatha: 'अघो॑रा',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'haste', word: 'हस्ते', syllables: ['ह', 'स्ते'],
    sourceMarkedSyllables: ['ह', 'स्ते᳚'], markedPadaPatha: 'हस्ते᳚',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: false,
    laterNote: 'Contains dīrgha-svarita; reserved for a later lesson.'
  },
  {
    id: 'jagat', word: 'जगत्', syllables: ['ज', 'गत्'],
    sourceMarkedSyllables: ['ज', 'ग॑त्'], markedPadaPatha: 'जग॑त्',
    udattaIndex: 0, position: 'initial',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },

  // मध्य उदात्तम्
  {
    id: 'manyave', word: 'मन्यवे', syllables: ['म', 'न्य', 'वे'],
    sourceMarkedSyllables: ['म॒', 'न्य', 'वे᳚'], markedPadaPatha: 'म॒न्यवे᳚',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: false,
    laterNote: 'Contains dīrgha-svarita; reserved for a later lesson.'
  },
  {
    id: 'bhutani', word: 'भूतानि', syllables: ['भू', 'ता', 'नि'],
    sourceMarkedSyllables: ['भू॒', 'ता', 'नि॑'], markedPadaPatha: 'भू॒तानि॑',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.3',
    lessonOneSafe: true
  },
  {
    id: 'babhuva', word: 'बभूव', syllables: ['ब', 'भू', 'व'],
    sourceMarkedSyllables: ['ब॒', 'भू', 'व॑'], markedPadaPatha: 'ब॒भूव॑',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'tanuva', word: 'तनुवा', syllables: ['त', 'नु', 'वा'],
    sourceMarkedSyllables: ['त॒', 'नु', 'वा᳚'], markedPadaPatha: 'त॒नुवा᳚',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: false,
    laterNote: 'Contains dīrgha-svarita; reserved for a later lesson.'
  },
  {
    id: 'shivena', word: 'शिवेन', syllables: ['शि', 'वे', 'न'],
    sourceMarkedSyllables: ['शि॒', 'वे', 'न॑'], markedPadaPatha: 'शि॒वेन॑',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },
  {
    id: 'kapardinah', word: 'कपर्दिनः', syllables: ['क', 'प', 'र्दि', 'नः'],
    sourceMarkedSyllables: ['क॒', 'प॒', 'र्दि', 'नः॑'], markedPadaPatha: 'क॒प॒र्दिनः॑',
    udattaIndex: 2, position: 'medial',
    sourceRef: 'TS 4.5.1.4',
    lessonOneSafe: true
  },
  {
    id: 'abhitah', word: 'अभितः', syllables: ['अ', 'भि', 'तः'],
    sourceMarkedSyllables: ['अ॒', 'भि', 'तः॑'], markedPadaPatha: 'अ॒भितः॑',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },
  {
    id: 'ubhayoh', word: 'उभयोः', syllables: ['उ', 'भ', 'योः'],
    sourceMarkedSyllables: ['उ॒', 'भ', 'योः᳚'], markedPadaPatha: 'उ॒भयोः᳚',
    udattaIndex: 1, position: 'medial',
    sourceRef: 'TS 4.5.1.3',
    lessonOneSafe: false,
    laterNote: 'Contains dīrgha-svarita; reserved for a later lesson.'
  },

  // अन्त उदात्तम्
  {
    id: 'tamrah', word: 'ताम्रः', syllables: ['ता', 'म्रः'],
    sourceMarkedSyllables: ['ता॒', 'म्रः'], markedPadaPatha: 'ता॒म्रः',
    udattaIndex: 1, position: 'final',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },
  {
    id: 'uta', word: 'उत', syllables: ['उ', 'त'],
    sourceMarkedSyllables: ['उ॒', 'त'], markedPadaPatha: 'उ॒त',
    udattaIndex: 1, position: 'final',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'shivam', word: 'शिवम्', syllables: ['शि', 'वम्'],
    sourceMarkedSyllables: ['शि॒', 'वम्'], markedPadaPatha: 'शि॒वम्',
    udattaIndex: 1, position: 'final',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'shiva', word: 'शिवा', syllables: ['शि', 'वा'],
    sourceMarkedSyllables: ['शि॒', 'वा'], markedPadaPatha: 'शि॒वा',
    udattaIndex: 1, position: 'final',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'tanuh', word: 'तनूः', syllables: ['त', 'नूः'],
    sourceMarkedSyllables: ['त॒', 'नूः'], markedPadaPatha: 'त॒नूः',
    udattaIndex: 1, position: 'final',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'arunah', word: 'अरुणः', syllables: ['अ', 'रु', 'णः'],
    sourceMarkedSyllables: ['अ॒', 'रु॒', 'णः'], markedPadaPatha: 'अ॒रु॒णः',
    udattaIndex: 2, position: 'final',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },
  {
    id: 'ayakshmam', word: 'अयक्ष्मम्', syllables: ['अ', 'य', 'क्ष्मम्'],
    sourceMarkedSyllables: ['अ॒', 'य॒', 'क्ष्मम्'], markedPadaPatha: 'अ॒य॒क्ष्मम्',
    udattaIndex: 2, position: 'final',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },
  {
    id: 'prathamah', word: 'प्रथमः', syllables: ['प्र', 'थ', 'मः'],
    sourceMarkedSyllables: ['प्र॒', 'थ॒', 'मः'], markedPadaPatha: 'प्र॒थ॒मः',
    udattaIndex: 2, position: 'final',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },

  // सर्वानुदात्तम्
  {
    id: 'te', word: 'ते', syllables: ['ते'],
    sourceMarkedSyllables: ['ते॒'], markedPadaPatha: 'ते॒',
    udattaIndex: null, position: 'all-anudatta',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'rudra', word: 'रुद्र', syllables: ['रु', 'द्र'],
    sourceMarkedSyllables: ['रु॒', 'द्र॒'], markedPadaPatha: 'रु॒द्र॒',
    udattaIndex: null, position: 'all-anudatta',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'astu', word: 'अस्तु', syllables: ['अ', 'स्तु'],
    sourceMarkedSyllables: ['अ॒', 'स्तु॒'], markedPadaPatha: 'अ॒स्तु॒',
    udattaIndex: null, position: 'all-anudatta',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'nah', word: 'नः', syllables: ['नः'],
    sourceMarkedSyllables: ['नः॒'], markedPadaPatha: 'नः॒',
    udattaIndex: null, position: 'all-anudatta',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'mrdaya', word: 'मृडय', syllables: ['मृ', 'ड', 'य'],
    sourceMarkedSyllables: ['मृ॒', 'ड॒', 'य॒'], markedPadaPatha: 'मृ॒ड॒य॒',
    udattaIndex: null, position: 'all-anudatta',
    sourceRef: 'TS 4.5.1.1',
    lessonOneSafe: true
  },
  {
    id: 'vadamasi', word: 'वदामसि', syllables: ['व', 'दा', 'म', 'सि'],
    sourceMarkedSyllables: ['व॒', 'दा॒', 'म॒', 'सि॒'], markedPadaPatha: 'व॒दा॒म॒सि॒',
    udattaIndex: null, position: 'all-anudatta',
    sourceRef: 'TS 4.5.1.2',
    lessonOneSafe: true
  },
]

export const positionLabels: Record<AccentPosition, string> = {
  initial: 'आद्य उदात्तम्',
  medial: 'मध्य उदात्तम्',
  final: 'अन्त उदात्तम्',
  'all-anudatta': 'सर्वानुदात्तम्',
}
