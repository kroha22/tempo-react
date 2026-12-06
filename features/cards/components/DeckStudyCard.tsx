"use client";
import {useState,type ReactNode,type Ref} from "react";
import {CardSpeechButton} from "./CardSpeechButton";
import type {VocabularyWord} from "../../content/vocabulary-model";
import {VocabularyIllustration} from "../../practice/VocabularyIllustration";

/** Card presentation only; the caller owns flipping, ratings and saved progress. */
export function DeckStudyCard({front,back,flipped,onFlip,disabled=false,busy=false,image,buttonRef}:{front:string;back:string;flipped:boolean;onFlip:()=>void;disabled?:boolean;busy?:boolean;image?:ReactNode;buttonRef?:Ref<HTMLButtonElement>}){
  return <div className="word-deck-card vocabulary-card-glass" data-tone="0"><button ref={buttonRef} type="button" className="vocabulary-flashcard" aria-label={flipped?"Показать португальское слово":"Показать ответ"} aria-pressed={flipped} disabled={disabled} aria-busy={busy} onClick={onFlip}><small>{flipped?"Русский":"Português"}</small>{image&&<span className="word-deck-art" aria-hidden="true">{image}</span>}<strong lang={flipped?"ru":"pt-PT"}>{flipped?back:front}</strong><span className="vocabulary-tap-hint">Нажми, чтобы перевернуть</span></button><div className="vocabulary-card-speaker"><CardSpeechButton text={front} disabled={busy}/></div></div>;
}

export function DeckCardSequence({words,initialSession,onSessionChange,renderRating,renderDetails}:{words:readonly VocabularyWord[];initialSession:{index:number;viewed:readonly string[]};onSessionChange:(index:number,viewed:string[])=>void;renderRating:(word:VocabularyWord)=>ReactNode;renderDetails?:(word:VocabularyWord)=>ReactNode}){
  const [index,setIndex]=useState(()=>Math.max(0,Math.min(words.length-1,initialSession.index))),[flipped,setFlipped]=useState(false),[viewed,setViewed]=useState([...initialSession.viewed]);
  const word=words[index];
  function move(next:number){setIndex(next);setFlipped(false);onSessionChange(next,viewed);}
  return <section className="deck-card-sequence"><p className="deck-card-position" aria-live="polite">{index+1} / {words.length}</p><div className="deck-card-frame has-arrows"><button type="button" className="deck-card-arrow" aria-label="Предыдущая карточка" disabled={index===0} onClick={()=>move(index-1)}>‹</button><DeckStudyCard front={word.label} back={word.translation} flipped={flipped} onFlip={()=>{if(!flipped){const next=[...new Set([...viewed,word.id])];setViewed(next);onSessionChange(index,next);}setFlipped(value=>!value);}} image={word.illustration?<VocabularyIllustration illustration={word.illustration}/>:undefined}/><button type="button" className="deck-card-arrow" aria-label="Следующая карточка" onClick={()=>move((index+1)%words.length)}>›</button></div>{flipped&&renderRating(word)}{flipped&&renderDetails?.(word)}</section>;
}
