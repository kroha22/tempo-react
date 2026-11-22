"use client";
import {useState} from "react";
import type {WordLearningSet} from "../content/word-learning-library";
import type {PersonalWordSeed} from "./personal-word-deck";
import type {FallingWord} from "./falling-word-round";
import {CatchWordSources} from "./CatchWordSources";
import {WordMemory} from "./WordMemory";
import {memoryWords} from "./word-memory";
import {wordRoundRanges} from "./word-learning-session";

export function MemoryWordSources({sets,child,onMistake}:{sets:readonly WordLearningSet[];child:boolean;onMistake:(item:FallingWord,seed?:PersonalWordSeed)=>void}){
  return <CatchWordSources sets={sets} onMistake={onMistake} game="memory" renderMemory={(pool,seeds)=><MemoryRounds key={pool.map(set=>`${set.id}:${set.words.map(word=>word.id).join(",")}`).join("|")} sets={pool} child={child} onMistake={item=>onMistake(item,seeds.get(item.word.id))}/>}/>;
}
function MemoryRounds({sets,child,onMistake}:{sets:readonly WordLearningSet[];child:boolean;onMistake:(item:FallingWord)=>void}){
  const [round,setRound]=useState(0),[attempt,setAttempt]=useState(0);
  const words=memoryWords(sets.flatMap(set=>set.words)),ranges=wordRoundRanges(words.length),range=ranges[round];
  if(words.length<2)return <p role="status">Для «Мемори» нужно хотя бы два разных слова. Посмотри ещё карточки, добавь слова в колоду или выбери тему.</p>;
  const tasks=words.slice(range.start,range.end);
  return <><p>Раунд {round+1} / {ranges.length}</p><WordMemory key={`${round}:${attempt}`} words={tasks} child={child} attempt={attempt} onMistake={id=>{const source=sets.find(set=>set.words.some(word=>word.id===id));const word=source?.words.find(word=>word.id===id);if(source&&word)onMistake({id,word,source,target:true});}} completeLabel={round+1<ranges.length?"Следующие слова →":"Ещё раз"} onComplete={()=>{setRound(value=>value+1<ranges.length?value+1:0);setAttempt(value=>value+1);}}/></>;
}
