import { useState } from 'react'

type Tone = 'U' | 'S' | 'A' | 'P' | 'N'
const labels: Record<Tone,string> = { U:'उदात्तः', S:'स्वरितः', A:'अनुदात्तः', P:'प्रचयः', N:'सन्नतरः' }
type Cell = {text:string; tone:Tone}
type Passage = {ref:string; pada:string; result:string; groups:Cell[][]; note:string; context:string}
const opening: Passage = {"ref": "4.5.1.1", "pada": "नमः॑ । ते॒ । रु॒द्र॒ । म॒न्यवे᳚ । उ॒तो इति॑ । ते॒ । इष॑वे । नमः॑ ॥", "result": "नम॑स्ते रुद्र म॒न्यव॑ उ॒तो त॒ इष॑वे॒ नमः॑ ।", "groups": [[{"text": "न", "tone": "U"}, {"text": "म॑", "tone": "S"}, {"text": "स्ते", "tone": "P"}], [{"text": "रु", "tone": "P"}, {"text": "द्र", "tone": "P"}], [{"text": "म॒", "tone": "N"}, {"text": "न्य", "tone": "U"}, {"text": "व॑", "tone": "S"}], [{"text": "उ॒", "tone": "N"}, {"text": "तो", "tone": "U"}], [{"text": "त॒", "tone": "N"}], [{"text": "इ", "tone": "U"}, {"text": "ष॑", "tone": "S"}, {"text": "वे॒", "tone": "N"}], [{"text": "न", "tone": "U"}, {"text": "मः॑", "tone": "S"}]], "note": "The opening contains pracaya across words and several low syllables immediately before udātta. मन्यवे changes to मन्यव before उतो; the connected त before इषवे is low.", "context": "Natural pause at नमः."}
export const flowPracticePassages: Passage[] = [
 {
  "ref": "4.5.1.1",
  "pada": "नमः॑ । ते॒ । अ॒स्तु॒ । धन्व॑ने ।",
  "result": "नम॑स्ते अस्तु॒ धन्व॑ने",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "म॑",
     "tone": "S"
    },
    {
     "text": "स्ते",
     "tone": "P"
    }
   ],
   [
    {
     "text": "अ",
     "tone": "P"
    },
    {
     "text": "स्तु॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "ध",
     "tone": "U"
    },
    {
     "text": "न्व॑",
     "tone": "S"
    },
    {
     "text": "ने",
     "tone": "P"
    }
   ]
  ],
  "note": "The low स्तु immediately precedes ध; the earlier low syllables acquire pracaya. The next word begins with बा॒ followed by udātta हु, so ने remains pracaya.",
  "context": "Next pada: बा॒हुभ्या॒मिति॑ बा॒हु-भ्या॒म् ।"
 },
 {
  "ref": "4.5.1.1",
  "pada": "इष॑वे । नमः॑ ।",
  "result": "इष॑वे॒ नमः॑",
  "groups": [
   [
    {
     "text": "इ",
     "tone": "U"
    },
    {
     "text": "ष॑",
     "tone": "S"
    },
    {
     "text": "वे॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मः॑",
     "tone": "S"
    }
   ]
  ],
  "note": "वे becomes low before the next udātta न.",
  "context": "End of the opening recitational unit."
 },
 {
  "ref": "4.5.1.1",
  "pada": "धन्व॑ने । बा॒हुभ्या॒मिति॑ बा॒हु-भ्या॒म् । उ॒त । ते॒ । नमः॑ ।",
  "result": "धन्व॑ने बा॒हुभ्या॑मु॒त ते॒ नमः॑",
  "groups": [
   [
    {
     "text": "ध",
     "tone": "U"
    },
    {
     "text": "न्व॑",
     "tone": "S"
    },
    {
     "text": "ने",
     "tone": "P"
    }
   ],
   [
    {
     "text": "बा॒",
     "tone": "N"
    },
    {
     "text": "हु",
     "tone": "U"
    },
    {
     "text": "भ्या॑",
     "tone": "S"
    },
    {
     "text": "मु॒",
     "tone": "N"
    },
    {
     "text": "त",
     "tone": "U"
    }
   ],
   [
    {
     "text": "ते॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मः॑",
     "tone": "S"
    }
   ]
  ],
  "note": "ने stays pracaya; बा is low before हु. ते is low before न. The म् of बाहुभ्याम् joins the following उ.",
  "context": "End of the second recitational unit."
 },
 {
  "ref": "4.5.1.2",
  "pada": "शि॒वेन॑ । वच॑सा । त्वा॒ । गिरि॑श । अच्छ॑ । व॒दा॒म॒सि॒ ।",
  "result": "शि॒वेन॒ वच॑सा त्वा॒ गिरि॒शाछा॑ वदामसि",
  "groups": [
   [
    {
     "text": "शि॒",
     "tone": "N"
    },
    {
     "text": "वे",
     "tone": "U"
    },
    {
     "text": "न॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "व",
     "tone": "U"
    },
    {
     "text": "च॑",
     "tone": "S"
    },
    {
     "text": "सा",
     "tone": "P"
    }
   ],
   [
    {
     "text": "त्वा॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "गि",
     "tone": "U"
    },
    {
     "text": "रि॒",
     "tone": "N"
    },
    {
     "text": "शा",
     "tone": "U"
    },
    {
     "text": "छा॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "व",
     "tone": "P"
    },
    {
     "text": "दा",
     "tone": "P"
    },
    {
     "text": "म",
     "tone": "P"
    },
    {
     "text": "सि",
     "tone": "P"
    }
   ]
  ],
  "note": "न loses its derived svarita before व; सा is pracaya, and त्वा is low before गि. The final verb is unmarked after svarita.",
  "context": "End of the clause. The edition spells the joined form गिरिशाछा."
 },
 {
  "ref": "4.5.2.1",
  "pada": "नमः॑ । हिर॑ण्यबाहव॒ इति॒ हिर॑ण्य - बा॒ह॒वे॒ ।",
  "result": "नमो॒ हिर॑ण्यबाहवे",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मो॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "हि",
     "tone": "U"
    },
    {
     "text": "र॑",
     "tone": "S"
    },
    {
     "text": "ण्य",
     "tone": "P"
    },
    {
     "text": "बा",
     "tone": "P"
    },
    {
     "text": "ह",
     "tone": "P"
    },
    {
     "text": "वे",
     "tone": "P"
    }
   ]
  ],
  "note": "मो loses its svarita before हि. The subsequent low syllables are pracaya in this connected reading.",
  "context": "Next connected word: सेना॒न्ये॑; the excerpt is not an independent pause."
 },
 {
  "ref": "4.5.5.1",
  "pada": "नमः॑ । श॒र्वाय॑ । च॒ ।",
  "result": "नमः॑ श॒र्वाय॑ च",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मः॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "श॒",
     "tone": "N"
    },
    {
     "text": "र्वा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ]
  ],
  "note": "The svarita of नमः is retained before low श. च becomes pracaya after य॑.",
  "context": "Next connected word: पशु॒पत॑ये."
 },
 {
  "ref": "4.5.5.1",
  "pada": "नमः॑ । भ॒वाय॑ । च॒ । रु॒द्राय॑ । च॒ ।",
  "result": "नमो॑ भ॒वाय॑ च रु॒द्राय॑ च",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मो॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "भ॒",
     "tone": "N"
    },
    {
     "text": "वा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ],
   [
    {
     "text": "रु॒",
     "tone": "N"
    },
    {
     "text": "द्रा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ]
  ],
  "note": "Both occurrences of च become pracaya. The initial low syllables भ and रु are lowered before their respective udāttas.",
  "context": "Opening of the fifth anuvāka; the next नमः begins the next invocation."
 },
 {
  "ref": "4.5.5.1",
  "pada": "नमः॑ । गि॒रि॒शाय॑ । च॒ ।",
  "result": "नमो॑ गिरि॒शाय॑ च",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मो॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "गि",
     "tone": "P"
    },
    {
     "text": "रि॒",
     "tone": "N"
    },
    {
     "text": "शा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ]
  ],
  "note": "Two initial low syllables of the pada behave differently: गि becomes pracaya, रि is low before शा.",
  "context": "Next connected word: शिपिवि॒ष्टाय॑."
 },
 {
  "ref": "4.5.6.1",
  "pada": "नमः॑ । ज्ये॒ष्ठाय॑ । च॒ । क॒नि॒ष्ठाय॑ । च॒ ।",
  "result": "नमो॑ ज्ये॒ष्ठाय॑ च कनि॒ष्ठाय॑ च",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मो॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "ज्ये॒",
     "tone": "N"
    },
    {
     "text": "ष्ठा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ],
   [
    {
     "text": "क",
     "tone": "P"
    },
    {
     "text": "नि॒",
     "tone": "N"
    },
    {
     "text": "ष्ठा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ]
  ],
  "note": "क becomes pracaya but नि remains low immediately before ष्ठा.",
  "context": "Opening of the sixth anuvāka."
 },
 {
  "ref": "4.5.8.1",
  "pada": "नमः॑ । सोमा॑य । च॒ । रु॒द्राय॑ । च॒ ।",
  "result": "नमः॒ सोमा॑य च रु॒द्राय॑ च",
  "groups": [
   [
    {
     "text": "न",
     "tone": "U"
    },
    {
     "text": "मः॒",
     "tone": "N"
    }
   ],
   [
    {
     "text": "सो",
     "tone": "U"
    },
    {
     "text": "मा॑",
     "tone": "S"
    },
    {
     "text": "य",
     "tone": "P"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ],
   [
    {
     "text": "रु॒",
     "tone": "N"
    },
    {
     "text": "द्रा",
     "tone": "U"
    },
    {
     "text": "य॑",
     "tone": "S"
    }
   ],
   [
    {
     "text": "च",
     "tone": "P"
    }
   ]
  ],
  "note": "The svarita of नमः is suppressed before सो. य and च then form a pracaya sequence after मा॑. With the assumed pause, the final च is pracaya; in the connected text it is च॒ before the next नमः.",
  "context": "Opening of the eighth anuvāka; assume a pause at the final च."
 }
]

const tones: Tone[] = ['U','A','S','P','N']
const strip = (s:string) => s.replace(/[॒॑᳚]/gu,'')
function marked(text:string,tone:Tone|null){const sign=tone==='S'?'॑':tone==='A'||tone==='N'?'॒':'';return strip(text).replace(/([क-ह]्)*$/u,coda=>sign+coda)}
function Tile({tone,word}:{tone:Tone;word:string}) {return <div className={`flow-tile flow-${tone}`}><span lang="sa">{word}</span><strong lang="sa">{labels[tone]}</strong></div>}
function Groups({passage}:{passage:Passage}) {return <div className="flow-word-groups">{passage.groups.map((group,g)=><div className="flow-word-group" key={g}>{group.map((cell,i)=><Tile key={i} tone={cell.tone} word={cell.text}/>)}</div>)}</div>}
export default function FlowLesson(){
 const [index,setIndex]=useState(0)
 const [choices,setChoices]=useState<Record<string,Tone>>({})
 const [checked,setChecked]=useState(false)
 const [solved,setSolved]=useState<number[]>([])
 const [saved,setSaved]=useState<Record<number,{choices:Record<string,Tone>;checked:boolean}>>({})
 const q=flowPracticePassages[index]
 const all=q.groups.flatMap((group,g)=>group.map((cell,i)=>({key:`${g}-${i}`,cell})))
 const complete=all.every(({key,cell})=>cell.tone==='U'||choices[key]!==undefined)
 const correct=checked&&complete&&all.every(({key,cell})=>cell.tone==='U'||choices[key]===cell.tone)
 function reset(){setChoices({});setChecked(false);setSolved(old=>old.filter(n=>n!==index))}
 function navigate(next:number){
  if(next<0||next>=flowPracticePassages.length||next===index)return
  setSaved(old=>({...old,[index]:{choices,checked}}))
  setIndex(next);setChoices(saved[next]?.choices??{});setChecked(saved[next]?.checked??false)
 }
 function checkAnswer(){setChecked(true);if(complete&&all.every(({key,cell})=>cell.tone==='U'||choices[key]===cell.tone))setSolved(old=>old.includes(index)?old:[...old,index])}
 function skip(){const next=Array.from({length:flowPracticePassages.length-1},(_,i)=>(index+i+1)%flowPracticePassages.length).find(n=>!solved.includes(n));if(next!==undefined)navigate(next)}
 function restart(){setIndex(0);setChoices({});setChecked(false);setSaved({});setSolved([])}
 return <section className="lesson-section reading-section" id="accent-flow">
 <div className="section-heading"><p className="section-number">07</p><div><p className="section-kicker">Lesson 05 · Accent flow</p><h2>स्वरप्रवाहः · From pada to saṃhitā</h2><p>Use familiar passages of Rudram to understand how accents interact across word boundaries.</p></div></div>
 <div className="reading-legend flow-legend"><div className="reading-legend-item"><Tile tone="P" word="ने"/><p>An anudātta after svarita that acquires a level tone under the applicable rules.</p></div><div className="reading-legend-item"><Tile tone="N" word="रु॒"/><p>The lowered anudātta immediately before udātta or svarita.</p></div><div className="reading-legend-item"><strong lang="sa">एकश्रुतिः</strong><p>A uniform tone. Follow your teacher for the exact recitational realization.</p></div></div>
 <div className="quiz-card reading-example"><p className="section-kicker">Initial low sequence · TS 4.5.1.2 · isolated pada</p><div className="reading-full" lang="sa">अ॒रु॒णः</div><div className="flow-tiles"><Tile tone="A" word="अ॒"/><Tile tone="N" word="रु॒"/><Tile tone="U" word="णः"/></div><p>The initial anudāttas are low. The last before udātta is sannatara under Pāṇini’s rule. This is an isolated pada.</p></div>
 <div className="quiz-card reading-example flow-wide"><p className="section-kicker">Worked example · TS {opening.ref}</p><p>पदपाठः</p><div className="reading-full" lang="sa">{opening.pada}</div><p>संहितापाठः</p><div className="reading-full" lang="sa">{opening.result}</div><Groups passage={opening}/><p>{opening.note}</p><details><summary>Technical rules and source</summary><p lang="sa">स्वरितात्संहितायामनुदात्तानां प्रचय उदात्तश्रुतिः । नोदात्तस्वरितपरः ।</p><p>Taittirīya Prātiśākhya 21.10–11; Pāṇini 1.2.39–40. The lower mark alone does not distinguish ordinary anudātta from sannatara. The tiles are orthographic vowel-bearing groups, not a phonetic syllabification.</p><p>Saṃhitā readings: <a href="https://titus.uni-frankfurt.de/texte/etcd/ind/aind/ved/yvs/ts/ts026.htm">Taittirīya Saṃhitā 4.5 (TITUS)</a>. Pada excerpts follow the curated exercise text. Practice excerpts may use a pedagogical pause, as indicated below; connected source readings can differ. Special svarita and kampa are reserved for later lessons.</p></details></div>
 <div className="quiz-card reading-drill flow-wide"><p className="section-kicker">Practice · Derive the complete accent pattern</p><div className="flow-progress"><h3>Exercise {index+1} of {flowPracticePassages.length}</h3><p>{solved.length} of {flowPracticePassages.length} completed correctly</p><progress value={solved.length} max={flowPracticePassages.length}/><div className="flow-progress-grid">{flowPracticePassages.map((_,n)=><button type="button" key={n} aria-current={n===index?'step':undefined} aria-label={`Exercise ${n+1}${solved.includes(n)?', completed':''}`} className={`flow-progress-step ${solved.includes(n)?'is-solved':''} ${n===index?'is-current':''}`} onClick={()=>navigate(n)}>{n+1}{solved.includes(n)?' ✓':''}</button>)}</div></div><p className="quiz-source">TS {q.ref}</p><p>पदपाठः</p><div className="reading-full" lang="sa">{q.pada}</div><p>संहितापाठः · without marks</p><div className="reading-full" lang="sa">{strip(q.result)}</div><p className="flow-context">{q.context}</p><p className="flow-boundary-note">For these exercises, use the displayed passage as the practice unit. Where a pedagogical pause is assumed, the final accent may differ from the continuous Saṃhitā reading. In Exercise 10, stop at the final च; the connected text instead has च॒ before नमः.</p><h3>Derive the remaining svaras</h3><p>The udāttas are given in red. Click each remaining tile to cycle through the four choices. Check your answer when all remaining tiles have been assigned.</p><div className="flow-choice-key">{tones.map(t=><Tile key={t} tone={t} word={marked('अ',t)}/>)}</div><div className="flow-word-groups">{q.groups.map((group,g)=><div className="flow-word-group" key={g}>{group.map((cell,i)=>{const key=`${g}-${i}`;const given=cell.tone==='U';const selected=given?'U':choices[key];return <button type="button" key={key} disabled={correct||given} className={`flow-tile flow-${selected??'unknown'} ${checked?(selected===cell.tone?'flow-right':'flow-wrong'):''}`} aria-label={`${strip(cell.text)}: ${selected?labels[selected]:'Choose accent'}`} onClick={()=>{setChoices(old=>({...old,[key]:tones.slice(1)[(tones.slice(1).indexOf(old[key])+1)%4]}));setChecked(false)}}><span lang="sa">{marked(cell.text,selected??null)}</span><strong lang="sa">{given?'उदात्तः · Given':selected?labels[selected]:'Choose'}</strong></button>})}</div>)}</div>{checked&&<p role="status" className={`quiz-feedback ${correct?'correct':'incorrect'}`}>{correct?'Correct. You derived the complete pattern.':'Not quite. Reconsider the outlined tiles and check again.'}</p>}{correct&&<div className="reading-explanation"><p>{index===9?'Derived reading with assumed pause':'Practice reading'}</p><div className="reading-full" lang="sa">{q.result}</div><p>{q.note}</p></div>}<div className="quiz-actions"><button className="reading-option" type="button" onClick={reset}>Reset</button><button className="reveal-button" type="button" disabled={!complete||correct} onClick={checkAnswer}>Check answer</button></div><div className="flow-navigation"><button className="reading-option" type="button" disabled={index===0} onClick={()=>navigate(index-1)}>Previous example</button><button className="reading-option" type="button" disabled={flowPracticePassages.every((_,n)=>n===index||solved.includes(n))} onClick={skip}>Skip for now</button><button className="reading-option" type="button" disabled={index===flowPracticePassages.length-1} onClick={()=>navigate(index+1)}>Next example</button></div>{solved.length===flowPracticePassages.length&&<div className="reading-explanation"><h3>Lesson 5 complete</h3><p>You have completed all ten Rudram exercises correctly.</p><button className="reading-option" type="button" onClick={restart}>Practice again</button></div>}</div></section>
}
