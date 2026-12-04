"use client";
import {useGameRound} from "./use-game-round";
import {useState} from "react";
import type {WordLearningSet} from "../content/word-learning-library";
import {wordMeaningKey} from "../content/word-display-projection";
import type {PersonalWordSeed} from "./personal-word-deck";
import type {FallingWord} from "./falling-word-round";
import {CatchWordSources} from "./CatchWordSources";
import {extraGameBatches,extraGameTitles,spatialSourceWord,placementSourceTasks,dictationSourceTasks,type ExtraWordGame} from "./extra-word-games";
import {FoodSorting} from "./FoodSorting";
import {VocabularyWriting} from "./VocabularyWriting";
import {WordSearch} from "./WordSearch";
import {searchWords} from "./word-search";
import {WordBuilder} from "./WordBuilder";
import {SpatialPlacement,GraphicDictation} from "./SpatialActivities";
import styles from "./QuickWords.module.css";
import {PaperAccordion} from "./PaperAccordion";

export function ExtraWordSources({sets,child,game,onMistake}:{sets:readonly WordLearningSet[];child:boolean;game:ExtraWordGame;onMistake:(item:FallingWord,seed?:PersonalWordSeed)=>void}){
  return <CatchWordSources key={game} game={game} sets={sets} onMistake={onMistake} renderMatching={(pool,seeds)=><Rounds key={`${game}:${pool.map(set=>`${set.id}:${set.words.map(word=>word.id).join(",")}`).join("|")}`} game={game} sets={pool} child={child} onMistake={item=>onMistake(item,seeds.get(item.word.id))}/>}/>;
}
function Rounds({sets,child,game,onMistake}:{sets:readonly WordLearningSet[];child:boolean;game:ExtraWordGame;onMistake:(item:FallingWord)=>void}){
  const [attempt,setAttempt]=useState(0),seen=new Set<string>();
  const unique=sets.flatMap(set=>set.words).filter(word=>{const key=wordMeaningKey(word);if(seen.has(key))return false;seen.add(key);return true;});
  const words=game==="search"?searchWords(unique):unique,batches=extraGameBatches(game,words);
  const [round,nextRound]=useGameRound(words.map(word=>word.id),batches.length),tasks=batches[round]??[];
  const next=()=>{nextRound();setAttempt(value=>value+1);};
  const label=round+1<batches.length?"Следующие слова →":"Ещё раз";
  const mistake=(id:string)=>{const candidate=words.find(word=>word.id===id||spatialSourceWord(word)?.id===id),source=candidate&&sets.find(set=>set.words.some(word=>word.id===candidate.id)),word=source?.words.find(word=>word.id===candidate?.id);if(word&&source)onMistake({id:word.id,word,source,target:true});};
  if(game==="sequence"&&tasks.length<2)return <p role="status">Выбери хотя бы два дня недели или два месяца. Они не смешиваются в одном раунде.</p>;
  if(game==="placement")return <SpatialPlacement key={attempt} tasks={placementSourceTasks(words)} child={child} onMistake={mistake} completionLabel="Ещё раз" onComplete={()=>setAttempt(value=>value+1)}/>;
  if(game==="dictation")return <GraphicDictation key={attempt} tasks={dictationSourceTasks(words)} child={child} onMistake={mistake} completionLabel="Ещё раз" onComplete={()=>setAttempt(value=>value+1)}/>;
  if(!tasks.length)return <p role="status">В этом источнике пока нет подходящих слов.</p>;
  return <><p>Раунд {round+1} / {batches.length}</p><div className={styles.sourceRound} key={`${round}:${attempt}`}>
    {game==="sorting"&&<FoodSorting words={tasks} child={child} onMistake={mistake} completionLabel={label} onComplete={next}/>}
    {game==="sequence"&&<WordBuilder words={tasks} mode="sequence" compact child={child} onMistake={mistake} completionLabel={label} onComplete={next}/>}
    {game==="writing"&&<VocabularyWriting compact standalone words={tasks} phrases={tasks.some(word=>word.label.replace(/^(o|a|os|as) /,"").includes(" "))} title={extraGameTitles.writing} onMistake={mistake} trackHints completionLabel={label} onComplete={next}/>}
    {game==="search"&&<WordSearch compact words={tasks} embedded onMistake={mistake} completionLabel={label} onComplete={next}/>}
    {game==="paper"&&<PaperAccordion fixedSource sets={[{...sets[0],id:"source:paper",title:"Слова для листа",words:tasks}]} initialSetId="source:paper" onMistake={mistake} completionLabel={label} onComplete={next}/>}
  </div></>;
}
