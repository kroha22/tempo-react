import {workshopWords} from "./workshop-words";
import {quickWordSets} from "./quick-word-sets";
import {sceneWords} from "./picture-scenes";
import {reviewedNounMorphology} from "./noun-card-morphology";
import type {WordLearningSet} from "./word-learning-library";

/** Exact existing identities, shared by adult and child presentation. */
function wordFrom(id:string){
  if(id.startsWith("study:"))return workshopWords([id])[0];
  const word=[...quickWordSets.flatMap(set=>set.words),...sceneWords].find(word=>word.id===id);
  if(!word)throw new Error(`Missing FigJam word owner: ${id}`);
  const noun=reviewedNounMorphology.find(noun=>noun.wordIds.includes(id));
  return noun&&!noun.pluralOnly?{...word,noun:{lemma:noun.lemma,article:noun.article,plural:noun.plural,pluralArticle:noun.pluralArticle},example:noun.example}:word;
}
export const classPreparationWords=["scene-word:a-mochila","study:ga1:noun:caderno:entry","scene-word:o-lapis","study:ga1:noun:caneta:entry","scene-word:a-borracha","school:request:pencil","school:request:repeat"].map(wordFrom);
export const weatherPreparationWords=["scene-word:o-casaco","scene-word:o-guarda-chuva","scene-word:as-botas","scene-word:a-chuva"].map(wordFrom);
export const figjamWordSets:readonly WordLearningSet[]=[
  {id:"application:class-materials",pt:"Preparar o material para a aula",title:"Вещи и просьбы для занятия",cue:"Готовимся к занятию",words:classPreparationWords,kind:"words",audience:"all",origin:"topics",aliases:["application:class-materials"]},
  {id:"application:weather-items",pt:"O tempo e as coisas",title:"Погода и нужные вещи",cue:"Выбираем вещи по прогнозу",words:weatherPreparationWords,kind:"words",audience:"all",origin:"topics",aliases:["application:weather-items"]},
];
