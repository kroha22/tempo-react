"use client";
import {useGameRound} from "./use-game-round";
import {useState} from "react";
import type {WordLearningSet} from "../content/word-learning-library";
import type {PersonalWordSeed} from "./personal-word-deck";
import type {FallingWord} from "./falling-word-round";
import {CatchWordSources} from "./CatchWordSources";
import {WordBuilder} from "./WordBuilder";
import {WordMiniGame,listeningGameWords,letterGameWords} from "./WordMiniGame";
import {WordPairs} from "./WordPairs";
import {WordActivityFrame} from "./WordActivityFrame";
import {WordMemory} from "./WordMemory";
import {memoryWords} from "./word-memory";
import {wordRoundRanges} from "./word-learning-session";

type Props={sets:readonly WordLearningSet[];child:boolean;onMistake:(item:FallingWord,seed?:PersonalWordSeed)=>void};
export function LetterWordSources(props:Props){return <MemoryWordSources {...props} activity="letters"/>;}
export function ListeningWordSources(props:Props){return <MemoryWordSources {...props} activity="listening"/>;}
export function BuilderWordSources(props:Props){return <MemoryWordSources {...props} activity="builder"/>;}
export function PairsWordSources(props:Props){return <MemoryWordSources {...props} activity="pairs"/>;}
export function MemoryWordSources({sets,child,onMistake,activity="memory"}:Props&{activity?:"memory"|"pairs"|"builder"|"listening"|"letters"}){
  return <CatchWordSources sets={sets} onMistake={onMistake} game={activity} renderMatching={(pool,seeds)=><MemoryRounds key={pool.map(set=>`${set.id}:${set.words.map(word=>word.id).join(",")}`).join("|")} sets={pool} child={child} activity={activity} onMistake={item=>onMistake(item,seeds.get(item.word.id))}/>}/>;
}
function MemoryRounds({sets,child,onMistake,activity}:{sets:readonly WordLearningSet[];child:boolean;activity:"memory"|"pairs"|"builder"|"listening"|"letters";onMistake:(item:FallingWord)=>void}){
  const [attempt,setAttempt]=useState(0);
  const unique=memoryWords(sets.flatMap(set=>set.words)),words=activity==="listening"?listeningGameWords(unique):unique,ranges=wordRoundRanges(words.length);
  const [round,nextRound,restart]=useGameRound(words.map(word=>word.id),ranges.length),range=ranges[round];
  if(words.length<(activity==="builder"?1:2))return <p role="status">{activity==="builder"?"Для игры нужны отдельные слова из 3–18 букв, без пробелов и дефисов.":"Для игры нужно хотя бы два разных слова."} Посмотри ещё карточки, добавь слова в колоду или выбери тему.</p>;
  const tasks=words.slice(range.start,range.end);
  const mistake=(id:string)=>{const source=sets.find(set=>set.words.some(word=>word.id===id));const word=source?.words.find(word=>word.id===id);if(source&&word)onMistake({id,word,source,target:true});};
  const label=round+1<ranges.length?"Следующие слова →":"Ещё раз";
  const next=()=>{nextRound();setAttempt(value=>value+1);};
  if(activity==="pairs")return <WordActivityFrame kind="pairs" key={`${round}:${attempt}`}><WordPairs words={words} blocks={ranges.slice(round).map(range=>{const ids=words.slice(range.start,range.end).map(word=>word.id);return {id:`sources:${ids.join(":")}`,title:"Пары",words:ids};})} continuous onMistake={mistake} embedded minimal maxVisible={6} completionLabel="Ещё раз" onComplete={()=>{restart();setAttempt(value=>value+1);}}/></WordActivityFrame>;
  return <><p>Раунд {round+1} / {ranges.length}</p>{(activity==="listening"||activity==="letters")?<WordMiniGame key={`${round}:${attempt}`} words={tasks} mode={activity} compact child={child} onMistake={mistake} completionLabel={label} onComplete={next}/>:activity==="builder"?<WordBuilder key={`${round}:${attempt}`} words={letterGameWords(tasks)} mode="builder" compact child={child} onMistake={mistake} completionLabel={label} onComplete={next}/>:<WordMemory key={`${round}:${attempt}`} words={tasks} child={child} attempt={attempt} onMistake={mistake} completeLabel={label} onComplete={next}/>}</>;
}
