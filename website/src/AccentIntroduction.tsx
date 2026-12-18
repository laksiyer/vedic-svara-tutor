import { useState } from 'react'

type Accent = 'anudatta' | 'udatta' | 'svarita'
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

const devata: Syllable[] = [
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

function accentShortLabel(accent: Accent) {
  if (accent === 'udatta') return 'उ'
  if (accent === 'anudatta') return 'अ'
  return 'स्व'
}

export function AccentCards({descriptions,symbols}: {descriptions?: Record<Accent, string>,symbols?:Record<Accent,string>}) {
  return (
    <div className="accent-grid">
      {accentInformation.map((accent) => (
        <article
          className={`accent-card ${accent.accent}-card`}
          key={accent.name}
        >
          <span className={`pitch-symbol ${accent.accent}-symbol`}>
            {symbols?.[accent.accent] ?? accent.symbol}
          </span>
          <div>
            <h2 lang="sa">{accent.name}</h2>
            <p>{descriptions?.[accent.accent] ?? accent.description}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

interface WorkedExample {
  syllables: Syllable[]
  reading: string
  steps: [string, string, string, string]
  reminder: string
  condition: string
  principles: [string,string,string]
}

export function AccentWalkthrough({example}: {example?: WorkedExample}) {
  const derivationSyllables = example?.syllables ?? devata
  const [derivationStage, setDerivationStage] = useState<DerivationStage>(0)
  const nextStage = () => {
    setDerivationStage((currentStage) =>
      currentStage === 3 ? 0 : ((currentStage + 1) as DerivationStage),
    )
  }

  return (
    <div className="derivation-workspace">
      <div className="derivation-main">
        <div className="stage-header">
          <div>
            <p className="stage-count">Step {derivationStage + 1} of 4</p>
            <h3>{example ? ['Start with the unmarked word','Identify the udātta on णा','Supply the low accents in this word','Check the next accent before assigning svarita'][derivationStage] : stageInformation[derivationStage].title}</h3>
            <p>{example?.steps[derivationStage] ?? stageInformation[derivationStage].explanation}</p>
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
            {example&&<p>{example.condition} <a href="#rp-3-9">ऋक्प्रातिशाख्यम् ३.९</a></p>}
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
            <p className="traditional-result" lang="sa">{example?.reading ?? 'दे॒वता॑'}</p>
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
          {example?.reminder ?? 'Locate the udātta first. The remaining accents are then determined by their position around it.'}
        </blockquote>
        <div className="principle-list">
          <p><span>1</span>{example?.principles[0] ?? 'Find the udātta.'}</p>
          <p><span>2</span>{example?.principles[1] ?? 'Treat the other syllables as anudātta.'}</p>
          <p><span>3</span>{example?.principles[2] ?? 'Apply the udātta–svarita rule.'}</p>
        </div>
      </aside>
    </div>
  )
}
