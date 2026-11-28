import {firstVerticalSliceContentPack as pack} from "./manifest.ts";
import {gramaticaVocabulary} from "./gramatica-vocabulary.ts";
import {learningCatalog} from "./learning-catalog.ts";
import {verbCards} from "../cards/data/verb-cards.ts";
import {studyReviewCardById} from "../cards/study-review/catalog.ts";
import {wordSetSaveTargets} from "./word-save-targets.ts";
import type {WordLearningSet} from "./word-learning-library.ts";
import type {VocabularyWord} from "./vocabulary-model.ts";
import {wordCardMeaningChoices} from "./reviewed-word-card-meanings.ts";

export type CardCoverageStatus="linked"|"choice-required"|"missing-link"|"ambiguous"|"missing-morphology"|"missing-review"|"unsupported";
const items=new Map(pack.studyItems.map(item=>[item.id,item]));
const verbs=new Set(verbCards.map(card=>card.id));
const normalize=(value:string)=>value.normalize("NFC").toLocaleLowerCase("pt-PT").replace(/[.!?…]+$/u,"").trim();
const candidates=new Map<string,Set<string>>();
function index(form:string,id:string){const key=normalize(form),ids=candidates.get(key)??new Set<string>();ids.add(id);candidates.set(key,ids);}
for(const entry of gramaticaVocabulary)for(const form of entry.forms)index(form,entry.studyItemId);
for(const item of pack.studyItems){const d=item.display;index(d.type==="noun"?`${d.definiteArticle} ${d.lemma}`:d.type==="verb"?d.infinitive:d.text,item.id);}
const entries=new Map(learningCatalog.entries.map(entry=>[entry.id,entry]));
const meanings=new Map(learningCatalog.meanings.flatMap(meaning=>meaning.legacyWordIds.map(id=>[id,meaning] as const)));
/** Surface matches are editorial suggestions only, never runtime save mappings. */
export function wordCardCoverage(word:VocabularyWord,set:WordLearningSet){
  const targets=wordSetSaveTargets({...set,words:[word]});
  const direct=items.get(word.id);
  const ids=[...new Set(targets.map(target=>target.studyItemId))];
  const suggested=[...candidates.get(normalize(word.label))??[]];
  const choices=wordCardMeaningChoices(word.id);
  let status:CardCoverageStatus,reason:string;
  if(verbs.has(word.id)){status="linked";reason="legacy-verb-owner";}
  else if(choices.length){status=choices.every(choice=>studyReviewCardById.has(choice.studyItemId))?"choice-required":"missing-review";reason="authored-meanings-explicit-learner-choice";}
  else if(ids.length){status=ids.every(id=>studyReviewCardById.has(id))?"linked":"missing-review";reason="explicit-target";}
  else if(direct){status=studyReviewCardById.has(word.id)?"missing-link":"missing-review";reason="existing-study-item";}
  else if(suggested.length>1){status="ambiguous";reason="multiple-surface-candidates-no-automatic-merge";}
  else if(suggested.length===1){status="missing-link";reason="candidate-needs-editorial-identity-review";}
  else {
    const entry=entries.get(meanings.get(word.id)?.entryId??"");
    const noun=word.noun??entry?.morphology;
    if((entry?.partOfSpeech==="noun"||/^(o|a|os|as) /u.test(word.label))&&(!noun?.article||!noun?.plural||!noun?.pluralArticle)){
      status="missing-morphology";reason="noun-paradigm-not-ready";
    }else{status="unsupported";reason="requires-authored-study-item-not-a-runtime-placeholder";}
  }
  return {status,reason,targetIds:verbs.has(word.id)?[word.id]:choices.length?choices.map(choice=>choice.studyItemId):ids,candidateIds:suggested,
    fallbackOwner:verbs.has(word.id)?"legacy":ids.length||studyReviewCardById.has(word.id)?"study":"word"};
}
