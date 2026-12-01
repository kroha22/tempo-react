"use client";
import {familyCardWords} from "../../content/family-cards";
import {professionWords} from "../../content/identity";
import type {ReadingSource} from "../../content/reading-sources";
import {supplementaryLessonHintChoices} from "../../content/lesson-hint-card-links";
import {studyReviewCardById} from "../study-review/catalog";
import {ReadingCardSave,StudyItemCardSave} from "./ReadingCardSave";

export function FamilyCardHint({pt,source,bridge=false}:{pt:string;source:ReadingSource;bridge?:boolean}){
  const form=pt.normalize("NFC").toLocaleLowerCase("pt-PT");
  const word=familyCardWords.find(row=>row.noun?[row.noun.lemma,row.noun.plural].includes(form):professionWords.find(role=>role.id===row.wordId)?.acceptedAnswers?.pt?.includes(form));
  const choices=bridge&&form==="nome"?["study:lesson-hint:nome-label","study:lesson-hint:nome"].map(id=>{const row=studyReviewCardById.get(id)!;return {studyItemId:id,pt:row.front,ru:row.back};}):word?[word]:supplementaryLessonHintChoices("family",pt);
  return choices.length?<>{choices.length>1&&<p>Выберите значение для карточки:</p>}{choices.map(choice=><div key={`${source.id}:${choice.studyItemId}`} role="group" aria-label={`Карточка: ${choice.ru}`}><p>Карточка: <span lang="pt-PT">{choice.pt}</span> — {choice.ru}</p><StudyItemCardSave choice={choice} source={source}/></div>)}</>:<ReadingCardSave pt={pt} source={source}/>;
}
