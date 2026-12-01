"use client";
import {familyPhraseChain} from "../content/family-phrase-chain";
import {PhraseChainPractice} from "./PhraseChainPractice";
/** Compatibility entry: family URL, IDs and saved rows retain their existing contract. */
export function FamilyPhraseChain({onBack}:{onBack:()=>void}){return <PhraseChainPractice chain={familyPhraseChain} onBack={onBack}/>;}
