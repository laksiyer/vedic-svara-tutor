// Both pāṭhas are independent excerpts. Spaces at the ends of excerpts are omitted.
// The focus is a literal substring in the saṃhitā witness, never a reconstructed pada.
export type RigExample = {
  ref: string
  pada: string
  samhita: string
  focus: string
  rule: number
  question: string
  choices: [string, string, string]
  answer: string
  explanation: string
  witness?: string
}

export const rigExamples: RigExample[] = [
  {
    ref: '2.23.1',
    pada: 'ग॒णाना॑म् । त्वा॒ । ग॒णऽप॑तिम् । ह॒वा॒म॒हे॒ ।',
    samhita: 'ग॒णानां॑ त्वा ग॒णप॑तिं हवामहे',
    focus: 'णा', rule: 4,
    question: 'Which syllable of गणानाम् carries udātta?',
    choices: ['ग', 'णा', 'नाम्'], answer: 'णा',
    explanation: 'ग has the lower mark. The following णा is udātta. The two strokes over नां᳚ show the long svarita that follows it.',
  },
  {
    ref: '1.1.1',
    pada: 'अ॒ग्निम् । ई॒ळे॒ ।',
    samhita: 'अ॒ग्निमी॑ळे',
    focus: 'मी॑', rule: 9,
    question: 'Which vowel receives the svarita as the two padas join?',
    choices: ['इ in अग्निम्', 'ई in ईळे', 'ए in ईळे'], answer: 'ई in ईळे',
    explanation: 'The इ in अग्निम् is udātta. The intervening म् joins the following ई in writing. The svarita on मी॑ belongs to that ई.',
  },
  {
    ref: '1.114.1',
    pada: 'इ॒माः । रु॒द्राय॑ । त॒वसे॑ । क॒प॒र्दिने॑ ।',
    samhita: 'इ॒मा रु॒द्राय॑ त॒वसे॑ कप॒र्दिने॑',
    focus: 'द्रा', rule: 4,
    question: 'Where is the udātta in रुद्राय?',
    choices: ['द्रा','य','रु'], answer: 'द्रा',
    explanation: 'In रु॒द्राय॑, रु is marked below and य above. The intervening द्रा is udātta. Look for the same pattern in त॒वसे॑.',
  },
  {
    ref: '1.114.7',
    pada: 'मा । नः॒ । म॒हान्त॑म् । उ॒त ।',
    samhita: 'मा नो॑ म॒हान्त॑मु॒त',
    focus: 'नो॑', rule: 9,
    question: 'Which part of the joined opening carries the svarita after मा?',
    choices: ['म in महान्तम्','मा','नो'], answer: 'नो',
    explanation: 'Start with the udātta मा. Trace the low नः॒ to नो॑ in this context. The next syllable म॒ is low, so it does not block the svarita. Compare म॒हान्त᳚म् in isolation with म॒हान्त॑मु॒त, where म् joins उ.',
  },
  {
    ref: '1.114.8',
    pada: 'मा । नः॒ । तो॒के । तन॑ये । मा । नः॒ । आ॒यौ ।',
    samhita: 'मा न॑स्तो॒के तन॑ये॒ मा न॑ आ॒यौ',
    focus: 'ये॒', rule: 12,
    question: 'What happens to the end of तन॑ये when the next मा follows?',
    choices: ['ये is marked low','ये takes svarita','ये becomes udātta'], answer: 'ये is marked low',
    explanation: 'The next मा is udātta. Immediately before it, the final ये is low in the continuous reading. Compare the unmarked ending in the separate pada.',
  },
  {
    ref: '1.2.1',
    pada: 'वायो॒ इति॑ । आ । या॒हि॒ ।',
    samhita: 'वाय॒वा या॑हि',
    focus: 'या॑', rule: 9,
    question: 'After आ, which syllable of याहि takes svarita?',
    choices: ['हि','या','Neither'], answer: 'या',
    explanation: 'Both syllables of या॒हि॒ are low in the pada text. The preceding udātta आ, heard at the end of वाय॒वा, gives rise to the svarita on या॑.',
  },
  {
    ref: '1.3.1', witness: '३',
    pada: 'अश्वि॑ना । यज्व॑रीः । इषः॑ ।',
    samhita: 'अश्वि॑ना॒ यज्व॑री॒रिषो॒',
    focus: 'ना॒', rule: 12,
    question: 'Why does the final ना of अश्विना have a lower mark here?',
    choices: ['It is a long vowel','A pause follows','The next य is udātta'], answer: 'The next य is udātta',
    explanation: 'The next pada begins with udātta य. The syllable just before it is marked low even though it follows a svarita.',
  },
  {
    ref: '1.4.1', witness: '४',
    pada: 'गो॒ऽदुहे॑ ।',
    samhita: 'गो॒दुहे॑',
    focus: 'हे॑', rule: 4,
    question: 'Which syllable of गोदुहे bears two upper strokes?',
    choices: ['हे', 'गो', 'दु'], answer: 'हे',
    explanation: 'दु is udātta and the following हे is svarita. The avagraha in the pada text shows an internal division.',
  },
  {
    ref: '1.5.1', witness: '५',
    pada: 'प्र । गा॒य॒त॒ ।',
    samhita: 'प्र गा॑यत',
    focus: 'यत', rule: 11,
    question: 'What accounts for the two unmarked syllables after गा॑?',
    choices: ['Two udāttas','Pracaya','Two svaritas'], answer: 'Pracaya',
    explanation: 'The separate pada shows the low syllables. After the svarita on गा॑, the following य and त form a run of pracaya in this reading.',
  },
  {
    ref: '1.6.1', witness: '६',
    pada: 'परि॑ । त॒स्थुषः॑ ।',
    samhita: 'परि॑ त॒स्थुषः॑',
    focus: 'त॒', rule: 12,
    question: 'What is the accent on त immediately before स्थु?',
    choices: ['Udātta','Svarita','Anudātta'], answer: 'Anudātta',
    explanation: 'The lower mark on त॒ precedes udātta स्थु. The svarita on रि॑ does not extend pracaya through that position.',
  },
  {
    ref: '1.7.1',
    pada: 'इन्द्र॑म् । इत् । गा॒थिनः॑ ।',
    samhita: 'इन्द्र॒मिद्गा॒थिनो॑',
    focus: 'द्र॒', rule: 9,
    question: 'Why does the second vowel of इन्द्रम् lose its upper mark here?',
    choices: ['It is followed by udātta इत्','The vowel disappears','The word is at a pause'], answer: 'It is followed by udātta इत्',
    explanation: 'In इन्द्र᳚म् the second vowel bears svarita. The final म् carries the extra duration in the isolated pada. The following udātta of इत् blocks this svarita in continuous recitation. See the lower mark in इन्द्र॒मिद्.',
  },
]

export function witnessUrl(item: RigExample) {
  if (item.witness) return 'https://sa.wikisource.org/wiki/ऋग्वेदः_सूक्तं_१.' + item.witness
  return 'https://rigveda.sanatana.in/describe/rikMandala/' + item.ref.split('.').map(n => n.padStart(3,'0')).join('.')
}

export function passage(ref: string) {
  const item = rigExamples.find(example => example.ref === ref)
  if (!item) throw new Error('Missing Śākala passage ' + ref)
  return item
}
