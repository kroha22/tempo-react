"use client";
import type {SharedWordPractice} from "../content/shared-word-practice";
import {VocabularyWriting} from "./VocabularyWriting";
import {WordPairs} from "./WordPairs";

/** Both entries use the same words, full-set accent context and original result owners. */
export function SharedVocabularyPractice({practice,kind,active=true,compact=false,onComplete}:{practice:SharedWordPractice;kind:"writing"|"pairs";active?:boolean;compact?:boolean;onComplete?:()=>void}){
  return kind==="writing"
    ?<VocabularyWriting words={practice.words} title={practice.title} active={active} compact={compact} scoreLabel="С первой попытки"/>
    :<WordPairs words={practice.words} blocks={[practice.pairs]} embedded minimal maxVisible={3} onComplete={onComplete} completionLabel="К письму"/>;
}
