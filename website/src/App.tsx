import { useState } from 'react'
import './App.css'

type Accent = 'anudatta' | 'udatta' | 'svarita'
type DerivationStage = 0 | 1 | 2 | 3

interface Syllable {
  text: string
  accent: Accent
}

interface PracticeExample {
  id: string
  plain: string
  marked: string
  description: string
  syllables: Syllable[]
}

const accentInformation = [
  {
    name: 'उदात्त',
    accent: 'udatta' as const,
    symbol: 'मध्य',
    description:
      'The primary accent from which the surrounding pattern is derived. In the usual Devanāgarī notation, it is left unmarked.',
  },
  {
    name: 'अनुदात्त',
    accent: 'anudatta' as const,
    symbol: 'नीच',
    description:
      'The lower accent. The relevant vowel-bearing syllable is shown with a mark below.',
  },
  {
    name: 'स्वरित',
    accent: 'svarita' as const,
    symbol: 'उच्च',
    description:
      'The raised accent that normally follows an udātta when another udātta does not intervene.',
  },
]

const derivationExample: PracticeExample = {
  id: 'devata',
  plain: 'देवता',
  marked: 'दे॒वता॑',
  description:
    'Once the udātta is identified, the accents on the surrounding syllables can be derived.',
  syllables: [
    { text: 'दे', accent: 'anudatta' },
    { text: 'व', accent: 'udatta' },
    { text: 'ता', accent: 'svarita' },
  ],
}

const practiceExamples: PracticeExample[] = [
  {
    id: 'devata-practice',
    plain: 'देवता',
    marked: 'दे॒वता॑',
    description: 'A simple अनुदात्त–उदात्त–स्वरित pattern.',
    syllables: [
      { text: 'दे', accent: 'anudatta' },
      { text: 'व', accent: 'udatta' },
      { text: 'ता', accent: 'svarita' },
    ],
  },
  {
    id: 'kama-practice',
    plain: 'कामः',
    marked: 'कामः॑',
    description:
      'The first syllable is udātta; the following syllable is svarita.',
    syllables: [
      { text: 'का', accent: 'udatta' },
      { text: 'मः', accent: 'svarita' },
    ],
  },
  {
    id: 'bhaga-practice',
    plain: 'भागः',
    marked: 'भा॒गः',
    description: 'The udātta occurs after an initial anudātta.',
    syllables: [
      { text: 'भा', accent: 'anudatta' },
      { text: 'गः', accent: 'udatta' },
    ],
  },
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

function accentShortLabel(accent: Accent) {
  if (accent === 'udatta') return 'उ'
  if (accent === 'anudatta') return 'अ'
  return 'स्व'
}

function App() {
  const [derivationStage, setDerivationStage] =
    useState<DerivationStage>(0)

  const [learningMode, setLearningMode] = useState(false)

  const [selectedExample, setSelectedExample] =
    useState<PracticeExample>(practiceExamples[0])

  const [revealedExamples, setRevealedExamples] = useState<
    Record<string, boolean>
  >({})

  const nextStage = () => {
    setDerivationStage((currentStage) =>
      currentStage === 3
        ? 0
        : ((currentStage + 1) as DerivationStage),
    )
  }

  const toggleExample = (exampleId: string) => {
    setRevealedExamples((current) => ({
      ...current,
      [exampleId]: !current[exampleId],
    }))
  }

  return (
    <main>
      <section className="hero">
        <nav className="navbar">
          <div className="brand">
            <span className="brand-mark" lang="sa">
              ॐ
            </span>

            <span>Vedic Svara Tutor</span>
          </div>

          <span className="lesson-label">Lesson 01</span>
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
              This course introduces the shared foundations of Vedic
              accent, using the{' '}
              <span lang="sa">कृष्णयजुर्वेद</span> tradition for its
              principal examples and practical conventions.
            </p>
          </div>

          <div className="mantra-panel">
            <div className="panel-heading">
              <div>
                <p className="section-kicker">Our first mantra</p>
                <h2 className="panel-title" lang="sa">
                  गणपति मन्त्रः
                </h2>
              </div>

              <button
                className="mode-button"
                type="button"
                aria-pressed={learningMode}
                onClick={() =>
                  setLearningMode((current) => !current)
                }
              >
                {learningMode
                  ? 'Traditional view'
                  : 'Reveal learning view'}
              </button>
            </div>

            <div
              className={`main-mantra ${
                learningMode ? 'learning-mode' : ''
              }`}
              lang="sa"
            >
              {learningMode ? (
                <>
                  <span className="anudatta-text">ग॒</span>
                  <span className="udatta-text">ण</span>
                  <span className="svarita-text">ानां॑</span>{' '}
                  <span>त्वा</span>{' '}
                  <span className="anudatta-text">ग॒</span>
                  <span className="udatta-text">ण</span>
                  <span className="svarita-text">प॑</span>
                  <span>तिं हवामहे</span>
                </>
              ) : (
                'ग॒णानां॑ त्वा ग॒णप॑तिं हवामहे'
              )}
            </div>

            {learningMode && (
              <div className="learning-key">
                <span>
                  <i className="key-dot anudatta-dot" />
                  अनुदात्त
                </span>

                <span>
                  <i className="key-dot udatta-dot" />
                  उदात्त
                </span>

                <span>
                  <i className="key-dot svarita-dot" />
                  स्वरित
                </span>
              </div>
            )}

            <a className="primary-action" href="#derivation">
              Begin the derivation
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="accent-grid">
          {accentInformation.map((accent) => (
            <article
              className={`accent-card ${accent.accent}-card`}
              key={accent.name}
            >
              <span
                className={`pitch-symbol ${accent.accent}-symbol`}
              >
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
                <p className="stage-count">
                  Step {derivationStage + 1} of 4
                </p>

                <h3>{stageInformation[derivationStage].title}</h3>

                <p>
                  {stageInformation[derivationStage].explanation}
                </p>
              </div>

              <div
                className="step-indicators"
                aria-label="Lesson progress"
              >
                {stageInformation.map((stage, index) => (
                  <button
                    key={stage.label}
                    type="button"
                    className={
                      index === derivationStage ? 'active-step' : ''
                    }
                    aria-label={`Go to step ${index + 1}: ${stage.label}`}
                    onClick={() =>
                      setDerivationStage(index as DerivationStage)
                    }
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`derivation-word stage-${derivationStage}`}
            >
              {derivationExample.syllables.map(
                (syllable, index) => {
                  const showUdatta =
                    derivationStage >= 1 &&
                    syllable.accent === 'udatta'

                  const showInitialAnudatta =
                    derivationStage === 2 &&
                    syllable.accent !== 'udatta'

                  const showFinalAccents = derivationStage === 3

                  let visibleAccent: Accent | null = null

                  if (showUdatta) {
                    visibleAccent = 'udatta'
                  }

                  if (showInitialAnudatta) {
                    visibleAccent = 'anudatta'
                  }

                  if (showFinalAccents) {
                    visibleAccent = syllable.accent
                  }

                  return (
                    <div
                      className={`derivation-syllable ${
                        visibleAccent
                          ? `${visibleAccent}-syllable`
                          : ''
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
                        {visibleAccent
                          ? accentShortLabel(visibleAccent)
                          : ' '}
                      </span>
                    </div>
                  )
                },
              )}
            </div>

            {derivationStage === 3 && (
              <div className="rule-reveal">
                <div className="rule-formula">
                  <span className="udatta-rule">उदात्त</span>
                  <span>+</span>
                  <span className="anudatta-rule">
                    अनुदात्त
                  </span>
                  <span>→</span>
                  <span className="udatta-rule">उदात्त</span>
                  <span>+</span>
                  <span className="svarita-rule">स्वरित</span>
                </div>

                <p>
                  Therefore the complete pattern is
                  <strong>
                    {' '}
                    अनुदात्त–उदात्त–स्वरित
                  </strong>
                  .
                </p>

                <p className="traditional-result" lang="sa">
                  {derivationExample.marked}
                </p>
              </div>
            )}

            <button
              className="next-stage-button"
              type="button"
              onClick={nextStage}
            >
              {derivationStage === 3
                ? 'Start again'
                : stageInformation[derivationStage + 1].label}

              <span aria-hidden="true">
                {derivationStage === 3 ? '↺' : '→'}
              </span>
            </button>
          </div>

          <aside className="principle-card">
            <p className="section-kicker">Remember</p>

            <blockquote>
              Locate the udātta first. The remaining accents are then
              determined by their position around it.
            </blockquote>

            <div className="principle-list">
              <p>
                <span>1</span>
                Find the udātta.
              </p>

              <p>
                <span>2</span>
                Treat the other syllables as anudātta.
              </p>

              <p>
                <span>3</span>
                Apply the udātta–svarita rule.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="lesson-section pattern-section">
        <div className="section-heading">
          <p className="section-number">02</p>

          <div>
            <p className="section-kicker">A crucial exception</p>
            <h2>Look ahead before assigning svarita.</h2>

            <p>
              A syllable following an udātta does not become svarita
              when another udātta immediately follows it.
            </p>
          </div>
        </div>

        <div className="pattern-comparison">
          <article className="pattern-card">
            <p className="pattern-label">Normal pattern</p>

            <div className="pattern-flow">
              <span className="udatta-pattern">उ</span>
              <span className="arrow">→</span>
              <span className="svarita-pattern">स्व</span>
            </div>

            <p>
              An anudātta immediately after an udātta normally becomes
              svarita.
            </p>
          </article>

          <article className="pattern-card">
            <p className="pattern-label">
              When another udātta follows
            </p>

            <div className="pattern-flow">
              <span className="udatta-pattern">उ</span>
              <span className="arrow">→</span>
              <span className="anudatta-pattern">अ</span>
              <span className="arrow">→</span>
              <span className="udatta-pattern">उ</span>
            </div>

            <p>
              The intervening syllable remains anudātta rather than
              becoming svarita.
            </p>
          </article>
        </div>
      </section>

      <section className="lesson-section examples-section">
        <div className="section-heading">
          <p className="section-number">03</p>

          <div>
            <p className="section-kicker">Guided examples</p>
            <h2>Read the traditional marks.</h2>

            <p>
              Choose an example, identify the udātta, and reveal the
              complete accent pattern.
            </p>
          </div>
        </div>

        <div className="example-tabs">
          {practiceExamples.map((example) => (
            <button
              type="button"
              key={example.id}
              className={
                selectedExample.id === example.id
                  ? 'selected-example'
                  : ''
              }
              onClick={() => setSelectedExample(example)}
              lang="sa"
            >
              {example.plain}
            </button>
          ))}
        </div>

        <div className="selected-example-panel">
          <div>
            <p className="section-kicker">Current example</p>

            <p className="selected-example-word" lang="sa">
              {selectedExample.marked}
            </p>

            <p>{selectedExample.description}</p>
          </div>

          <div className="selected-example-pattern">
            {selectedExample.syllables.map((syllable, index) => (
              <div
                className={`${syllable.accent}-syllable`}
                key={`${selectedExample.id}-${index}`}
              >
                <span lang="sa">{syllable.text}</span>
                <small>{accentShortLabel(syllable.accent)}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="practice-grid">
          {practiceExamples.map((example) => {
            const isRevealed = Boolean(
              revealedExamples[example.id],
            )

            return (
              <article className="practice-card" key={example.id}>
                <p className="practice-prompt">
                  Where is the udātta?
                </p>

                <p className="practice-word" lang="sa">
                  {isRevealed ? example.marked : example.plain}
                </p>

                {isRevealed && (
                  <div className="mini-pattern">
                    {example.syllables.map((syllable, index) => (
                      <span
                        className={`${syllable.accent}-mini`}
                        key={`${example.id}-mini-${index}`}
                      >
                        {syllable.text}
                        <small>
                          {accentShortLabel(syllable.accent)}
                        </small>
                      </span>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  className="reveal-button"
                  onClick={() => toggleExample(example.id)}
                >
                  {isRevealed
                    ? 'Hide answer'
                    : 'Reveal answer'}
                </button>
              </article>
            )
          })}
        </div>
      </section>

      <section className="lesson-section tradition-section">
        <div className="tradition-card">
          <div>
            <p className="section-kicker">About this course</p>

            <h2>
              One foundation, distinct recitational traditions.
            </h2>
          </div>

          <div className="tradition-copy">
            <p>
              The concepts of <span lang="sa">उदात्त</span>,{' '}
              <span lang="sa">अनुदात्त</span>, and{' '}
              <span lang="sa">स्वरित</span> belong to the wider
              tradition of Vedic accent.
            </p>

            <p>
              Their precise realization and some details of svara flow
              may vary across śākhās and teaching traditions. The
              examples in this course are drawn primarily from the{' '}
              <span lang="sa">कृष्णयजुर्वेद</span> tradition.
            </p>

            <p className="guru-note">
              Audio and recitation guidance should always be followed
              in accordance with one’s own teacher and śākhā.
            </p>
          </div>
        </div>
      </section>

      <section className="lesson-section final-section">
        <div className="final-card">
          <p className="section-kicker">
            The lesson in one sentence
          </p>

          <h2>
            Do not memorize every mark.
            <span>Learn how the pattern is formed.</span>
          </h2>

          <p>
            The next version will apply the same method word by word
            to the complete गणपति mantra, with synchronized sound and
            pitch movement.
          </p>

          <a
            className="primary-action dark-action"
            href="#derivation"
          >
            Repeat the derivation
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </section>

      <footer>
        <span>Vedic Svara Tutor</span>
        <span>Proof of concept · Lesson 01</span>
      </footer>
    </main>
  )
}

export default App