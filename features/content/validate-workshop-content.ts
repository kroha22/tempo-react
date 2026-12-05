import {phraseChains} from "./phrase-chains.ts";
import {figjamChains} from "./figjam-chains.ts";
import {yesterdayRoutineChains} from "./yesterday-routine.ts";
import {actionStagesChains} from "./action-stages.ts";
import {pastViewsChains} from "./past-views.ts";
import {tomorrowTripChains} from "./tomorrow-trip.ts";
import {politeWaitChains} from "./polite-wait.ts";
import {returnIntentionChains} from "./return-intention.ts";
import {presentGuessChains} from "./present-guess.ts";
import {studyAdviceChains} from "./study-advice.ts";
import {gradualStudyChains} from "./gradual-study.ts";
import {studyWishesChains} from "./study-wishes.ts";
import {windowInstructionsChains} from "./window-instructions.ts";
import {reportedPlansChains} from "./reported-plans.ts";
import {bookPurposeChains} from "./book-purpose.ts";
import {haverPresenceChains} from "./haver-presence.ts";
import {haverBackgroundChains} from "./haver-background.ts";
import {haverExistirChains} from "./haver-existir.ts";
import {phraseChainWordSets} from "./phrase-chain-word-sets.ts";
import {readingSourceById} from "./reading-sources.ts";
import {workshopPaths} from "./workshop-paths.ts";
import {workshopKeys} from "./workshop-sources.ts";
import {allGramaticaLessons,grammarAnswerCorrect,normalizeGrammarAnswer} from "./gramatica-ativa.ts";
import {wordSetSaveTargets} from "./word-save-targets.ts";
import {wordCardMeaningChoices} from "./reviewed-word-card-meanings.ts";
import {recognisableEntries,recognisableId} from "./recognisable-words.ts";
import {wordLibraryFor} from "./word-learning-library.ts";
import {wordBrowseSets} from "./word-browse-sets.ts";
import {shortGrammarLessons} from "./short-grammar-lessons.ts";
import {safeLearningHref} from "../learning/navigation.ts";
import {adultRouteBlocks} from "./adult-route.ts";

/** Content integrity only: does not simulate attempts, saves, or browser behavior. */
export function validateWorkshopContent(){
  const errors:string[]=[],unique=(ids:readonly string[],label:string)=>{if(new Set(ids).size!==ids.length)errors.push(`Duplicate ${label}`);};
  unique(phraseChains.map(chain=>chain.id),"chain ID");unique(phraseChains.map(chain=>chain.key),"chain key");
  unique(phraseChains.flatMap(chain=>chain.steps.map(step=>step.task.id)),"task ID");
  unique(workshopPaths.map(path=>path.key),"workshop path");
  const libraries=[false,true].map(child=>[...wordLibraryFor(child),...wordBrowseSets(child)]);
  function href(value:string,owner:string){
    if(!safeLearningHref(value)){errors.push(`Unsafe learning link: ${owner}/${value}`);return;}
    const url=new URL(value,"https://tempo.invalid");
    if(url.pathname.startsWith("/learning/gramatica-ativa/")&&!allGramaticaLessons.some(lesson=>url.pathname===`/learning/gramatica-ativa/${lesson.slug}/explanation`))errors.push(`Missing grammar explanation: ${owner}/${value}`);
    if(url.pathname==="/learning/quick-words"){
      const key=url.searchParams.get("chain"),set=url.searchParams.get("set");
      if(key&&!phraseChains.some(chain=>chain.key===key))errors.push(`Missing linked chain: ${owner}/${key}`);
      if(set&&libraries.some(sets=>!sets.some(row=>row.id===set)))errors.push(`Word link unavailable in a presentation: ${owner}/${set}`);
    }
    if(url.pathname==="/learning/practice"&&url.searchParams.has("lesson")&&!shortGrammarLessons.some(lesson=>lesson.id===url.searchParams.get("lesson")))errors.push(`Missing grammar link: ${owner}/${value}`);
  }
  for(const path of workshopPaths){
    if(!adultRouteBlocks.some(block=>block.key===path.block))errors.push(`Missing block: ${path.key}`);
    if(path.next&&!phraseChains.some(chain=>chain.key===`workshop-${path.next}`))errors.push(`Missing next bank: ${path.key}`);
    href(path.preparation.href,path.key);
    for(const id of path.setIds??[])if(!libraries.some(sets=>sets.some(set=>set.id===id||set.aliases.includes(id))))errors.push(`Missing word binding: ${path.key}/${id}`);
  }
  for(const key of workshopKeys)if(!phraseChains.some(chain=>chain.key===`workshop-${key}`))errors.push(`Missing workshop bank: ${key}`);
  const extensions=[...figjamChains,...yesterdayRoutineChains,...actionStagesChains,...pastViewsChains,...tomorrowTripChains,...politeWaitChains,...returnIntentionChains,...presentGuessChains,...studyAdviceChains,...gradualStudyChains,...studyWishesChains,...windowInstructionsChains,...reportedPlansChains,...bookPurposeChains,...haverPresenceChains,...haverBackgroundChains,...haverExistirChains];
  for(const chain of extensions){
    if(!chain.canDo||!chain.prerequisites||!chain.steps.length)errors.push(`Incomplete bank: ${chain.key}`);
    if(chain.words.length>14)errors.push(`Lexical load above 14: ${chain.key}`);
    unique(chain.steps.map(step=>step.id),`step ID in ${chain.key}`);
    unique(chain.words.map(word=>word.id),`word ID in ${chain.key}`);
    if(readingSourceById.get(chain.source.id)?.href!==chain.source.href)errors.push(`Missing source: ${chain.key}`);
    if(!workshopPaths.some(path=>`workshop-${path.key}`===chain.key))errors.push(`Missing path: ${chain.key}`);
    if(chain.shortRepeat&&!phraseChains.some(repeat=>repeat.source.href===chain.shortRepeat!.href))errors.push(`Missing repeat: ${chain.key}`);
    if(chain.shortRepeat&&phraseChains.find(repeat=>repeat.source.href===chain.shortRepeat!.href)?.returnLink.href!==chain.source.href)errors.push(`Repeat does not return to its source: ${chain.key}`);
    for(const link of [chain.source,chain.returnLink,...chain.support,...(chain.shortRepeat?[chain.shortRepeat]:[])])href(link.href,chain.key);
    for(const step of chain.steps){
      if(!step.task.answers.length||!step.task.target||!step.task.explanation)errors.push(`Incomplete task: ${step.task.id}`);
      if(step.task.answers.some(answer=>answer.length>300))errors.push(`Answer exceeds storage bound: ${step.task.id}`);
      if(step.task.options){
        unique(step.task.options.map(normalizeGrammarAnswer),`normalized option in ${step.task.id}`);
        if(!step.task.options.some(option=>normalizeGrammarAnswer(option)===normalizeGrammarAnswer(step.task.answers[0])))errors.push(`Model is not a displayed option: ${step.task.id}`);
        if(!step.task.options.some(option=>grammarAnswerCorrect(step.task,option)))errors.push(`No accepted option: ${step.task.id}`);
        if(step.task.options.every(option=>grammarAnswerCorrect(step.task,option)))errors.push(`No distractor: ${step.task.id}`);
      }
    }
    for(const child of [false,true]){
      try{for(const {word,set} of phraseChainWordSets(chain,child))if(!wordSetSaveTargets({...set,words:[word]}).length&&!wordCardMeaningChoices(word.id).length)errors.push(`Missing Save target: ${chain.key}/${word.id}`);}
      catch(error){errors.push(`${chain.key}: ${String(error)}`);}
    }
  }
  const targets=recognisableEntries.slice(12).map(recognisableId);
  const used=new Set(figjamChains.filter(chain=>chain.key.startsWith("workshop-cognates-")).flatMap(chain=>chain.words.map(word=>word.id)));
  if(targets.some(id=>!used.has(id))||used.size!==24)errors.push("N-04 must reuse exactly 24 prepared senses");
  const assessed=new Set(figjamChains.filter(chain=>chain.key.startsWith("workshop-cognates-")).flatMap(chain=>chain.steps.map(step=>step.task.target)));
  if(targets.some(id=>!assessed.has(id)))errors.push("N-04 declares a sense without a contextual task");
  if(errors.length)throw new Error(errors.join("\n"));
  return {banks:phraseChains.length,newBanks:extensions.length,newSteps:extensions.reduce((n,chain)=>n+chain.steps.length,0),yesterdayBanks:yesterdayRoutineChains.length,yesterdaySteps:yesterdayRoutineChains.reduce((n,chain)=>n+chain.steps.length,0),actionStagesBanks:actionStagesChains.length,actionStagesSteps:actionStagesChains.reduce((n,chain)=>n+chain.steps.length,0),pastViewsBanks:pastViewsChains.length,pastViewsSteps:pastViewsChains.reduce((n,chain)=>n+chain.steps.length,0),tomorrowTripBanks:tomorrowTripChains.length,tomorrowTripSteps:tomorrowTripChains.reduce((n,chain)=>n+chain.steps.length,0),politeWaitBanks:politeWaitChains.length,politeWaitSteps:politeWaitChains.reduce((n,chain)=>n+chain.steps.length,0),returnIntentionBanks:returnIntentionChains.length,returnIntentionSteps:returnIntentionChains.reduce((n,chain)=>n+chain.steps.length,0),presentGuessBanks:presentGuessChains.length,presentGuessSteps:presentGuessChains.reduce((n,chain)=>n+chain.steps.length,0),studyAdviceBanks:studyAdviceChains.length,gradualStudyBanks:gradualStudyChains.length,studyWishesBanks:studyWishesChains.length,windowInstructionsBanks:windowInstructionsChains.length,reportedPlansBanks:reportedPlansChains.length,bookPurposeBanks:bookPurposeChains.length,haverPresenceBanks:haverPresenceChains.length,haverPresenceSteps:haverPresenceChains.reduce((n,chain)=>n+chain.steps.length,0),haverBackgroundBanks:haverBackgroundChains.length,haverBackgroundSteps:haverBackgroundChains.reduce((n,chain)=>n+chain.steps.length,0),haverExistirBanks:haverExistirChains.length,haverExistirSteps:haverExistirChains.reduce((n,chain)=>n+chain.steps.length,0),reusedCognates:used.size};
}
