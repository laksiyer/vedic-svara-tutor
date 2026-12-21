import {useState, type ReactNode} from 'react'
import {passages} from './svarankushaData'

const course=[
 ['Find the udātta','उदात्तनिर्णयः','Locate the primary accent in a pada.'],
 ['Derive the svaras','स्वरनिर्माणम्','Build the pattern around the udātta.'],
 ['Read the written marks','स्वरचिह्नपरिचयः','Read the signs above and below each vowel.'],
 ['Recover the hidden udātta','उदात्तान्वेषणम्','Distinguish two unmarked syllables.'],
 ['Accent flow','प्रचयः','Follow a run of pracaya to its end.'],
 ['Extended svarita','दीर्घस्वरितः','Choose a single or double stroke.'],
 ['Independent svarita','स्वतन्त्रस्वरितः','Trace an accent through vowel sandhi.'],
 ['Seven varieties of svarita','स्वरितभेदाः','Compare the seven cases in स्वराङ्कुशशिक्षा.'],
 ['Kampa','प्रकम्पः','Read १ and ३ in two Ṛgvedic passages.'],
 ['When svarita is blocked','स्वरितनिषेधः','Look ahead to the next accent.'],
 ['Passage reading','पदपाठः → संहितापाठः','Predict the joined reading in 11 excerpts.'],
]
const num=(n:number)=>String(n).padStart(2,'0')
const href=(n:number)=>'#rp-lesson-'+n
export function RigMap(){
 return <div className="course-map" id="rp-lessons">
  <div className="course-map-heading">
   <div><p className="section-kicker">Course map · Śākala</p>
    <h2>From finding the udātta to reading the Ṛgveda.</h2></div>
   <span className="course-progress">Lessons 1–11 available</span>
  </div>
  <div className="rv-actions rp-links">
   <a className="reading-option" href="#rp-index">प्रातिशाख्यसूत्रानुक्रमणिका</a>
   <a className="reading-option" href="#rp-svarankusha">स्वराङ्कुशशिक्षा</a>
   <a className="reading-option" href="#rp-practice">अभ्यासः · Practice center</a>
  </div>
  {['Part I · स्वरशिक्षा · Foundations','Part II · स्वरशिक्षा · Advanced'].map((part,i)=>
    <div key={part}>
     <h3 className="course-tier">{part}</h3>
     <p className="course-tier-note">{i===0?'Lessons 1–6 · Start with one word and learn to read a sequence of accents.':'Lessons 7–11 · Follow the changes as separate padas come together.'}</p>
     <div className="course-map-grid">{course.map(([title,,note],j)=>(i===0?j<6:j>=6)&&
       <a key={title} className="course-map-item current" href={href(j+1)}>
        <span className="course-map-number">{num(j+1)}</span>
        <span><strong>{title}</strong><small>{note}</small></span>
       </a>)}</div>
    </div>)}
 </div>
}

export function Chapter({n,children}:{n:number,children:ReactNode}){
 const [title,sa,note]=course[n-1]
 return <section id={href(n).slice(1)} className="rp-chapter" aria-labelledby={'rp-title-'+n}>
  <div className="section-heading">
   <p className="section-number">{num(n)}</p>
   <div><p className="section-kicker">Lesson {num(n)} · {sa}</p>
    <h2 id={'rp-title-'+n}>{title}</h2><p>{note}</p></div>
  </div>
  {children}
  <div className="rv-actions rp-links">
   {n>1&&<a href={href(n-1)}>← {num(n-1)} · {course[n-2][0]}</a>}
   <a href="#rp-lessons">↑ Course map</a>
   {n<course.length?<a className="reading-option" href={href(n+1)}>{num(n+1)} · {course[n][0]} →</a>:
     <a className="reading-option" href="#rp-practice">Mixed practice →</a>}
  </div>
 </section>
}

const cases=[
 ['जात्यः','jatya',3],['अभिनिहितः','abhi',4],['क्षैप्रः','ksai',5],['प्रश्लिष्टः','pra',6],
 ['तैरोव्यञ्जनः','opening',8],['तैरोविरामः','break',9],['पादवृत्तः','gap',10],
] as const
export function Classify({advanced=false}:{advanced?:boolean}){
 const order=advanced?[4,2,6,0,5,3,1]:[0,1,2,3]
 const [i,move]=useState(0)
 const [choice,pick]=useState('')
 const [score,record]=useState(0)
 const [name,key,verse]=cases[order[i]]
 const [ref,pada,joined,tip]=passages[key]
 const done=i===order.length-1
 return <div className="rv-course rv-card rf">
  {advanced?<p>Keep the four independent types in mind. Now look for three more settings. A consonant intervenes in तैरोव्यञ्जनः, an internal division in तैरोविरामः and two vowels remain separate in पादवृत्तः. This lesson follows <a href="#rp-sa-11">स्वराङ्कुशशिक्षा ११–१२</a>. Compare the terminology of <a href="#rp-3-10">ऋक्प्रातिशाख्यम् ३.१०</a>.</p>:
    <p>In अग्निमीळे the svarita on मी follows an udātta. Now look for a svarita already present in क्व (जात्यः), an absorbed अ (अभिनिहितः), a vowel turning into a glide (क्षैप्रः), or two इ vowels merging into ई (प्रश्लिष्टः).</p>}
  <p className="section-kicker">RV {ref} · {i+1} / {order.length} · Source signs</p>
  <div className="sa-pair" lang="sa"><div><small>पदपाठः</small>{pada}</div><div><small>संहितापाठः</small>{joined}</div></div>
  <h3>Which type of svarita appears here?</h3>
  <div className="rv-actions">{cases.slice(0,order.length).map(([value])=>
   <button key={value} lang="sa" disabled={!!choice} aria-pressed={choice===value} onClick={()=>{pick(value);if(value===name)record(score+1)}}>{value}</button>)}</div>
  <div aria-live="polite">{choice&&<>
   <p><strong>{choice===name?'Correct':'Answer'} · {name}</strong> {tip}</p>
   <a href={'#rp-sa-'+verse}>स्वराङ्कुशशिक्षा · {verse} ↗</a>
   {done&&<p>{score} / {order.length} correct</p>}
   <div><button className="rf-primary" onClick={()=>{pick('');move(done?0:i+1);if(done)record(0)}}>{done?'Try again':'Next example →'}</button></div>
  </>}</div>
 </div>
}
