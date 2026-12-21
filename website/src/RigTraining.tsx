import {useState} from 'react'
import {bank,units,models,type Drill} from './rigFoundations'
import './RigTraining.css'

type History=Record<string,boolean>
const key='svara.rp.foundations.1'
export function historyOf():History{
 try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}
}
function shuffle<T>(rows:T[]){
 const a=[...rows]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}
 return a
}
function initial(q:Drill){return q.l===1?q.x.parts.map((_,i)=>i===q.x.u?0:-1):[-1]}
export function Question({q,record,advance,last}:{q:Drill,record:(ok:boolean)=>void,advance:()=>void,last:boolean}){
 const [values,set]=useState(()=>initial(q))
 const [done,finish]=useState(false)
 const {x,l,options,target}=q
 const ok=q.answer.every((a,i)=>a===values[i])
 const select=(i:number,v:number)=>set(values.map((old,j)=>j===i?v:old))
 const build=l===1
 return <>
  <h3>{q.prompt}</h3>
  <small>RV {x.ref} · {x.pada?'पदपाठः':'संहितापाठः'} · Excerpt</small>
  {!build&&<div className="rf-line" lang="sa">{x.parts.map((part,i)=>{
   const start=x.parts.slice(0,i).join('').length
   const printed=x.reading.slice(start,start+part.length)
   const focus=l!==0&&l!==4&&i===target
   return <span key={i} className={focus?'rf-focus':''}>{focus&&l===5&&!done?printed.replace(/[᳚॑]/g,''):printed}</span>
  })}</div>}
  {build?<div className="rf-tiles">{x.plain.map((part,i)=>
   <div key={i} role="group" aria-label={part}>
    <strong lang="sa">{values[i]===-1?part:part.replace(/([क-ह]्)*$/u,coda=>['','॒','॑'][values[i]]+coda)}</strong>
    {i===x.u?<b>उदात्तः</b>:options.map((label,j)=>
     <button key={label} disabled={done} aria-pressed={values[i]===j} onClick={()=>select(i,j)}>{label}</button>)}
    {done&&<small>{values[i]===q.answer[i]?'✓ ':'✗ '}{options[q.answer[i]]}</small>}
   </div>)}</div>:
   <div className="rv-actions">{options.map((label,j)=><button key={j} disabled={done} lang={l===0?'sa':'en'} aria-pressed={values[0]===j} onClick={()=>select(0,j)}>{label}</button>)}</div>}
  {!done&&<button className="rf-primary" disabled={values.includes(-1)} onClick={()=>{finish(true);record(ok)}}>Check answer</button>}
  <div aria-live="polite">{done&&<div className="rv-feedback">
    <strong>{ok?'Correct':'Try this again in review'}{!build&&' · '+options[q.answer[0]]}</strong>
    <p>{q.why}</p>
    <a href={x.url} target="_blank" rel="noreferrer">RV {x.ref} · Source ↗</a>
    <div lang="sa" className="rf-answer">{x.source}</div>
    {x.source!==x.reading&&<>Teaching view<div lang="sa" className="rf-answer">{x.reading}</div></>}
    <button className="rf-primary" onClick={advance}>{last?'See my score':'Next →'}</button>
  </div>}</div>
 </>
}

type TrainingProps={unit?:number,history:History,save:(h:History)=>void}
export default function RigTraining({unit,history,save}:TrainingProps){
 const centre=unit===undefined
 const [lesson,pick]=useState(unit??0)
 const [rows,load]=useState(bank[unit??0])
 const [title,name]=useState('Lesson '+((unit??0)+1))
 const [pos,move]=useState(0)
 const [wrong,miss]=useState<Drill[]>([])
 const [round,bump]=useState(0)
 const missed=bank.flat().filter(q=>history[q.id]===false)
 const q=rows[pos]
 const active=q?.l??lesson
 function start(set:Drill[],label:string,l=lesson){
   pick(l);load(set);name(label);move(0);miss([]);bump(round+1)
 }
 function record(ok:boolean){
   if(!ok)miss([...wrong,q])
   const h={...history,[q.id]:ok}
   save(h)
   try{localStorage.setItem(key,JSON.stringify(h))}catch{/* Session only */}
 }
 return <section className="rv-course rf" id={centre?"rp-practice":"rp-drill-"+(lesson+1)}>
  {centre&&<>
  <p className="section-kicker">Śākala · 6 foundation lessons · 120 exercises</p>
  <h2>स्वराभ्यासः · Practice center</h2>
  <p>Choose a lesson or mix all six. Each card counts the answers you last got right on this device. Choosing a new set restarts the round.</p>
  <div className="rf-map">{units.map(([sa,en],i)=>{
   const count=bank[i].filter(r=>history[r.id]).length
   return <button key={sa} aria-pressed={title==='Lesson '+(i+1)} onClick={()=>start(bank[i],'Lesson '+(i+1),i)}>
    <small>0{i+1} · {count}/20</small><strong lang="sa">{sa}</strong>{en}
    <progress value={count} max={20} aria-label={en}/>
   </button>
  })}</div>
  <div className="rv-actions">
   <button onClick={()=>start(shuffle(bank.flatMap(group=>shuffle(group).slice(0,2))),'Mixed test')}>Mixed test · 12</button>
   <button onClick={()=>start(shuffle(bank.flat()),'All lessons')}>Shuffle all · 120</button>
   <button disabled={!missed.length} onClick={()=>start(missed,'Review')}>Review mistakes · {missed.length}</button>
  </div>
  </>}
  <div className="rv-card">
   {q?<><div className="rv-label"><span>{title} · {pos+1} / {rows.length}</span><a href={'#rp-3-'+units[active][3]}>{active===5?'Pitch background · ':''}ऋक्प्रातिशाख्यम् ३.{String(units[active][3]).replace(/\d/g,n=>'०१२३४५६७८९'[Number(n)])}</a></div>
    <p className="section-kicker">{units[active][0]} · {units[active][1]}</p>
    <p>{units[active][2]}</p>
    <details key={active} open={!centre} className="rf-model"><summary>Worked example · उदाहरणम्</summary>
     <div className="rf-answer" lang="sa">{models[active][0]}</div>{models[active][1]}
    </details>
    <Question key={round+'-'+q.id} q={q} record={record} last={pos+1===rows.length} advance={()=>move(pos+1)} />
   </>:<><h3>{title} · {rows.length-wrong.length} / {rows.length} correct</h3>
    <div className="rv-actions">
     {wrong.length>0&&<button onClick={()=>start(wrong,'Review')}>Retry missed · {wrong.length}</button>}
     <button onClick={()=>start(rows,title)}>Start again</button>
     {centre&&title.startsWith('Lesson')&&lesson<5&&<button onClick={()=>start(bank[lesson+1],'Lesson '+(lesson+2),lesson+1)}>Next lesson →</button>}
    </div></>}
  </div>
  {centre&&<a href="#rp-passages">↑ Lesson 11 · Paired readings</a>}
 </section>
}

const kampa=[
 ['1.23.19','अ॒प्स्व१॒॑न्तर॒मृत॑म्','१','The vowel after व् is short अ. In the pada reading अ॒प्ऽसु । अ॒न्तः, the second vowel of अन्तः carries udātta.','२३'],
 ['1.38.3','क्वो॒३॒॑ विश्वा॑नि','३','The vowel ओ is long. The next word विश्वा॑नि begins with udātta वि.','३८'],
]
export function KampaBridge(){
 const [index,choose]=useState(0)
 const [choice,answer]=useState('')
 const [ref,text,digit,why,url]=kampa[index]
 return <section className="rv-course rv-card rf" id="rp-kampa">
  <p className="section-kicker">RV 1.23.19 and 1.38.3 · Practice</p>
  <h2>प्रकम्पः · Read the numeral</h2>
  <p>In the four cases (जात्य, अभिनिहित, क्षैप्र and प्रश्लिष्ट) named in <a href="#rp-3-19">ऋक्प्रातिशाख्यम् ३.१९</a>, listen for the next udātta or svarita. The voice dips before it rises again. The numeral belongs to the preceding independent svarita. Its vowel determines the choice of १ (short) or ३ (long).</p>
  <p>Two strokes on <span lang="sa">मी᳚</span> in our teaching view simply flag length. In this exercise the square hides a numeral and its signs. Which numeral fits?</p>
  <div className="rv-actions">{kampa.map(([r],i)=><button key={r} aria-pressed={index===i} onClick={()=>{choose(i);answer('')}}>RV {r}</button>)}</div>
  <div className="rf-line" lang="sa">{choice?text:text.replace(/[१३]॒॑/,'□')}</div>
  <div className="rv-actions">{['१','३'].map(d=><button lang="sa" key={d} disabled={!!choice} onClick={()=>answer(d)}>{d}</button>)}</div>
  <div aria-live="polite">{choice&&<><p>{choice===digit?'Correct.':'Read '+digit+'.'} {why}</p>
    <a target="_blank" rel="noreferrer" href={'https://sa.wikisource.org/wiki/ऋग्वेदः_सूक्तं_१.'+url}>RV {ref} · Source ↗</a>
    <button onClick={()=>{choose(1-index);answer('')}}>Try the other passage →</button></>}</div>
  <details><summary>How to read the signs</summary>
   <p>Whitney describes the stroke above a svarita in the usual Ṛgvedic manuscript system. He calls the special vocal movement here kampa or vikampana. The numeral carries an upper and a lower sign. In the long example the vowel also has a low mark. These are notation exercises. Learn the precise timing from your teacher.</p>
   <a href="https://en.wikisource.org/wiki/Sanskrit_Grammar_(Whitney)/Chapter_II">Whitney §§87a, 87d, 90b</a> · <a href="https://pure.mpg.de/rest/items/item_406956_5/component/file_406955/content#page=87">Macdonell, Vedic Grammar · accent notation</a>
  </details>
 </section>
}
