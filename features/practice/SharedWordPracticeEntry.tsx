"use client";
import {useContext,useState} from "react";
import type {SharedWordPractice} from "../content/shared-word-practice";
import {SharedVocabularyPractice} from "./SharedVocabularyPractice";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {LearningViewVisible} from "./LearningViewVisibility";
import {familyPhraseChainHref} from "../content/family-phrase-source";

/** No wordSession writes: the old merged collection keeps its continuation unchanged. */
export function SharedWordPracticeEntry({practice,onBack}:{practice:SharedWordPractice;onBack:()=>void}){
  const [kind,setKind]=useState<"writing"|"pairs">("writing");
  const visible=useContext(LearningViewVisible);
  return <section className="shared-word-practice shared-word-practice-results" aria-label={`Практика слов: ${practice.title}`}>
    <h1 tabIndex={-1}>{practice.title} · {practice.words.length} слов</h1>
    <p><LegacyLessonLink className="learning-source-back" href={familyPhraseChainHref}>Строим фразы · семья →</LegacyLessonLink></p>
    <div className="card-filters" role="group" aria-label="Способ практики">{(["writing","pairs"] as const).map(value=><button type="button" key={value} aria-pressed={kind===value} onClick={()=>setKind(value)}>{value==="writing"?"Написать":"Пары"}</button>)}</div>
    <div hidden={kind!=="writing"}><SharedVocabularyPractice practice={practice} kind="writing" active={visible&&kind==="writing"} compact/></div>
    <div hidden={kind!=="pairs"}><SharedVocabularyPractice practice={practice} kind="pairs" active={visible&&kind==="pairs"} onComplete={()=>setKind("writing")}/></div>
    <p><button type="button" className="learning-source-back" onClick={onBack}>Вернуться к источнику</button></p>
    <p><LegacyLessonLink className="learning-source-back" href={practice.lessonHref}>К уроку: {practice.title} →</LegacyLessonLink></p>
  </section>;
}
