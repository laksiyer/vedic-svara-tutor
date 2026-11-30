import { useState } from 'react'
import { lessonOneExercises } from './lesson1Exercises'
import type { LessonOneExercise } from './lesson1Exercises'
import { writtenMark } from './ReadingLesson'

// Only ordinary, single-udātta or entirely anudātta patterns in this drill.
// Independent svarita, double upper marks and phrase-level exceptions are deferred.
const ids = ['dhanvane', 'arunah', 'shivena', 'rudra', 'ishave', 'shivam', 'kapardinah', 'vadamasi', 'aghora', 'abhitah', 'prathamah', 'namah']
const questions = ids.map(id => {
  const item = lessonOneExercises.find(p => p.id === id && p.lessonOneSafe)
  if (!item) throw new Error(`Missing recovery example: ${id}`)
  return item
})

function explain(item: LessonOneExercise) {
  if (item.udattaIndex === null) return 'Every tile has a lower mark. In this pada as recited here, there is no udātta.'
  const u = item.udattaIndex
  const s = item.sourceMarkedSyllables[u]
  if (u === item.syllables.length - 1) return `The earlier syllables have lower marks. The final unmarked tile ${s} is the udātta in this pattern.`
  return `The upper mark on ${item.sourceMarkedSyllables[u + 1]} is a derived svarita. The preceding unmarked tile ${s} is the udātta. ${u + 2 < item.syllables.length ? 'The subsequent unmarked tiles are pracaya (underlying anudātta), not additional udāttas in this isolated pattern.' : ''}`
}

export default function RecoveryLesson() {
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState<number | null | undefined>(undefined)
  const [checked, setChecked] = useState(false)
  const [finished, setFinished] = useState(false)
  const item = questions[index]
  const correct = checked && choice === item.udattaIndex
  function reset() { setChoice(undefined); setChecked(false) }
  function select(value: number | null) { setChoice(value); setChecked(false) }
  function next() {
    if (index === questions.length - 1) { setFinished(true); return }
    setIndex(index + 1); reset()
  }
  return <section className="lesson-section reading-section" id="recover-udatta">
    <div className="section-heading">
      <p className="section-number">06</p>
      <div><p className="section-kicker">Lesson 04 · Recover the hidden udātta</p>
        <h2>Work backwards from the written marks.</h2>
        <p>In Lesson 2, the udātta was given to you. Now use the written accent pattern to recover it yourself.</p></div>
    </div>
    <div className="quiz-card reading-example">
      <p className="section-kicker">Three ordinary patterns</p>
      <div className="recovery-rules">
        {[
          ['धन्व॑ने', 'ध', 'An ordinary derived svarita follows the udātta. Look immediately before the upper mark. The unmarked ने is pracaya (underlying anudātta) in this isolated pattern.'],
          ['अ॒रु॒णः', 'णः', 'When all earlier tiles have lower marks and the final tile is unmarked, the final tile is the udātta in this pattern.'],
          ['रु॒द्र॒', 'None', 'When every tile has a lower mark, this pada has no udātta in its present context.'],
        ].map(([word, u, rule]) => <div className="reading-legend-item" key={word}>
          <span className="reading-glyph" lang="sa">{word}</span>
          <strong>Udātta: <span className="recovery-udatta" lang={u === 'None' ? 'en' : 'sa'}>{u}</span></strong><p>{rule}</p>
        </div>)}
      </div>
      <p className="single-word-key">These rules apply to the simple patterns selected for this lesson. An independent svarita need not be preceded by an udātta. We will study such exceptions and more complex patterns separately.</p>
    </div>
    <div className="quiz-card reading-drill">
      <p className="section-kicker">Recover the udātta · Practice</p>
      {finished ? <><h3>Lesson 4 complete</h3><p>You recovered the accent in all {questions.length} padas, including those without an udātta.</p><button className="reveal-button" type="button" onClick={() => { setIndex(0); reset(); setFinished(false) }}>Practice again</button></> : <>
        <p className="quiz-source">{item.sourceRef} · Rudram Pada-pāṭha · {index + 1} / {questions.length}</p>
        <div className="reading-full" lang="sa">{item.markedPadaPatha}</div>
        <p>Select the tile containing the udātta, or choose No udātta. Then check your answer.</p>
        <div className="reading-tiles" role="group" aria-label="Choose the udātta">
          {item.sourceMarkedSyllables.map((s,i) => <button key={`${item.id}-${i}`} type="button" className={`reading-tile recovery-tile ${choice === i ? 'reading-selected' : ''} ${checked && choice === i ? correct ? 'reading-right' : 'reading-wrong' : ''}`} aria-pressed={choice === i} disabled={correct} onClick={() => select(i)}>
            <span className="reading-glyph" lang="sa">{s}</span><small>Tile {i + 1}</small>
          </button>)}
          <button type="button" className={`reading-tile recovery-tile recovery-none ${choice === null ? 'reading-selected' : ''} ${checked && choice === null ? correct ? 'reading-right' : 'reading-wrong' : ''}`} aria-pressed={choice === null} disabled={correct} onClick={() => select(null)}>No udātta</button>
        </div>
        {checked && <p role="status" className={`quiz-feedback ${correct ? 'correct' : 'incorrect'}`}>{correct ? 'Correct! You recovered the udātta.' : 'Not quite. Reconsider the written pattern, then submit again.'}</p>}
        {correct && <div className="reading-explanation">
          <div className="reading-tiles">{item.sourceMarkedSyllables.map((s,i) => {
            const mark = writtenMark(s)
            const isU = i === item.udattaIndex
            const label = isU ? 'उदात्तः' : mark === 'upper' ? 'स्वरितः' : mark === 'none' ? 'प्रचयः' : 'अनुदात्तः'
            return <div key={i} className={`reading-tile recovery-result ${isU ? 'recovery-u' : mark === 'upper' ? 'recovery-s' : mark === 'none' ? 'derive-pracaya' : 'recovery-a'}`}><span className="reading-glyph" lang="sa">{s}</span><strong lang="sa">{label}</strong>{label === 'अनुदात्तः' && <small>{mark === 'lower' ? 'Marked' : 'Unmarked'}</small>}</div>
          })}</div><p>{explain(item)}</p>
        </div>}
        <div className="quiz-actions"><button className="reading-option" type="button" onClick={reset}>Reset</button>{correct ? <button className="reveal-button" type="button" onClick={next}>{index === questions.length - 1 ? 'Finish lesson' : 'Next pada'}</button> : <button className="reveal-button" type="button" disabled={choice === undefined} onClick={() => setChecked(true)}>Check answer</button>}</div>
      </>}
    </div>
  </section>
}
