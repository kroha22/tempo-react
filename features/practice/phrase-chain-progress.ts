import {z} from "zod";
import {familyPhraseChain} from "../content/family-phrase-chain";
import {phraseChains,phraseChainById,checkPhrase} from "../content/phrase-chains";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";

export const phraseHelpSchema=z.enum(["clue","model","source"]);
export type PhraseHelp=z.infer<typeof phraseHelpSchema>;
const evidenceSchema=z.strictObject({answer:z.string().max(300),help:z.array(phraseHelpSchema).max(3).refine(rows=>new Set(rows).size===rows.length),wrong:z.int().min(0).max(999),checked:z.boolean(),done:z.boolean()});
export type PhraseEvidence=z.infer<typeof evidenceSchema>;
const runSchemaFor=(chain:PhraseChainDefinition)=>z.strictObject({id:z.string().regex(/^phrase-run:[\w-]{1,80}$/),startedAt:z.int().nonnegative(),updatedAt:z.int().nonnegative(),revision:z.int().nonnegative(),phase:z.enum(["practice","summary"]),index:z.int().min(0).max(chain.steps.length-1),rows:z.array(evidenceSchema).length(chain.steps.length)}).superRefine((run,ctx)=>{
  if(run.updatedAt<run.startedAt||run.phase==="summary"&&run.index!==chain.steps.length-1)ctx.addIssue({code:"custom",message:"Invalid phrase run boundary"});
  run.rows.forEach((row,index)=>{
    if(row.done&&(!row.checked||!checkPhrase(chain,index,row.answer))||index<run.index&&!row.done||run.phase==="summary"&&!row.done||index>run.index&&(row.answer!==""||row.help.length>0||row.wrong>0||row.checked||row.done))ctx.addIssue({code:"custom",message:"Invalid phrase evidence"});
  });
});
// Keep the existing family-only export and record shape for old callers and backups.
export const phraseRunSchema=runSchemaFor(familyPhraseChain);
export type PhraseRun=z.infer<typeof phraseRunSchema>;
const progressSchemaFor=(chain:PhraseChainDefinition)=>z.strictObject({chainId:z.literal(chain.id),version:z.literal(1),current:runSchemaFor(chain),best:runSchemaFor(chain).optional()}).refine(row=>!row.best||row.best.phase==="summary","Best phrase run must be complete");
const progressSchemas=[progressSchemaFor(phraseChains[0]),...phraseChains.slice(1).map(progressSchemaFor)] as const;
export const phraseChainsSchema=z.array(z.discriminatedUnion("chainId",progressSchemas)).max(phraseChains.length).refine(rows=>new Set(rows.map(row=>row.chainId)).size===rows.length);
export type PhraseProgress=z.infer<typeof phraseChainsSchema>[number];
export function startPhraseRun(id:string,now:number,chain:PhraseChainDefinition=familyPhraseChain):PhraseRun{return {id,startedAt:now,updatedAt:now,revision:0,phase:"practice",index:0,rows:chain.steps.map(()=>({answer:"",help:[],wrong:0,checked:false,done:false}))};}
export function phraseCounts(run:PhraseRun,chain:PhraseChainDefinition=familyPhraseChain){
  const independent=(row:PhraseEvidence)=>row.done&&row.wrong===0&&row.help.length===0;
  return {guided:run.rows.filter((row,i)=>chain.steps[i].mode==="guided"&&row.done).length,practice:run.rows.filter((row,i)=>chain.steps[i].mode==="practice"&&!chain.steps[i].task.options&&independent(row)).length,transfer:run.rows.filter((row,i)=>chain.steps[i].mode==="transfer"&&!chain.steps[i].task.options&&independent(row)).length,helped:run.rows.filter(row=>row.help.length>0).length,corrected:run.rows.filter(row=>row.wrong>0&&row.done).length};
}
export function bestPhraseRun(a:PhraseRun|undefined,b:PhraseRun|undefined,chain:PhraseChainDefinition=familyPhraseChain):PhraseRun|undefined{
  if(a&&b&&a.id===b.id){const merged=latestRun(a,b);return merged.phase==="summary"?merged:undefined;}
  if(!a||a.phase!=="summary")return b?.phase==="summary"?b:undefined;
  if(!b||b.phase!=="summary")return a;
  const x=phraseCounts(a,chain),y=phraseCounts(b,chain),score=(c:typeof x)=>(c.practice+c.transfer)*100+c.transfer*10-c.helped;
  // Recognition stays separate from written production, but breaks ties between new mixed runs.
  const choices=(run:PhraseRun)=>run.rows.filter((row,i)=>chain.steps[i].task.options&&chain.steps[i].mode!=="guided"&&row.done&&row.wrong===0&&row.help.length===0).length;
  return score(y)>score(x)||score(y)===score(x)&&choices(b)>choices(a)?b:a;
}
const latestRun=(a:PhraseRun,b:PhraseRun)=>{
  if(a.id===b.id){
    const primary=a.phase!==b.phase?(a.phase==="summary"?a:b):a.index!==b.index?(a.index>b.index?a:b):a.revision!==b.revision?(a.revision>b.revision?a:b):a.updatedAt>=b.updatedAt?a:b;
    return {...primary,revision:Math.max(a.revision,b.revision),updatedAt:Math.max(a.updatedAt,b.updatedAt),rows:primary.rows.map((row,index)=>{
      const x=a.rows[index],y=b.rows[index],done=x.done?x:y.done?y:row;
      return {...done,help:[...new Set([...x.help,...y.help])],wrong:Math.max(x.wrong,y.wrong)};
    })};
  }
  return a.updatedAt!==b.updatedAt?(a.updatedAt>b.updatedAt?a:b):a.startedAt>=b.startedAt?a:b;
};
export function mergePhraseChains(...groups:(readonly PhraseProgress[]|undefined)[]){
  const result=new Map<string,PhraseProgress>();
  for(const entry of groups.flatMap(rows=>rows??[])){
    // Validate before combining: evidence from another chain must never be accepted.
    phraseChainsSchema.parse([entry]);const chain=phraseChainById(entry.chainId)!;
    const old=result.get(entry.chainId),current=old?latestRun(old.current,entry.current):entry.current;
    const best=bestPhraseRun(bestPhraseRun(old?.best,entry.best,chain),bestPhraseRun(old?.current,entry.current,chain),chain);
    result.set(entry.chainId,{chainId:entry.chainId,version:1,current,...(best?{best}:{})});
  }
  return phraseChainsSchema.parse([...result.values()]);
}
export type PhraseAction={type:"answer";answer:string}|{type:"help";help:PhraseHelp}|{type:"check"}|{type:"next"};
export function changePhraseRun(run:PhraseRun,action:PhraseAction,now:number,chain:PhraseChainDefinition=familyPhraseChain):PhraseRun{
  if(run.phase!=="practice")return run;
  const row=run.rows[run.index];
  if(action.type==="next"){
    if(!row.done)return run;
    return {...run,revision:run.revision+1,updatedAt:Math.max(run.updatedAt,now),...(run.index===chain.steps.length-1?{phase:"summary" as const}:{index:run.index+1})};
  }
  if(row.done)return run;
  let next:PhraseEvidence=row;
  if(action.type==="answer")next={...row,answer:action.answer.slice(0,300),checked:false};
  if(action.type==="help")next={...row,help:[...new Set([...row.help,action.help])]};
  if(action.type==="check"){
    if(!row.answer.trim())return run;
    const done=checkPhrase(chain,run.index,row.answer);next={...row,checked:true,done,wrong:Math.min(999,row.wrong+(done?0:1))};
  }
  return {...run,revision:run.revision+1,updatedAt:Math.max(run.updatedAt,now),rows:run.rows.map((value,index)=>index===run.index?next:value)};
}
