import type {PersonalWord} from "./personal-word-deck";
import {personalWordIdentity,projectPersonalWords} from "./personal-word-identity";
export function personalReviewCounts(personal:readonly PersonalWord[],legacy:readonly {cardId:string;due:number}[],study:readonly {studyItemId:string;progress?:{due:number}|null}[],now:number){
  const cards=new Map<string,{due:boolean;error:boolean}>();
  for(const row of legacy)cards.set(`legacy:${row.cardId}`,{due:row.due<=now,error:false});
  for(const row of study)cards.set(`study:${row.studyItemId}`,{due:!row.progress||row.progress.due<=now,error:false});
  for(const row of projectPersonalWords(personal)){const id=personalWordIdentity(row),stored=cards.get(id);cards.set(id,{due:!row.suspended&&(row.needsPractice||(row.owner==="word"&&row.progress?row.progress.due<=now:stored?.due??true)),error:!row.suspended&&row.needsPractice});}
  return {total:cards.size,due:[...cards.values()].filter(row=>row.due).length,errors:[...cards.values()].filter(row=>row.error).length};
}
