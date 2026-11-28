"use client";
import {supplementaryLessonHint,type SupplementaryHintOwner} from "../../content/lesson-hint-card-links";
import type {ReadingSource} from "../../content/reading-sources";
import {StudyItemCardSave} from "./ReadingCardSave";

export function SupplementaryLessonHint({owner,pt,source}:{owner:SupplementaryHintOwner;pt:string;source:ReadingSource}){
  const choice=supplementaryLessonHint(owner,pt);
  return choice?<StudyItemCardSave key={`${source.id}:${choice.studyItemId}`} choice={choice} source={source}/>:null;
}
