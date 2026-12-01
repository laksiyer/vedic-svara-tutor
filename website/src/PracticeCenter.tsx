import { useState } from 'react'
import { practiceBank, shuffled, topics, balancedSample } from './practiceBank'
import type { PracticeQuestion } from './practiceBank'
type Mode='guided'|'random'|'assessment'|'mistakes'
type History=Record<string,boolean>
const storageKey='vedic-svara-practice-v1'
function readHistory():History{try{const x:unknown=JSON.parse(localStorage.getItem(storageKey)??'{}');return x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.entries(x).filter(([,v])=>typeof v==='boolean')):{}}catch{return {}}}

function VisualQuestion({q,choice,reveal=false}:{q:PracticeQuestion;choice?:number;reveal?:boolean}){
 const v=q.visual
 if(!v)return <div className="reading-full practice-word" lang="sa">{q.text}</div>
 const marks=['','॒','॑']; const markIndex=q.lesson===2?(reveal?q.answer:choice):q.lesson===6?(reveal?q.answer:choice):undefined
 const selectedMark=markIndex===undefined?'':q.lesson===6?['॑','᳚'][markIndex]:marks[markIndex]
 const groups:string[][]=[[]]; v.parts.forEach((part,i)=>{if(v.breaks?.includes(i))groups.push([]);groups[groups.length-1].push(part)})
 let i=0
 return <div className="practice-visual"><div className="practice-visual-groups">{groups.map((group,g)=><div className="practice-visual-group" key={g}>{group.map(part=>{const n=i++,given=v.givenU?.includes(n),target=v.target===n;return <div key={n} className={`practice-visual-tile ${given?'derive-udatta':''} ${target?'practice-visual-target':''} ${target&&reveal?(choice===q.answer?'practice-right':'practice-wrong'):''}`}><span lang="sa">{part}{target?selectedMark:''}</span><small>{given?'उदात्तः':target?(reveal?'Correct mark':'Choose here'):' '}</small></div>})}</div>)}</div>{v.givenU?.length? <p className="practice-visual-key"><span className="derive-pill udatta-pill">उदात्तः · Given</span> <span>Outlined tile · your task</span></p>:<p className="practice-visual-key">Outlined tile · your task</p>}</div>
}

export default function PracticeCenter(){
 const [activeMode,setActiveMode]=useState<Mode>('guided')
 const [mode,setMode]=useState<Mode>('guided'),[lesson,setLesson]=useState(1),[size,setSize]=useState(10)
 const [history,setHistory]=useState<History>(readHistory),[session,setSession]=useState<PracticeQuestion[]>([]),[index,setIndex]=useState(0),[answers,setAnswers]=useState<Record<string,number>>({}),[checked,setChecked]=useState(false),[finished,setFinished]=useState(false)
 const [storageFailed,setStorageFailed]=useState(false)
 const mistakes=practiceBank.filter(q=>history[q.id]===false)
 const q=session[index], choice=q?answers[q.id]:undefined
 const pool=practiceBank.filter(q=>q.lesson===lesson)
 function start(){
  let next:PracticeQuestion[]
  if(mode==='assessment')next=shuffled(Array.from({length:6},(_,i)=>balancedSample(practiceBank.filter(q=>q.lesson===i+1),5)).flat())
  else if(mode==='mistakes')next=shuffled(mistakes).slice(0,size)
  else if(mode==='guided')next=balancedSample(pool,10)
  else next=balancedSample(pool,size)
  setActiveMode(mode);setSession(next);setIndex(0);setAnswers({});setChecked(false);setFinished(false)
 }
 function record(next:History){setHistory(next);try{localStorage.setItem(storageKey,JSON.stringify(next))}catch{setStorageFailed(true)}}
 function check(){if(!q||choice===undefined)return;setChecked(true);record({...history,[q.id]:choice===q.answer})}
 function next(){if(!q||choice===undefined)return;if(index===session.length-1){if(activeMode==='assessment'){const h={...history};for(const item of session)h[item.id]=answers[item.id]===item.answer;record(h)}setFinished(true)}else{setIndex(index+1);setChecked(false)}}
 const score=session.filter(item=>answers[item.id]===item.answer).length
 const counts=topics.map((_,i)=>practiceBank.filter(item=>item.lesson===i+1).length)
 return <section className="lesson-section reading-section" id="practice-center">
 <div className="section-heading"><p className="section-number">अ</p><div><p className="section-kicker">Practice centre · All lessons</p><h2>अभ्यासः · Practise every day</h2><p>{practiceBank.length} question variants from selected Vedic examples and the existing lessons. The guided lessons remain available above.</p></div></div>
 <div className="quiz-card practice-center-card"><h3>Choose a practice session</h3><div className="practice-mode-grid">{([['guided','अभ्यासः','Guided practice · 10 questions'],['random','पुनरभ्यासः','Randomized practice · choose length'],['assessment','परीक्षा','Foundations assessment · 30 questions'],['mistakes','पुनरीक्षणम्',`Review mistakes · ${mistakes.length} pending`]] as const).map(([id,name,desc])=><button type="button" key={id} className={`reading-option practice-mode ${mode===id?'practice-selected':''}`} aria-pressed={mode===id} onClick={()=>setMode(id)}><strong lang="sa">{name}</strong><small>{desc}</small></button>)}</div>
 <div className="practice-controls">{(mode==='guided'||mode==='random')&&<label>Lesson<select value={lesson} onChange={e=>setLesson(Number(e.target.value))}>{topics.map((t,i)=><option key={t} value={i+1}>{i+1}. {t} ({counts[i]})</option>)}</select></label>}{(mode==='random'||mode==='mistakes')&&<label>Questions<select value={size} onChange={e=>setSize(Number(e.target.value))}>{[10,20,30,50].map(n=><option key={n}>{n}</option>)}</select></label>}<button className="reveal-button" type="button" disabled={mode==='mistakes'&&!mistakes.length} onClick={start}>{session.length&&!finished?'Start new session':'Start practice'}</button></div>
 <p className="practice-note">{mode==='assessment'?'Five questions from each of Lessons 1–6. Answers and explanations appear after submission.':mode==='mistakes'?'Incorrect answers remain in this browser until answered correctly.':mode==='guided'?'Check each answer to see the source and an explanation.':'A fresh shuffled selection, balanced across answer categories where possible, without repeating a question ID in the session.'} Shorter banks use all available questions.</p>{storageFailed&&<p role="status">Browser storage is unavailable. Mistakes are kept only until you leave this page.</p>}
 {q&&!finished&&<div className="practice-session"><div className="flow-progress"><h3>Question {index+1} of {session.length}</h3><progress value={index+(checked?1:0)} max={session.length}/><p>Lesson {q.lesson} · {topics[q.lesson-1]}</p></div><p className="quiz-source">{q.source}</p><p>{q.prompt}</p>{q.context&&<p className="practice-context">{q.context}</p>}<VisualQuestion q={q} choice={choice} reveal={checked}/>{q.target&&<p>Target: <strong lang="sa" className="practice-target">{q.target}</strong></p>}<div className="practice-options">{q.options.map((o,i)=><button key={i} type="button" className={`reading-option ${choice===i?'practice-selected':''} ${checked&&i===q.answer?'practice-right':''} ${checked&&choice===i&&i!==q.answer?'practice-wrong':''}`} aria-pressed={choice===i} disabled={checked} onClick={()=>setAnswers(old=>({...old,[q.id]:i}))}>{(q.lesson===2||q.lesson===6)&&<span className="practice-option-sign" lang="sa">{q.lesson===2?['अ','अ॒','अ॑'][i]:['अ॑','आ᳚'][i]}</span>}{o}</button>)}</div>{checked&&<div className="reading-explanation" role="status"><strong>{choice===q.answer?'Correct!':'Review this answer'}</strong><p>Answer: {q.options[q.answer]}</p><p>{q.explanation}</p><p lang="sa" className="practice-source-reading">{q.reading}</p></div>}<div className="quiz-actions">{activeMode!=='assessment'&&!checked?<button type="button" className="reveal-button" disabled={choice===undefined} onClick={check}>Check answer</button>:<button type="button" className="reveal-button" disabled={choice===undefined} onClick={next}>{index===session.length-1?'Finish session':'Next question'}</button>}</div></div>}
 {finished&&<div className="practice-session"><h3>Session complete · {score}/{session.length} correct</h3><p>{Math.round(score/session.length*100)}% · Review any missed answers below.</p>{topics.map((t,i)=>{const items=session.filter(x=>x.lesson===i+1);return items.length?<p key={t}>Lesson {i+1} · {t}: {items.filter(x=>answers[x.id]===x.answer).length}/{items.length}</p>:null})}<details open><summary>Answer review</summary>{session.map((item,i)=><div className="practice-review" key={item.id}><strong>{i+1}. {answers[item.id]===item.answer?'✓':'✗'}</strong><VisualQuestion q={item} choice={answers[item.id]} reveal={true}/><p>{item.prompt}</p><p>Your answer: {item.options[answers[item.id]]??'Not answered'} · Correct: {item.options[item.answer]}</p><p>{item.explanation}</p><p lang="sa">{item.reading}</p><small>{item.source}</small></div>)}</details><button className="reveal-button" type="button" onClick={start}>New session</button></div>}
 <details className="practice-note"><summary>About the expanded bank</summary><p>Selected Pada-pāṭha readings of TS 4.5–4.7, plus established lesson examples. Ordinary pattern questions exclude double upper marks and evident independent svaritas. Orthographic groups are not phonetic syllabification. Classifications generated from the selected marks are preliminary teaching analyses; verify against your teacher. Only individual selected examples are included, not the full source corpus.</p><p>Progress records only whether the most recent checked answer for each question was correct. It is stored locally, not sent to a server.</p></details>
 </div></section>
}
