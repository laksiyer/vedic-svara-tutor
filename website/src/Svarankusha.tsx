import {useEffect,useState} from 'react'
import {anchor,edition,extractVerses,groups,lessons,numberSa,passages,rvLink} from './svarankushaData'
import './Svarankusha.css'

const key='svara.rp.svarankusha.1'
type Scores=Record<number,number>
function saved():Scores{
 try{return JSON.parse(localStorage.getItem(key)??'{}')??{}}catch{return {}}
}
function linked(){
 const n=Number(location.hash.match(/^#rp-sa-(\d+)$/)?.[1])
 return n>=1&&n<=lessons.length?n:0
}
const label=(n:number)=>n===21?'२१*':numberSa(n)
export default function Svarankusha(){
 const [n,set]=useState(()=>linked()||1)
 const [scores,store]=useState(saved)
 const [recall,hide]=useState(false)
 const [open,show]=useState(false)
 const [verses,load]=useState<string[]>([])
 const [pasted,paste]=useState('')
 const [status,report]=useState('')
 const [review,filter]=useState(false)
 useEffect(()=>{
  function jump(){
   const to=linked()
   if(!to)return
   set(to);show(false)
   requestAnimationFrame(()=>document.getElementById('rp-svarankusha')?.scrollIntoView())
  }
  jump()
  window.addEventListener('hashchange',jump)
  return ()=>window.removeEventListener('hashchange',jump)
 },[])
 async function read(){
  report('Loading…')
  try{
   const response=await fetch(edition,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(10000)})
   if(!response.ok)throw Error()
   const html=await response.text()
   const text=html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ')
   load(extractVerses(text));report('')
  }catch{report('The transcription could not be loaded or its layout changed. Open the source link below.')}
 }
 const [,title,sa,en,steps,ex,rp,question,choices,correct,why]=lessons[n-1]
 const [ref,pada,samhita,tip]=passages[ex]
 const answer=scores[n]
 const got=(i:number)=>scores[i+1]===lessons[i][9]
 const errors=lessons.map((_,i)=>i+1).filter(v=>scores[v]!==undefined&&!got(v-1))
 const count=lessons.filter((_,i)=>got(i)).length
 const back=errors.find(v=>v>n)??errors[0]
 function go(v:number){
  set(v);show(false)
  if(location.hash!=='#rp-sa-'+v)location.hash='rp-sa-'+v
 }
 function update(v?:number){
  const next={...scores}
  if(v===undefined)delete next[n];else next[n]=v
  store(next)
  try{localStorage.setItem(key,JSON.stringify(next))}catch{/* This session only. */}
 }
 const revealed=!recall||open
 return <section id="rp-svarankusha" className="rv-course sa-guide">
  <p className="section-kicker">Śākala · Jayantasvāmin · Study guide</p>
  <h2 lang="sa">स्वराङ्कुशशिक्षा</h2>
  <p>Read one passage at a time. Compare the two readings, then answer from memory. The Sanskrit summaries and diagrams are teaching aids.</p>
  <div className="sa-tools">
    <span>{count} / {lessons.length} correct</span>
    <button aria-pressed={recall} onClick={()=>{hide(!recall);show(false)}}>स्मरणम् · Recall</button>
    <button disabled={!errors.length} onClick={()=>{filter(true);go(back)}}>Review mistakes · {errors.length}</button>
  </div>
  <div className="sa-layout">
   <div className="sa-list">
    {groups.map((name,g)=><div key={g}><div lang="sa">{name}</div>
     {lessons.map(([category,t],i)=>category===g&&<button key={t} title={t} aria-label={label(i+1)+' '+t}
      aria-pressed={i+1===n} onClick={()=>{filter(false);go(i+1)}}>{label(i+1)}{got(i)?' ✓':errors.includes(i+1)?' ↺':''}</button>)}
    </div>)}
   </div>
   <article className="sa-page" key={n}>
    <div className="sa-tools">
     <button disabled={n===1} onClick={()=>go(n-1)}>← Prev</button>
     <span>{label(n)} / २२</span>
     <button disabled={n===22} onClick={()=>go(n+1)}>Next →</button>
    </div>
    <h3 lang="sa">{title}</h3>
    <div className="sa-source">
     <small>मूलपाठः · {verses.length?'Source transcription':'Opening cue'}</small>
     <p lang="sa">{verses.length&&revealed?verses[n-1]:anchor(n)+' …'}</p>
     {!verses.length&&<button disabled={status==='Loading…'} onClick={read}>Load original verses ↗</button>}
     {!verses.length&&<details><summary>Use a local transcription</summary>
       <p>Paste the same edition, beginning with the invocation and ending with २२. Text stays in this tab.</p>
       <textarea aria-label="Original transcription" value={pasted} onChange={e=>paste(e.target.value)} rows={4}/>
       <button disabled={!pasted.trim()||status==='Loading…'} onClick={()=>{
        try{load(extractVerses(pasted));report('');paste('')}catch{report('Check the pasted text against the linked edition.')}
       }}>Read pasted text</button>
      </details>}
     <span role="status">{status}</span>{' '}
     <a href={edition+'#:~:text='+encodeURIComponent(anchor(n))} target="_blank" rel="noreferrer">Vāsuki · Source ↗</a>
    </div>
    {n===6&&<p className="sa-note">पाठसमीक्षा · The first line seems incomplete. No words have been supplied.</p>}
    {n>=21&&<p className="sa-note">* The long-kampa passage has no printed number here. We use २१ for navigation. The closing stanza counts 21 and is labelled २२.</p>}
    {(n===16||n===17||n===15)&&<p className="sa-note">For comparison only · The precise application of this passage awaits teacher review.</p>}
    {recall&&<button onClick={()=>show(!open)}>{open?'Hide guide':'Reveal guide'}</button>}
    {revealed&&<>
     <p className="sa-summary" lang="sa">{sa}</p>
     <div className="sa-steps" lang="sa">{steps.split('|').map((s,i)=><span key={i}>{s}</span>)}</div>
     {(n===19||n===21)&&<figure className="sa-contour">
       <svg viewBox="0 0 300 76" role="img" aria-label={n===19?'Svarita descending to the low register':'Low register, svarita, return to low'}>
        <path d="M20 59 H280 M20 15 H280" stroke="var(--line)" strokeDasharray="4 3"/>
        <path d={n===19?'M35 15 H100 Q132 15 155 37 T215 59 H265':'M35 59 H70 C110 59 112 15 150 15 S190 59 230 59 H265'} fill="none" stroke="var(--vermilion)" strokeWidth="3"/>
        <circle cx="265" cy="59" r="5" fill="var(--indigo)"/>
        <circle cx={n===19?35:150} cy="15" r="5" fill="var(--gold)"/>
       </svg>
       <figcaption>Conceptual movement only · No timing scale</figcaption>
     </figure>}
     <details><summary>English · Explanation</summary><p>{en}</p></details>
     <div className="sa-tools"><a href={rvLink(ref)} target="_blank" rel="noreferrer">RV {ref} ↗</a>
      <a href={'#rp-3-'+rp}>Related · ऋक्प्रातिशाख्यम् ३.{numberSa(rp)}</a></div>
     <div className="sa-pair" lang="sa"><div><small>पदपाठः</small>{pada}</div><div><small>संहितापाठः</small>{samhita}</div></div>
     <details><summary>What to notice · Source notation</summary><p>{tip} These excerpts preserve the edition’s signs. The foundation lessons also offer double strokes as a reading aid.</p></details>
    </>}
    <div className="sa-quiz">
     <p><strong>{question}</strong></p>
     <div className="rv-actions">{choices.split('|').map((t,i)=><button key={t} disabled={answer!==undefined} aria-pressed={answer===i} onClick={()=>update(i)}>{t}</button>)}</div>
     <div aria-live="polite">{answer!==undefined&&<>
      {count===22&&<p>All 22 passages correct. Revisit any passage in recall mode.</p>}
      <p>{got(n-1)?'Correct. ':'Answer · '+choices.split('|')[correct]+'. '}{why}</p>
      <div className="sa-tools"><button onClick={()=>update()}>Try again</button>
       {review&&errors.length>0&&back!==n?<button onClick={()=>go(back)}>Next missed →</button>:n<22&&<button onClick={()=>go(n+1)}>Next passage →</button>}</div>
     </>}</div>
    </div>
   </article>
  </div>
  <details><summary>पाठसमीक्षा · Editorial notes</summary>
   <p>Use the opening cue to recall the passage. Loading the source contacts Vāsuki’s site once and keeps the text in this tab. Repeated numbers at 6 and 11 are preserved. The closing attribution is separate. Diagrams indicate relationships, not measured pitch or duration.</p>
   <p>For the four independent types read 3–6, then 11 and 20. For the two numeral exercises go to <a href="#rp-kampa">प्रकम्पः</a>.</p>
  </details>
 </section>
}
