import {gramaticaVocabulary} from "./gramatica-vocabulary.ts";
import type {ReadingSource} from "./reading-sources.ts";

/** Navigation bindings only: no new words, exercise IDs or result writers. */
export type LessonWordPractice={
  id:string;
  setId:string;
  source:ReadingSource;
  studyItemIds:readonly string[];
};
export const introductionWordPractice:LessonWordPractice={
  id:"b01",setId:"book:u1:0",
  source:{id:"lesson:introduction:words-u01",title:"Знакомство · слова «Кто и откуда»",href:"/learning/introduction?phase=words"},
  studyItemIds:gramaticaVocabulary.filter(word=>word.units.includes(1)).map(word=>word.studyItemId),
};
export const lessonWordPracticeFor=(id:string|null)=>id===introductionWordPractice.id?introductionWordPractice:undefined;
export const lessonWordPracticeHref=(binding:LessonWordPractice)=>`/learning/quick-words?lesson=${encodeURIComponent(binding.id)}`;
