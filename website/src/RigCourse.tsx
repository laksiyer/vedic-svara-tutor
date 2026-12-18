import {Chapter,Classify,RigMap} from './RigMap'
import Svarankusha from './Svarankusha'
import RigTraining, { KampaBridge, historyOf } from './RigTraining'
import { rigReading } from './rigMarks'
import { AccentCards, AccentWalkthrough } from './AccentIntroduction'
import { useState } from 'react'
import { passage, rigExamples, witnessUrl, type RigExample } from './rigPractice'
import './RigCourse.css'

const lessons = [
  {
    id: 'udatta', name: 'उदात्तः', title: 'Find the udātta',
    refs: ['2.23.1', '1.114.1', '1.4.1'],
    guide: 'Begin with one pada. In these examples the lower mark indicates anudātta and one or two upper strokes indicate svarita. Find the udātta just before that svarita.',
  },
  {
    id: 'svarita', name: 'स्वरितः', title: 'Join two padas',
    refs: ['1.1.1', '1.114.7', '1.2.1'],
    guide: 'Read the two padas separately. Find the udātta at the end of the first. Then watch the next low vowel acquire svarita as the words join.',
  },
  {
    id: 'pracaya', name: 'प्रचयः', title: 'Follow the svarita',
    refs: ['1.5.1', '1.114.8', '1.3.1', '1.6.1'],
    guide: 'After a svarita, a run of underlying anudāttas can sound like udātta. This is pracaya. Look ahead for a new udātta or svarita. The low syllable just before it is excluded.',
  },
  {
    id: 'blocking', name: 'स्वरितनिषेधः', title: 'Look one vowel ahead',
    refs: ['1.7.1'],
    guide: 'An anudātta after udātta normally acquires svarita. Check the next accent first. A following udātta or svarita can prevent the change.',
  },
]

function FirstWord() {
  const first = passage('2.23.1')
  const reading = rigReading(first,'samhita').split(' ')[0]
  return <>
    <AccentWalkthrough example={{
      reading,
      condition: 'Here the next vowel after नां bears neither udātta nor svarita. Compare इन्द्र॒मिद् in Lesson 10, where the following udātta blocks this change.',
      principles: ['Locate णा in the pada reading.', 'Check the syllable after नां.', 'Apply the ordinary rule only when the next accent allows it.'],
      syllables: [
        {text: 'ग', accent: 'anudatta'},
        {text: first.focus, accent: 'udatta'},
        {text: 'नां', accent: 'svarita'},
      ],
      steps: [
        'Begin with ग, णा and नां. The marks are hidden for this exercise.',
        'The pada reading gives us the primary accent on णा. Its position must be learned with the word.',
        'For this intermediate step, treat ग and नां as anudātta. Only णा carries the primary accent.',
        'ग stays low before णा. The next syllable नां takes svarita. Compare the result with the coloured first word above.',
      ],
      reminder: 'Both णा and त्वा are unmarked in the opening. Only णा is udātta here. The unmarked त्वा follows the svarita in pracaya.',
    }} />
    <div className="rv-actions rv-after-steps">
      <a href="#rp-3-9">स्वरितनिमित्तम् · ३.९</a>
      <a href="#rp-drill-2">Try the exercises ↓</a>
      <a href="#rp-3-4">ऋक्प्रातिशाख्यम् ३.४</a>
      <a href="#rp-3-11">प्रचयः · ३.११</a>
    </div>
  </>
}

function Opening() {
  const first = passage('2.23.1')
  const [learning, setLearning] = useState(false)
  const [word, ...rest] = rigReading(first,'samhita').split(' ')
  const middle = word.indexOf(first.focus)
  return <section className="rv-opening">
    <div className="rv-label">
      <span>First reading · RV {first.ref}</span>
      <button aria-pressed={learning} onClick={() => setLearning(!learning)}>
        {learning ? 'Hide colours' : 'Reveal learning view'}
      </button>
    </div>
    <p lang="sa">{learning ? <>
      <span className="rv-low">{word.slice(0,middle)}</span>
      <span className="rv-high">{first.focus}</span>
      <span className="rv-fall">{word.slice(middle+first.focus.length)}</span>
      {' '}{rest.join(' ')}
    </> : rigReading(first,'samhita')}</p>
    <details className="rv-source"><summary>Source notation · RV 2.23.1</summary>
      <span lang="sa">{first.samhita}</span>
    </details>
    <a href="#rp-drill-1">Find the udātta ↓</a>
  </section>
}

function Reading({item, reveal}: {item: RigExample, reveal: boolean}) {
  const start = item.samhita.indexOf(item.focus)
  const joined = rigReading(item,'samhita')
  const separate = rigReading(item,'pada')
  return <div className="rv-text">
    <div className="rv-label"><span lang="sa">पदपाठः</span>
      <a href={witnessUrl(item)} target="_blank" rel="noreferrer">RV {item.ref} ↗</a>
    </div>
    <p lang="sa">{separate}</p>
    {reveal && <>
      <div className="rv-label" lang="sa">संहितापाठः</div>
      <p lang="sa">{joined.slice(0,start)}<mark>{joined.slice(start,start+item.focus.length)}</mark>{joined.slice(start+item.focus.length)}</p>
    </>}
    {(separate!==item.pada || (reveal && joined!==item.samhita)) &&
      <details className="rv-source"><summary>Source notation</summary>
        <span lang="sa">{item.pada}</span>
        {reveal && <span lang="sa">{item.samhita}</span>}
      </details>}
  </div>
}

function RuleLink({item}: {item: RigExample}) {
  return <a href={'#rp-3-'+item.rule}>ऋक्प्रातिशाख्यम् · ३.{String(item.rule).replace(/\d/g,n=>'०१२३४५६७८९'[Number(n)])} ↓</a>
}

function GuidedReading({item}: {item: RigExample}) {
  const [shown, setShown] = useState(false)
  return <div>
    <Reading item={item} reveal={shown} />
    <p className="rv-question">{item.question}</p>
    <button aria-expanded={shown} onClick={() => setShown(!shown)}>
      {shown ? 'Hide reading' : 'Reveal saṃhitā and explanation'}
    </button>
    {shown && <div className="rv-feedback">
      <strong>{item.answer}</strong>
      <p>{item.explanation}</p>
      <RuleLink item={item} />
    </div>}
  </div>
}

function Practice() {
  const [answers,setAnswers] = useState<Record<string,string>>({})
  const [ref,setRef] = useState(rigExamples[0].ref)
  const [review,setReview] = useState(false)
  const [finished,setFinished] = useState(false)
  const item = passage(ref)
  const answer = answers[ref]
  const correct = rigExamples.filter(row => answers[row.ref] === row.answer).length
  const remaining = rigExamples.filter(row => answers[row.ref] === undefined)
  const missed = rigExamples.filter(row => answers[row.ref] && answers[row.ref] !== row.answer)

  function restart(retry: boolean) {
    const next = {...answers}
    if (retry) for (const row of missed) delete next[row.ref]
    setAnswers(retry ? next : {})
    setRef((retry ? missed : rigExamples)[0].ref)
    setReview(retry)
    setFinished(false)
  }

  if (finished) return <div className="rv-card" aria-live="polite">
    <h3>{correct} / {rigExamples.length} correct</h3>
    {missed.length > 0 ? <>
      <p>Review {missed.map(row => 'RV '+row.ref).join(', ')}</p>
      <button onClick={() => restart(true)}>Retry missed questions</button>
    </> : <p lang="sa">सर्वाण्युत्तराणि सम्यक् ।</p>}
    <button onClick={() => restart(false)}>Start again</button>
  </div>

  return <div className="rv-card">
    <div className="rv-label">
      <span>{review ? 'Review' : 'Practice'} · {remaining.length} unanswered</span>
      <span>{correct} / {rigExamples.length} correct</span>
    </div>
    <Reading item={item} reveal={Boolean(answer)} />
    <p className="rv-question">{item.question}</p>
    <div className="rv-actions">{item.choices.map(choice =>
      <button key={choice} disabled={Boolean(answer)} aria-pressed={answer === choice}
        onClick={() => setAnswers({...answers,[ref]:choice})}>{choice}</button>)}</div>
    <div aria-live="polite">{answer && <div className="rv-feedback">
      <strong>{answer === item.answer ? 'Correct' : 'Answer · '+item.answer}</strong>
      <p>{item.explanation}</p>
      <div className="rv-actions">
        <button onClick={() => remaining.length ? setRef(remaining[0].ref) : setFinished(true)}>
          {remaining.length ? 'Next question →' : 'See results'}
        </button>
        <RuleLink item={item} />
      </div>
    </div>}</div>
  </div>
}

function GuidedTopic({topic}:{topic:number}){
 const lesson=lessons[topic]
 const [ref,setRef]=useState(lesson.refs[0])
 return <div className="rv-course rv-card">
   <p className="section-kicker">Guided reading · {lesson.name}</p>
        <p>{lesson.guide}</p>
        {lesson.refs.length > 1 && <div className="rv-actions">{lesson.refs.map(id =>
          <button key={id} aria-pressed={ref===id} onClick={() => setRef(id)}>RV {id}</button>)}</div>}
        <GuidedReading key={ref} item={passage(ref)} />
 </div>
}

export default function RigCourse() {
 const [history,save]=useState(historyOf)
 const drills=(unit:number)=><RigTraining unit={unit-1} history={history} save={save} />
 return <section className="lesson-section rv-intro" id="rp-course">
  <RigMap />
  <Chapter n={1}>
   <div className="rv-course"><Opening /></div>
    <AccentCards symbols={{udatta:"उ",anudatta:"अ",svarita:"स्व"}} descriptions={{
      udatta: 'The primary accent. In ग॒णानां᳚, the middle syllable णा carries the udātta. It has no written accent mark.',
      anudatta: 'The lower accent. The horizontal line below ग॒ marks the anudātta immediately before णा.',
      svarita: 'A combination of udātta and anudātta in one syllable (RP 3.2–3). In this word, नां᳚ takes a dependent svarita because it follows the udātta णा. The two strokes above show its length.',
    }} />
   <p>In this first example, look back from the dependent svarita. An independent svarita needs a different test in <a href="#rp-lesson-7">Lesson 7</a>.</p>
   <GuidedTopic topic={0} />
   {drills(1)}
  </Chapter>
  <Chapter n={2}>
   <div id="rp-derivation"><FirstWord /></div>
   <GuidedTopic topic={1} />
   {drills(2)}
  </Chapter>
  <Chapter n={3}>{drills(3)}</Chapter>
  <Chapter n={4}>{drills(4)}</Chapter>
  <Chapter n={5}><GuidedTopic topic={2} />{drills(5)}</Chapter>
  <Chapter n={6}>
    <aside id="rp-dirgha" className="rv-length">
      <p className="section-kicker">Reading convention · Double strokes are a teaching aid</p>
      <h2 lang="sa">दीर्घस्वरितः</h2>
      <p>Find the two svaritas in <b lang="sa">ग॒णानां᳚ त्वा ग॒णप॑तिं हवामहे</b>. In <b lang="sa">नां᳚</b> the vowel आ is long, so we show two strokes above. In <b lang="sa">प॑</b> the vowel अ is short and takes one stroke. Both are svaritas.</p>
      <p>First locate the svarita, then check the vowel and its surroundings. The long आ in <b lang="sa">णा</b> carries udātta and stays unmarked.</p>
      <p><b lang="sa">इन्द्र᳚म् ।</b> (RV 1.7.1) illustrates a second case. The अ of द्र is short. In the isolated pada, the extra duration is heard on the closing म्. In <b lang="sa">इन्द्र॒मिद्</b> the following accent prevents the svarita altogether.</p>
      <details><summary>Why does the source show one stroke?</summary>
        <p>The double stroke is a recitation aid in this course. Some editions use one sign for both lengths. Our reading aid distinguishes long vowels bearing svarita, even inside a phrase. Compare <span lang="sa">मा नो᳚ म॒हान्त॑मु॒त</span> (RV 1.114.7). The two strokes belong above नो. The verse ending ॥ is separate.</p>
        <p>Recitation varies by tradition. Compare the isolated म॒हान्त᳚म् with म॒हान्त॑मु॒त above. Here म् joins the next vowel. We retain the source signs for final visarga.</p>
        <a href="https://sanskritdocuments.org/doc_veda/rudrasUktam.html">Accented Rudrasūkta · RV 1.114.1, 7 ↗</a> · <a href="https://www.saiveda.net/en/faq.html">Chanting conventions · §§6, 8 ↗</a>
      </details>
    </aside>
   {drills(6)}
  </Chapter>
  <Chapter n={7}><Classify /></Chapter>
  <Chapter n={8}><Classify advanced /></Chapter>
  <Chapter n={9}><KampaBridge /></Chapter>
  <Chapter n={10}><GuidedTopic topic={3} /></Chapter>
  <Chapter n={11}>
   <div className="rv-course" id="rp-passages">
    <p>Use the pada reading to predict the accent. Each answer reveals the corresponding passage in continuous recitation.</p>
    <Practice />
   </div>
  </Chapter>
  <RigTraining history={history} save={save} />
  <p><a href="#rp-lessons">↑ Course map</a></p>
  <Svarankusha />
  <p><a href="#rp-lessons">↑ Course map</a></p>
 </section>
}
