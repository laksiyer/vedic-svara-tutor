import { RigRuleCheck } from './RigRuleCheck'
import { rigReading } from './rigMarks'
import { passage, witnessUrl } from './rigPractice'
import { useEffect, useState } from 'react'
import { rigveda } from './rigveda'
import { readings } from './sutraReadings'
import { svaritaTypes } from './VarietiesLesson'
import './SutraIndex.css'

const agni = passage('1.1.1')

const topics: Record<string, string> = {
  'tp-1': 'स्वरस्वरूपम् · Pitch',
  'tp-10': 'स्वरसन्धिः · Fusion',
  'tp-12': 'अकारलोपः · Elision',
  'tp-14': 'स्वरितविधिः · Dependent svarita',
  'tp-17': 'प्रयत्नः · Effort',
  'tp-18': 'प्रणवः · Praṇava',
  'tp-19': 'विक्रमः · Vikrama',
  'tp-20': 'स्वरितभेदाः · Svarita types',
  'tp-21': 'प्रचयः · Pracaya',
  'tp-23': 'चतुर्यमम् · Four tones',
  'tp-24': 'संहिताः · Units of recitation',
  'rp-3': 'ऋग्वेदः · Ṛgvedic accents',
}

const parallels = [
  ['rp-3-2','tp-1-41','tp-1-46'],
  ['rp-3-3','tp-1-42','tp-1-45'],
  ['rp-3-6','tp-10-10','tp-10-12'],
  ['rp-3-7','tp-10-16','tp-10-17','tp-12-9'],
  ['rp-3-12','tp-21-11'],
  ['rp-3-18','tp-23-20'],
  ['rp-3-1','rp-3-2','rp-3-3'],
  ['rp-3-4','rp-3-5','rp-3-10','rp-3-19'],
  ['rp-3-6','rp-3-7','rp-3-8'],
  ['rp-3-9','rp-3-11','rp-3-15'],
  ['rp-3-11','rp-3-12','rp-3-13','rp-3-14'],
  ['rp-3-16','rp-3-17'],
  ['rp-3-18','rp-3-19'],
  ['rp-3-1','tp-1-38','tp-1-39','tp-1-40'],
  ['rp-3-4','tp-20-2','tp-20-7'],
  ['rp-3-9','tp-14-29','tp-14-30','tp-14-31','tp-20-3'],
  ['rp-3-10','tp-20-1','tp-20-4','tp-20-5','tp-20-6','tp-20-7','tp-20-8'],
  ['rp-3-11','tp-21-10','tp-21-11'],
  ['tp-10-15','tp-10-16','tp-20-1'],
  ['tp-10-17','tp-20-5'],
  ['tp-12-9','tp-20-4'],
  ['tp-17-6','tp-19-1','tp-20-9'],
]
const lessons: Record<string, [string,string]> = {
  'tp-1':['practice','01 · उदात्तः'],
  'tp-10':['accent-flow','05 · स्वरप्रवाहः'],
  'tp-12':['svarita-varieties','08 · अभिनिहतः'],
  'tp-14':['derive-practice','02 · स्वरितः'],
  'tp-17':['vikrama','10 · विक्रमः'],
  'tp-19':['vikrama','10 · विक्रमः'],
  'tp-20':['svarita-varieties','08 · स्वरितभेदाः'],
  'tp-21':['accent-flow','05 · स्वरप्रवाहः'],
}
const cautions: Record<string,string> = {
  'tp-20-8':'The linked text repeats 20.6. The numbering here follows TITUS 20.8.',
  'tp-23-11':'The reading त्रिषुं is retained for collation.',
  'tp-23-20':'The opening क्रमिवक्रमसंपन्नाम् needs collation with a printed edition.',
  'tp-24-6':'The digital reading गछेद् is retained here. Compare गच्छेद् in Whitney’s printed-text transcription.',
  'rp-3-7':'पूर्वरूपेषु follows the parallel text and commentary in place of पूर्वरुषेषु.',
  'rp-3-14':'The main transcription prints ४ here. The parallel text gives १४.',
  'rp-3-16':'द्व्युदात्तानाम् follows the parallel text in place of व्द्युदात्तानाम्.',
  'rp-3-18':'नातिनिर्हण्यात् follows the parallel text and commentary in place of नतिनिर्हण्यान्.',
  'rp-3-19':'यत्रोच्च follows the parallel text and commentary edition in place of यत्रोञ्च.',
  'rp-3-1':'The linked text reads विश्राम. A parallel transcription reads विश्रम्भ. Check the printed commentary.',
}
const entries = [
  ...readings.map(([id,text,note]) => ({id,text,note})),
  ...rigveda,
].map(({id, text, note}) => {
  const verse = rigveda.find(item => item.id === id)
  const [school, chapter, number] = id.split('-')
  const group = school + '-' + chapter
  const ref = chapter + '.' + number
  const label = school.toUpperCase() + ' ' + ref
  const example = school === 'tp' ? svaritaTypes.find(type => type.ref === ref) : undefined
  return {id, text, note, school, chapter, group, label, example, verse}
})
const paths = [
  ['tp-1-41','स्वरितस्य स्वरूपम्'],
  ['tp-20-3','प्रातिहतः'],
  ['rp-3-1','स्वरत्रयम्'],
  ['rp-3-4','जात्यः'],
  ['rp-3-9','अग्निमीळे'],
  ['rp-3-11','प्रचयः'],
  ['rp-3-19','प्रकम्पः'],
  ['rp-3-10','स्वरितभेदाः'],
  ['tp-24-6','वर्णक्रमः'],
]
function normalize(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[०-९]/g, digit => String(digit.charCodeAt(0)-2406)).replace(/\s/g,'')
}

type Entry = typeof entries[number]

function Comparison({selected, candidates, related}: {selected: Entry, candidates: Entry[], related: Set<string>}) {
  const [open, setOpen] = useState(false)
  const [otherId, setOtherId] = useState(candidates.find(row => related.has(row.id))?.id ?? '')
  const other = candidates.find(item => item.id === otherId)
  return <div className="veda-comparison">
    <button aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? 'Close comparison' : 'तुलना · Compare Vedas'}
    </button>
    {open && <>
      <label>Compare with
        <select value={otherId} onChange={event => setOtherId(event.target.value)}>
          <option value="">Select a passage</option>
          {candidates.map(row => <option key={row.id} value={row.id}>{related.has(row.id) ? '★ ' : ''}{row.label} · {row.text.split(' ').slice(0,3).join(' ')}</option>)}
        </select>
      </label>
      {other && <div className="parallel-texts">
        {[selected,other].map(row => <div key={row.id}>
          <b>{row.school === 'rp' ? 'Ṛgveda' : 'Taittirīya'} · {row.label}</b>
          <p lang="sa">{row.text}</p>
          {cautions[row.id] && <small>{cautions[row.id]}</small>}
          <details><summary>English</summary>{row.note}</details>
        </div>)}
      </div>}
      <details><summary>दीर्घस्वरितः · How the two courses mark length</summary>
        <p>Śākala · In the teaching view, a long vowel bearing svarita gets two strokes even before a single consonant, as in <span lang="sa">अ॒ग्निमी᳚ळे</span> (RV 1.1.1). The source writes <span lang="sa">{agni.samhita}</span>. In isolated <span lang="sa">इन्द्र᳚म्</span> (RV 1.7.1), the extra duration falls on final म्.</p>
        <p>Taittirīya · Lesson 6 follows the marked readings. Check the following consonant cluster, a pause or nasal closure. For example, <span lang="sa">व्राते᳚भ्यः</span> has a cluster after ते. Vowel length alone does not decide the sign.</p>
      </details>
      <small>★ Related topic. Check each tradition’s conditions independently.</small>
    </>}
  </div>
}

export default function SutraIndex({school}: {school: 'tp' | 'rp'}) {
  const scoped = entries.filter(row => row.school === school)
  const isRig = school === 'rp'
  const [current, setCurrent] = useState(() => scoped.find(row => row.id === location.hash.slice(1)) ?? scoped[0])
  const [topic, setTopic] = useState('')
  const [query, setQuery] = useState('')
  useEffect(() => {
    function followLink() {
      const row = entries.find(item => item.school === school && item.id === location.hash.slice(1))
      if (!row) return
      setCurrent(row)
      setQuery('')
      setTopic('')
      requestAnimationFrame(() => document.getElementById('sutra-reader')?.scrollIntoView())
    }
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [school])

  const search = normalize(query)
  const matches = scoped.filter(row => {
    if (topic && row.group !== topic) return false
    if (/^(tp|rp)?[0-9]+[.][0-9]+$/.test(search)) {
      return normalize(row.label) === search || row.label.slice(3) === search
    }
    return normalize([row.label, row.text, row.note, row.verse?.title, topics[row.group], row.example?.roman].join(' ')).includes(search)
  })
  const selected = matches.includes(current) ? current : matches[0]
  const position = matches.indexOf(selected)
  const related = new Set(parallels.filter(path => path.includes(selected?.id)).flat())
  const sameSchool = scoped.filter(row => row !== selected && related.has(row.id))
  const comparisons = entries.filter(row => row.school !== school)
    .sort((a,b) => Number(related.has(b.id)) - Number(related.has(a.id)))
  const lesson = lessons[selected?.group]
  const source = selected?.school === 'tp'
    ? 'https://vishvasa.github.io/sanskrit/shixA/granthAH/yajur-vedaH/kRShNaH/taittirIya-prAtishAkhyam/' + selected.chapter.padStart(2,'0') + '/'
    : 'https://sa.wikisource.org/wiki/ऋग्वेदप्रातिशाख्यम्'

  function choose(row: typeof current, reset = false) {
    if (reset) {
      setQuery('')
      setTopic('')
    }
    setCurrent(row)
    history.replaceState(null, '', '#' + row.id)
    if (reset) requestAnimationFrame(() => document.getElementById('sutra-reader')?.scrollIntoView())
  }

  return <section className="lesson-section sutras" id="sutras">
    {isRig && <><a className="rv-return" href="#rp-course">↑ स्वरशिक्षा · Lessons</a>
      <p>III.10 names five svaritas arising at a junction. The sevenfold list in स्वराङ्कुशशिक्षा ११–१२ includes jātya and distinguishes pauses. For kampa, look for the four types in III.19 and check the following accent.</p></>}
    <p className="section-kicker">{isRig ? 'Ṛgveda Prātiśākhya · Paṭala III · 19 verses' : 'Taittirīya · 70 selected passages'}</p>
    <h2 lang="sa">प्रातिशाख्यसूत्रानुक्रमणिका</h2>
    <div className="sutra-links">{paths.filter(([id]) => id.startsWith(school)).map(([id,title]) =>
      <button key={id} lang="sa" onClick={() => choose(scoped.find(row => row.id === id)!,true)}>{title}</button>)}</div>
    <div className="sutra-controls">
      {!isRig && <select aria-label="Chapter" value={topic} onChange={e => setTopic(e.target.value)}>
        <option value="">All selected chapters</option>
        {Object.entries(topics).filter(([key]) => key.startsWith(school)).map(([key,title]) =>
          <option key={key} value={key}>{key.replace('-',' ').toUpperCase()} · {title}</option>)}
      </select>}
      <input type="search" placeholder={isRig ? 'Search · ३.४, jātya, प्रचय' : 'Search · २०.३, vikrama, उदात्त'} aria-label="Search rules" value={query}
        onChange={e => setQuery(e.target.value)} />
      <button onClick={() => {setQuery(''); setTopic('')}}>Clear</button>
    </div>
    {!selected ? <p role="status">No matching rule. Clear the filters or try a shorter phrase.</p> :
    <div className="sutra-layout">
      <div className="sutra-list" aria-label="Matching rules">
        {matches.map(row => <button key={row.id} aria-current={selected === row}
          ref={element => {
            if (element && selected === row && element.parentElement) {
              const list = element.parentElement
              if (element.offsetTop < list.scrollTop || element.offsetTop + element.offsetHeight > list.scrollTop + list.clientHeight)
                list.scrollTop = element.offsetTop
            }
          }}
          onClick={() => choose(row)}>
          <small>{row.label}</small><span lang="sa">{row.verse?.title ?? row.text}</span>
        </button>)}
      </div>
      <article id="sutra-reader">
        <div className="sutra-nav">
          <button disabled={!position} onClick={() => choose(matches[position-1])}>← Prev</button>
          <span role="status">{position+1} / {matches.length}</span>
          <button disabled={position === matches.length-1} onClick={() => choose(matches[position+1])}>Next →</button>
        </div>
        <p id={selected.id} className="section-kicker">{selected.school === 'tp' ? 'Taittirīya' : 'Ṛgveda'} Prātiśākhya · {selected.label}</p>
        <h3 lang="sa">{selected.text} ॥{selected.label.slice(3).replace(/\d/g, n => '०१२३४५६७८९'[Number(n)])}॥</h3>
        {selected.verse && <p className="verse-question" lang="sa">{selected.verse.question}</p>}
        {cautions[selected.id] && <p className="sutra-note">पाठसमीक्षा · {cautions[selected.id]}</p>}
        {selected.example && <figure>
          <figcaption>{selected.example.name} · {selected.example.source}</figcaption>
          <div lang="sa">{selected.example.before} → {selected.example.after}</div>
        </figure>}
        {selected.id === 'rp-3-19' && <a href="#rp-sa-20">स्वराङ्कुशशिक्षा · २० ↑</a>}
        {selected.id === 'rp-3-10' && <a href="#rp-sa-11">स्वराङ्कुशशिक्षा · ११ ↑</a>}
        {selected.id === 'rp-3-9' && <figure>
          <figcaption><a href={witnessUrl(agni)}>ऋग्वेदः १.१.१</a> · पदपाठः → संहितापाठः</figcaption>
          <div lang="sa">{agni.pada} → {rigReading(agni,'samhita')}</div>
          <details><summary>दीर्घस्वरितः · Source notation</summary>
            <span lang="sa">{agni.samhita}</span> · The teaching view doubles the stroke over long ई.
          </details>
        </figure>}
        {selected.id === 'tp-24-6' && <figure>
          <figcaption>वर्णक्रमः · द्वित्वम्, आगमः</figcaption>
          <a href="https://www.academia.edu/32068630/An_Edition_of_the_Lakṣmīkāntaśikṣā_or_the_Varṇakramacatuśślokī" target="_blank" rel="noreferrer">
            वर्णक्रमचतुश्श्लोकी · लक्ष्मीकान्तशिक्षा ↗
          </a>
          <div className="sutra-links">
            <a href="#dvitva">14 · द्वित्वम्</a>
            <a href="#dvitva-nishedha">15 · द्वित्वनिषेधः</a>
          </div>
        </figure>}
        {selected.id === 'tp-1-41' && <figure>
          <figcaption>स्वरितः · TP 1.41–42</figcaption>
          <div className="sutra-pitch" lang="sa"><span>उदात्तः</span><span>अर्धमात्रा</span><span>शेषः</span></div>
          <small>Relative pitch only. Read 1.44–47 for other accounts.</small>
        </figure>}
        {selected.id === 'rp-3-10' && <figure>
          <figcaption>ऋक्प्रातिशाख्यम् ३.१० · सन्धिनिमित्ताः स्वरिताः</figcaption>
          <div lang="sa">वैवृत्तः · तैरोव्यञ्जनः · क्षैप्रः · अभिनिहतः · प्रश्लिष्टः</div>
          <a href="#rp-3-4">जात्यः · RP 3.4</a>
        </figure>}
        <details key={selected.id}><summary>English · Reading note</summary><p>{selected.note}</p></details>
        {selected.verse && <p><a href="https://vedavishtaram.in/lakshanam/rp.html" target="_blank" rel="noreferrer">
          उवटभाष्यम् ↗</a> · स्वरपटलम् · सूत्र {selected.verse.unit}</p>}
        {sameSchool.length > 0 && <><h4>सम्बद्धसूत्राणि</h4>
          <div className="sutra-links">{sameSchool.map(row =>
            <button key={row.id} onClick={() => choose(row,true)}>{row.label}</button>)}</div></>}
        {isRig && selected.verse && <RigRuleCheck key={selected.id} id={selected.id} />}
        <Comparison key={selected.id} selected={selected} candidates={comparisons} related={related} />
        <div className="sutra-links sutra-source">
          {isRig && <a href="#rp-practice">अभ्यासः ↑</a>}
          {lesson && <a href={'#'+lesson[0]}>Lesson {lesson[1]}</a>}
          <a href={source} target="_blank" rel="noreferrer">मूलपाठः ↗</a>
          {selected.school === 'rp' ? <a href="https://vedaweb.uni-koeln.de/rigveda/view/index/-1">VedaWeb ↗</a> :
            <a href={'https://titus.uni-frankfurt.de/texte/etcs/ind/aind/ved/yvs/tp/tp0'+selected.chapter.padStart(2,'0')+'.htm'}>TITUS ↗</a>}
          <a href={'#'+selected.id}>§ {selected.label}</a>
        </div>
      </article>
    </div>}
    <small> {isRig ? 'RP numbers follow the verses. The Uvaṭa edition numbers smaller units separately. English notes are editorial summaries.' : 'TP · Taittirīya Prātiśākhya · Selected passages on accent and recitation.'}</small>
  </section>
}
