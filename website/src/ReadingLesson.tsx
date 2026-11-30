import { useState } from 'react'
import { lessonOneExercises } from './lesson1Exercises'

type WrittenMark = 'none' | 'lower' | 'upper' | 'double'
const options: { id: WrittenMark; label: string; sample: string; meaning: string }[] = [
  { id: 'none', label: 'Unmarked', sample: 'अ', meaning: 'May be udātta or pracaya (underlying anudātta). Context matters.' },
  { id: 'lower', label: 'Lower mark', sample: 'अ॒', meaning: 'Marked anudātta.' },
  { id: 'upper', label: 'Single upper mark', sample: 'अ॑', meaning: 'Svarita in these examples.' },
  { id: 'double', label: 'Double upper mark', sample: 'अ᳚', meaning: 'Dīrgha-svarita. Recognize its sign now; its derivation comes later.' },
]
export function writtenMark(s: string): WrittenMark {
  if (s.includes('᳚')) return 'double'
  if (s.includes('॑')) return 'upper'
  if (s.includes('॒')) return 'lower'
  return 'none'
}
// Reuse only selected, normalized source padas. No full private source is bundled.
const ids = ['namah', 'shivena', 'ishave', 'rudra', 'arunah', 'bhutani', 'abhitah', 'haste', 'manyave', 'ubhayoh']
const questions = ids.map(id => {
  const item = lessonOneExercises.find(p => p.id === id)
  if (!item) throw new Error(`Missing reading example: ${id}`)
  return item
})
const explanations: Record<WrittenMark, string> = {
  none: 'No visible accent sign. Do not automatically call it udātta.',
  lower: 'The lower stroke marks anudātta.',
  upper: 'The single upper stroke marks svarita.',
  double: 'The double upper stroke marks dīrgha-svarita.',
}

export default function ReadingLesson() {
  const [index, setIndex] = useState(0)
  const [choices, setChoices] = useState<Record<number, WrittenMark>>({})
  const [checked, setChecked] = useState(false)
  const [finished, setFinished] = useState(false)
  const [concept, setConcept] = useState<string | null>(null)
  const item = questions[index]
  const ready = item.sourceMarkedSyllables.every((_, i) => choices[i] !== undefined)
  const correct = checked && ready && item.sourceMarkedSyllables.every((s, i) => choices[i] === writtenMark(s))
  function reset() { setChoices({}); setChecked(false) }
  function next() {
    if (index === questions.length - 1) { setFinished(true); return }
    setIndex(index + 1); reset()
  }
  return (
    <section className="lesson-section reading-section" id="read-marks">
      <div className="section-heading">
        <p className="section-number">05</p>
        <div>
          <p className="section-kicker">Lesson 03 · Read the written marks</p>
          <h2>Read what the text actually shows.</h2>
          <p>In Lesson 2 you supplied the marks. Now start with an authentic marked pada and identify the signs already written. A visible sign and a grammatical accent are not the same thing.</p>
        </div>
      </div>
      <div className="reading-legend">
        {options.map(o => <div key={o.id} className={`reading-legend-item mark-${o.id}`}>
          <span className="reading-glyph" lang="sa">{o.sample}</span>
          <strong>{o.label}</strong><p>{o.meaning}</p>
        </div>)}
      </div>
      <div className="quiz-card reading-example">
        <p className="section-kicker">Worked example · TS 4.5.1.1</p>
        <div className="reading-full" lang="sa">धन्व॑ने</div>
        <div className="reading-example-grid">
          {[['ध', 'Unmarked', 'उदात्तः'], ['न्व॑', 'Single upper mark', 'स्वरितः'], ['ने', 'Unmarked', 'प्रचयः']].map(([s, mark, accent]) => <div key={s}>
            <span className="reading-glyph" lang="sa">{s}</span><strong>{mark}</strong><span lang="sa">{accent}</span>
          </div>)}
        </div>
        <p>ध and ने have the same written status, but different accents. न्व॑ is the derived svarita. In this isolated pattern, the final underlying anudātta is pracaya.</p>
        <p className="reading-question">Does the absence of a mark, by itself, establish udātta?</p>
        <div className="reading-concept-options">{['Yes', 'No'].map(answer => <button key={answer} type="button" className={`reading-option ${concept === answer ? 'reading-selected' : ''}`} onClick={() => setConcept(answer)} aria-pressed={concept === answer}>{answer}</button>)}</div>
        {concept && <p role="status" className={`quiz-feedback ${concept === 'No' ? 'correct' : 'incorrect'}`}>{concept === 'No' ? 'Correct. An unmarked syllable can also be anudātta.' : 'Look again at ध and ने. Both are unmarked, but their accents differ.'}</p>}
      </div>
      <div className="quiz-card reading-drill">
        <p className="section-kicker">Reading practice</p>
        {finished ? <><h3>Lesson 3 complete</h3><p>You have read all {questions.length} padas. Next, we will infer the hidden udātta from the written pattern in Lesson 4.</p><a className="reading-option" href="#recover-udatta">Go to Lesson 4</a> <button className="reveal-button" type="button" onClick={() => { setIndex(0); reset(); setFinished(false) }}>Practice again</button></> : <>
          <p className="quiz-source">{item.sourceRef} · Rudram Pada-pāṭha · {index + 1} / {questions.length}</p>
          <div className="reading-full" lang="sa">{item.markedPadaPatha}</div>
          <p>Choose the visible mark for each tile. Do not infer the underlying accent yet.</p>
          <div className="reading-tiles">
            {item.sourceMarkedSyllables.map((s, i) => {
              const answer = writtenMark(s)
              const right = choices[i] === answer
              return <div key={`${item.id}-${i}`} className={`reading-tile ${checked ? right ? 'reading-right' : 'reading-wrong' : ''}`}>
                <span className="reading-glyph" lang="sa">{s}</span>
                <label><span className="reading-select-label">Tile {i + 1}</span><select aria-label={`Written mark for tile ${i + 1}`} value={choices[i] ?? ''} disabled={correct} onChange={e => { const value = e.target.value as WrittenMark | ''; setChoices(old => { const next = {...old}; if (value) next[i] = value; else delete next[i]; return next }); setChecked(false) }}>
                  <option value="">Choose mark</option>{options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select></label>
                {checked && <small>{right ? 'Correct' : 'Try again'}</small>}
              </div>
            })}
          </div>
          {checked && <p role="status" className={`quiz-feedback ${correct ? 'correct' : 'incorrect'}`}>{correct ? 'Correct. You identified every written mark.' : 'Not quite. Recheck the indicated tiles and submit again.'}</p>}
          {correct && <div className="reading-explanation">{item.sourceMarkedSyllables.map((s,i) => <p key={i}><strong lang="sa">{s}</strong> {explanations[writtenMark(s)]}</p>)}</div>}
          <div className="quiz-actions">
            <button className="reading-option" type="button" onClick={reset}>Reset</button>
            {correct ? <button className="reveal-button" type="button" onClick={next}>{index === questions.length - 1 ? 'Finish lesson' : 'Next pada'}</button> : <button className="reveal-button" type="button" disabled={!ready} onClick={() => setChecked(true)}>Check answer</button>}
          </div>
        </>}
      </div>
    </section>
  )
}
