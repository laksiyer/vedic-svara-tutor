import { useState } from 'react'
type Choice = 'S' | 'D'
type Question = {before:string;target:string;after:string;answer:Choice;ref:string;note:string;word:string}
const questions: Question[] = [
  {
    "before": "व्रा",
    "target": "ते",
    "after": "भ्यः",
    "answer": "D",
    "ref": "4.5.4.1",
    "note": "Long ए before भ्य (भ् + य).",
    "word": "व्राते᳚भ्यः"
  },
  {
    "before": "ह",
    "target": "स्ते",
    "after": "",
    "answer": "D",
    "ref": "4.5.1.1",
    "note": "Long ए at the end of an isolated pada.",
    "word": "हस्ते᳚"
  },
  {
    "before": "इ",
    "target": "ष",
    "after": "वे",
    "answer": "S",
    "ref": "4.5.1.1",
    "note": "Short अ before a single consonant; no elongation here.",
    "word": "इष॑वे"
  },
  {
    "before": "से",
    "target": "ना",
    "after": "भ्यः",
    "answer": "D",
    "ref": "4.5.4.2",
    "note": "Long आ before भ्य.",
    "word": "सेना᳚भ्यः"
  },
  {
    "before": "इ",
    "target": "षु",
    "after": "म्",
    "answer": "D",
    "ref": "4.5.1.1",
    "note": "Short उ with final nasal closure in this pada reading.",
    "word": "इषु᳚म्"
  },
  {
    "before": "प",
    "target": "त",
    "after": "ये",
    "answer": "S",
    "ref": "4.5.2.1",
    "note": "Short अ before a single consonant.",
    "word": "पत॑ये"
  },
  {
    "before": "त",
    "target": "या",
    "after": "",
    "answer": "D",
    "ref": "4.5.1.1",
    "note": "Long आ at the isolated pada boundary.",
    "word": "तया᳚"
  },
  {
    "before": "क॒र्मा",
    "target": "रे",
    "after": "भ्यः",
    "answer": "D",
    "ref": "4.5.4.2",
    "note": "Long ए before भ्य.",
    "word": "क॒र्मारे᳚भ्यः"
  },
  {
    "before": "स",
    "target": "र्व",
    "after": "म्",
    "answer": "D",
    "ref": "4.5.1.2",
    "note": "Short अ with final nasal closure in the pada reading.",
    "word": "सर्व᳚म्"
  },
  {
    "before": "ध",
    "target": "न्व",
    "after": "ने",
    "answer": "S",
    "ref": "4.5.1.1",
    "note": "Short अ before न; ordinary svarita.",
    "word": "धन्व॑ने"
  },
  {
    "before": "अ",
    "target": "श्वे",
    "after": "भ्यः",
    "answer": "D",
    "ref": "4.5.3.2",
    "note": "Long ए before भ्य.",
    "word": "अश्वे᳚भ्यः"
  },
  {
    "before": "म॒न्य",
    "target": "वे",
    "after": "",
    "answer": "D",
    "ref": "4.5.1.1",
    "note": "Long ए at the isolated pada boundary; connected reading can differ.",
    "word": "म॒न्यवे᳚"
  },
  {
    "before": "पु॒ष्टा",
    "target": "ना",
    "after": "म्",
    "answer": "D",
    "ref": "4.5.2.1",
    "note": "Long आ with final nasal closure in the pada reading.",
    "word": "पु॒ष्टाना᳚म्"
  },
  {
    "before": "अ",
    "target": "न्ना",
    "after": "नाम्",
    "answer": "S",
    "ref": "4.5.2.1",
    "note": "Long आ followed by single न; length alone does not require a double mark.",
    "word": "अन्ना॑नाम्"
  },
  {
    "before": "व",
    "target": "ना",
    "after": "नाम्",
    "answer": "S",
    "ref": "4.5.2.1",
    "note": "Long आ followed by single न; ordinary svarita in this occurrence.",
    "word": "वना॑नाम्"
  }
]
const rules = [
 {title:'01 · Long vowel before a consonant cluster',example:'व्राते᳚भ्यः',ref:'TS 4.5.4.1 · पदपाठः',note:'ते contains long ए; भ्य begins with a consonant cluster.'},
 {title:'02 · Long vowel at the end of a statement',example:'हस्ते᳚ ।',ref:'TS 4.5.1.1 · isolated पदपाठः',note:'The isolated pada illustrates the long final vowel. A connected reading may change the mark.'},
 {title:'03 · Final nasal sound at a statement boundary',example:'इषु᳚म् ।',ref:'TS 4.5.1.1 · isolated पदपाठः',note:'A final nasal closure can support elongation even after a short vowel. This pada writes final म्; the corresponding general statement rule concerns anusvāra.'},
 {title:'04 · Long vowel with anusvāra inside a statement',example:'आं᳚',ref:'Schematic illustration, not a quoted mantra',note:'When a long vowel with anusvāra already bears svarita, elongation may apply even away from a pause. Exceptions require separate study.'}
]
export default function DirghaLesson(){
 const [index,setIndex]=useState(0)
 const [attempts,setAttempts]=useState<Record<number,{choice:Choice;checked:boolean}>>({})
 const [solved,setSolved]=useState<number[]>([])
 const q=questions[index]; const attempt=attempts[index]; const choice=attempt?.choice; const checked=attempt?.checked??false; const correct=checked&&choice===q.answer
 function choose(c:Choice){setAttempts(old=>({...old,[index]:{choice:c,checked:false}}))}
 function check(){if(!choice)return;setAttempts(old=>({...old,[index]:{choice,checked:true}}));if(choice===q.answer)setSolved(old=>old.includes(index)?old:[...old,index])}
 function reset(){setAttempts(old=>{const next={...old};delete next[index];return next});setSolved(old=>old.filter(n=>n!==index))}
 function skip(){const next=Array.from({length:questions.length-1},(_,i)=>(index+i+1)%questions.length).find(n=>!solved.includes(n));if(next!==undefined)setIndex(next)}
 return <section className="lesson-section reading-section" id="dirgha-svarita">
 <div className="section-heading"><p className="section-number">08</p><div><p className="section-kicker">Lesson 06 · Taittirīya notation</p><h2>दीर्घस्वरितः · The extended svarita</h2><p>First determine whether the syllable has svarita. Then examine its vowel, nasal ending and following sounds.</p></div></div>
 <div className="quiz-card reading-example flow-wide"><div className="dirgha-pair"><div className="flow-tile flow-S"><span lang="sa">अ॑</span><strong>स्वरितः</strong><small>Single upper mark</small></div><div className="flow-tile flow-S"><span lang="sa">अ᳚</span><strong>दीर्घस्वरितः</strong><small>Double upper mark</small></div></div><p>Both denote svarita; the second indicates its extended realization in this notation. A long vowel alone is not sufficient. Learn the actual duration and pitch movement from your teacher.</p></div>
 <div className="dirgha-rules">{rules.map(r=><article className="quiz-card reading-example" key={r.title}><p className="section-kicker">{r.title}</p><div className="reading-full svarita-text" lang="sa">{r.example}</div><p className="quiz-source">{r.ref}</p><p>{r.note}</p></article>)}</div>
 <div className="quiz-card reading-example flow-wide"><p className="section-kicker">Worked contrast · पदपाठः</p><div className="dirgha-pair"><div><div className="reading-full" lang="sa">व्रा<span className="svarita-text">ते᳚</span>भ्यः</div><p>Long ए + भ्य → double upper mark</p></div><div><div className="reading-full" lang="sa">अ<span className="svarita-text">न्ना॑</span>नाम्</div><p>Long आ + single न → single upper mark here</p></div></div><p>TS 4.5.4.1 and 4.5.2.1. These are actual pada readings, not a universal prediction for every connected context.</p></div>
 <div className="quiz-card reading-example flow-wide"><p className="section-kicker">Supporting phonetics</p><h3 lang="sa">विशेषानुस्वाराः</h3><p>These signs represent nasal notation, not additional accents. Distinguish anusvāra from vowel nasalization (anunāsika).</p><div className="dirgha-nasals">{[['अं','अनुस्वारः','ṃ'],['अँ','अनुनासिकः','Nasalized vowel'],['अꣳ','gM','U+A8F3'],['अꣴ','gg','U+A8F4']].map(([glyph,label,detail])=><div className="flow-tile" key={glyph}><span lang="sa">{glyph}</span><strong>{label}</strong><small>{detail}</small></div>)}</div><p lang="sa" className="reading-full">हिꣳसीः · जिघाꣳसद्भ्यः · किꣳशिलाय</p><p className="quiz-source">Rudram: TS 4.5.1.2, 4.5.3.1, 4.5.9.1 · accents omitted here</p><p>These special nasal signs are used in Taittirīya texts. The form अस्मिꣴ… occurs in the mnemonic summary after TS 4.5.10.5 in our source notation; the sign is shown here for recognition. Their pronunciation and conditions require separate sandhi study. Do not apply the ordinary anusvāra elongation rule mechanically to gM or gg.</p><details><summary>Technical scope and further study</summary><p>Exceptions involving initial svarita, diphthongs, svarabhakti, nasal timing and inherited mantras are reserved for advanced lessons. The four rules are practical Taittirīya notation conventions; their detailed derivation from traditional phonetic texts remains to be documented. The nasal signs are not unique to every edition of Kṛṣṇa Yajurveda.</p></details></div>
 <div className="quiz-card reading-drill flow-wide"><p className="section-kicker">Practice · Choose the written svarita</p><div className="flow-progress"><h3>Exercise {index+1} of {questions.length}</h3><p>{solved.length} of {questions.length} completed correctly</p><progress value={solved.length} max={questions.length}/><div className="flow-progress-grid">{questions.map((_,n)=><button key={n} type="button" className={`flow-progress-step ${solved.includes(n)?'is-solved':''} ${n===index?'is-current':''}`} onClick={()=>setIndex(n)} aria-current={n===index?'step':undefined}>{n+1}{solved.includes(n)?' ✓':''}</button>)}</div></div><p className="quiz-source">TS {q.ref} · isolated पदपाठः</p><p>Only the upper mark on the highlighted part is missing. Choose the form appropriate to this isolated pada, not a connected reading.</p><div className="reading-full" lang="sa">{q.before}<span className="dirgha-target">{q.target}</span>{q.after}</div><div className="dirgha-pair">{(['S','D'] as Choice[]).map(c=><button type="button" key={c} aria-pressed={choice===c} disabled={correct} className={`flow-tile flow-S dirgha-option ${choice===c?'is-selected':''}`} onClick={()=>choose(c)}><span lang="sa">{q.target}{c==='S'?'॑':'᳚'}</span><strong>{c==='S'?'स्वरितः':'दीर्घस्वरितः'}</strong></button>)}</div>{checked&&<p role="status" className={`quiz-feedback ${correct?'correct':'incorrect'}`}>{correct?'Correct.':'Not quite. Check vowel length, following consonants and the pada boundary.'}</p>}{correct&&<div className="reading-explanation"><p>पदपाठः</p><div className="reading-full" lang="sa">{q.word}</div><p>{q.note}</p></div>}<div className="quiz-actions"><button type="button" className="reading-option" onClick={reset}>Reset</button><button type="button" className="reveal-button" disabled={!choice||correct} onClick={check}>Check answer</button></div><div className="flow-navigation"><button type="button" className="reading-option" disabled={index===0} onClick={()=>setIndex(index-1)}>Previous example</button><button type="button" className="reading-option" disabled={questions.every((_,n)=>n===index||solved.includes(n))} onClick={skip}>Skip for now</button><button type="button" className="reading-option" disabled={index===questions.length-1} onClick={()=>setIndex(index+1)}>Next example</button></div>{solved.length===questions.length&&<div className="reading-explanation"><h3>Lesson 6 complete</h3><button type="button" className="reading-option" onClick={()=>{setIndex(0);setAttempts({});setSolved([])}}>Practice again</button></div>}</div></section>
}
