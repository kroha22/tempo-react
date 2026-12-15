"use client";
import {createContext,useContext} from "react";
import type {ProfileLearning} from "../../practice/profile-learning";
export type SequenceEvidence={kind:"words"|"chain"|"activity";owner:string};
export type GrammarSequenceBridge={lessonId:string;pending?:{sessionId:string;completedAt:number};bind:(sessionId:string)=>boolean;prepare:(sessionId:string,completedAt:number)=>number|undefined;acknowledge:(sessionId:string,completedAt:number,result:"demonstrated"|"partial"|"not_yet")=>boolean};
export const SequenceCompletion=createContext<null|{stamp:(next:ProfileLearning,evidence:SequenceEvidence)=>ProfileLearning;exit:()=>void;label:string;blocked?:boolean;grammar?:GrammarSequenceBridge}>(null);
export function useSequenceCompletion(){return useContext(SequenceCompletion);}
export function SequenceWordBar(){const sequence=useSequenceCompletion();return sequence?<nav aria-label="Последовательная подборка" className="learning-navigation"><small>{sequence.label}</small><button type="button" disabled={sequence.blocked} onClick={sequence.exit}>К подборке</button></nav>:null;}
