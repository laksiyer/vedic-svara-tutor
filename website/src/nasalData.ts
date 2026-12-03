export const nasalKinds = [
 {id:'M',name:'शुद्धानुस्वारः',sign:'अं',rule:'Before ज्ञ or घ्न, retain the pure anusvāra. These exceptions take priority over the general conjunct rule.',detail:'The Vyāsa Śikṣā specifies two mātrās here. Do not replace the bindu with a g-like sign.'},
 {id:'gM',name:'आगमानुस्वारः',sign:'अꣲ',rule:'An eligible anusvāra before a single र, श, ष, स or ह, followed by a vowel; also certain nasal forms before a vowel.',detail:'A g-like component followed by nasal articulation. Vowel length alone does not change this into g. The special before-vowel cases are not a general rule for every final न्.'},
 {id:'g',name:'लुप्तागमानुस्वारः',sign:'आꣳ',rule:'Long vowel before an eligible sibilant-initial conjunct, for example श्च or ष्य.',detail:'Single reduced g-like realization (अर्धगकारः in the phonetic description). In the teaching notation, the crescent has a slanting stroke. Editions may use different conventions; read the context.'},
 {id:'gg',name:'द्विर्भूतलुप्तागमानुस्वारः',sign:'अꣴ',rule:'Short vowel before an eligible conjunct, for example श्च, स्व, or the ह्य environment illustrated by त्वꣴ ह्यग्ने.',detail:'A doubled g-like articulation. Further rules for the following consonant, including द्वित्व and अभिनिधान, are separate.'},
 {id:'extended',name:'समायतानुस्वारः',sign:'आँ(४)',rule:'Special prescribed extended nasalized utterances, not predicted from the ordinary conjunct rule.',detail:'The printed TS 1.8.16 has nasalized forms with (४), and separate pluta forms with (३) followed by न्. Preserve both conventions.'}
] as const
export type NasalKind = typeof nasalKinds[number]['id']
export type NasalExample = {text:string; kind:NasalKind; vowel:string; following:string; ref:string; source:string; note?:string}
const photo='Printed Taittirīya edition of Dr. Krishnamurti Sastrigal; selected teaching transcription.'
const krama='Supplied Krama text; selected excerpt, legacy nasal signs normalized to Unicode.'
const samhita='Supplied Saṃhitā text; selected excerpt, legacy nasal signs normalized to Unicode.'
const study='B. Ramakrishnan (2018), pp. 201–203; accents omitted.'
const blog='mAnasa-taraMgiNI (2005); accents omitted; exact Vedic location not yet collated.'
function e(text:string,kind:NasalKind,vowel:string,following:string,ref:string,source:string,note?:string):NasalExample{return {text,kind,vowel,following,ref,source,note}}
export const nasalExamples:NasalExample[]=[
 e('नकिष्टं घ्नन्ति','M','अ','घ्न','TS 2.1.11.4',photo+' Accents omitted.'),
 e('संज्ञानम्','M','अ','ज्ञ','Sarvasammata Śikṣā 32',study),
 e('प्रियं ज्ञातिम्','M','अ','ज्ञ','Sarvasammata Śikṣā 32',study),
 e('संज्ञापयन्ति','M','अ','ज्ञ','TS 6.3.11.2',study,'The study cites saṃjñāpayanti indraḥ in this passage.'),
 e('हिꣳसीः','gM','इ','स','TS 4.5.1.2',photo+' Accents omitted.'),
 e('जिघाꣳ॑सद्भ्यः','gM','आ','स','TS 4.5.3.1',krama),
 e('किꣳशि॒लाय॑','gM','इ','श','TS 4.5.9.1',krama),
 e('पाꣳस॒व्या॑य','gM','आ','स','TS 4.5.9.1',krama),
 e('तृ॒ꣳ॒ह॒तीभ्य॑श्च','gM','ऋ','ह','TS 4.5.4.1',krama),
 e('इ॒माꣳ रु॒द्राः','gM','आ','र','TS 4.5.1.2',krama),
 e('ए॒षा॒ꣳ॒ हेडः॑','gM','आ','ह','TS 4.5.1.3',krama),
 e('त्वꣳ सह॑स्राक्ष','gM','अ','स','TS 4.5.1.4',krama+' क्ष spelling normalized.'),
 e('दे॒वाना॒ꣳ॒ हृद॑येभ्यः','gM','आ','ह','TS 4.5.9.2',krama),
 e('इ॒माꣳ रु॒द्राय॑','gM','आ','र','TS 4.5.10.1',krama),
 e('स॒हस्रꣳ॑ हे॒तयः॑','gM','अ','ह','TS 4.5.10.5',krama),
 e('तेषाꣳ॑ सहस्रयोज॒ने','gM','आ','स','TS 4.5.11.1',krama),
 e('दिवꣳ॑ रु॒द्राः','gM','अ','र','TS 4.5.11.1',krama),
 e('भूयाꣳ॑सः','gM','आ','स','TS 4.5.11.2',krama),
 e('परूꣳ॑षि','gM','ऊ','ष','TS 4.7.1.2',krama),
 e('उ॒पा॒ꣳ॒शुः','gM','आ','श','TS 4.7.7.1',krama),
 e('एक॑विꣳशतिः','gM','इ','श','TS 4.7.11.1',krama),
 e('त्रयो॑विꣳशतिः','gM','इ','श','TS 4.7.11.1',krama),
 e('पञ्च॑विꣳशतिः','gM','इ','श','TS 4.7.11.1',krama),
 e('स॒प्तविꣳ॑शतिः','gM','इ','श','TS 4.7.11.1',krama),
 e('नव॑विꣳशतिः','gM','इ','श','TS 4.7.11.1',krama),
 e('उदी॑चीꣳ रु॒द्रा','gM','ई','र','TS 6.1.1.1',samhita),
 e('स॒व्यꣳ हि','gM','अ','ह','TS 6.1.1.6',samhita),
 e('छन्दाꣳ॑सि॒','gM','आ','स','TS 6.1.1.8',samhita),
 e('ताꣳ हस्ते॒','gM','आ','ह','TS 6.1.3.7',samhita),
 e('य॒ज्ञꣳ सन्त॑नोति॒','gM','अ','स','TS 6.1.4.4',samhita),
 e('ह्या॑साꣳ रू॒पम॒भ्यैति॒','gM','आ','र','TS 6.6.1.2',samhita),
 e('स॒मि॒ष्ट॒य॒जूꣳषि॑','gM','ऊ','ष','TS 6.6.2.1',samhita),
 e('जिघाꣳसन्ति॒','gM','आ','स','TS 6.6.3.1',samhita),
 e('उ॒रुꣳ हि','gM','उ','ह','TS 6.6.3.2',samhita),
 e('वज्रꣳ॑ स॒म्भृत्य॒','gM','अ','स','TS 6.6.4.1',samhita),
 e('बाण॑वाꣳ उ॒त','gM','आ','उ','TS 4.5.1.4',krama,'Attested special nasal before a vowel; not a general rule for final न्.'),
 e('दे॒वाꣳ इ॒ह','gM','आ','इ','TS 4.6.1.3',krama,'Attested before a vowel.'),
 e('दे॒वाꣳ आय॑जिष्ठः','gM','आ','आ','TS 4.6.1.5',krama,'Attested before a vowel.'),
 e('स॒पत्ना॒ꣳ॒ इन्द्रः॑','gM','आ','इ','TS 4.6.3.4',krama,'Attested before a vowel.'),
 e('अतो॒ ज्यायाꣳ॑श्च॒ पूरु॑षः ।','g','आ','श्च','TA 3.12 · पुरुषसूक्तम्','Reading supplied by the project author.'),
 e('तपूꣳ॑ष्यग्ने जु॒ह्वा॑','g','ऊ','ष्य','TS 1.2.14.1',photo,'Sanskrit Documents and Parakusan instead write तपूग्॑ष्यग्ने. The book sign is approximated by U+A8F3.'),
 e('अहीꣳ॑श्च','g','ई','श्च','TS 4.5.1.2',krama),
 e('ज्योतीꣳ॑ष्ये॒ताव॑त','g','ई','ष्य','TS 7.1.2','Sanskrit Documents reads ज्योतीग्॑ष्ये॒ताव॑त; nasal sign normalized to the preferred edition convention.'),
 e('वयाꣳ॑स्यसृजत','g','आ','स्य','TS 3.1.1','Sanskrit Documents reads वयाग्॑स्यसृजत; normalized sign.'),
 e('त्वꣴ ह्यग्ने','gg','अ','ह्य','TS 1.4.46',photo+' Accents omitted.'),
 e('सोम॑च्युत॒ꣴ॒ ह्य॑स्य॒','gg','अ','ह्य','TS 6.6.1.3',samhita),
 e('अहु॑तꣴ स्व॒पन्तम्','gg','अ','स्व','TS 6.1.4.5',samhita+' Word boundaries restored; final word simplified.'),
 e('वाच॒ꣴ॒ स्त्रिय॒म्','gg','अ','स्त्र','TS 6.1.6.5',samhita+' Excerpt with final consonant restored.'),
 e('रू॒पꣴ स्वयै॒व','gg','अ','स्व','TS 6.1.6.7',samhita),
 e('सꣴश्लि॑ष्टा','gg','अ','श्ल','TS 6.1.9.5',samhita),
 e('वाज॒ꣴ॒ ह्यर्व॑थ्सु॒','gg','अ','ह्य','TS 6.1.11.3',samhita),
 e('सꣴ॑स्था॒पय॑ति','gg','अ','स्थ','TS 6.6.6.1',samhita),
 e('षो॑ड॒शꣴ स्तो॒त्रम्','gg','अ','स्त','TS 6.6.11.1',samhita,'Final word restored to its isolated form for the example.'),
 e('पुꣴश्चली','gg','उ','श्च','Article, example 4',blog),
 e('इन्द्रꣴ स्वस्ति','gg','अ','स्व','Article, example 4',blog),
 e('वयꣴ स्याम','gg','अ','स्य','TB 2.11.4.28',study),
 e('इन्द्रꣴ स्थविरम्','gg','अ','स्थ','TB 2.4.2.20',study),
 e('सुश्लोकाँ(४)','extended','आ','विशेषः','TS 1.8.16',photo+' Accents omitted.'),
 e('सुमङ्गलाँ(४)','extended','आ','विशेषः','TS 1.8.16',photo+' Accents omitted.')

]
