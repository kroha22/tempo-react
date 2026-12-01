"use client";
import {pastFormExample} from "../content/past-form-card-content";
import {useId,useRef,useState} from "react";
import {useMutation} from "@tanstack/react-query";
import {EnsureQueryScope,useQueryScope} from "../../shared/query/SessionQueryBoundary";
import {saveStudyItem} from "../learning/progress/api";
import {loadSavedItems} from "../cards/api/saved-items";
import {cardsKeys,useSavedItemsQuery} from "../cards/query/queries";
import type {SaveStudyItemInput} from "../learning/progress/contracts";
import type {WordLearningSet} from "../content/word-learning-library";
import {wordSetSaveTargets} from "../content/word-save-targets";
export {wordSetSaveTargets} from "../content/word-save-targets";
import styles from "./QuickWords.module.css";
import type {ReadingSource} from "../content/reading-sources";
import {wordCardMeaningChoices} from "../content/reviewed-word-card-meanings";
import {studyReviewCardById} from "../cards/study-review/catalog";
import {wordPracticeSource,wordSetSourceContext} from "../content/word-card-source";
import {useProfileLearning} from "./profile-learning";
import {bindPersonalWordMeaning,personalWordIdentity} from "./personal-word-identity";
import type {PersonalWordSeed} from "./personal-word-deck";
import {nounMorphologyCardTarget} from "../content/noun-card-morphology";

export function SaveWordSet({set,additionalSource}:{set:WordLearningSet;additionalSource?:ReadingSource}){
  const original=wordSetSaveTargets(set);
  const targets=additionalSource?[...original,...original.map(target=>({studyItemId:target.studyItemId,sourceType:"lesson" as const,sourceId:additionalSource.id}))]:original;
  const ambiguous=set.words.flatMap(word=>wordCardMeaningChoices(word.id).length?[word]:[]);
  const nounId=set.words.length===1&&!set.words[0].noun?nounMorphologyCardTarget(set.words[0].id):undefined;
  const nounCard=nounId?studyReviewCardById.get(nounId):undefined;
  const contextual=set.words.length===1&&original[0]?pastFormExample(set.words[0].id,original[0].studyItemId):undefined;
  if(!targets.length&&!ambiguous.length)return null;
  return <EnsureQueryScope>{contextual&&<div role="group" aria-label="Пример прошедшего времени" className={styles.nounParadigm}><p lang="pt-PT">{contextual.pt}</p><small lang="ru">{contextual.ru}</small></div>}{nounCard&&<div className={styles.nounParadigm}><p lang="pt-PT">{nounCard.front}</p>{nounCard.usageNote&&<small>{nounCard.usageNote}</small>}</div>}{!!targets.length&&<Save key={set.id} targets={targets} total={set.words.length-ambiguous.length}/>} {ambiguous.map(word=><fieldset className={styles.meaningChoices} key={word.id}><legend><span lang="pt-PT">{word.label}</span> · выбери значение</legend><p>Каждое значение повторяется отдельно. Первое выбранное продолжит прежнее общее расписание, если оно есть.</p>{wordCardMeaningChoices(word.id).map(choice=>{
    const card=studyReviewCardById.get(choice.studyItemId)!;
    const seed:PersonalWordSeed={wordId:word.id,owner:"study",targetId:choice.studyItemId,front:card.front,back:card.back};
    const source={studyItemId:choice.studyItemId,sourceType:"topic" as const,sourceId:wordPracticeSource.id,sourceContextId:wordSetSourceContext(set.id)};
    const jobs=additionalSource?[source,{studyItemId:choice.studyItemId,sourceType:"lesson" as const,sourceId:additionalSource.id}]:[source];
    return <div key={choice.studyItemId}><strong>{choice.label}</strong><p lang="pt-PT">{(pastFormExample(word.id,choice.studyItemId)??card.examples[0])?.pt}</p><Save key={`${set.id}:${word.id}:${choice.studyItemId}`} targets={jobs} total={1} meaning={{seed,source:set.id}}/></div>;
  })}</fieldset>)}</EnsureQueryScope>;
}
function Save({targets,total,meaning}:{targets:Omit<SaveStudyItemInput,"clientEventId">[];total:number;meaning?:{seed:PersonalWordSeed;source:string}}){
  const scope=useQueryScope(),query=useSavedItemsQuery(),lock=useRef(false);
  const descriptionId=useId();
  const learner=useProfileLearning();
  const [jobs]=useState(()=>targets.map(target=>({...target,clientEventId:`card:${crypto.randomUUID()}`})));
  const [saved,setSaved]=useState(false);
  const membershipReady=!meaning||!learner||learner.learning.wordDeck?.some(row=>(row.wordId===meaning.seed.wordId||row.targetId===meaning.seed.wordId)&&personalWordIdentity(row)===`study:${meaning.seed.targetId}`);
  const alreadySaved=!!membershipReady&&!!query.data&&jobs.every(job=>query.data.sources.some(row=>row.studyItemId===job.studyItemId&&row.sourceType===job.sourceType&&row.sourceId===job.sourceId&&row.sourceContextId===job.sourceContextId));
  const mutation=useMutation({mutationFn:async()=>{
    await scope.client.cancelQueries({queryKey:cardsKeys.savedItems(scope.scopeKey)});
    if(meaning&&learner){
      if(!scope.isActive()||!learner.update(data=>({...data,wordDeck:bindPersonalWordMeaning(data.wordDeck??[],meaning.seed,meaning.source,jobs[0].clientEventId,Date.now())})))throw new Error("Save failed");
    }
    for(const job of jobs){
      const result=await saveStudyItem(job,scope.controller.signal);
      if(!scope.isActive())return;
      scope.client.setQueryData<Awaited<ReturnType<typeof loadSavedItems>>>(cardsKeys.savedItems(scope.scopeKey),data=>({items:[...(data?.items??[]).filter(row=>row.studyItemId!==result.item.studyItemId),result.item],sources:[...new Map([...(data?.sources??[]),...result.sources].map(row=>[JSON.stringify(row),row])).values()]}));
    }
    if(scope.isActive()){setSaved(true);await scope.client.invalidateQueries({queryKey:["cards",scope.scopeKey,"study-reviews"]});}
  },onSettled:()=>{lock.current=false;}});
  const count=new Set(jobs.map(job=>job.studyItemId)).size;
  return <div className={styles.saveSet}>{meaning&&<span hidden id={descriptionId}>{meaning.seed.back}</span>}<button type="button" aria-describedby={meaning?descriptionId:undefined} disabled={saved||alreadySaved||scope.blocked||query.isPending||query.isError||mutation.isPending} onClick={()=>{if(lock.current)return;lock.current=true;mutation.mutate();}}>{saved||alreadySaved?"В повторении ✓":mutation.isPending?"Сохраняем…":mutation.isError?"Повторить сохранение":count===total?"Добавить в повторение":`Добавить ${count} из ${total} в повторение`}</button>{(query.isError||scope.blocked)&&<button type="button" onClick={()=>scope.blocked?scope.retryAccess():void query.refetch()}>Проверить сохранения</button>}{mutation.isError&&<span role="alert">Не удалось сохранить карточки. Повторите сохранение.</span>}</div>;
}
