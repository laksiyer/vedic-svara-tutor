import type {RigExample} from './rigPractice'

// One-based positions among upper signs in each reviewed excerpt.
// Teaching cues only, never derive them from an arbitrary matching syllable.
type Patha='pada'|'samhita'
const cues:Record<string,Partial<Record<Patha,number[]>>>={
 '2.23.1':{pada:[1],samhita:[1]},
 '1.1.1':{samhita:[1]},
 '1.114.1':{pada:[2,3],samhita:[2,3]},
 '1.114.7':{pada:[1],samhita:[1]},
 '1.2.1':{samhita:[1]},
 '1.4.1':{pada:[1],samhita:[1]},
 '1.5.1':{samhita:[1]},
 '1.7.1':{pada:[1],samhita:[1]},
}
export function rigReading(item:RigExample,mode:Patha){
 const positions=cues[item.ref]?.[mode]
 if(!positions)return item[mode]
 let i=0
 return item[mode].replace(/॑/g,()=>positions.includes(++i)?'᳚':'॑')
}
