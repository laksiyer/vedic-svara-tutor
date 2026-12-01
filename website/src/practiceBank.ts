import { practicePadas } from './practicePadas'
import { flowPracticePassages } from './FlowLesson'
import { svaritaTypes, varietyPracticeQuestions } from './VarietiesLesson'
export type PracticeQuestion = { id:string; lesson:number; prompt:string; text:string; options:string[]; answer:number; explanation:string; source:string; reading:string; target?:string; context?:string; visual?:{parts:string[]; target:number; givenU?:number[]; breaks?:number[]} }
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
  add(1,'position',{prompt:'Where is the udātta in this ordinary pada?',text:p.word,options:['First (आद्युदात्तम्)','Middle (मध्योदात्तम्)','Last (अन्तोदात्तम्)','No udātta (सर्वानुदात्तम्)'],answer:u===null?3:u===0?0:u===p.parts.length-1?2:1,explanation:exp})
  add(4,'recover',{prompt:'Recover the udātta from the written marks.',text:p.word,options:[...plain.map((s,i)=>`${i+1}. ${s}`),'No udātta'],answer:u??plain.length,explanation:exp})
  if(u!==null){
   const choices=plain.map((_,i)=>i).filter(i=>i!==u)
   // Target one group per pada, with variety across positions.
   const i=choices[(p.word.length+p.ref.length)%choices.length]
   const m=mark(p.parts[i]); if(m!==3)add(2,'derive',{prompt:"The udātta is fixed in red. Choose the mark for the outlined syllable.",text:plain.join(''),visual:{parts:plain,target:i,givenU:[u]},options:['Unmarked (no sign)','Lower mark','Single upper mark'],answer:m,explanation:exp+' The source reading confirms the indicated mark.'})
  }
 }
 // Choose one group for recognition; include double and lower marks in the bank.
 const i=p.parts.findIndex(s=>mark(s)===3)>=0?p.parts.findIndex(s=>mark(s)===3):(p.word.length+p.ref.length)%p.parts.length
 add(3,'read',{prompt:"Which written mark is on the outlined syllable?",text:p.word,visual:{parts:p.parts,target:i},options:markNames,answer:mark(p.parts[i]),explanation:mark(p.parts[i])===0?'An unmarked group is not automatically udātta; use context.':'The selected group has the displayed traditional accent sign.'})
 const si=p.parts.findIndex(s=>mark(s)>=2)
 if(si>=0){
  add(6,'length',{prompt:"The outlined syllable carries svarita. Choose its upper mark in the Pada-pāṭha.",text:plain.join(''),visual:{parts:plain,target:si,givenU:u===null?[]:[u]},options:['Single upper mark (॑)','Double upper mark (᳚)'],answer:mark(p.parts[si])===3?1:0,explanation:'Compare the actual Pada-pāṭha notation below. This is recognition of the transmitted sign, not a general rule for duration in connected recitation.'})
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
 targets.forEach(i=>bank.push({id:`5-passage-${j}-${i}`,lesson:5,prompt:"Use the Pada-pāṭha to identify the accent of the outlined syllable.",text:p.groups.map(g=>g.map(c=>strip(c.text)).join('')).join(' '),visual:{parts:cells.map(c=>strip(c.text)),target:i,givenU:cells.flatMap((c,k)=>c.tone==='U'?[k]:[]),breaks:p.groups.map((_,k)=>p.groups.slice(0,k).reduce((n,g)=>n+g.length,0)).slice(1)},context:'पदपाठः: '+p.pada+'\n'+p.context+' Use the same practice boundary as Lesson 5.',options:toneNames,answer:toneKeys.indexOf(cells[i].tone),explanation:p.note,source:'TS '+p.ref+' · Lesson 5 practice reading',reading:p.result}))
})
varietyPracticeQuestions.forEach((q,i)=>bank.push({id:`8-traditional-${i}`,lesson:8,prompt:'Classify the indicated svarita.',text:q.prompt,options:svaritaTypes.map(t=>t.name),answer:q.answer,explanation:q.hint+' '+svaritaTypes[q.answer].note,source:q.ref,reading:q.prompt}))
export const practiceBank=bank
export function shuffled<T>(list:readonly T[]):T[]{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

// Round-robin between accent/answer categories, with random order inside each category.
export function balancedSample(pool:PracticeQuestion[], size:number):PracticeQuestion[]{
 const groups=new Map<string,PracticeQuestion[]>()
 for(const q of shuffled(pool)){const key=`${q.lesson}-${q.answer}`;const g=groups.get(key)??[];g.push(q);groups.set(key,g)}
 const bins=shuffled([...groups.values()]);const result:PracticeQuestion[]=[]
 while(result.length<size&&bins.some(g=>g.length)){for(const g of bins){if(result.length>=size)break;const q=g.pop();if(q)result.push(q)}}
 return shuffled(result)
}
