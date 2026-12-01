"use client";
import {supplementaryLessonHintChoices,type SupplementaryHintOwner} from "../../content/lesson-hint-card-links";
import type {ReadingSource} from "../../content/reading-sources";
import {StudyItemCardSave} from "./ReadingCardSave";

export function SupplementaryLessonHint({owner,pt,source}:{owner:SupplementaryHintOwner;pt:string;source:ReadingSource}){
  const choices=supplementaryLessonHintChoices(owner,pt);
  return choices.length?<>{choices.length>1&&<p>Выберите значение для карточки:</p>}{choices.map(choice=><div role="group" aria-label={`Карточка: ${choice.ru}`} key={`${source.id}:${choice.studyItemId}`}><p>Карточка: <span lang="pt-PT">{choice.pt}</span> — {choice.ru}</p><StudyItemCardSave choice={choice} source={source}/></div>)}</>:null;
}
