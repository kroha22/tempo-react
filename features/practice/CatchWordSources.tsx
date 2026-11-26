"use client";
import {useMemo,useState,type ReactNode} from "react";
import {useQuery} from "@tanstack/react-query";
import {EnsureQueryScope,useQueryScope} from "../../shared/query/SessionQueryBoundary";
import {useCardProgressQuery} from "../cards/query/queries";
import {loadStudyReviews} from "../cards/study-review/api";
import {studyReviewCardById} from "../cards/study-review/catalog";
import {verbCards} from "../cards/data/verb-cards";
import type {WordLearningSet} from "../content/word-learning-library";
import type {PersonalWordSeed} from "./personal-word-deck";
import {useProfileLearning} from "./profile-learning";
import {catchSourceSets,type CatchSource} from "./catch-word-sources";
import {catchTopics,type FallingWord} from "./falling-word-round";
import {letterGameWords} from "./WordMiniGame";
import {isExtraWordGame,extraWordEligible,type ExtraWordGame} from "./extra-word-games";
import {FallingWords} from "./FallingWords";
import styles from "./FallingWords.module.css";

type Props={sets:readonly WordLearningSet[];onMistake:(item:FallingWord,seed?:PersonalWordSeed)=>void;game?:"catch"|"memory"|"pairs"|"builder"|"listening"|"letters"|ExtraWordGame;renderMatching?:(sets:WordLearningSet[],seeds:Map<string,PersonalWordSeed>)=>ReactNode};
export function CatchWordSources(props:Props){return <EnsureQueryScope><Sources {...props}/></EnsureQueryScope>;}
function Sources({sets,onMistake,game="catch",renderMatching}:Props){
  const learner=useProfileLearning(),scope=useQueryScope(),legacy=useCardProgressQuery();
  const [source,setSource]=useState<CatchSource>("viewed");
  const study=useQuery({queryKey:["cards",scope.scopeKey,"study-reviews"],queryFn:({signal})=>loadStudyReviews(signal),enabled:source==="deck"&&!scope.blocked});
  const topics=useMemo(()=>game!=="catch"?sets.filter(set=>(isExtraWordGame(game)||game==="pairs"||game==="listening"||set.kind!=="phrases")&&set.origin==="topics"&&!set.id.startsWith("browse:")&&(!isExtraWordGame(game)||set.words.some(word=>extraWordEligible(game,word)))).map(source=>({id:source.id,title:source.title,pt:source.pt,source})):catchTopics(sets,true),[sets,game]);
  const [selected,setSelected]=useState(()=>{const defaults=topics.filter(topic=>["fruit","farm-animals","clothes-basic"].includes(topic.id)).map(topic=>topic.id);return defaults.length||!isExtraWordGame(game)?defaults:topics.slice(0,1).map(topic=>topic.id);});
  const viewed=[...new Set([...(learner?.learning.viewedWordIds??[]),...(learner?.learning.wordSessions??[]).flatMap(session=>session.viewed),...(learner?.learning.wordSession?.viewed??[])])];
  const deck=new Map<string,PersonalWordSeed>((learner?.learning.wordDeck??[]).map(row=>[row.id,{wordId:row.wordId,owner:row.owner,targetId:row.targetId,front:row.front,back:row.back}]));
  for(const progress of legacy.data??[]){const word=verbCards.find(word=>word.id===progress.cardId);if(word&&!deck.has(`legacy:${word.id}`))deck.set(`legacy:${word.id}`,{wordId:word.id,owner:"legacy",targetId:word.id,front:word.pt,back:word.ru});}
  for(const row of study.data?.cards??[]){const word=studyReviewCardById.get(row.studyItemId);if(word&&!deck.has(`study:${row.studyItemId}`))deck.set(`study:${row.studyItemId}`,{wordId:row.studyItemId,owner:"study",targetId:row.studyItemId,front:word.front,back:word.back});}
  const pool=catchSourceSets(sets,source,viewed,[...deck.values()],selected,game!=="catch"?set=>topics.some(topic=>topic.id===set.id):undefined,(game==="builder"||game==="letters")?word=>letterGameWords([word]).length>0:isExtraWordGame(game)?word=>extraWordEligible(game,word):undefined);
  const loading=source==="deck"&&(legacy.isPending||study.isPending);
  const failed=source==="deck"&&(legacy.isError||study.isError||scope.blocked);
  return <section aria-label="Слова для игры" className={styles.sources}>
    <div role="group" aria-label="Источник слов" className={styles.sourceTabs}>{(["viewed","deck","themes"] as const).map(value=><button type="button" key={value} aria-pressed={source===value} onClick={()=>setSource(value)}>{{viewed:"Просмотренные",deck:"Моя колода",themes:"Выбранные темы"}[value]}</button>)}</div>
    {source==="themes"&&<details className={styles.themePicker}><summary>Выбрать темы · {selected.length}</summary><div className={styles.themeChecks}>{topics.map(topic=><label key={topic.id}><input type="checkbox" checked={selected.includes(topic.id)} onChange={event=>setSelected(current=>event.target.checked?[...current,topic.id]:current.filter(id=>id!==topic.id))}/>{topic.title}</label>)}</div></details>}
    {loading?<p role="status">Загружаем мою колоду…</p>:failed?<p role="alert">Не удалось загрузить колоду. <button type="button" onClick={()=>{scope.retryAccess();void legacy.refetch();void study.refetch();}}>Повторить загрузку</button></p>:<>
      <p className={styles.poolCount}>Подходит слов: {pool.count}</p>
      {source==="viewed"&&<p className={styles.sourceHint}>Карточки, которые ты переворачивал. Это ещё не означает, что слова выучены.</p>}
      {source==="deck"&&<p className={styles.sourceHint}>Карточки из колоды, подходящие для этой игры.</p>}
      {pool.count===0?<p role="status">{source==="themes"?game!=="catch"?"Выбери хотя бы одну тему.":"Выбери хотя бы две темы.":source==="viewed"?(game!=="catch"?"Пока нет подходящих просмотренных слов. Посмотри карточки или выбери тему для игры.":"Пока нет подходящих просмотренных слов. Посмотри карточки из двух разных тем или выбери темы для игры."):"В колоде пока нет подходящих слов. Добавь слова из тем или выбери темы для игры."}</p>:game!=="catch"?renderMatching?.(pool.sets,pool.seeds):<FallingWords key={`${source}:${selected.join("|")}`} sets={pool.sets} allTopics onMistake={item=>onMistake(item,pool.seeds.get(item.word.id))}/>}
    </>}
  </section>;
}
