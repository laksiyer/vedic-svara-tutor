// node tools/rudram-index.cjs <witness.json> from website.
// Input is an object keyed by TS reference, one accented saṃhitā string per section.
// Store only match keys, accent offsets and links to existing pada records.
const fs=require('node:fs')
const page=fs.readFileSync('public/varnakrama.html','utf8')
const source=JSON.parse(fs.readFileSync(process.argv[2],'utf8'))
const bar=fs.readFileSync('src/data/rudram-padapatha-baraha.txt','utf8')
const dev=fs.readFileSync('../rudram.txt','utf8')
const split=new Function(page.slice(page.indexOf('const vowels='),page.indexOf('function soundName'))+';return splitSounds')()
function keyOf(word){
 let a=2166136261,b=5381
 for(const c of word){a=Math.imul(a^c.charCodeAt(0),16777619);b=Math.imul(b,33)^c.charCodeAt(0)}
 return (a>>>0).toString(36)+'.'+(b>>>0).toString(36)
}
function compile(source,bar,dev,split){
 const sections=bar.split(/^TS\s+/m).slice(1)
 const parallel=dev.split(/ट्श् [^\n]*\n/).slice(1)
 if(sections.length!==27||parallel.length!==sections.length)throw Error('Section count')
 return sections.map((section,i)=>{
  const ref=section.match(/^[\d.]+/)[0]
  const p=section.slice(section.indexOf('\n')).split(/\|\s*\d+\s*\(/)[0].split(/\|+/).map(x=>x.trim()).filter(Boolean)
  const d=parallel[i].split(/[।॥]\s*[०-९]+\s*\(/)[0].split(/[।॥]+/).map(x=>x.trim()).filter(Boolean)
  if(!source[ref]||p.length!==d.length)throw Error(ref)
  const atoms=x=>split(x).filter(t=>['c','v','extra'].includes(t.k))
  const left=d.flatMap((word,j)=>{
   const codes=p[j].match(/[q#$]/g)||[]
   if(codes.join('')!==word.replace(/[^॒॑᳚]/g,'').replace(/[॒॑᳚]/g,m=>({'॒':'q','॑':'#','᳚':'$'})[m]))return []
   const form=word.split(/\s|-/)[0]
   return atoms(form).map(t=>({...t,j}))
  })
  const tokens=source[ref].trim().replace(/[।॥]/g,' $& ').split(/\s+/).filter(Boolean)
  const right=tokens.flatMap(atoms)
  // Global minimum edits. A changed vowel does not inherit a pada accent.
  const costs=Array.from({length:left.length+1},()=>new Uint16Array(right.length+1))
  for(let i=0;i<=left.length;i++)for(let j=0;j<=right.length;j++){
   costs[i][j]=!i?j:!j?i:Math.min(costs[i-1][j]+1,costs[i][j-1]+1,costs[i-1][j-1]+(left[i-1].s===right[j-1].s?0:2))
  }
  let a=left.length,b=right.length
  while(a&&b){
   const l=left[a-1],r=right[b-1]
   if(l.s===r.s){
    if(r.k==='v'&&((left[a-2]?.s===right[b-2]?.s)||(left[a]?.s===right[b]?.s)))r.link=[l.j,l.mark]
    a--;b--
   }else if(costs[a][b]===costs[a-1][b]+1)a--
   else b--
  }
  let n=0
  const tone=right.filter(t=>t.k==='v')
  const words=tokens.map(w=>{
   if(/^[।॥]$/.test(w))return w
   const plain=w.replace(/[॒॑᳚]/g,'')
   const offsets=[]
   let pos=0
   for(const c of w){
    if(/[॒॑᳚]/.test(c))offsets.push([pos,c])
    else pos++
   }
   return [plain.length,keyOf(plain),atoms(w).filter(t=>t.k==='v').map(t=>[t.mark,...(tone[n++].link||[])]),offsets]
  })
  return {ref,p,d,words}
 })
}
const index=compile(source,bar,dev,split)
fs.writeFileSync('public/rudram-index.js','// Generated from TS 4.5. See tools/rudram-index.cjs.\nconst rudramIndex='+JSON.stringify(index)+'\n')
