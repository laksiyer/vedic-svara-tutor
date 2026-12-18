import SutraIndex from './SutraIndex'
import { useEffect, useMemo, useState } from 'react'
import './App.css'
import PracticeCenter from './PracticeCenter'
import ReadingLesson from './ReadingLesson'
import RecoveryLesson from './RecoveryLesson'
import FlowLesson from './FlowLesson'
import DirghaLesson from './DirghaLesson'
import IndependentLesson from './IndependentLesson'
import VarietiesLesson from './VarietiesLesson'
import KampaLesson from './KampaLesson'
import { VikramaLesson, PassageLesson } from './AdvancedLessons'
import PhoneticsSection from './PhoneticsSection'
import NasalLesson, { References } from './NasalLesson'
import SemivowelLesson from './SemivowelLesson'
import DvitvaLessons from './DvitvaLesson'
import {
  lessonOneExercises,
  positionLabels,
  type AccentPosition,
} from './lesson1Exercises'

type Accent = 'anudatta' | 'udatta' | 'svarita'
type DerivedChoice = 'anudatta-marked' | 'anudatta-unmarked' | 'svarita'

// Keep visarga and nasal signs attached; place marks before a terminal dead consonant.
function markedChoice(syllable: string, choice?: DerivedChoice) {
  const mark = choice === 'anudatta-marked' ? '॒' : choice === 'svarita' ? '॑' : ''
  return syllable.replace(/([क-ह]्)*$/u, (coda) => mark + coda)
}

type DerivationStage = 0 | 1 | 2 | 3

interface Syllable {
  text: string
  accent: Accent
}

const accentInformation = [
  {
    name: 'उदात्तः',
    accent: 'udatta' as const,
    symbol: 'मध्य',
    description:
      'The primary accent from which the surrounding pattern is derived. In the usual Devanāgarī notation, it is left unmarked.',
  },
  {
    name: 'अनुदात्तः',
    accent: 'anudatta' as const,
    symbol: 'नीच',
    description:
      'The lower accent. In traditional notation, the relevant vowel-bearing syllable is marked below.',
  },
  {
    name: 'स्वरितः',
    accent: 'svarita' as const,
    symbol: 'उच्च',
    description:
      'The raised accent that normally follows an udātta when another udātta does not intervene.',
  },
]

const derivationSyllables: Syllable[] = [
  { text: 'दे', accent: 'anudatta' },
  { text: 'व', accent: 'udatta' },
  { text: 'ता', accent: 'svarita' },
]

const stageInformation = [
  {
    label: 'Begin',
    title: 'Start with the unanalysed word',
    explanation:
      'First read the word normally. No colors or accent labels are shown.',
  },
  {
    label: 'Find the udātta',
    title: 'Identify the primary accent',
    explanation:
      'The udātta is the grammatically primary accent. During learning mode, it is shown in vermilion.',
  },
  {
    label: 'Assign the others',
    title: 'Treat the remaining syllables as anudātta',
    explanation:
      'After locating the udātta, begin by assigning anudātta to the remaining syllables.',
  },
  {
    label: 'Apply the rule',
    title: 'Change the following anudātta to svarita',
    explanation:
      'When an anudātta immediately follows an udātta, it normally becomes svarita, unless another udātta intervenes.',
  },
]

const filterOptions: { value: 'all' | AccentPosition; label: string }[] = [
  { value: 'all', label: 'All examples' },
  { value: 'initial', label: 'आद्युदात्तम्' },
  { value: 'medial', label: 'मध्योदात्तम्' },
  { value: 'final', label: 'अन्तोदात्तम्' },
  { value: 'all-anudatta', label: 'सर्वानुदात्तम्' },
]

function accentShortLabel(accent: Accent) {
  if (accent === 'udatta') return 'उ'
  if (accent === 'anudatta') return 'अ'
  return 'स्व'
}



function TaittiriyaCourse() {
  const [derivationStage, setDerivationStage] = useState<DerivationStage>(0)
  const [learningMode, setLearningMode] = useState(false)
  const [exerciseFilter, setExerciseFilter] =
    useState<'all' | AccentPosition>('all')
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedSyllable, setSelectedSyllable] = useState<number | null>(null)
  const [quizAnswered, setQuizAnswered] = useState(false)
  const [deriveMode, setDeriveMode] = useState(false)
  const [derivationChecked, setDerivationChecked] = useState(false)
  const [derivedAccents, setDerivedAccents] = useState<Record<number, DerivedChoice>>({})

  const filteredExercises = useMemo(
    () =>
      exerciseFilter === 'all'
        ? lessonOneExercises
        : lessonOneExercises.filter((item) => item.position === exerciseFilter),
    [exerciseFilter],
  )

  const quizItems = lessonOneExercises.filter(
    (item) => item.position !== 'all-anudatta' && item.lessonOneSafe,
  )
  const quizItem = quizItems[quizIndex % quizItems.length]

  const nextStage = () => {
    setDerivationStage((currentStage) =>
      currentStage === 3 ? 0 : ((currentStage + 1) as DerivationStage),
    )
  }

  const nextQuiz = () => {
    setQuizIndex((current) => (current + 1) % quizItems.length)
    setSelectedSyllable(null)
    setQuizAnswered(false)
    setDeriveMode(false)
    setDerivationChecked(false)
    setDerivedAccents({})
  }

  const selectUdatta = (index: number) => {
    if (quizAnswered && selectedSyllable === quizItem.udattaIndex) return
    setSelectedSyllable(index)
    setQuizAnswered(true)
    if (index !== quizItem.udattaIndex) {
      setDeriveMode(false)
      setDerivationChecked(false)
      setDerivedAccents({})
    }
  }

  const quizCorrect =
    selectedSyllable !== null && selectedSyllable === quizItem.udattaIndex

  const expectedAccent = (index: number): 'anudatta' | 'udatta' | 'svarita' => {
    if (index === quizItem.udattaIndex) return 'udatta'
    if (
      quizItem.udattaIndex !== null &&
      index === quizItem.udattaIndex + 1
    ) return 'svarita'
    return 'anudatta'
  }

  const expectedChoice = (index: number): DerivedChoice => {
    const accent = expectedAccent(index)
    if (accent === 'svarita') return 'svarita'
    return quizItem.sourceMarkedSyllables[index].includes('॒')
      ? 'anudatta-marked' : 'anudatta-unmarked'
  }

  const cycleDerivedAccent = (index: number) => {
    if (index === quizItem.udattaIndex || derivationComplete) return
    setDerivationChecked(false)
    setDerivedAccents((current) => ({
      ...current,
      [index]: current[index] === 'anudatta-marked' ? 'anudatta-unmarked' : current[index] === 'anudatta-unmarked' ? 'svarita' : 'anudatta-marked',
    }))
  }

  const allClassified = quizItem.syllables.every((_, index) =>
    index === quizItem.udattaIndex || derivedAccents[index] !== undefined,
  )
  const derivationComplete = derivationChecked && quizItem.syllables.every((_, index) => {
    if (index === quizItem.udattaIndex) return true
    return derivedAccents[index] === expectedChoice(index)
  })



  return (
    <main>
      <section className="hero">
        <nav className="navbar">
          <div className="brand">
            <span className="brand-mark" lang="sa">ॐ</span>
            <span>Vedic Svara Tutor · <a href="#sutras">Sūtra index</a> · <a href="#references">References</a></span>
          </div>
          <span className="lesson-label">Lessons 01–15</span>
        </nav>

        <div className="hero-content">
          <p className="eyebrow">Hear · See · Derive</p>
          <h1>
            See how Vedic svaras
            <span>are derived.</span>
          </h1>

          <p className="introduction">
            Begin with the udātta, then follow the rules that determine
            the surrounding accents.
          </p>

          <div className="scope-note">
            <span className="scope-label">Course scope</span>
            <p>
              This course introduces the shared foundations of Vedic accent,
              using the <span lang="sa">कृष्णयजुर्वेद</span> tradition for
              its principal examples and practical conventions.
            </p>
          </div>

          <div className="course-map" id="course-map">
            <div className="course-map-heading">
              <div>
                <p className="section-kicker">Course map</p>
                <h2>From finding the udātta to reading real Vedic text.</h2>
              </div>
              <span className="course-progress">Lessons 1–15 available</span>
              <a className="reading-option" href="#sutras" lang="sa">प्रातिशाख्यसूत्रानुक्रमणिका</a>
              <a className="reading-option" href="#practice-center">अभ्यासः · Practice centre</a>
            </div>

            <h3 className="course-tier">Part I · स्वरशिक्षा · Foundations</h3><p className="course-tier-note">Lessons 1–6: interpret and derive ordinary Taittirīya accent patterns.</p><div className="course-map-grid">
              <a className="course-map-item current" href="#practice">
                <span className="course-map-number">01</span>
                <span>
                  <strong>Find the udātta</strong>
                  <small>Locate the primary accent in a pada.</small>
                </span>
              </a>
              <a className="course-map-item current" href="#derive-practice">
                <span className="course-map-number">02</span>
                <span>
                  <strong>Derive the svaras</strong>
                  <small>Assign anudātta and svarita from the udātta.</small>
                </span>
              </a>
              <a className="course-map-item current" href="#read-marks">
                <span className="course-map-number">03</span>
                <span>
                  <strong>Read the written marks</strong>
                  <small>Understand what Devanāgarī shows and hides.</small>
                </span>
              </a>
              <a className="course-map-item current" href="#recover-udatta">
                <span className="course-map-number">04</span>
                <span>
                  <strong>Recover the hidden udātta</strong>
                  <small>Infer udātta from visible anudātta and svarita marks.</small>
                </span>
              </a>
              <a className="course-map-item current" href="#accent-flow">
                <span className="course-map-number">05</span>
                <span>
                  <strong>Accent flow</strong>
                  <small>प्रचयः, सन्नतरः, एकश्रुतिः, and phrase flow.</small>
                </span>
              </a>
              <a className="course-map-item current" href="#dirgha-svarita"><span className="course-map-number">06</span><span><strong>Extended svarita</strong><small>दीर्घस्वरितः and vowel duration.</small></span></a>
              </div><h3 className="course-tier">Part II · स्वरशिक्षा · Advanced</h3><p className="course-tier-note">Special accents and recitational transformations. Open to all learners.</p><div className="course-map-grid"><a className="course-map-item current" href="#independent-svarita"><span className="course-map-number">07</span><span><strong>Independent svarita</strong><small>स्वतन्त्रस्वरितः and नित्यस्वरितः.</small></span></a>
              <a className="course-map-item current" href="#svarita-varieties"><span className="course-map-number">08</span><span><strong>Seven varieties of svarita</strong><small>स्वरितस्य प्रकाराः · TP 20.</small></span></a><a className="course-map-item current" href="#kampa"><span className="course-map-number">09</span><span><strong>Kampa</strong><small>कम्पः · Independent svarita transitions.</small></span></a><a className="course-map-item current" href="#vikrama"><span className="course-map-number">10</span><span><strong>Vikrama</strong><small>विक्रमः · Accent intervals</small></span></a><a className="course-map-item current" href="#passage-derivation"><span className="course-map-number">11</span><span><strong>Passage derivation</strong><small>पद-संहिता-क्रमपाठाः</small></span></a></div><h3 className="course-tier">Part III · वर्णशिक्षा</h3><div className="course-map-grid"><a className="course-map-item current" href="#varna-shiksha"><span className="course-map-number">III</span><span><strong>वर्णशिक्षा</strong><small>Special nasal signs and future phonetics lessons.</small></span></a><a className="course-map-item current" href="#anusvara"><span className="course-map-number">12</span><span><strong>अनुस्वारानुनासिकौ</strong><small>Introduction to nasal realizations and practice.</small></span></a><a className="course-map-item current" href="#nasal-semivowels"><span className="course-map-number">13</span><span><strong>अनुनासिकान्तःस्थाः</strong><small>Nasalized य्, व् and ल्</small></span></a><a className="course-map-item current" href="#dvitva"><span className="course-map-number">14</span><span><strong>द्वित्वम्</strong><small>Consonant duplication</small></span></a><a className="course-map-item current" href="#dvitva-nishedha"><span className="course-map-number">15</span><span><strong>द्वित्वनिषेधः</strong><small>Exceptions and non-conjunction</small></span></a>
            </div>
          </div>

          <div className="mantra-panel">
            <div className="panel-heading">
              <div>
                <p className="section-kicker">Our first mantra</p>
                <h2 className="panel-title" lang="sa">गणपति मन्त्रः</h2>
              </div>

              <button
                className="mode-button"
                type="button"
                aria-pressed={learningMode}
                onClick={() => setLearningMode((current) => !current)}
              >
                {learningMode ? 'Traditional view' : 'Reveal learning view'}
              </button>
            </div>

            <div
              className={`main-mantra ${learningMode ? 'learning-mode' : ''}`}
              lang="sa"
            >
              {learningMode ? (
                <>
                  <span className="anudatta-text">ग॒</span>
                  <span className="udatta-text">णा</span>
                  <span className="svarita-text">नां॑</span>{' '}
                  <span>त्वा</span>{' '}
                  <span className="anudatta-text">ग॒</span>
                  <span className="udatta-text">ण</span>
                  <span className="svarita-text">प॑</span>
                  <span className="ekashruti-text">तिं हवामहे</span>
                </>
              ) : (
                'ग॒णानां॑ त्वा ग॒णप॑तिं हवामहे'
              )}
            </div>

            {learningMode && (
              <>
                <div className="learning-key">
                  <span><i className="key-dot anudatta-dot" />अनुदात्तः</span>
                  <span><i className="key-dot udatta-dot" />उदात्तः</span>
                  <span><i className="key-dot svarita-dot" />स्वरितः</span>
                  <span><i className="key-dot ekashruti-dot" />एकश्रुतिः</span>
                </div>
                <p className="mantra-note">
                  After the स्वरितः on <strong lang="sa">प॑</strong>, the
                  following unmarked stretch continues in एकश्रुतिः until the
                  next accent condition changes the flow.
                </p>
              </>
            )}

            <a className="primary-action" href="#derivation">
              Begin the derivation <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="accent-grid">
          {accentInformation.map((accent) => (
            <article
              className={`accent-card ${accent.accent}-card`}
              key={accent.name}
            >
              <span className={`pitch-symbol ${accent.accent}-symbol`}>
                {accent.symbol}
              </span>
              <div>
                <h2 lang="sa">{accent.name}</h2>
                <p>{accent.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="lesson-section" id="derivation">
        <div className="section-heading">
          <p className="section-number">01</p>
          <div>
            <p className="section-kicker">The central method</p>
            <h2>Begin with the udātta.</h2>
            <p>
              The full written pattern may appear complicated, but the
              derivation begins with one central question: which syllable
              carries the udātta?
            </p>
          </div>
        </div>

        <div className="derivation-workspace">
          <div className="derivation-main">
            <div className="stage-header">
              <div>
                <p className="stage-count">Step {derivationStage + 1} of 4</p>
                <h3>{stageInformation[derivationStage].title}</h3>
                <p>{stageInformation[derivationStage].explanation}</p>
              </div>

              <div className="step-indicators" aria-label="Lesson progress">
                {stageInformation.map((stage, index) => (
                  <button
                    key={stage.label}
                    type="button"
                    className={index === derivationStage ? 'active-step' : ''}
                    aria-label={`Go to step ${index + 1}: ${stage.label}`}
                    onClick={() => setDerivationStage(index as DerivationStage)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className={`derivation-word stage-${derivationStage}`}>
              {derivationSyllables.map((syllable, index) => {
                const showUdatta =
                  derivationStage >= 1 && syllable.accent === 'udatta'
                const showInitialAnudatta =
                  derivationStage === 2 && syllable.accent !== 'udatta'
                const showFinalAccents = derivationStage === 3

                let visibleAccent: Accent | null = null
                if (showUdatta) visibleAccent = 'udatta'
                if (showInitialAnudatta) visibleAccent = 'anudatta'
                if (showFinalAccents) visibleAccent = syllable.accent

                return (
                  <div
                    className={`derivation-syllable ${
                      visibleAccent ? `${visibleAccent}-syllable` : ''
                    }`}
                    key={`${syllable.text}-${index}`}
                  >
                    <span className="syllable-text" lang="sa">
                      {syllable.text}
                    </span>
                    <span
                      className={`accent-badge ${
                        visibleAccent ? 'visible-badge' : ''
                      }`}
                    >
                      {visibleAccent ? accentShortLabel(visibleAccent) : ' '}
                    </span>
                  </div>
                )
              })}
            </div>

            {derivationStage === 3 && (
              <div className="rule-reveal">
                <div className="rule-formula">
                  <span className="udatta-rule">उदात्तः</span>
                  <span>+</span>
                  <span className="anudatta-rule">अनुदात्तः</span>
                  <span>→</span>
                  <span className="udatta-rule">उदात्तः</span>
                  <span>+</span>
                  <span className="svarita-rule">स्वरितः</span>
                </div>
                <p>
                  Therefore the complete pattern is
                  <strong> अनुदात्तः–उदात्तः–स्वरितः</strong>.
                </p>
                <p className="traditional-result" lang="sa">दे॒वता॑</p>
              </div>
            )}

            <button className="next-stage-button" type="button" onClick={nextStage}>
              {derivationStage === 3
                ? 'Start again'
                : stageInformation[derivationStage + 1].label}
              <span aria-hidden="true">{derivationStage === 3 ? '↺' : '→'}</span>
            </button>
          </div>

          <aside className="principle-card">
            <p className="section-kicker">Remember</p>
            <blockquote>
              Locate the udātta first. The remaining accents are then
              determined by their position around it.
            </blockquote>
            <div className="principle-list">
              <p><span>1</span>Find the udātta.</p>
              <p><span>2</span>Treat the other syllables as anudātta.</p>
              <p><span>3</span>Apply the udātta–svarita rule.</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-heading">
          <p className="section-number">02</p>
          <div>
            <p className="section-kicker">A key notation lesson</p>
            <h2><span lang="sa">प्रचयः</span> · Pracaya</h2>
            <p>
              Pracaya is an anudātta after svarita that acquires a level tone under the applicable recitation rules. It is normally unmarked. In traditional Vedic Devanāgarī,
              both an udātta and some anudātta syllables may appear without a
              visible accent mark.
            </p>
          </div>
        </div>

        <div className="single-word-lesson">
          <p className="section-kicker">Worked example</p>
          <div className="single-word-display" lang="sa">धन्व॑ने</div>
          <p className="single-word-source">TS 4.5.1.1 · Rudram Pada-pāṭha</p>

          <div className="single-word-breakdown">
            <div className="single-word-part">
              <span className="single-word-akshara udatta-text" lang="sa">ध</span>
              <strong lang="sa">उदात्तः</strong>
              <small>unmarked</small>
            </div>
            <div className="single-word-part">
              <span className="single-word-akshara svarita-text" lang="sa">न्व॑</span>
              <strong lang="sa">स्वरितः</strong>
              <small>marked above</small>
            </div>
            <div className="single-word-part">
              <span className="single-word-akshara pracaya-text" lang="sa">ने</span>
              <strong lang="sa">प्रचयः</strong>
              <small>Underlying anudātta · unmarked</small>
            </div>
          </div>

          <div className="single-word-key">
            <strong>Unmarked ≠ automatically udātta.</strong>
            <p>
              ध and ने are both unmarked, but only ध is udātta. The final ने is an underlying anudātta, shown here as pracaya.
            </p>
          </div>

          <p className="later-preview"><strong lang="sa">प्रचयः</strong> (Pracaya): an anudātta after svarita, normally left unmarked and recited at udātta pitch in the Taittirīya rule.</p>
          <details className="later-preview">
            <summary>Technical note and source</summary>
            <p lang="sa">स्वरितात्संहितायामनुदात्तानां प्रचय उदात्तश्रुतिः । नोदात्तस्वरितपरः ।</p>
            <p><a href="#tp-21-10">Taittirīya Prātiśākhya 21.10–11</a>. In continuous recitation, the immediately preceding anudātta before a new udātta or svarita is excluded from pracaya. TP 21.10 describes pracaya as having udātta pitch. Its origin differs from the lexical udātta, even where the pitch is similar. The green tile illustrates the ordinary isolated pattern, not an invariant accent across word boundaries. Lesson 5 examines context and initial low sequences.</p>
            <a href="https://titus.uni-frankfurt.de/texte/etcs/ind/aind/ved/yvs/tp/tp021.htm" target="_blank" rel="noreferrer">Read the source rules</a>
          </details>
        </div>
      </section>

      <section className="lesson-section practice-bank-section" id="practice">
        <div className="section-heading">
          <p className="section-number">03</p>
          <div>
            <p className="section-kicker">Real Rudram data</p>
            <h2>Find the udātta in real padas.</h2>
            <p>
              These exercises are drawn from the Rudram Pada-pāṭha, with accent classifications checked or inferred from the source notation. Start
              with obvious initial and final positions, then move to medial
              udātta and all-anudātta forms.
            </p>
          </div>
        </div>

        <div className="exercise-filter">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={exerciseFilter === option.value ? 'selected-filter' : ''}
              onClick={() => setExerciseFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="exercise-bank-grid">
          {filteredExercises.map((item) => (
            <article className="exercise-bank-card" key={item.id}>
              <p className="exercise-source">
                {item.sourceRef} · Pada-pāṭha
              </p>
              <div className="exercise-bank-word" lang="sa">
                {item.syllables.map((syllable, index) => (
                  <span
                    className={
                      item.udattaIndex === index
                        ? 'bank-udatta'
                        : item.position === 'all-anudatta'
                          ? 'bank-all-anudatta'
                          : ''
                    }
                    key={`${item.id}-${index}`}
                  >
                    {syllable}
                  </span>
                ))}
              </div>
              <p className="exercise-category">
                {positionLabels[item.position]}
              </p>
              <div className="source-form-mini">
                <span>पदपाठः</span>
                <strong lang="sa">
                  {item.markedPadaPatha}
                </strong>
              </div>
              {!item.lessonOneSafe && item.laterNote && (
                <p className="later-badge">Advanced pattern</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="lesson-section quiz-section" id="derive-practice">
        <div className="section-heading">
          <p className="section-number">04</p>
          <div>
            <p className="section-kicker">Guided drill</p>
            <h2>{deriveMode ? 'Now derive the remaining svaras.' : 'Where is the udātta?'}</h2>
            <p>
              {deriveMode
                ? 'Keep the udātta fixed. Choose marked anudātta, unmarked anudātta, or derived svarita for each remaining syllable. Assign every syllable, then select Check answer to submit your pattern.'
                : 'Recall the udātta from the practice bank and click its syllable. An unmarked word alone does not determine its lexical accent. Feedback is immediate.'}
            </p>
          </div>
        </div>

        <div className="quiz-card">
          <p className="quiz-source">
            {quizItem.sourceRef} · Rudram Pada-pāṭha
          </p>

          {!deriveMode ? (
            <>
              <div className="quiz-word" lang="sa">
                {quizItem.syllables.map((syllable, index) => {
                  const isSelected = selectedSyllable === index
                  const isCorrectUdatta = quizAnswered && index === quizItem.udattaIndex
                  const isWrong = quizAnswered && isSelected && !isCorrectUdatta

                  return (
                    <button
                      type="button"
                      key={`${quizItem.id}-quiz-${index}`}
                      className={[
                        'quiz-syllable',
                        isSelected ? 'quiz-selected' : '',
                        isCorrectUdatta ? 'quiz-correct' : '',
                        isWrong ? 'quiz-wrong' : '',
                      ].join(' ')}
                      onClick={() => selectUdatta(index)}
                    >
                      {syllable}
                    </button>
                  )
                })}
              </div>

              {quizAnswered && (
                <div className={`quiz-feedback ${quizCorrect ? 'correct' : 'incorrect'}`}>
                  <strong>{quizCorrect ? 'Correct.' : 'Try the highlighted udātta.'}</strong>
                  <span>
                    {' '}
                    This pada is <span lang="sa">{positionLabels[quizItem.position]}</span>.
                  </span>
                </div>
              )}

              <div className="quiz-actions">
                {quizCorrect ? (
                  <button
                    className="next-stage-button"
                    type="button"
                    onClick={() => {
                      setDeriveMode(true)
                      setDerivationChecked(false)
                      setDerivedAccents({})
                    }}
                  >
                    Derive the svaras <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button className="next-word-subtle" type="button" onClick={nextQuiz}>
                    Skip this word
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <div className="derive-instruction">
                <span className="derive-pill udatta-pill">उदात्तः is fixed</span>
                <span>Click each remaining syllable to cycle through marked अनुदात्तः, unmarked अनुदात्तः (प्रचयः in these patterns), and स्वरितः.</span>
              </div>

              <div className="quiz-word derivation-quiz-word" lang="sa">
                {quizItem.syllables.map((syllable, index) => {
                  const isUdatta = index === quizItem.udattaIndex
                  const chosen = derivedAccents[index]
                  const correct = derivationChecked && !isUdatta && chosen && chosen === expectedChoice(index)
                  const wrong = derivationChecked && !isUdatta && chosen && chosen !== expectedChoice(index)

                  return (
                    <button
                      type="button"
                      key={`${quizItem.id}-derive-${index}`}
                      className={[
                        'quiz-syllable',
                        isUdatta ? 'derive-udatta' : '',
                        chosen === 'anudatta-marked' ? 'derive-anudatta' : '',
                        chosen === 'anudatta-unmarked' ? 'derive-pracaya' : '',
                        chosen === 'svarita' ? 'derive-svarita' : '',
                        correct ? 'derive-choice-correct' : '',
                        wrong ? 'derive-choice-wrong' : '',
                      ].join(' ')}
                      onClick={() => cycleDerivedAccent(index)}
                      disabled={isUdatta || derivationComplete}
                    >
                      <span>
                        {derivationComplete
                          ? quizItem.sourceMarkedSyllables[index]
                          : markedChoice(syllable, chosen)}
                      </span>
                      <small>
                        {isUdatta
                          ? 'उदात्तः'
                          : chosen?.startsWith('anudatta')
                            ? (chosen === 'anudatta-unmarked' ? 'प्रचयः' : 'अनुदात्तः')
                            : chosen === 'svarita'
                              ? 'स्वरितः'
                              : 'Choose'}
                      </small>
                      {!isUdatta && chosen?.startsWith('anudatta') && (
                        <small className="derive-mark-label" lang="en">{chosen === 'anudatta-marked' ? 'Marked' : 'Unmarked'}</small>
                      )}
                      {derivationChecked && !isUdatta && (
                        <small className={wrong ? 'derive-result-wrong' : 'derive-result-correct'}>
                          {wrong ? 'Incorrect' : 'Correct'}
                        </small>
                      )}
                    </button>
                  )
                })}
              </div>

              <div aria-live="polite">
                {derivationChecked && !derivationComplete && (
                  <div className="quiz-feedback incorrect">
                    <strong>Not quite.</strong> Reconsider the syllables marked incorrect, then check again.
                  </div>
                )}
              </div>

              {derivationComplete ? (
                <>
                  <div className="quiz-feedback correct">
                    <strong>Complete.</strong>
                    <span>
                      {' '}You derived the correct svaras and their written marks.
                    </span>
                  </div>

                  <div className="marked-form-card">
                    <span className="marked-form-label">Pada-pāṭha form</span>
                    <div className="marked-form" lang="sa">
                      {quizItem.markedPadaPatha}
                    </div>
                    <p className="source-ref">
                      {quizItem.sourceRef} · Rudram Pada-pāṭha
                    </p>
                  </div>
                  <div className="key-learning-card">
                    <p className="key-learning-kicker">Key learning point</p>
                    <h3>An unmarked syllable is not automatically an udātta.</h3>
                    <p>
                      Udātta is normally unmarked, but some anudātta syllables can also
                      appear without a visible mark. Read the whole accent pattern,
                      not merely the absence of a sign.
                    </p>

                    <div className="mark-explanation-grid">
                      {quizItem.syllables.map((_, index) => {
                        const accent = expectedAccent(index)
                        const sourceChunk = quizItem.sourceMarkedSyllables[index]
                        const visiblyMarked =
                          sourceChunk.includes('॒') ||
                          sourceChunk.includes('॑') ||
                          sourceChunk.includes('᳚')

                        return (
                          <div className="mark-explanation-item" key={`${quizItem.id}-mark-${index}`}>
                            <span className="mark-example" lang="sa">{sourceChunk}</span>
                            <strong lang="sa">
                              {accent === 'udatta'
                                ? 'उदात्तः'
                                : accent === 'svarita'
                                  ? 'स्वरितः'
                                  : !visiblyMarked ? 'प्रचयः' : 'अनुदात्तः'}
                            </strong>
                            <small>
                              {accent === 'udatta'
                                ? 'normally unmarked'
                                : visiblyMarked
                                  ? 'visibly marked here'
                                  : 'Unmarked · underlying anudātta'}
                            </small>
                          </div>
                        )
                      })}
                    </div>

                    {quizItem.id === 'dhanvane' && (
                      <p className="word-specific-note">
                        In <span lang="sa">धन्व॑ने</span>, <span lang="sa">ध</span> is
                        the unmarked udātta, <span lang="sa">न्व॑</span> is svarita,
                        and final <span lang="sa">ने</span> is underlying anudātta (pracaya in this isolated pattern) even though it
                        is unmarked.
                      </p>
                    )}

                    <p className="memory-line">Unmarked ≠ automatically udātta.</p>
                  </div>
                </>
              ) : (
                <p className="derive-hint">
                  {derivationChecked
                    ? 'Check both the svara and its written mark. An anudātta may be marked or unmarked.'
                    : 'Choose the svara and its written mark for every remaining syllable, then check your answer.'}
                </p>
              )}

              <div className="quiz-actions">
                <button className="next-word-subtle" type="button" onClick={() => setDeriveMode(false)}>
                  Back
                </button>
                <button
                  className="next-stage-button"
                  type="button"
                  onClick={derivationComplete ? nextQuiz : () => setDerivationChecked(true)}
                  disabled={!allClassified}
                >
                  {derivationComplete ? 'Next word →' : derivationChecked ? 'Check again' : 'Check answer'}
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <ReadingLesson />
      <RecoveryLesson />
      <FlowLesson />
      <DirghaLesson />
      <IndependentLesson />
      <VarietiesLesson />
      <KampaLesson />
      <VikramaLesson />
      <PassageLesson />
      <PracticeCenter />
      <PhoneticsSection />
      <NasalLesson />
      <SemivowelLesson />
      <DvitvaLessons />
      <SutraIndex school="tp" />

      <section className="lesson-section tradition-section">
        <div className="tradition-card">
          <div>
            <p className="section-kicker">About this course</p>
            <h2>One foundation, distinct recitational traditions.</h2>
          </div>
          <div className="tradition-copy">
            <p>
              The concepts of <span lang="sa">उदात्तः</span>,{' '}
              <span lang="sa">अनुदात्तः</span>, and{' '}
              <span lang="sa">स्वरितः</span> belong to the wider tradition of
              Vedic accent.
            </p>
            <p>
              Their precise realization and some details of svara flow may
              vary across śākhās and teaching traditions. The examples in this
              course are drawn primarily from the{' '}
              <span lang="sa">कृष्णयजुर्वेद</span> tradition.
            </p>
            <p className="guru-note">
              Audio and recitation guidance should always be followed in
              accordance with one’s own teacher and śākhā.
            </p>

            <div className="acknowledgment-note">
              <details><summary>गुरुभ्यो नमः · Acknowledgements</summary>
              <p lang="sa">आचार्यात् पादमादत्ते पादं शिष्यः स्वमेधया ।<br />पादं सब्रह्मचारिभ्यः पादं कालक्रमेण च ॥</p>
              <p>With profound gratitude, I acknowledge my Vedic teachers, <strong>Shri AravindArya</strong> and <strong>Brahmashri Pranav Swaminathan GhanapAthigal</strong>, whose teaching and guidance have shaped my understanding of Vedic recitation and inspired this educational resource.</p>
              <p>
                We gratefully acknowledge <strong>Śrī Venkita Krishnan Mama</strong>
                for generously sharing and curating source material used in the
                development of this Vedic Svara Tutor, especially material
                relating to the Rudram Pada-pāṭha and svara classification.
              </p>
              <p>Special thanks to <strong>Shri K.N. Ramesh</strong> for his careful review and valuable feedback, especially on Taittirīya nasal notation and pronunciation. I also gratefully acknowledge all students and practitioners whose suggestions help refine this resource.</p>
              <p>
                The educational presentation and any errors in interpretation
                or implementation are the responsibility of the project.
              </p></details>
            </div>
          </div>
        </div>
      </section>

      <section className="lesson-section final-section">
        <div className="final-card">
          <p className="section-kicker">The lesson in one sentence</p>
          <h2>
            Do not memorize every mark.
            <span>Learn how the pattern is formed.</span>
          </h2>
          <p>
            You have learned to find, derive, read, and recover the accents.
            You have also begun to explore accent flow in continuous recitation.
          </p>
          <a className="primary-action dark-action" href="#practice">
            Practice again <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>

      <References />
      <footer>
        <span>Vedic Svara Tutor · <a href="#sutras">Sūtra index</a> · <a href="#references">References</a></span>
        <span>Lessons 01–15 · Svara and introductory varṇa śikṣā</span>
      </footer>
    </main>
  )
}

type School = 'tp' | 'rp'
const preference = 'vedic-svara-tutor.school'

function activeSchool(): School {
  const hash = window.location.hash
  if (hash === '#rigveda' || hash.startsWith('#rp-')) return 'rp'
  if (hash && hash !== '#sutras') return 'tp'
  try {
    return localStorage.getItem(preference) === 'rp' ? 'rp' : 'tp'
  } catch {
    return 'tp'
  }
}

export default function App() {
  const [school, setSchool] = useState(activeSchool)
  useEffect(() => {
    function onHashChange() {
      if (location.hash === '#sutras') return
      setSchool(activeSchool())
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  function switchSchool(next: School) {
    try {
      localStorage.setItem(preference, next)
    } catch {
      // The URL also identifies the course when storage is unavailable.
    }
    location.hash = next === 'rp' ? 'rigveda' : 'taittiriya'
    setSchool(next)
    window.scrollTo(0, 0)
  }

  return <>
    <nav className="veda-choice" aria-label="Veda">
      <label>Study
        <select value={school} onChange={event => switchSchool(event.target.value as School)}>
          <option value="tp">कृष्णयजुर्वेदः · Taittirīya</option>
          <option value="rp">ऋग्वेदः · Śākala</option>
        </select>
      </label>
    </nav>
    {school === 'tp' ? <TaittiriyaCourse /> :
      <main className="rig-course">
        <header>
          <p className="section-kicker">Vedic Svara Tutor · Ṛgveda · Śākala</p>
          <h1 lang="sa">ऋग्वेदप्रातिशाख्यम्</h1>
          <p lang="sa">तृतीयं पटलम् · स्वराः</p>
        </header>
        <SutraIndex school="rp" />
      </main>}
  </>
}
