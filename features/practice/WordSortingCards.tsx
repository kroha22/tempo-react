"use client";
import {useLayoutEffect,useRef,useState,type ReactNode} from "react";
import type {VocabularyWord} from "../content/vocabulary-model";
import type {WordLearningSet} from "../content/word-learning-library";
import type {ReviewGrade} from "../cards/scheduler";
import {wordCardMeaningChoices} from "../content/reviewed-word-card-meanings";
import {useProfileLearning} from "./profile-learning";
import {WordSortRating} from "./PersonalWordReview";
import {SaveWordSet} from "./SaveWordSet";
import {VocabularyIllustration} from "./VocabularyIllustration";
import {CompactIcon} from "../../shared/ui/CompactIcon";
import styles from "./WordSortingCards.module.css";

/** Recognition layout only. Existing rating and continuation owners perform the writes. */
export function WordSortingCards({words,set,initialViewed,onClassified,onComplete}:{words:readonly VocabularyWord[];set:WordLearningSet;initialViewed:readonly string[];onClassified:(id:string,grade?:ReviewGrade)=>boolean;onComplete:()=>void}){
  const learner=useProfileLearning();
  const [processed,setProcessed]=useState(()=>words.filter(word=>initialViewed.includes(word.id)).map(word=>word.id));
  const initialCount=useRef(processed.length);
  const [selectedId,setSelected]=useState<string|null>(null),[meaningOpen,setMeaningOpen]=useState(false);
  const [pending,setPending]=useState<{id:string;grade?:ReviewGrade}|null>(null);
  const top=useRef<HTMLButtonElement>(null),board=useRef<HTMLDivElement>(null),complete=useRef<HTMLButtonElement>(null);
  const remaining=words.filter(word=>!processed.includes(word.id));
  const selected=remaining.find(word=>word.id===selectedId);
  useLayoutEffect(()=>{if(selectedId)top.current?.focus({preventScroll:true});else if(processed.length>initialCount.current)(board.current?.querySelector<HTMLButtonElement>('button[data-word-sort-card]')??complete.current)?.focus({preventScroll:true});},[selectedId,processed.length]);
  function classified(id:string,grade?:ReviewGrade){
    if(!onClassified(id,grade)){setPending({id,grade});return;}
    setPending(null);setProcessed(current=>[...new Set([...current,id])]);setSelected(null);setMeaningOpen(false);
  }
  function layout(choose:(grade:ReviewGrade)=>void,disabled:boolean,feedback:ReactNode=null){
    const locked=disabled||!!pending;
    return <div className={styles.sorter}>
      <button ref={top} type="button" className={styles.known} disabled={!selected||locked} onClick={()=>choose(2)} aria-label={selected?`Уже знаю: ${selected.label}`:"Уже знаю"}><span aria-hidden="true">↑</span> Уже знаю</button>
      <div ref={board} className={styles.board} aria-label="Слова для знакомства">{remaining.slice(0,4).map(word=><button type="button" data-word-sort-card key={word.id} className={styles.word} aria-pressed={selectedId===word.id} disabled={locked} onClick={()=>{setSelected(word.id);setMeaningOpen(false);}}><span className={styles.art} aria-hidden="true">{word.illustration?<VocabularyIllustration illustration={word.illustration}/>:<CompactIcon name="words"/>}</span><strong lang="pt-PT">{word.label}</strong>{selectedId===word.id&&<small lang="ru">{word.translation}</small>}</button>)}</div>
      <button type="button" className={styles.learn} disabled={!selected||locked} onClick={()=>choose(0)} aria-label={selected?`Хочу выучить: ${selected.label}`:"Хочу выучить"}><span aria-hidden="true">↓</span> Хочу выучить</button>
      <div className={styles.feedback}>{feedback}{pending&&<p role="alert">Продолжение не сохранено. <button type="button" onClick={()=>classified(pending.id,pending.grade)}>Повторить сохранение продолжения</button></p>}</div>
    </div>;
  }
  const header=<div className={styles.heading}><p>Выбери слово, затем нажми верхнюю или нижнюю кнопку.</p><span>{processed.length} / {words.length}</span></div>;
  if(!remaining.length)return <section className={styles.root} aria-label="Знакомство со словами"><p role="status">Слова просмотрены · {words.length} / {words.length}</p><button ref={complete} type="button" className={styles.continue} onClick={onComplete}>Продолжить →</button></section>;
  if(!selected)return <section className={styles.root} aria-label="Знакомство со словами">{header}{layout(()=>{},false)}</section>;
  if(wordCardMeaningChoices(selected.id).length)return <section className={styles.root} aria-label="Знакомство со словами">{header}{layout(grade=>{if(grade===2)classified(selected.id);else setMeaningOpen(true);},meaningOpen)}{meaningOpen&&<div className={styles.meanings}><SaveWordSet set={{...set,words:[selected]}}/><button type="button" onClick={()=>classified(selected.id)}>Продолжить без оценки →</button></div>}</section>;
  if(!learner)return <section className={styles.root} aria-label="Знакомство со словами">{header}{layout(grade=>classified(selected.id,grade),false)}</section>;
  return <section className={styles.root} aria-label="Знакомство со словами">{header}<WordSortRating key={selected.id} word={selected} set={set} onRated={grade=>classified(selected.id,grade)}>{({choose,disabled,feedback})=>layout(choose,disabled,feedback)}</WordSortRating></section>;
}
