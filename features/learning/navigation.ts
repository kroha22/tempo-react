/** Navigation metadata only. These are existing routes, never learning/result IDs. */
import {beingDestinationForHref} from "../practice/being-navigation.ts";
export const learningAreas=[
  {id:"lessons",href:"/learning/plan",label:"Обучение"},
  {id:"cards",href:"/cards",label:"Карточки"},
] as const;
// Keep the internal word-area owner for existing links and return handling.
export type LearningArea="lessons"|"words"|"cards";
export function learningArea(href:string):LearningArea{
  const path=href.split("?")[0];
  if(path==="/cards/house")return "words";
  if(/^\/learning\/(home|family|food|body)\/cards$/.test(path)||path==="/learning/legacy-cards")return new URLSearchParams(href.split("?")[1]).get("mode")==="review"?"cards":"words";
  return path==="/cards"||path.startsWith("/cards/")||/\/gramatica-ativa\/(saved|review)(\/|$)/.test(path)?"cards"
    :path==="/learning/quick-words"||path==="/learning/plan/words"||path.startsWith("/learning/gramatica-ativa/words")?"words":"lessons";
}
export function safeLearningHref(value:unknown):string|undefined{
  if(typeof value!=="string"||value.length>6000||/[\u0000-\u0020\\#]/.test(value))return;
  if(!(value==="/cards"||value.startsWith("/cards/")||value.startsWith("/cards?")||value==="/learning"||value.startsWith("/learning/")||value.startsWith("/learning?")))return;
  try{const url=new URL(value,"https://tempo.invalid");if(url.origin!=="https://tempo.invalid"||value.split("?")[0].split("/").some(part=>[".",".."].includes(decodeURIComponent(part)))||!(url.pathname==="/learning"||url.pathname.startsWith("/learning/")||url.pathname==="/cards"||url.pathname.startsWith("/cards/")))return;return value;}catch{return;}
}
/** The same owners that already retained their state while phase/query changed. */
export function learningViewOwner(href:string){
  if(beingDestinationForHref(href))return "being-lesson";
  const path=href.split("?")[0];
  if(path==="/cards")return "/cards";
  if(["/learning/house","/cards/house","/learning/home"].includes(path))return "/learning/home";
  return ["/learning/introduction","/learning/time-day","/learning/family","/learning/food","/learning/body","/learning/legacy-cards"].includes(path)?path:href;
}
export type LearningFrame={key:string;href:string;block?:string;focusHref?:string;focusStudyItemId?:string};
export function withLearningReturn(href:string,source:string){
  if(!safeLearningHref(href)||!safeLearningHref(source)||href===source)return href;
  const [path,query]=href.split("?"),params=new URLSearchParams(query);params.set("returnTo",source);
  const result=`${path}?${params}`;return safeLearningHref(result)??href;
}
export function learningReturnHref(href:string){
  return safeLearningHref(new URLSearchParams(href.split("?")[1]).get("returnTo"));
}
export function nativeLearningDestination(href:string,current:string){
  if(!safeLearningHref(href)||!safeLearningHref(current)||href===current)return href;
  const source=learningReturnHref(current);
  if(href===source)return href;
  return withLearningReturn(href,source&&learningViewOwner(href)===learningViewOwner(current)?source:current);
}
export function learningHistoryHrefs(href:string){
  const result=[href];let current=href;
  while(result.length<8){const source=learningReturnHref(current);if(!source||result.includes(source))break;result.unshift(source);current=source;}
  return result;
}
export type LearningNavigationState={version:1;profileId:string;frames:LearningFrame[]};
export function readLearningNavigation(value:unknown,profileId:string,href:string):LearningFrame[]|undefined{
  if(!value||typeof value!=="object"||!("tempoNavigation" in value))return;
  const state=value.tempoNavigation;
  if(!state||typeof state!=="object"||!("version" in state)||state.version!==1||!("profileId" in state)||state.profileId!==profileId||!("frames" in state)||!Array.isArray(state.frames)||state.frames.length<1||state.frames.length>8)return;
  const frames:LearningFrame[]=[];
  for(const row of state.frames){
    if(!row||typeof row!=="object"||typeof row.key!=="string"||!/^[-\w:]{1,80}$/.test(row.key)||!safeLearningHref(row.href)||row.block!==undefined&&(typeof row.block!=="string"||!/^B\d{2}$/.test(row.block)))return;
    if(row.focusHref!==undefined&&!safeLearningHref(row.focusHref)||row.focusStudyItemId!==undefined&&(typeof row.focusStudyItemId!=="string"||!/^study:[\w:-]{1,180}$/.test(row.focusStudyItemId)))return;
    frames.push({key:row.key,href:row.href,...(row.block?{block:row.block}:{}),...(row.focusHref?{focusHref:row.focusHref}:{}),...(row.focusStudyItemId?{focusStudyItemId:row.focusStudyItemId}:{})});
  }
  if(frames.at(-1)?.href!==href||new Set(frames.map(row=>row.key)).size!==frames.length)return;
  return frames;
}
