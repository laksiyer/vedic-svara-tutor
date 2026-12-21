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
// A link describes segmental correspondence only. Never transfer pitch
// through a change of vowel. Keep both contributors for a coalescence.
// Forward-test the traditional prefix inventory against a fused iti entry.
// TP 1.15, plus parā (Prādi list, Aṣṭādhyāyī 1.4.58).
const prefixes=['आ','प्र','अव','उप','अभि','अधि','प्रति','परि','वि','नि','परा']
function withIti(base){
 if(base==='आ')return 'एति'
 if(base.endsWith('ि'))return base.slice(0,-1)+'ीति'
 return base.replace(/ा$/,'')+'ेति'
}
function align(p,d,tokens,atoms,lookahead,ref){
 const left=d.flatMap((entry,j)=>{
  const codes=(p[j].match(/[q#$]/g)||[]).join('')
  const verified=codes===entry.replace(/[^॒॑᳚]/g,'').replace(/[॒॑᳚]/g,m=>({'॒':'q','॑':'#','᳚':'$'})[m])
  const parts=entry.split('-')
  const form=parts[0].trim().split(/\s/)[0]
  const seq=atoms(form)
  const bare=form.replace(/[॒॑᳚]/g,'')
  const tail=parts.length===2?atoms(parts[1].trim()):[]
  // Only reverse an iti junction if the separated member confirms the tail.
  if(tail.length&&/[ेीि]त[ि्य]/.test(bare)){
   const last=tail.at(-1)
   for(let k=seq.length-2;k>0;k--){
    if(seq[k].s!=='त'||!['य','इ'].includes(seq[k+1]?.s))continue
    let n=k
    if(last.k==='v'){
     const fused=seq[k-1].s
     if(!((fused==='ए'&&'अआ'.includes(last.s))||(fused==='ई'&&'इई'.includes(last.s))))continue
     n=k-1
    }else if(seq[k-1]?.s==='इ'&&seq[k-2]?.s===last.s)n=k-1
    else continue
    const start=n-Math.min(2,tail.length)+1
    if(start<0||!tail.slice(-2,-1).every((x,i)=>seq[start+i].s===x.s))continue
    seq.splice(n,seq.length-n,{...last,restored:true})
    break
   }
  }
  const beforeIti=/\sइत/.test(entry.replace(/[॒॑᳚]/g,''))
  if(beforeIti&&seq.at(-1)?.s==='अ'&&tail.at(-1)?.s==='ए'&&(seq.at(-2)?.s===tail.at(-2)?.s||seq.at(-2)?.s==='ण'&&tail.at(-2)?.s==='न'))
   seq.splice(-1,1,{...tail.at(-1),restored:true})
  if(tail.length&&tail.at(-1)?.s==='औ'&&bare.endsWith('ाविति'))seq.splice(-5,5,{...tail.at(-1),restored:true})
  if(tail.at(-1)?.s==='ः'&&bare.includes('रित')&&seq.at(-1)?.s!=='ः'){
   const cut=seq.findIndex((x,n)=>x.s==='र'&&seq[n-1]?.s===tail.at(-2)?.s&&seq[n+1]?.s==='इ'&&seq[n+2]?.s==='त')
   if(cut>0)seq.splice(cut,seq.length-cut,tail.at(-1))
  }
  if(!tail.length&&form.endsWith('ति॑')){
   const base=prefixes.find(x=>withIti(x)===bare)
   if(base){
    const original=atoms(base)
    // Preserve explicit signs before the junction only.
    original.forEach((x,n)=>{if(n<original.length-1)x.mark=seq[n].mark})
    Object.assign(original.at(-1),{prefix:base,restored:true})
    seq.splice(0,seq.length,...original)
   }
  }
  // A separated suffix can restore a pre-iti visarga.
  if(tail.at(-1)?.s==='ः'&&seq.at(-1)?.k==='v'&&beforeIti)seq.push(tail.at(-1))
  return seq.map(t=>({...t,j,verified}))
 })
 const right=tokens.flatMap(atoms)
 const voiced='गघङजझञडढणदधनबभमयरलवहळ'
 function join(l,r){
  if(!r)return
  if(l.s==='अ'&&r.s==='ः'&&r.j===l.j)return ['ओ','visO']
  if(l.j===r.j||l.k!=='v'||r.k!=='v')return
  for(const pair of ['अआ','इई','उऊ'])if(pair.includes(l.s)&&pair.includes(r.s))return [pair[1],'equal']
  if('अआ'.includes(l.s))for(const [set,v,key] of [['इई','ए','gunI'],['उऊ','ओ','gunU'],['एऐ','ऐ','vrE'],['ओऔ','औ','vrO']])if(set.includes(r.s))return [v,key]
 }
 const costs=Array.from({length:left.length+1},()=>new Uint16Array(right.length+1))
 const back=costs.map(r=>new Uint8Array(r.length))
 const joins=left.map((l,i)=>join(l,left[i+1]))
 for(let i=0;i<=left.length;i++)for(let j=0;j<=right.length;j++){
  const x=left[i-1],y=right[j-1]
  if(!i||!j){costs[i][j]=4*(i+j);continue}
  let cost=costs[i-1][j-1]+(x.s===y.s?0:x.k===y.k?6:9),op=1
  if(costs[i-1][j]+4<cost){cost=costs[i-1][j]+4;op=2}
  if(costs[i][j-1]+4<cost){cost=costs[i][j-1]+4;op=3}
  const merge=joins[i-2]
  if(merge&&merge[0]===y.s&&costs[i-2][j-1]+1<cost){
   const next=left[i]||lookahead
   if(merge[1]!=='visO'||next&&(next.s==='अ'||voiced.includes(next.s))){
    cost=costs[i-2][j-1]+1;op=4
   }
  }
  costs[i][j]=cost;back[i][j]=op
 }
 let i=left.length,j=right.length
 while(i&&j){
  const l=left[i-1],r=right[j-1],op=back[i][j]
  if(op===2){i--;continue}
  if(op===3){j--;continue}
  if(op===4){
   const first=left[i-2],rule=joins[i-2][1]
   if(first.verified&&l.verified)r.link=[first.j,null,rule,l.j,false,first.s+l.s,(first.restored||l.restored)||false,first.prefix||l.prefix||null]
   i-=2;j--;continue
  }
  if(r.k==='v'&&l.verified&&l.s!==r.s&&left[i-2]?.s===right[j-2]?.s&&left[i]?.j!==l.j){
   if(l.s==='ए'&&r.s==='अ'&&left[i]?.k==='v')r.link=[l.j,null,'eLoss']
   if(l.s==='अ'&&r.s==='आ'&&left[i]?.k==='c'){
    const stem=d[l.j].replace(/[॒॑᳚]/g,'')
    const rule=['अच्छ','मृड','रक्ष'].includes(stem)?'3.8':stem==='अध'&&ref.startsWith('4.')?'3.9':null
    r.link=[l.j,null,'length',null,!rule,null,false,null,rule]
   }
  }
  if(r.k==='v'&&l.s===r.s&&l.verified){
   const anchor=left[i-2]?.s===right[j-2]?.s||left[i]?.s===right[j]?.s
   if(!anchor&&left[i-2]?.s==='श'&&right[j-2]?.s==='छ'&&right[j-3]?.s==='च'&&left[i-3]?.s==='त')r.link=[l.j,null,'palatal']
   if(!anchor&&left[i-2]?.s==='ः'&&['कख','गघ','चछ','जझ','टठ','डढ','तथ','दध','पफ','बभ'].includes(left[i]?.s+left[i+1]?.s)&&left[i+1]?.s===right[j]?.s&&right[j+1]?.k==='c')r.link=[l.j,null,'cluster']
   if(anchor)r.link=[l.j,l.restored?null:l.mark,l.prefix?'prefix':l.restored?'iti':'direct',null,false,null,false,l.prefix||null]
  }
  i--;j--
 }
 return right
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
  const tokens=source[ref].trim().replace(/[।॥]/g,' $& ').split(/\s+/).filter(Boolean)
  const next=sections[i+1]?.match(/^[\d.]+/)?.[0]
  const lookahead=next?.split('.').slice(0,-1).join('.')===ref.split('.').slice(0,-1).join('.')?atoms(parallel[i+1].trim().split(/\s/)[0])[0]:null
  const right=align(p,d,tokens,atoms,lookahead,ref)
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
