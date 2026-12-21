import {useState} from 'react'

// Brief reading checks on RP III. Where there are competing accounts,
// ask about the wording or attribution, never mandate one recitation.
type Check=[string,string,string,string,number,number?]
const checks:Check[]=[
 ['What carries the three accents?','A whole hymn','A syllable','The three accents are अक्षराश्रयाः.',1,1],
 ['What combines in a single syllable to form svarita?','Udātta and anudātta','Two udāttas','The verse also gives alternative measures for the first portion.',0,1],
 ['What can change how the remainder of a svarita is heard?','The following accent','The meter alone','Check for udātta or svarita immediately after it.',0],
 ['Which class does the stanza distinguish from svarita preceded by udātta within a pada?','Pracaya','Jātya','Identify the environment within the pada before classifying it.',1,7],
 ['Does the passage allow more than one following low syllable?','Yes','No','The qualification applies even when several follow. Compare 3.11–12.',0,5],
 ['What happens to the vowels in ekībhāva?','They remain in hiatus','They coalesce','Check the input accents and the special cases in 3.7–8.',1,7],
 ['Whose account specifically mentions the merger of two i vowels?','Śākalya','Māṇḍūkeya','Read this alongside the conditions in 3.6 and the contrasting account in 3.8.',0,7],
 ['Whose broader treatment of fusion is reported here?','Śākalya','Māṇḍūkeya','This is an attributed alternative. Keep it distinct from the preceding view.',1],
 ['What can prevent an ordinary dependent svarita?','A following udātta or svarita','Any intervening consonant','A consonant or hiatus can intervene. Inspect the accent after the candidate syllable.',0,10],
 ['How many sandhi names does this stanza enumerate?','Seven','Five','It names five. The seven examples grouped in Svarāṅkuśaśikṣā 11–12 have a different scope.',1,8],
 ['Which syllables can enter pracaya?','Low syllables following svarita','All long vowels','One, two or several can follow. Check 3.12 for the limit.',0,5],
 ['What ends the run before a new udātta or svarita?','The end of every word','A low syllable immediately before it','The stanza also records differing views about how far back the lowering extends.',1,5],
 ['What is the subject of the reported practice?','Pracaya and its regulation','The vowel length of kampa','Keep the different teachers’ accounts distinct.',0,5],
 ['Which setting does this verse single out?','Ordinary sentence ending','Parigraha','Vyāḷi’s account is specific to this setting. It is not a general rule for every pada.',1],
 ['Which earlier setting does the avagraha rule recall?','Joining without vowel fusion','Vowel fusion alone','Compare the non-fusing joins of 3.9 and the sequence in 3.11.',0,8],
 ['What makes the words here special?','Two udāttas','Two visargas','The second member needs separate attention. The passage also mentions tanū and śacī.',0],
 ['What do the accounts differ about in these three-mātrā cases?','The number of padas','How the last mātrā sounds','Keep this discussion separate from the digit ३ in the kampa exercise.',1],
 ['What does this passage caution against?','Unintended shaking or excessive force','Every prescribed kampa','Read the instruction on clarity with the specific rule that follows.',0,9],
 ['Which sequence calls for prakampa here?','Any long vowel followed by a consonant','One of the four named svaritas followed by udātta or svarita','Check both the kind of svarita and the following accent. A double stroke alone does not establish kampa.',1,9],
]
export function RigRuleCheck({id}:{id:string}){
 const [answer,pick]=useState<number>()
 const row=checks[Number(id.split('-')[2])-1]
 if(!row)return null
 const [question,a,b,why,correct,lesson]=row
 return <details className="rv-course rp-check">
  <summary>स्वरपरीक्षा · Check this rule</summary>
  <p>{question}</p>
  <div className="rv-actions">{[a,b].map((label,i)=>
    <button key={label} aria-pressed={answer===i} onClick={()=>pick(i)}>{label}</button>)}</div>
  <div aria-live="polite">{answer!==undefined&&<p><strong>{answer===correct?'Correct.':'Read the verse again.'}</strong> {why}</p>}</div>
  {lesson&&<a href={'#rp-lesson-'+lesson}>↑ Related lesson {lesson}</a>}
 </details>
}
