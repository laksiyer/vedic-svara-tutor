// Run from website with node tests/varnakrama.cjs. No browser dependencies.
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const page=fs.readFileSync(path.join(__dirname,'../public/varnakrama.html'),'utf8')
const padaSource=fs.readFileSync(path.join(__dirname,"../src/data/rudram-padapatha-baraha.txt"),"utf8")
const app=page.split('<script>')[1].split('</script>')[0]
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
check(Object.keys(rules).length===30,'source catalog')
el('shiva').onclick()
check(view==='all'&&box.hidden,'all readings by default')
const spoken=el('recite').children.filter(x=>x.className==='vakya')
check(spoken.length===5,'five recitation blocks')
check(spoken[1].children[1].textContent==='शकार- उदात्त इकार, वकार- अल्पतरप्रयत्न तैरोव्यञ्जन स्वरित आकार, यकार- प्रचय अकाराः','spoken accent')
check(spoken[3].children[1].textContent.split('\n').length===3,'three timed lines')
const extended=spoken[4].children[1].textContent
check(extended.includes('धैवतस्वर हेतुभूत')&&extended.endsWith('द्विमात्रिक विरामः ।'),'extended reading')
for(const [tone,name] of [['उदात्तस्वर','इकार'],['तैरोव्यञ्जन स्वरित','आकार'],['प्रचयस्वर','अकार']]){
 const line=extended.split('\n').find(s=>s.endsWith('‘'+name+'’'))
 check(line&&line.includes(tone)&&line.indexOf(tone)<line.lastIndexOf('देवताक'),name+' accent before vowel attributes')
}
check(copyText.split('स्वरधर्माः').length===4&&copyText.includes('सूर्यदेवताकः'),'three pitch rows')
check(data.shiva&&data.sounds.length===6,'six sounds')
check(data.vowelsOnly.map(v=>v.accent).join('/')==='उदात्तः/स्वरितः/प्रचयः','accent chain')
check(shivaRows('names').map(r=>r.line).join(' ')==='शकार- इकार, वकार- आकार, यकार- अकाराः','recitation')
check(shivaRows('accent')[1].line==='वकार- अल्पतरप्रयत्न तैरोव्यञ्जन स्वरित आकार,','svarita')
check(shivaRows('length').map(r=>r.line).join(' ').match(/अणुमात्रिक विराम/g).length===2,'internal pauses')
check(shivaRows('limb').every(r=>r.line.includes('पराङ्गभूत')&&r.c.limb===r.v),'affiliation')
check(shivaRows('limb')[2].line.endsWith('द्विमात्रिक विरामः'),'final pause')
for(const b of buttons){
 b.onclick()
 if(b.dataset.view==='profile')check(copyText.includes('वायुदेवताकः')&&copyText.includes('जिह्वामध्यकरणम्'),'profile')
 if(b.dataset.view==='accent')check(proof.textContent.includes('20.7'),'tairovyanjana')
}
for(const s of ['शिवाय','शिवा॑य च','शि॒वाय','शिवा᳚य']){
 input.value=s;run();check(!copyText.includes('देवताकः'),'no profile leakage');check(!data.shiva&&data.vowelsOnly.at(-1).accent==='अनिर्णीतः','scope '+s)
}
input.value='शिवा॑य ।';run();check(data.shiva,'single danda')
check(Object.values(rules).every(r=>r[1]&&r[2]&&r[4]),'references')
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
check(padaSource.includes(rudPada+' | 17 (50)'),'Baraha source')
el('rudram').onclick()
check(view==='all'&&data.rudram&&!data.shiva,'Rudram entry')
const rows16=rudRows()
check(rows16.length===12&&rows16.filter(x=>x.end).length===1,'12 groups')
check(rows16.every(r=>r.c.limb===r.v&&(!r.end||r.end.limb===r.v)),'25 affiliations')
check(rows16.map(r=>r.v.accent).join(' ')==='उदात्तः स्वरितः अनुदात्तः उदात्तः स्वरितः प्रचयः अनुदात्तः उदात्तः स्वरितः प्रचयः प्रचयः अनुदात्तः','continuous chain')
check(el('recite').children.filter(x=>x.className==='vakya').length===5,'all five Rudram readings')
check(rudLine('names',rows16).includes('रेफ- आकार')&&rudLine('names',rows16).endsWith('चकार- अकाराः'),'name exceptions')
check(rudLine('limb',rows16).includes('पूर्वाङ्गभूत विसर्जनीय')&&!rudLine('length',rows16).includes('द्विमात्रिक विराम'),'visarga and no fabricated stop')
for(const b of buttons){
 b.onclick()
 if(modeName[view])check(copyText.includes(rudLine(view,rows16))&&box.hidden,'individual '+view)
}
for(const raw of [rudText.replace('म॑ः','मः॑'),rudWords.join(' ')+' ।']){
 input.value=raw;run();check(data.rudram&&input.value===raw,'matched paste')
}
for(const raw of ['नमः शिवा॑य च शिवतराय च',rudText+' नमः','नमः शिवाय']){
 input.value=raw;run();check(!data.rudram&&!copyText.includes('तैरोव्यञ्जन'),'scope '+raw)
}
console.log('Passed TS 4.5.8.1 and 18 readings, 19 contexts, 8 views, guided and pasted accents, 30 topics, 6 quiz states, sign editing and the isolated Shivaaya example.')
`
vm.runInNewContext(harness+'\n'+app+'\n'+checks,{console,padaSource})
