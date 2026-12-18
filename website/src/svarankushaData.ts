// Śākala only. The source reading is kept separate from teaching explanations.
export const edition='https://vishvasa.github.io/sanskrit/shixA/granthAH/Rg-vedaH/svarankusha_shiksha/'
export const numberSa=(n:number)=>String(n).replace(/\d/g,d=>'०१२३४५६७८९'[Number(d)])
const starts='हेरम्बं उदात्तान्निहतः व्यञ्जनैस्तु एदोतोरुच्चयोर्यत्र इउस्थाने पूर्वस्मिन्परस्मिन्नियतः कम्पन्ते उदात्तपूर्वं अवग्रहात्परं स्वरे जात्यः तैरोविरामो नीचेन उदात्तात्स्वरिताद्यस्य यत्राभिनिहितात्पूर्वो स्वरात्परं यत्र स्वरितस्यानुरूपेण स्वरितान्नियतं जात्योऽभिनिहितश्चैव अनुदात्तं जयन्तस्वामिना'.split(' ')
export function anchor(n:number){return starts[n-1]}
// Fail closed on a changed transcription. Whitespace is flattened but the
// duplicated numerals, spelling and absence of the 21 marker are retained.
export function extractVerses(raw:string){
 const text=' '+raw.replace(/\s+/g,' ').trim()
 let at=-1
 const offsets=starts.map(word=>{
   const i=text.indexOf(' '+word+' ',at+1)
   if(i<0)throw Error('Check the source boundaries')
   at=i
   return i+1
 })
 const end=text.indexOf('२२',at)
 if(end<0)throw Error('Missing closing verse')
 return offsets.map((i,j)=>{
   const s=text.slice(i,offsets[j+1]??end+2).trim()
   const numbers=s.match(/[०-९]+/g)??[]
   if(s.length<36||s.length>165||(j===20?numbers.length!==0:
    !s.endsWith(numberSa(j+1))||numbers.some(n=>n!==numberSa(j+1))))throw Error('Edition changed')
   return s
 })
}

export const passages={
 opening:['1.1.1','अ॒ग्निम् । ई॒ळे॒ ।','अ॒ग्निमी॑ळे','Follow the ई of ईळे into मी.'],
 run:['1.5.1','प्र । गा॒य॒त॒ ।','प्र गा॑यत','Count य and त after the upper mark.'],
 jatya:['1.38.2','क्व॑ । नू॒नम् ।','क्व॑ नू॒नं','क्व already bears svarita in the pada reading.'],
 abhi:['1.85.7','ते । अ॒व॒र्ध॒न्त॒ ।','ते॑ऽवर्धन्त॒','The initial अ is no longer separately pronounced.'],
 ksai:['8.23.14','श्रु॒ष्टी । अ॒ग्ने॒ ।','श्रु॒ष्ट्य॑ग्ने॒','The final ई becomes य्. Hear the svarita on the next vowel.'],
 pra:['8.98.7','हि । इ॒न्द्र॒ ।','ही॑न्द्र','Two short इ vowels meet. The resulting ई bears svarita.'],
 short:['1.23.19','अ॒प्ऽसु । अ॒न्तः ।','अ॒प्स्व१॒॑न्तर॒मृत॑म्','The joined excerpt continues into the next word. Look for the numeral after short अ.'],
 long:['1.38.3','क्वो॒३॒॑ इति॑ । विश्वा॑नि ।','क्वो॒३॒॑ विश्वा॑नि','The numeral follows long ओ. इति belongs to the pada reading.'],
 break:['6.70.1','विऽस्क॑भिते','विष्क॑भिते','The internal division marks the two members. Notice the different consonant spelling.'],
 gap:['8.33.7','कः । ई॒म् । वे॒द॒ ।','क ईं॑ वेद','The two vowels remain separate across the boundary.'],
 stop:['1.7.1','इन्द्र॑म् । इत् ।','इन्द्र॒मिद्','Follow the lower sign before the udātta of इत्.'],
 nasal:['1.114.7','म॒हान्त॑म् । उ॒त ।','म॒हान्त॑मु॒त','In continuous speech the म् joins उ. Compare the isolated closure.'],
 gan:['2.23.1','ग॒णाना॑म् । त्वा॒ ।','ग॒णानां॑ त्वा','Compare final म् with anusvāra in the joined text.'],
} as const
export function rvLink(ref:string){
 const [book,hymn]=ref.split('.').map(Number)
 return 'https://sa.wikisource.org/wiki/ऋग्वेदः_सूक्तं_'+numberSa(book)+'.'+numberSa(hymn)
}
export const groups=['प्रवेशः','स्वतन्त्रस्वरिताः','स्वरितभेदाः','स्वरसन्धिः','प्रकम्पः','उपसंहारः']
type Row=[group:number,title:string,sa:string,english:string,steps:string,example:keyof typeof passages,rp:number,question:string,choices:string,correct:number,reason:string]
export const lessons:Row[]=[
 [0,'मङ्गलाचरणम्','देवान् गुरुं च स्मृत्वा स्वरविचारम् आरभामहे।','The opening invocation states the aim of deciding the accent. Begin by looking for a vowel, its sign and its neighbours.','अक्षरम्|चिह्नम्|स्वरः','opening',1,'What does the opening announce?','An analysis of metre|An inquiry into accents|A list of hymns',1,'The stated aim is स्वरनिर्णयः.'],
 [0,'स्वरक्रमः','उदात्तात् परं स्वरितः। ततः प्रचयः सम्भवति।','Read the next accent before applying the ordinary pattern. The two unmarked groups following गा belong to the same run here.','प्र · उदात्तः|गा · स्वरितः|य त · प्रचयः','run',11,'Which groups continue in pracaya?','य त|प्र गा|गा य',0,'The run begins after गा.'],
 [1,'जात्यः','क्व इति पदस्य आरम्भे एव स्वरितः।','Look inside the pada for a svarita at the start or after a low syllable, with य् or व् in the consonant group. In क्व there is no preceding udātta to cause it.','क् + व्|क्व॑|जात्यः','jatya',4,'Where is the svarita already present?','Only after joining|Only in the next word|In the isolated क्व',2,'The pada text itself has the upper sign.'],
 [1,'अभिनिहितः','अत्र एकारः स्वरितः। परस्य अकारस्य पृथगुच्चारणं नास्ति।','After accented ए or ओ, the following low initial अ can disappear into the preceding vowel. The avagraha in this joined reading signals the missing अ.','ए + अ|एऽ|अभिनिहितः','abhi',7,'Which vowel loses its separate place in ते॑ऽवर्धन्त॒?','Initial अ|Final ए|The ऋ vowel',0,'The first vowel of अवर्धन्त is absorbed.'],
 [1,'क्षैप्रः','ईकारस्य स्थाने यकारः। परस्मिन् स्वरे स्वरितः।','When an accented i or u vowel becomes a glide, follow the accent onto the next vowel. Here the two padas give the exact example recalled in verse 11.','ई + अ|य् + अ|ष्ट्य॑','ksai',10,'What replaces the final ई here?','व्|य्|ए',1,'The i-series gives य्. The surviving vowel carries svarita.'],
 [1,'प्रश्लिष्टः','हि इन्द्र इत्यत्र इकारयोर्मेलने दीर्घ ईकारः।','The first line of the online verse appears incomplete. Use the example in verse 11 and the discussion at RP 3.7. In this particular pair the two इ vowels yield one accented ई.','इ + इ|ई|ही॑न्द्र','pra',7,'Which pair coalesces here?','ए + अ|उ + अ|इ + इ',2,'हि ends in इ and इन्द्र begins with इ.'],
 [1,'कम्पनिमित्तम्','स्वतन्त्रस्वरितात् परं कः स्वरः इति पश्यामः।','Look ahead after each of the four independent types. An immediately following udātta or svarita is the condition to investigate. A long vowel alone cannot decide this.','स्वतन्त्रस्वरितः|उदात्तः अथवा स्वरितः|कम्पः','short',19,'After identifying the independent svarita, what comes next in the analysis?','Count words|Inspect the next accent|Find the metre',1,'The following accent supplies the condition.'],
 [2,'तैरोव्यञ्जनः','इकारस्य ईकारस्य च मध्ये मकारः।','Follow the sound across a consonant. In अग्निम् ईळे, म् separates the accented इ from the following ई. The written group मी spans the word boundary.','इ|म्|ई → मी॑','opening',9,'Which consonant intervenes?','म्|ळ्|ग्',0,'The final म् of the first word joins the following ई in writing.'],
 [2,'तैरोविरामः','अत्र पदस्य अन्तर्विभागं पश्यामः।','Find the internal break in a compound after the accented first member. The avagraha here separates members in the pada text. Its job differs from the elision sign in verse 4.','वि|ऽ|स्क॑भिते','break',15,'What does ऽ indicate in the pada example?','A lost initial अ|A long vowel|An internal division',2,'Compare the position of the sign in the two readings.'],
 [2,'पादवृत्तः','अत्र द्वयोः स्वरयोर्मध्ये विवृत्तिः।','Two adjacent vowels remain distinct. Compare the environment called वैवृत्त in RP 3.10. The labels belong to their respective texts.','क|विवृत्तिः|ईं॑','gap',10,'What remains audible at this boundary?','A single fused vowel|Two separate vowels|A new य्',1,'The अ of क and the following ई remain distinct.'],
 [2,'उदाहरणचतुष्टयम्','जात्यादीनां चतुर्णां स्वरितानामुदाहरणानि स्मरामः।','Verse 11 collects examples. Match the consonant group, glide, lost अ and fused इ to the four names. Revisit verses 3–6 to test each one.','क्व॑ · जात्यः|श्रुष्ट्यग्ने · क्षैप्रः|तेऽवर्धन्त · अभिनिहितः|हीन्द्र · प्रश्लिष्टः','pra',10,'Which is the praśliṣṭa example?','हीन्द्र|श्रुष्ट्यग्ने|तेऽवर्धन्त',0,'Here two vowels have coalesced into ई.'],
 [2,'उदाहरणत्रयम्','विरामं व्यञ्जनं विवृत्तिं च पृथक् पश्यामः।','Distinguish an internal break, an intervening consonant and a hiatus. The last example of the verse can be located in RV 8.33.7.','विष्कभिते · विरामः|ऊतये · व्यञ्जनम्|क ईं वेद · विवृत्तिः','gap',10,'Which phrase shows the hiatus?','विष्कभिते|ऊतये|क ईं वेद',2,'The word boundary leaves two vowels in succession.'],
 [3,'एकीभावः','स्वरयोर्मेलने पूर्वस्वरं परस्वरं च परीक्षामहे।','Compare the two input accents before deciding the result of a merger. RV 8.98.7 illustrates a special outcome. Read the general discussion together with the qualifications in RP 3.7–8.','पूर्वस्वरः|परस्वरः|एकीभावः','pra',6,'What must be checked before predicting the resulting accent?','Only vowel length|Both input accents|Only the number of words',1,'The result depends on the accents of the vowels that meet.'],
 [3,'उदात्तश्रुतिः','प्रचये अनुदात्तोऽपि उदात्तवच्छ्रूयते।','Distinguish the original accent from what the ear hears. The low syllables after the svarita may sound like udātta. Compare the separate reading of गायत.','अनुदात्तः|प्रचयः|उदात्तवत्','run',11,'Why are य and त unmarked here?','They are in pracaya|Both are lexical udāttas|They form one syllable',0,'The pada reading supplies the underlying low marks.'],
 [3,'पूर्वस्वरपरीक्षा','अभिनिहितात् पूर्वम् उदात्तः अस्ति वा इति पश्यामः।','The verse asks us to check for an udātta before an abhinihita. The example below is a baseline for recognizing abhinihita. The precise location of the exception quoted in the verse awaits verification.','पूर्वम्|उदात्तः अस्ति वा|अभिनिहितः','abhi',7,'Which side does this qualification ask us to examine?','Only the end of the hymn|Two words later|Immediately before the abhinihita',2,'It is the preceding accent that matters here.'],
 [3,'नादः','स्वरात् परं व्यञ्जनम्। ततः परम् अनुनासिकम्।','The verse distinguishes a vowel from the resonant sound in a consonant and nasal sequence. The paired reading is a listening comparison only. Do not infer every nasal sign from this one example.','स्वरः|व्यञ्जनम्|अनुनासिकम्','nasal',1,'What follows the intervening consonant in the sequence described?','A nasal|A pause|A pluta',0,'Read the three elements in order.'],
 [3,'नादस्य स्थानम्','स्वरं नादं च पृथक् लक्षयामः।','The order changes here. Compare a vowel immediately followed by resonance with the intervening consonant in verse 16. The printed signs alone do not settle the exact timing.','स्वरः|नादः|स्थानपरीक्षा','gan',1,'What distinction is central here?','Metre and prose|Vowel and resonance|Two metres',1,'Locate the vowel separately from the following nasal sound.'],
 [4,'कम्पभेदौ','ह्रस्वदीर्घभेदेन कम्पोऽपि द्विविधः।','Once the condition for kampa is established, inspect the vowel. The numeral convention in the examples comes from the accented edition.','कम्पः|ह्रस्वः · १|दीर्घः · ३','long',19,'What selects the numeral once kampa is established?','Metre|Word count|Vowel length',2,'The short and long cases use different numerals.'],
 [4,'ह्रस्वकम्पः','स्वरितात् नियतं प्रति गतिः।','The text discusses a movement from svarita to the low register and refers to two mātrās. The digit identifies the short case. Learn the duration from a teacher.','स्वरितः|नियतः|१','short',19,'Which vowel is associated with १ in this passage?','Short अ|Long ओ|Long ई',0,'The short vowel after व् is the one to inspect.'],
 [4,'चत्वारः स्वरिताः','जात्योऽभिनिहितः क्षैप्रः प्रश्लिष्टश्च।','Return to the four types in the order given by verse 20. Compare the related stanza in RP 3.19, then identify the next accent.','जात्यः|अभिनिहितः|क्षैप्रः|प्रश्लिष्टः','short',19,'Which type is outside this list of four?','क्षैप्रः|तैरोव्यञ्जनः|जात्यः',1,'The list names four independent types. See verses 3–6.'],
 [4,'दीर्घकम्पः','अनुदात्तात् स्वरितं पुनर्नियतं च गच्छेत्।','This unnumbered passage describes a return to the low register after svarita. Here the numeral follows ओ. The diagram gives the order of terms without assigning durations.','अनुदात्तः|स्वरितः|नियतः','long',19,'Which numeral follows ओ here?','१|२|३',2,'ओ is long. Both accent signs belong on the numeral in this edition.'],
 [5,'समापनम्','बह्वृचां स्वरज्ञानाय जयन्तस्वामी शिक्षामिमां प्राह।','The closing attribution names Jayantasvāmin and counts twenty-one verses. The online transcription labels the closing stanza 22. This guide keeps the closing stanza separate.','जयन्तस्वामी|बह्वृचः|स्वरसिद्धिः','opening',1,'Who is named in the closing stanza?','जयन्तस्वामी|उवटः|शाकल्यः',0,'The attribution is in the closing stanza itself.'],
]
