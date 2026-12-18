import {rigMarks,rigPadaMarks} from './rigMarks'
import {passage,witnessUrl} from './rigPractice'

// One ordinary dependent svarita in each window. Bars separate written
// vowel groups. A space after a bar belongs to the source. No general parser.
function windowOf(ref:string, groups:string, pada=false){
  const source=groups.replaceAll('|','')
  const parts=groups.split('|')
  const reading=pada?rigPadaMarks(source):rigMarks(source)
  const s=parts.findIndex(x=>x.includes('॑'))
  const u=s-1
  const roles=parts.map((x,i)=>i===parts.length-1&&i>s&&parts[i-1].includes('॒')?'U':i===u?'U':i===s?'S':x.includes('॒')?'A':'P')
  const plain=parts.map(x=>x.replace(/[॒॑]/g,'').trim())
  const url=ref.startsWith('1.1.')?'https://sa.wikisource.org/wiki/ऋग्वेदः_सूक्तं_१.१':witnessUrl(passage(ref))
  return {ref,source,reading,parts,roles,plain,u,s,pada,url}
}
const w=windowOf
export const windows=[
 w('2.23.1','ग॒|णा|नां॑| त्वा'),
 w('1.1.1','अ॒|ग्नि|मी॑|ळे'),
 w('1.1.1','पु॒|रो|हि॑|तं'),
 w('1.1.1','हो|ता॑|रं'),
 w('1.114.1','रु॒|द्रा|य॑'),
 w('1.5.1','प्र| गा॑|य|त'),
 w('1.1.2','नू|त॑|नैः',true),
 w('1.1.3','दि॒|वे|दि॑|वे'),
 w('1.1.3','वी॒|र|व॑|त्त|मं'),
 w('1.1.4','दे॒|वे|षु॑| ग|च्छ|ति'),
 w('1.1.5','क॒|वि|क्र॑|तुः'),
 w('1.1.7','ए|म॑|सि'),
 w('1.1.8','दी|दि॑|विम्'),
 w('1.1.8','व|र्ध॑|मा|नम्',true),
 w('1.1.9','स|च॑|स्वा| नः'),
 w('1.1.9','स्व॒|स्त|ये॑'),
 w('1.2.1','वा| या॑|हि'),
 w('1.4.1','गो॒|दु|हे॑'),
 w('1.1.8','अ॒|ध्व॒|रा|णा॑म्',true),
 w('1.1.6','क॒|रि॒|ष्य|सि॑',true),
 w('1.7.1','इ|न्द्र॑म्',true),
 w('1.114.7','म॒|हा|न्त॑म्',true),
 w('1.114.7','म॒|हा|न्त॑|मु॒|त'),
 w('1.114.7','मा| नो॑| म॒|हा'),
 w('1.114.1','त॒|व|से॑'),
 w('1.114.1','प॒|र्दि|ने॑'),
 w('1.114.8','त|न॑|ये॒| मा'),
 w('1.3.1','अ|श्वि॑|ना॒| य'),
 w('1.6.1','प|रि॑| त॒|स्थु'),
 w('1.1.7','दि॒|वे|दि॑|वे॒| दो'),
 w('1.1.8','व|र्ध॑|मा|नं॒| स्वे'),
 w('1.1.1','य॒|ज्ञ|स्य॑| दे॒|व'),
 w('1.1.5','हो|ता॑| क॒|वि'),
 w('1.1.3','अ॒|ग्नि|ना॑| र॒|यि'),
 w('1.1.7','उ|प॑| त्वा|ग्ने| दि॒|वे'),
 w('1.1.5','चि॒|त्र|श्र॑|व|स्त|मः'),
]
// Beyond the low boundary the next vowel is a fresh udātta.
export const units=[
 ['उदात्तनिर्णयः','Find the udātta','In each of these passages the upper stroke marks a dependent svarita. Read back one vowel group to find its udātta. Count a consonant cluster with its vowel.',4],
 ['स्वरनिर्माणम्','Build the marks','The udātta is given. Mark the low groups before it, give the next group a svarita and leave the continuing pracaya unmarked. Use one upper stroke as in the source. Lesson 6 adds the reading aid.',9],
 ['स्वरचिह्नपरिचयः','Read the signs','Read the highlighted group as printed. A line below marks a low syllable. One upper stroke shows svarita and two show the tutor’s length cue. An unmarked group needs context.',1],
 ['उदात्तान्वेषणम्','Recover the hidden accent','Two unmarked groups can sound alike. In these examples, the one that gives rise to the following svarita is udātta. An unmarked low group continuing after svarita is in pracaya.',11],
 ['प्रचयः','Trace the run','Start after the svarita. Count the unmarked groups in pracaya up to the next lower mark or the end of the excerpt. A new udātta beyond the lower mark starts a different pattern.',12],
 ['दीर्घस्वरितः','Choose the upper stroke','The highlighted group already bears svarita. In this teaching view use two strokes on a long vowel or for the closing म् in the two isolated examples. Watch what happens when म् joins उ. The original spelling appears after you answer.',2],
] as const
// Each lesson revisits the same readings for a different skill.
export const models=[
 ['रु॒द्राय॑','Look left from य॑. The unmarked द्रा gives rise to its svarita.'],
 ['ग॒णानां॑','Given णा, choose Below for ग and Single above for नां. This exercise reproduces the source.'],
 ['अ॒ग्निमी᳚ळे','अ॒ has a line below. मी᳚ has the teaching cue above. ग्नि and ळे are both unmarked.'],
 ['ग॒णानां᳚ त्वा','णा gives rise to the svarita on नां᳚. The unmarked त्वा that follows is in pracaya.'],
 ['प्र गा᳚यत','After गा᳚, count य and त. Both belong to the run. In तन॑ये॒ मा the lower mark on ये ends it immediately.'],
 ['म॒हान्त᳚म् । म॒हान्त॑मु॒त','The isolated word ends in a nasal closure. In the joined reading म् belongs with the following उ. The second reading therefore has one stroke here.'],
] as const
const sets=[
 [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],
 [4,3,17,2,6,0,11,1,8,13,7,5,19,14,10,16,9,15,18,12],
 [0,4,3,1,7,5,12,8,17,14,15,20,21,22,23,25,26,27,30,33],
 [0,1,2,3,5,6,7,8,9,10,11,12,13,14,16,22,26,29,30,34],
 [0,26,5,2,27,8,9,23,1,30,28,7,29,14,31,35,32,34,33,22],
 [0,4,1,2,23,20,22,21,6,8,17,24,12,16,10,15,14,11,3,5],
]
const signs=['Unmarked','Below','Single above','Double above']
export const bank=sets.map((set,l)=>set.map((index,i)=>{
 const x=windows[index]
 const {u,s,plain,roles,parts,reading}=x
 const count=roles.filter(r=>r==='P').length
 const target=l===2?[2,0,2,1,2,1,0,0,2,1,1,1,0,2,2,2,0,2,2,2][i]:
   l===3?([0,3,4,6,8,9,12,14,18,19].includes(i)?roles.lastIndexOf('P'):[15,17].includes(i)?parts.length-1:u):s
 const double=reading.includes('᳚')
 const codes=parts.map(t=>t.includes('॒')?1:t.includes('॑')?2:0)
 const mark=target===s&&double?3:codes[target]
 const pos=target===u?'udātta':roles[target]==='P'?'pracaya':'the next udātta'
 const answer=[[u],codes,[mark],[roles[target]==='P'?1:0],[count],[Number(double)]][l]
 const prompts=['Select the udātta.','Supply the source mark for each remaining group.','Which sign is on the highlighted group?','What is the highlighted unmarked group?','How many groups are in pracaya after this svarita?','Choose the reading aid for the highlighted svarita.']
 const options=[plain.map((t,j)=>(j+1)+' · '+t),signs.slice(0,3),signs,['Udātta','Pracaya'],['0','1','2','3'],['One stroke','Two strokes']][l]
 const flow=count?'The run is '+plain.slice(s+1,s+1+count).join(' · ')+'.':'There is no intervening run.'
 const stop=parts.findIndex((p,j)=>j>s&&p.includes('॒'))
 const why=[
  plain[u]+' immediately precedes the dependent svarita on '+plain[s]+'.',
  'Leave '+plain[u]+' unmarked and place a single stroke above '+plain[s]+'. '+flow,
  signs[mark]+'. '+(mark===0?'This group carries '+pos+'.':mark===1?'The lower line belongs to this vowel group.':'Follow the stroke above the vowel group.'),
  plain[target]+' is '+pos+'. '+(roles[target]==='P'?'It continues after '+plain[s]+'.':target===u?'It gives rise to the svarita on '+plain[s]+'.':'The lower mark before it ends the earlier pattern.'),
  flow+(stop>=0?' The lower mark on '+plain[stop]+' stops the count before '+plain[stop+1]+'.':' Count only what is printed here.'),
  index===20||index===21?'The short अ is followed by closing म् in this isolated pada. The extra duration falls on the nasal.':index===22?'Here म् joins उ. The short अ of न्त keeps one stroke.':double?'The vowel in '+plain[s]+' is long and bears svarita. The teaching view adds a second stroke.':'The vowel in '+plain[s]+' is short. Keep one upper stroke.',
 ][l]
 return {id:l+'-'+x.ref+'-'+x.source,l,x,target,options,answer,prompt:prompts[l],why}
}))
export type Drill=typeof bank[number][number]
