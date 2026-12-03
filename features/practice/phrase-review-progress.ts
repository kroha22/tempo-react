import {z} from "zod";
import {phraseChains,phraseChainById,checkPhrase} from "../content/phrase-chains";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import {phraseHelpSchema,type PhraseRun,type PhraseAction} from "./phrase-chain-progress";

const evidence=z.strictObject({answer:z.string().max(300),help:z.array(phraseHelpSchema).max(3).refine(rows=>new Set(rows).size===rows.length),wrong:z.int().min(0).max(999),checked:z.boolean(),done:z.boolean()});
const schemaFor=(chain:PhraseChainDefinition)=>z.strictObject({
  chainId:z.literal(chain.id),version:z.literal(1),id:z.string().regex(/^phrase-review:[\w-]{1,80}$/),
  sourceRunId:z.string().regex(/^phrase-run:[\w-]{1,80}$/),sourceRevision:z.int().nonnegative(),
  startedAt:z.int().nonnegative(),updatedAt:z.int().nonnegative(),revision:z.int().nonnegative(),
  phase:z.enum(["practice","summary"]),index:z.int().nonnegative(),
  indices:z.array(z.int().min(0).max(chain.steps.length-1)).min(1).max(chain.steps.length),
  rows:z.array(evidence).min(1).max(chain.steps.length),
}).superRefine((run,ctx)=>{
  if(run.updatedAt<run.startedAt||run.index>=run.indices.length||run.rows.length!==run.indices.length||run.indices.some((index,i)=>i>0&&index<=run.indices[i-1])||run.phase==="summary"&&run.index!==run.indices.length-1)ctx.addIssue({code:"custom",message:"Invalid phrase review boundary"});
  run.rows.forEach((row,i)=>{if(row.done&&(!row.checked||!checkPhrase(chain,run.indices[i],row.answer))||i<run.index&&!row.done||run.phase==="summary"&&!row.done||i>run.index&&(row.answer!==""||row.help.length>0||row.wrong>0||row.checked||row.done))ctx.addIssue({code:"custom",message:"Invalid phrase review evidence"});});
});
const schemas=[schemaFor(phraseChains[0]),...phraseChains.slice(1).map(schemaFor)] as const;
export const phraseReviewsSchema=z.array(z.discriminatedUnion("chainId",schemas)).max(phraseChains.length).refine(rows=>new Set(rows.map(row=>row.chainId)).size===rows.length);
export type PhraseReview=z.infer<typeof phraseReviewsSchema>[number];
export const weakPhraseIndices=(run:PhraseRun)=>run.rows.flatMap((row,index)=>row.wrong>0||row.help.length>0?[index]:[]);
export function startPhraseReview(chain:PhraseChainDefinition,source:PhraseRun,id:string,now:number):PhraseReview|undefined{
  const indices=weakPhraseIndices(source);if(source.phase!=="summary"||!indices.length)return;
  return phraseReviewsSchema.parse([{chainId:chain.id,version:1,id,sourceRunId:source.id,sourceRevision:source.revision,startedAt:now,updatedAt:now,revision:0,phase:"practice",index:0,indices,rows:indices.map(()=>({answer:"",help:[],wrong:0,checked:false,done:false}))}])[0];
}
export function changePhraseReview(run:PhraseReview,action:PhraseAction,now:number):PhraseReview{
  if(run.phase!=="practice")return run;const row=run.rows[run.index];
  if(action.type==="next"){if(!row.done)return run;return {...run,revision:run.revision+1,updatedAt:Math.max(now,run.updatedAt),...(run.index===run.indices.length-1?{phase:"summary" as const}:{index:run.index+1})};}
  if(row.done)return run;let next=row;
  if(action.type==="answer")next={...row,answer:action.answer.slice(0,300),checked:false};
  if(action.type==="help")next={...row,help:[...new Set([...row.help,action.help])]};
  if(action.type==="check"){if(!row.answer.trim())return run;const done=checkPhrase(phraseChainById(run.chainId)!,run.indices[run.index],row.answer);next={...row,checked:true,done,wrong:Math.min(999,row.wrong+(done?0:1))};}
  return {...run,revision:run.revision+1,updatedAt:Math.max(now,run.updatedAt),rows:run.rows.map((value,i)=>i===run.index?next:value)};
}
function latest(a:PhraseReview,b:PhraseReview):PhraseReview{
  if(a.id!==b.id)return a.updatedAt!==b.updatedAt?(a.updatedAt>b.updatedAt?a:b):a.startedAt!==b.startedAt?(a.startedAt>b.startedAt?a:b):a.id>=b.id?a:b;
  if(a.sourceRunId!==b.sourceRunId||a.sourceRevision!==b.sourceRevision||JSON.stringify(a.indices)!==JSON.stringify(b.indices))throw new Error("Conflicting phrase review source");
  const primary=a.phase!==b.phase?(a.phase==="summary"?a:b):a.index!==b.index?(a.index>b.index?a:b):a.revision!==b.revision?(a.revision>b.revision?a:b):a.updatedAt>=b.updatedAt?a:b;
  return {...primary,revision:Math.max(a.revision,b.revision),updatedAt:Math.max(a.updatedAt,b.updatedAt),rows:primary.rows.map((row,i)=>{const x=a.rows[i],y=b.rows[i],done=x.done?x:y.done?y:row;return {...done,wrong:Math.max(x.wrong,y.wrong),help:[...new Set([...x.help,...y.help])]};})};
}
export function mergePhraseReviews(...groups:(readonly PhraseReview[]|undefined)[]){const result=new Map<string,PhraseReview>();for(const row of groups.flatMap(group=>group??[])){phraseReviewsSchema.parse([row]);const old=result.get(row.chainId);result.set(row.chainId,old?latest(old,row):row);}return phraseReviewsSchema.parse([...result.values()]);}
export function phraseReviewCounts(run:PhraseReview){return {total:run.rows.length,done:run.rows.filter(row=>row.done).length,independent:run.rows.filter(row=>row.done&&!row.wrong&&!row.help.length).length,helped:run.rows.filter(row=>row.help.length>0).length,corrected:run.rows.filter(row=>row.done&&row.wrong>0).length};}
