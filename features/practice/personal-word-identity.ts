import {personalWordTarget} from "./personal-word-target.ts";
import {enrollPersonalWord,ratePersonalWord,type PersonalWord,type PersonalWordSeed} from "./personal-word-deck.ts";
import {boundWordCardMeaning,wordCardMeaningMarker} from "../content/reviewed-word-card-meanings.ts";
import type {ReviewGrade,ReviewProgress} from "../cards/scheduler.ts";

/** Compatibility view only: stored IDs, schedules and JSON format stay unchanged. */
export function personalWordIdentity(row:Pick<PersonalWord,"owner"|"targetId">&{sources?:readonly string[]}):string{
  const target=row.owner==="word"?(boundWordCardMeaning(row.targetId,row.sources)??personalWordTarget(row.targetId)):undefined;
  return target?`study:${target}`:`${row.owner}:${row.targetId}`;
}
/** First explicit meaning keeps the old broad schedule. Later meanings get their own owner. */
export function bindPersonalWordMeaning(rows:readonly PersonalWord[],seed:PersonalWordSeed,source:string,eventId:string,now:number):PersonalWord[]{
  const marker=wordCardMeaningMarker(seed.wordId,seed.targetId);
  const old=rows.find(row=>row.owner==="word"&&row.targetId===seed.wordId);
  if(old&&!boundWordCardMeaning(old.targetId,old.sources))return rows.map(row=>row.id!==old.id?row:{...row,sources:[...new Set([source,...row.sources,marker])].slice(-100),updatedAt:Math.max(now,row.updatedAt)});
  if(old&&boundWordCardMeaning(old.targetId,old.sources)===seed.targetId)return [...rows];
  return enrollPersonalWord(rows,seed,source,eventId,now);
}
export function personalWordRepresentative(rows:readonly PersonalWord[],identity:string):PersonalWord|undefined{
  const priority=(row:PersonalWord)=>row.owner==="word"?(row.progress?0:2):1;
  return rows.filter(row=>personalWordIdentity(row)===identity).sort((a,b)=>
    // Retain a pre-existing fallback schedule; deterministic even after backup merge.
    priority(a)-priority(b)||a.addedAt-b.addedAt||a.id.localeCompare(b.id))[0];
}
export function existingPersonalWordSeed(rows:readonly PersonalWord[],seed:PersonalWordSeed):PersonalWordSeed{
  const old=personalWordRepresentative(rows,personalWordIdentity(seed));
  return old&&!(old.owner==="word"&&!old.progress&&seed.owner==="study")?{wordId:old.wordId,owner:old.owner,targetId:old.targetId,front:old.front,back:old.back,...(old.sources.some(source=>source.startsWith("card-meaning:"))?{sources:old.sources}:{})}:seed;
}
export function projectPersonalWords(rows:readonly PersonalWord[]):PersonalWord[]{
  const groups=new Map<string,PersonalWord[]>();
  for(const row of rows){const identity=personalWordIdentity(row),group=groups.get(identity)??[];group.push(row);groups.set(identity,group);}
  return [...groups].map(([identity,group])=>{
    const owner=personalWordRepresentative(group,identity)!;
    const newest=[...group].sort((a,b)=>b.updatedAt-a.updatedAt)[0];
    return {...owner,sources:[...new Set(group.flatMap(row=>row.sources))],suspended:newest.suspended??false,errors:group.reduce((n,row)=>n+row.errors,0),needsPractice:group.some(row=>row.needsPractice)};
  });
}
export function markPersonalWordPractice(rows:readonly PersonalWord[],identity:string,grade:ReviewGrade,now:number):PersonalWord[]{
  return rows.map(row=>personalWordIdentity(row)!==identity||row.needsPractice===(grade===0)?row:{...row,needsPractice:grade===0,updatedAt:Math.max(now,row.updatedAt)});
}
export function ratePersonalWordIdentity(rows:readonly PersonalWord[],id:string,grade:ReviewGrade,now:number,prepared?:ReviewProgress,eventId?:string):PersonalWord[]{
  const owner=rows.find(row=>row.id===id);if(!owner)return [...rows];
  if(eventId&&owner.receipts.includes(eventId))return [...rows];
  const identity=personalWordIdentity(owner);
  return ratePersonalWord(rows,id,grade,now,prepared).map(row=>personalWordIdentity(row)!==identity?row:{...row,needsPractice:grade===0,updatedAt:row.needsPractice!==(grade===0)?Math.max(now,row.updatedAt):row.updatedAt,...(row.id===id&&eventId?{receipts:[...row.receipts,eventId].slice(-64)}:{})});
}
