import {z} from "zod";
export const wordSessionSchema=z.strictObject({
  setId:z.string().min(1).max(200),stage:z.enum(["cards","choice","training","summary"]),
  index:z.int().min(0).max(2000),viewed:z.array(z.string().min(1).max(200)).max(1000),
  mode:z.enum(["pairs","writing","search","letters","listening","placement","dictation","builder","sequence","sorting","memory"]),updatedAt:z.int().nonnegative(),
  displayVersion:z.literal(2).optional(),
  completedKind:z.enum(["cards","training"]).optional(),
  mistakeIds:z.array(z.string().min(1).max(200)).max(1000).optional(),
  practiceIds:z.array(z.string().min(1).max(200)).max(1000).optional(),
});
export type WordLearningSession=z.infer<typeof wordSessionSchema>;
export const viewedWordIdsSchema=z.array(z.string().min(1).max(200)).max(10000).refine(ids=>new Set(ids).size===ids.length);
export const wordSessionsSchema=z.array(wordSessionSchema).max(300).refine(rows=>new Set(rows.map(row=>row.setId)).size===rows.length);
/** Keep the latest continuation per source set; the legacy single session remains readable. */
export function mergeWordSessions(...groups:(readonly WordLearningSession[]|undefined)[]){
  const rows=new Map<string,WordLearningSession>();
  for(const row of groups.flatMap(group=>group??[])){const old=rows.get(row.setId);if(!old||row.updatedAt>=old.updatedAt)rows.set(row.setId,row);}
  return [...rows.values()].sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,300);
}
// Called only by player event handlers when persisting continuation.
export function wordSessionTimestamp(){return Date.now();}
export function wordRoundRanges(total:number){
  const count=Math.max(1,Math.ceil(total/6));
  return Array.from({length:count},(_,index)=>({start:Math.floor(index*total/count),end:Math.floor((index+1)*total/count)}));
}
