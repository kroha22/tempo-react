"use client";
import {createContext,useContext} from "react";
import type {ProfileLearning} from "../../practice/profile-learning";
export type SequenceEvidence={kind:"words"|"chain"|"activity";owner:string};
export const SequenceCompletion=createContext<null|{stamp:(next:ProfileLearning,evidence:SequenceEvidence)=>ProfileLearning;exit:()=>void;label:string}>(null);
export function useSequenceCompletion(){return useContext(SequenceCompletion);}
export function SequenceWordBar(){const sequence=useSequenceCompletion();return sequence?<nav aria-label="Последовательная подборка" className="learning-navigation"><small>{sequence.label}</small><button type="button" className="learning-source-back" onClick={sequence.exit}>К подборке</button></nav>:null;}
