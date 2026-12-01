import {phraseChains} from "../content/phrase-chains";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import type {PhraseProgress} from "./phrase-chain-progress";
import {weakPhraseIndices,type PhraseReview} from "./phrase-review-progress";

export function phraseAvailability(chain:PhraseChainDefinition,progress:readonly PhraseProgress[]|undefined,now:number){
  if(!chain.unlockAfter)return {ready:true,at:undefined};
  const times=chain.unlockAfter.chainIds.map(id=>{const row=progress?.find(row=>row.chainId===id),run=row?.best??row?.current;return run?.phase==="summary"?run.updatedAt:undefined;});
  const at=times.every(time=>time!==undefined)?Math.max(...times as number[])+chain.unlockAfter.delayMs:undefined;
  return {ready:at!==undefined&&now>=at,at};
}
export const phraseReviewHref=(chain:PhraseChainDefinition)=>`${chain.source.href}&review=1`;
export function phraseContinuations(progress:readonly PhraseProgress[]|undefined,reviews:readonly PhraseReview[]|undefined,now:number){
  const rows:{chainId:string;href:string;title:string;kind:"run"|"review"|"weak"|"due";updatedAt:number}[]=[];
  for(const chain of phraseChains){const full=progress?.find(row=>row.chainId===chain.id),review=reviews?.find(row=>row.chainId===chain.id);
    if(review?.phase==="practice")rows.push({chainId:chain.id,href:phraseReviewHref(chain),title:chain.title,kind:"review",updatedAt:review.updatedAt});
    if(full?.current.phase==="practice")rows.push({chainId:chain.id,href:chain.source.href,title:chain.title,kind:"run",updatedAt:full.current.updatedAt});
    if(!full&&chain.unlockAfter&&phraseAvailability(chain,progress,now).ready)rows.push({chainId:chain.id,href:chain.source.href,title:chain.title,kind:"due",updatedAt:0});
    if(full?.current.phase==="summary"&&weakPhraseIndices(full.current).length&&review?.phase!=="practice"&&!(review?.sourceRunId===full.current.id&&JSON.stringify(review.indices)===JSON.stringify(weakPhraseIndices(full.current))))rows.push({chainId:chain.id,href:phraseReviewHref(chain),title:chain.title,kind:"weak",updatedAt:full.current.updatedAt});
  }
  return rows.sort((a,b)=>{const priority={run:0,review:0,due:1,weak:2};return priority[a.kind]-priority[b.kind]||b.updatedAt-a.updatedAt;});
}
