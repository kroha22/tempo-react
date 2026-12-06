"use client";
import {createContext,useContext,useState} from "react";
import {useProfileLearning} from "./profile-learning";
import {mergeGameContexts} from "./word-game-context";
import type {CatchSource} from "./catch-word-sources";
export const GameRoundContext=createContext<{game:string;source:CatchSource;selected:string[]}|null>(null);
/** Restore a round only for the same ordered pool. Answers and unfinished boards restart. */
export function useGameRound(ids:readonly string[],count:number){
  const context=useContext(GameRoundContext),learner=useProfileLearning();
  let hash=2166136261;for(const char of JSON.stringify(ids))hash=Math.imul(hash^char.charCodeAt(0),16777619);
  const pool=`${ids.length}:${hash>>>0}`;
  const saved=learner?.learning.wordGames?.find(row=>row.game===context?.game);
  const [position,setPosition]=useState(()=>saved?.pool===pool?saved.round:0);
  const round=Math.min(position,Math.max(0,count-1));
  function move(value:number){setPosition(value);if(context)learner?.update(current=>({...current,wordGames:mergeGameContexts(current.wordGames,[{...context,round:value,pool,updatedAt:Date.now()}])}));}
  function next(){move(round+1<count?round+1:0);}
  function restart(){move(0);}
  return [round,next,restart] as const;
}
