"use client";
import {useId,type RefObject} from "react";
import {normalizeGrammarAnswer,type GrammarTask} from "../content/gramatica-ativa";

/** Choices keep the same authored answer and persistence contract as typed tasks. */
export function PhraseAnswerOptions({task,answer,disabled,onChange,inputRef}:{task:GrammarTask;answer:string;disabled:boolean;onChange:(answer:string)=>void;inputRef?:RefObject<HTMLInputElement|null>}){
  const name=useId();
  if(!task.options)return null;
  return <fieldset disabled={disabled} className="phrase-chain-choices"><legend>Выбери один вариант</legend>{task.options.map((option,i)=><label key={option}><input ref={i===0?inputRef:undefined} type="radio" name={name} value={option} checked={normalizeGrammarAnswer(answer)===normalizeGrammarAnswer(option)} onChange={()=>onChange(option)}/><span lang="pt-PT">{option}</span></label>)}</fieldset>;
}
