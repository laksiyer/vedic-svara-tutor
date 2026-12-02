import { practicePadas } from './practicePadas'
import { flowPracticePassages } from './FlowLesson'
import { svaritaTypes, varietyPracticeQuestions } from './VarietiesLesson'
export type PracticeQuestion = { id:string; lesson:number; prompt:string; text:string; options:string[]; answer:number; explanation:string; source:string; reading:string; target?:string; context?:string; derive?:{parts:string[]; marks:number[]; u:number}; visual?:{parts:string[]; target:number; givenU?:number[]; breaks?:number[]; tones?:string[]; resolved?:string[]} }
export const topics = ['Find the udātta','Derive the svaras','Read written marks','Recover the hidden udātta','Accent flow','Dīrgha-svarita','Independent svarita','Seven varieties of svarita']
const strip = (s:string) => s.replace(/[॒॑᳚]/g,'')
const mark = (s:string) => s.includes('᳚')?3:s.includes('॑')?2:s.includes('॒')?1:0
const markNames=['Unmarked','Lower mark (अनुदात्तः)','Single upper mark (स्वरितः)','Double upper mark (दीर्घस्वरितः)']
const bank:PracticeQuestion[]=[]
for(const p of practicePadas){
 const plain=p.parts.map(strip), source=p.ref+' · पदपाठः', key=p.ref+'-'+p.word
 const add=(lesson:number, suffix:string, q:Omit<PracticeQuestion,'id'|'lesson'|'source'|'reading'>)=>bank.push({...q,id:`${lesson}-${key}-${suffix}`,lesson,source,reading:p.word})
 const ordinary=p.kind==='dependent'||p.kind==='low'
 const simple=ordinary&&!p.word.includes('᳚')
 const u=p.u
 if(simple){
  const exp=u===null?'Every vowel-bearing group has a lower mark; this pada has no udātta in its transmitted reading.':u===p.parts.length-1?'The final unmarked group is udātta; the earlier groups carry lower marks.':`The ordinary svarita follows the udātta on ${plain[u]}. Subsequent unmarked groups are not additional udāttas.`
  add(1,'position',{prompt:'Where is the udātta in this ordinary pada?',text:p.word,visual:{parts:p.parts,target:-1},options:['First (आद्युदात्तम्)','Middle (मध्योदात्तम्)','Last (अन्तोदात्तम्)','No udātta (सर्वानुदात्तम्)'],answer:u===null?3:u===0?0:u===p.parts.length-1?2:1,explanation:exp})
  add(4,'recover',{prompt:'Choose the udātta from the written marks.',text:p.word,visual:{parts:p.parts,target:-1},options:[...plain.map((s,i)=>`${i+1}. ${s}`),'No udātta'],answer:u??plain.length,explanation:exp})
  if(u!==null){
   const choices=plain.map((_,i)=>i).filter(i=>i!==u)
   // Target one group per pada, with variety across positions.
   const i=choices[(p.word.length+p.ref.length)%choices.length]
   const m=mark(p.parts[i]); if(m!==3)add(2,'derive',{prompt:"The udātta is given in red. Choose a mark for every other tile.",text:plain.join(''),derive:{parts:plain,marks:p.parts.map(mark),u},visual:{parts:plain,target:i,givenU:[u]},options:['Unmarked (no sign)','Lower mark','Single upper mark'],answer:m,explanation:exp+' Compare every tile with the transmitted reading.'})
  }
 }
 // Choose one group for recognition; include double and lower marks in the bank.
 const i=p.parts.findIndex(s=>mark(s)===3)>=0?p.parts.findIndex(s=>mark(s)===3):(p.word.length+p.ref.length)%p.parts.length
 add(3,'read',{prompt:"Which written mark is on the outlined syllable?",text:p.word,visual:{parts:p.parts,target:i},options:markNames,answer:mark(p.parts[i]),explanation:mark(p.parts[i])===0?'An unmarked group is not automatically udātta; use context.':'The selected group has the displayed traditional accent sign.'})
 const si=p.parts.findIndex(s=>mark(s)>=2)
 if(si>=0){
  add(6,'length',{prompt:"The outlined syllable carries svarita. Choose its upper mark in the Pada-pāṭha.",text:plain.join(''),visual:{parts:p.parts.map((s,k)=>k===si?strip(s):s),target:si,givenU:u===null?[]:[u]},options:['Single upper mark (॑)','Double upper mark (᳚)'],answer:mark(p.parts[si])===3?1:0,explanation:'Compare the actual Pada-pāṭha notation below. This is recognition of the transmitted sign, not a general rule for duration in connected recitation.'})
  if(p.kind==='dependent'||p.kind==='nitya'){
   const n=p.kind==='nitya'; const exp=n?'The svarita-bearing group contains य् or व् and is initial or preceded only by marked anudātta in this pada. This is the nitya pattern (TP 20.2).':'The svarita follows an udātta in the same pada, the ordinary dependent pattern (TP 20.7).'
   add(7,'independent',{prompt:'Is the outlined svarita independent or dependent?',text:p.word,visual:{parts:p.parts,target:si},options:['Dependent (ordinary)','Independent (nitya pattern)'],answer:n?1:0,explanation:exp})
   if(n&&!varietyPracticeQuestions.some(q=>q.prompt.includes(p.word)))add(8,'nitya',{prompt:'Classify the outlined svarita.',text:p.word,visual:{parts:p.parts,target:si},options:svaritaTypes.map(t=>t.name),answer:1,explanation:exp})
  }
 }
}
const toneKeys=['U','S','A','P','N']
const toneNames=['उदात्तः','स्वरितः','अनुदात्तः','प्रचयः','सन्नतरः']
flowPracticePassages.forEach((p,j)=>{
 const cells=p.groups.flat(); const targets=[...new Set([cells.findIndex(c=>c.tone==='P'),cells.findIndex(c=>c.tone==='N'),cells.findIndex(c=>c.tone==='S')])].filter(i=>i>=0)
 targets.forEach(i=>bank.push({id:`5-passage-${j}-${i}`,lesson:5,prompt:"Use the Pada-pāṭha to identify the accent of the outlined syllable.",text:p.groups.map(g=>g.map(c=>strip(c.text)).join('')).join(' '),visual:{parts:cells.map(c=>strip(c.text)),target:i,tones:cells.map(c=>c.tone),resolved:cells.map(c=>c.text),givenU:cells.flatMap((c,k)=>c.tone==='U'?[k]:[]),breaks:p.groups.map((_,k)=>p.groups.slice(0,k).reduce((n,g)=>n+g.length,0)).slice(1)},context:'पदपाठः: '+p.pada+'\n'+p.context+' Use the same practice boundary as Lesson 5.',options:toneNames,answer:toneKeys.indexOf(cells[i].tone),explanation:p.note,source:'TS '+p.ref+' · Lesson 5 practice reading',reading:p.result}))
})
varietyPracticeQuestions.forEach((q,i)=>bank.push({id:`8-traditional-${i}`,lesson:8,prompt:'Classify the indicated svarita.',text:q.prompt.split(' — ')[0],target:q.prompt.split(' — ')[1],options:svaritaTypes.map(t=>t.name),answer:q.answer,explanation:q.hint+' '+svaritaTypes[q.answer].note,source:q.ref,reading:q.prompt}))
const durationReasons = [
 {word:'व्राते᳚भ्यः',ref:'TS 4.5.4.1',parts:['व्रा','ते᳚','भ्यः'],target:1,answer:0,u:0,note:'Long ए is followed by the conjunct भ्य.'},
 {word:'हस्ते᳚',ref:'TS 4.5.1.1',parts:['ह','स्ते᳚'],target:1,answer:1,u:0,note:'Long ए is final in this isolated pada.'},
 {word:'अन्ना॑नाम्',ref:'TS 4.5.2.1',parts:['अ','न्ना॑','नाम्'],target:1,answer:2,u:0,note:'Long आ is followed by single न; vowel length alone is insufficient.'},
 {word:'इष॑वे',ref:'TS 4.5.1.1',parts:['इ','ष॑','वे'],target:1,answer:3,u:0,note:'Short अ is followed by single व.'},
 {word:'म॒न्यवे᳚',ref:'TS 4.5.1.1',parts:['म॒','न्य','वे᳚'],target:2,answer:1,u:1,note:'Long ए is final in this isolated pada.'},
 {word:'वना॑नाम्',ref:'TS 4.5.2.1',parts:['व','ना॑','नाम्'],target:1,answer:2,u:0,note:'Long आ precedes single न in the attested reading.'},
]
for(const p of durationReasons) bank.push({id:'6-reason-'+p.word,lesson:6,prompt:'Why is this upper mark appropriate in the isolated pada?',text:p.word,visual:{parts:p.parts,target:p.target,givenU:[p.u]},options:['Long vowel before a conjunct','Long final vowel at the pada boundary','Long vowel before a single consonant','Short vowel before a single consonant'],answer:p.answer,explanation:p.note,source:p.ref+' · पदपाठः',reading:p.word,context:'Explain the displayed sign; do not change it.'})
export const practiceBank=bank
// Undefined means incomplete; false means a complete but incorrect derivation.
export function gradeDerivation(q:PracticeQuestion, values:Record<number,number>):boolean|undefined{
 const d=q.derive;if(!d)return undefined;
 if(!d.parts.every((_,i)=>i===d.u||values[i]!==undefined))return undefined;
 return d.marks.every((mark,i)=>i===d.u||values[i]===mark)
}
export function shuffled<T>(list:readonly T[]):T[]{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// Round-robin between accent/answer categories, with random order inside each category.
export function balancedSample(pool:PracticeQuestion[], size:number):PracticeQuestion[]{
 const groups=new Map<string,PracticeQuestion[]>()
 for(const q of shuffled(pool)){const key=`${q.lesson}-${q.answer}`;const g=groups.get(key)??[];g.push(q);groups.set(key,g)}
 const bins=shuffled([...groups.values()]);const result:PracticeQuestion[]=[]
 while(result.length<size&&bins.some(g=>g.length)){for(const g of bins){if(result.length>=size)break;const q=g.pop();if(q)result.push(q)}}
 return shuffled(result)
}
