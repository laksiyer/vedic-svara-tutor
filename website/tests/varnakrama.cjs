// Run from website with node tests/varnakrama.cjs. No browser dependencies.
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const page=fs.readFileSync(path.join(__dirname,'../public/varnakrama.html'),'utf8')
const padaSource=fs.readFileSync(path.join(__dirname,"../src/data/rudram-padapatha-baraha.txt"),"utf8")
const app=fs.readFileSync(path.join(__dirname,'../public/rudram-index.js'),'utf8')+'\n'+page.split('<script>')[1].split('</script>')[0]
const harness=String.raw`const signButtons=['॒','॑','᳚',''].map(sign=>({dataset:{sign}}))
const els={},buttons=['names','accent','plain','sounds','limb','profile','length','all'].map(view=>({dataset:{view},setAttribute(){}})),location={protocol:'https:',hostname:'test'}
function element(tag){return {tag,children:[],classList:{add(){},remove(){}},textContent:'',append(...xs){this.children.push(...xs);this.textContent+=xs.map(x=>typeof x==='string'?x:x.textContent).join('')},replaceChildren(...xs){this.textContent='';this.children=[];this.append(...xs)},setAttribute(){},scrollIntoView(){},focus(){}}}
const document={createElement:element,querySelectorAll:s=>s==='[data-view]'?buttons:signButtons,getElementById:id=>els[id]??=element()}
`
const checks=String.raw`const tests=[
['इ॒षे त्वो॒र्जे त्वा॑ ।','इ॒ष्ए त्व्ओ॒र्ज्ज्ए त्व्आ॑ ।'],['अर्थ','अर्त्थ्अ'],['ऊर्जे','ऊर्ज्ज्ए'],['अर्क','अर्क्क्अ'],['तत्त्व','त्अत्त्व्अ'],['अग्नि','अग्न्इ'],['रुद्र','र्उद्द्र्अ'],['सत्य','स्अत्य्अ'],['ऋषि','ऋष्इ'],['ॠ','ॠ'],['कृ॒','क्ऋ॒'],['नमः॑','न्अम्अ॑ः'],['शं॒','श्अ॒ं'],['त्वा᳚','त्व्आ᳚'],['अ॒ग्निम्','अ॒ग्न्इम्'],['न॒मो॑','न्अ॒म्ओ॑'],['पुत्र','प्उत्त्र्अ'],['क्‍ष','क्ष्अ']]
for(const [a,b] of tests){const result=analyse(a).sounds.map(literal).join(''); if(result!==b)throw Error(a)}
function check(v,m){if(!v)throw Error(m)}
const cases={yama:'अग्नि',hnasal:'ब्रह्म',vis:'नमः क',bhakti:'वर्ष',nasal:'संस्कृत',spiral:'अस्ति',change:'अक्ष',afterR:'ऊर्जे',aspirate:'अर्थ',pause:'अर्क',same:'तत्त्व',glide:'सत्य',dental:'षट्त्रि',join:'तत् स',double:'रुद्र',finalN:'अन् अ',lv:'कल्प',hv:'अह्र',cluster:'विप्त'}
for(const [key,s] of Object.entries(cases)){
 input.value=s;run();check(data.notes.some(n=>n.rule===key),key)
 for(const b of buttons){b.onclick(); for(const x of box.children)if(x.onclick)x.onclick()}
 for(const x of el('notes').children)x.children[0].onclick()
}
for(const item of el('catalog').children)item.onclick()
el('example').onclick()
check(data.vowelsOnly.map(t=>t.accent).join(' ')==='अनुदात्तः उदात्तः अनुदात्तः उदात्तः स्वरितः','accent')
check(proof.textContent.includes('14.31'),'proof')
el('prajapati').onclick()
check(box.textContent==='पकारः · रेफः · अकारः · जकारः · आकारः · पकारः · अकारः · तकारः · इकारः · विसर्जनीयः','names')
check(data.vowelsOnly.map(t=>t.accent).join(' ')==='अनुदात्तः उदात्तः स्वरितः प्रचयः','guided')
check(analyse('प्रजापतिः').vowelsOnly.every(t=>t.accent==='अनिर्णीतः'),'unmarked')
check(data.sounds.every(t=>t.detail&&t.duration&&(t.limb||t.k==='v')),'10 profiles')
for(const b of buttons){b.onclick();for(const x of box.children)if(x.onclick)x.onclick()}
for(const k of ['artha','agni','clear'])el(k).onclick()
check(el('display').hidden,'clear')
for(let i=0;i<3;i++){
 ask(i);const c=el('lesson').children
 for(let k=0;k<2;k++){c[3+k].onclick();check(c[5].children[0].textContent.includes(k===practice[i][4]?'Correct':'Try again'),'quiz')}
}

input.setRangeText=(sign,i,j)=>{input.value=input.value.slice(0,i)+sign+input.value.slice(j);input.selectionEnd=i+sign.length}
input.value='इ';input.selectionEnd=1
for(const s of signButtons){s.onclick();check(input.value==='इ'+s.dataset.sign,'accent input')}
check(Object.keys(rules).length===41,'source catalog')
el('shiva').onclick()
check(view==='all'&&box.hidden,'all readings by default')
const spoken=el('recite').children.filter(x=>x.className==='vakya')
check(spoken.length===5,'five recitation blocks')
check(spoken[1].children[1].textContent==='शकार- अनुदात्त इकार, वकार- उदात्त आकार, यकार- अल्पतरप्रयत्न तैरोव्यञ्जन स्वरित अकाराः','spoken accent')
check(spoken[3].children[1].textContent.split('\n').length===3,'three timed lines')
check(data.vowelsOnly.map(v=>v.accent).join('/')==='अनुदात्तः/उदात्तः/स्वरितः','TS 4.5.8.1')
for(const example of ['example','prajapati','artha','agni']){
 el(example).onclick()
 for(const mode of ['names','accent','length','limb','profile','all']){
  buttons.find(b=>b.dataset.view===mode).onclick()
  const readings=el('recite').children.filter(x=>x.className==='vakya')
  check(readings.length===(mode==='all'?5:1)&&readings.every(x=>x.children[1].textContent.trim()),example+' '+mode)
  if(mode==='profile'){
   const cards=el('recite').children.at(-1).children.flatMap(c=>c.children)
   check(cards.length===data.sounds.filter(x=>!['space','pause'].includes(x.k)).length,'profile cards')
   for(const c of cards)c.onclick()
   if(example==='example')check(copyText.includes('इकार')&&copyText.includes('[जकार]')&&copyText.includes('आकार'),'opening spoken profile')
  }
 }
}
check(rudramIndex.length===27&&new Set(rudramIndex.map(s=>s.ref.split('.')[2])).size===11,'all anuvakas')
for(const section of rudramIndex){
 check(section.p.every(p=>padaSource.includes(p)),'pada '+section.ref)
 for(const w of section.words)if(Array.isArray(w))for(const [mark,j] of w[2])check(j==null||section.d[j]&&section.p[j],'links')
}
el('rudram').onclick()
check(data.match.hit?.refs[0]==='4.5.8.1','match')
check(data.vowelsOnly.map(v=>v.accent).join(' ')==='उदात्तः स्वरितः अनुदात्तः उदात्तः स्वरितः प्रचयः अनुदात्तः उदात्तः स्वरितः प्रचयः प्रचयः अनुदात्तः','accent chain')
check(copyText.includes('पूर्वाङ्गभूत विसर्जनीय')&&copyText.includes('रेफ- आकार'),'special names')
for(const [sample,ref] of [['नमस्ते रुद्र मन्यव','4.5.1.1'],['नमो भवाय च रुद्राय च','4.5.5.1'],['नमः सोमाय च रुद्राय च','4.5.8.1'],['सहस्राणि सहस्रशो','4.5.11.1']]){
 input.value=sample;run()
 check(data.match.hit?.refs[0]===ref&&input.value===sample,'held out '+sample)
 check(el('recite').children.filter(c=>c.className==='vakya').length===5,'five forms')
}
check(!analyse('नमः शिवा॑य च शिवतराय च').match.hit,'conflicting marks')
const repeated=analyse('रुद्राय च').match
check(!repeated.hit&&repeated.hits.length>1,'ambiguous')
for(const h of repeated.hits)check(analyse('रुद्राय च','',h.key).match.hit.key===h.key,'choose occurrence')
check(!analyse('नमः').match.hit,'ambiguous')
el('rudram').onclick()
const trainer=el('trainer')
trainer.children.find(x=>x.textContent==='नकारः').onclick()
check(trainer.children.at(-1).textContent.includes('सम्यक्'),'lesson answer')
trainer.children.at(-1).children[0].onclick()
check(trainer.children[0].textContent.startsWith('2 /'),'next practice sound')
const allLinks=rudramIndex.flatMap(s=>s.words.flatMap(w=>Array.isArray(w)?w[2]:[]))
check(allLinks.length===2903&&allLinks.every(x=>x[1]!=null&&bridges[x[3]]),'all vowel records accounted for')
check(allLinks.filter(x=>x[3]==='visO').length===205,'visarga correspondence')
check(allLinks.every(x=>!['equal','gunI','gunU','vrE','vrO'].includes(x[3])||x[4]>x[1]&&x[2]===null),'both contributors and no inherited accent')
check(el('shelf').children.flatMap(row=>row.children.filter(x=>x.tag==='a')).length===44,'all source links')
check(analyse('नमो भवाय च रुद्राय च').vowelsOnly[1].link.kind==='visO','visarga evidence')
check(allLinks.every(x=>!x[5]),'no pending alignment reviews')
const reviewed=auditSamples.map(x=>reviewReading(x)?.t)
check(reviewed.length===32&&reviewed.every(t=>t?.link&&t.accent!=='अनिर्णीतः'),'32 H18 examples')
check(reviewed.filter(t=>t.link.prefix).length===19&&reviewed.filter(t=>t.link.lengthRule).length===5,'iti and length')
check(reviewed.filter(t=>t.link.prefix==='परा').every(t=>!t.link.lengthRule)&&reviewed.some(t=>t.link.prefix==='परा'),'original long prefix')
check(reviewed.filter(t=>t.nasalRise&&t.accent==='उदात्तवत्').length===5,'nasal pitch')
check(reviewed.filter(t=>['mergedHigh','preservedHigh'].includes(t.rule)&&t.accent==='उदात्तः').length===3,'high pitch')
for(const s of auditSamples.filter((s,i)=>reviewed[i].nasalRise)){
 const sound=analyse(s[3],'',reviewReading(s).hit.key).sounds.find(t=>t.s==='ꣳ'&&t.mark==='॑')
 check(sound?.accent==='स्वरितः'&&sound.limb?.accent==='उदात्तवत्','nasal and preceding part')
}
if(witness)for(const block of rudramIndex){
 const raw=witness[block.ref]
 input.value=raw;view='all';run()
 check(el('recite').children.filter(c=>c.className==='vakya').length===5,'five forms for '+block.ref)
 check(data.vowelsOnly.every(t=>t.link?.p!=null&&bridgeCard(t).tag==='details'),'source cards '+block.ref)
 check(data.vowelsOnly.every(t=>t.accent!=='अनिर्णीतः'),'pitch coverage '+block.ref)
 for(const [i,s] of auditSamples.entries())if(s[0]===block.ref){
  const full=data.vowelsOnly[s[1]-1]
  check(full.link.p===reviewed[i].link.p&&full.accent===reviewed[i].accent,'excerpt agreement '+block.ref+' '+s[1])
 }
 const result=analyse(raw.replace(/[॒॑᳚]/g,''))
 check(result.match.hit?.refs[0]===block.ref&&analyse(raw).match.hit?.refs[0]===block.ref,'both inputs '+block.ref)
 check(result.reading===raw.replace(/ः([॒॑᳚])/g,'$1ः'),'accent offsets '+block.ref)
}
check(!analyse('अप्रमाणितम्').match.hit,'unknown')
const expandedReading=s=>analyse(s,'','',true)
check(expandedReading('अस्ति').sounds.map(literal).join('')==='अस्त्त्इ','insert after spirant')
check(expandedReading('अक्ष').sounds.map(literal).join('')==='अख्ष्अ','substitute without extra stop')
check(expandedReading('कल्प').sounds.map(literal).join('')==='क्अल्प्प्अ','after l')
check(expandedReading('तत्त्व').sounds.filter(t=>t.added).length===0,'no repeated doubling')
check(analyse('अर्थ').sounds.find(t=>t.added)?.duration==='अणु','medial time')
check(analyse('फल् ।').sounds.find(t=>t.s==='ल').duration==='¾','final l')
check(analyse('नमः शिवाय च शिवतराय च').sounds.find(t=>t.s==='ः').rest==='breath','retained visarga')
check(!analyse('शिवाय च').final&& !analyse('अ आ ॥').final,'no automatic pada pause')
check(analyse('अ आ','','',false,'vakya').final==='vakya','explicit ending')
check(analyse('रुद्र रीरिषः ॥').final==='verse','unmarked beginning preserved')
check(pauseSamples.length===9,'review list')
for(const [ref,s] of pauseSamples){
 const d=analyse(s)
 check(d.match.hit?.refs[0]===ref&&d.sounds.some(t=>t.divider&&t.rest==='check'),'unclassified internal boundary '+ref)
}
el('review-breaks').children[0].onclick()
const picker=el('breaks').children[0].children[2].children.at(-1)
picker.value='verse';picker.onchange()
check(data.sounds.find(t=>t.divider).rest==='verse','choice applied')
el('expanded').checked=true;el('expanded').onchange()
check(data.sounds.find(t=>t.divider).rest==='verse'&&data.expanded,'choice persists across readings')
el('expanded').checked=false
if(witness){
 const sums={verse:0,anu:0,check:0}
 for(const b of rudramIndex){
  const d=expandedReading(witness[b.ref])
  check(d.sounds.filter(isUnit).every(t=>t.duration&&t.duration!=='समीक्षा'&&rules[t.timeRule]),'duration references '+b.ref)
  for(const t of d.sounds)if(t.rest in sums)sums[t.rest]++
  check(d.notes.every(n=>!n.rule?n.review:rules[n.rule]),'evidence '+b.ref)
 }
 check(sums.verse===56&&sums.anu===11&&sums.check===9,'all 76 dividers')
}
const chart=el('stopChart').children[0]
check(chart.children.length===6,'five stop rows with headings')
for(const [i,group] of rows.entries())for(const [j,s] of Array.from(group).entries()){
 const key=chart.children[i+1].children[j+1].children[0]
 key.onclick()
 check(el('soundTip').children[0].textContent.includes(s+'्')&&el('soundTip').children[3].textContent.includes('2.'+(35+i)),'chart '+s)
}
el('learnShiva').onclick()
check(data.match.hit?.refs[0]==='4.5.8.1'&&!data.final&&view==='all'&&data.vowelsOnly.map(t=>t.duration).join('/')==='१ मात्रा/२ मात्रे/१ मात्रा','intro vowel lengths')
check(studyLine('names',true)==='शकार- इकार, वकार- आकार, यकार- अकाराः','intro name sequence')
el('learnUrje').onclick()
check(view==='sounds'&&data.sounds.map(literal).join('')==='ऊर्ज्ज्ए'&&proof.textContent.includes('14.4'),'intro doubling card')
for(const id of ['tryR','tryNeither','tryK']){el(id).onclick();check(el('firstAnswer').textContent.startsWith('Correct')===(id==='tryK'),'intro quiz '+id)}
check(proof.textContent.includes('जिह्वामध्यम्'),'chart linked to extra stop')
check(!analyse('शिवा॑य').match.hit,'reject old accent')
for(const sample of ['नम॒श्शष्प्या॑य च॒','नमश्शष्प्याय च','नम॒श्शष्प्या॑य च','नम॒ः शष्प्या॑य च॒']){
 input.value=sample;view='all';run()
 check(data.match.hit?.refs[0]==='4.5.8.2'&&input.value===sample,'source and typed variant')
 check(data.vowelsOnly.map(v=>v.accent).join('/')==='उदात्तः/अनुदात्तः/उदात्तः/स्वरितः/प्रचयः/अनुदात्तः','variant pitch')
 check(data.notes.some(n=>n.rule==='spiral'&&n.review),'oral question retained')
 check(Object.keys(modeName).every(k=>!studyLine(k,true).includes('?')),'five clean readings')
 if(sample.includes('श्श'))check(data.reading==='नम॒श्शष्प्या॑य च॒','preserve joined spelling')
}
check(!analyse('नम॑श्शष्प्या॑य च॒').match.hit,'reject conflicting joined accent')
console.log('H20b passed · 27 sections, five readings, pitch, held-out examples, isolation, source links, lessons and sound changes.')
`
vm.runInNewContext(harness+'\n'+app+'\n'+checks,{console,padaSource,witness:process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):null})
