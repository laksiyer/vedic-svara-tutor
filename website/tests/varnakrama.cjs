// Run from website with node tests/varnakrama.cjs. No browser dependencies.
const fs=require('node:fs')
const path=require('node:path')
const vm=require('node:vm')
const page=fs.readFileSync(path.join(__dirname,'../public/varnakrama.html'),'utf8')
const app=page.split('<script>')[1].split('</script>')[0]
const harness=String.raw`const signButtons=['॒','॑','᳚',''].map(sign=>({dataset:{sign}}))
const els={},buttons=['names','accent','plain','sounds','limb','profile','length'].map(view=>({dataset:{view},setAttribute(){}})),location={protocol:'https:',hostname:'test'}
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
check(Object.keys(rules).length===28,'source catalog')
check(Object.values(rules).every(r=>r[1]&&r[2]&&r[4]),'references')
console.log('Passed 18 readings, 19 contexts, 7 views, guided and pasted accents, 28 topics, 6 quiz states and sign editing.')
`
vm.runInNewContext(harness+'\n'+app+'\n'+checks,{console})
