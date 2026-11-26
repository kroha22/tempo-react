import type {VocabularyWord} from "../content/vocabulary-model";
import {calendarDays,calendarMonths} from "../content/calendar";
import {foodSortingCategory} from "../content/food-sorting";
import {spaceWords} from "../content/space-vocabulary";
import {placementTasks,directionWords,dictationTasks} from "../content/spatial-practice";
import {searchWords} from "./word-search";
import {wordRoundRanges} from "./word-learning-session";

export const extraGameTitles={sorting:"Сортировка еды",sequence:"По порядку",writing:"Написать",search:"Поиск слов",placement:"Расставить",dictation:"Рисовать",paper:"Бумажная гармошка"} as const;
export type ExtraWordGame=keyof typeof extraGameTitles;
export const isExtraWordGame=(value:string):value is ExtraWordGame=>Object.hasOwn(extraGameTitles,value);
const key=(text:string)=>text.normalize("NFC").trim().toLocaleLowerCase("pt-PT");
export function spatialSourceWord(word:VocabularyWord){return spaceWords.find(candidate=>candidate.id===word.id||key(candidate.label)===key(word.label));}
export function extraWordEligible(game:ExtraWordGame,word:VocabularyWord){
  if(game==="sorting")return !!foodSortingCategory(word);
  if(game==="sequence")return [...calendarDays,...calendarMonths].some(([pt])=>pt===word.label);
  if(game==="search")return searchWords([word]).length>0;
  if(game==="placement")return placementTasks.some(task=>task.wordId===spatialSourceWord(word)?.id);
  if(game==="dictation")return Object.values(directionWords).some(candidate=>candidate.id===spatialSourceWord(word)?.id);
  return !!word.label.trim()&&!!word.translation.trim();
}
export function extraGameBatches(game:ExtraWordGame,words:readonly VocabularyWord[]){
  const groups=game==="sequence"?[calendarDays,calendarMonths].map(rows=>rows.flatMap(([pt])=>words.filter(word=>word.label===pt))):[[...words]];
  return groups.filter(group=>group.length>=(game==="sequence"?2:1)).flatMap(group=>wordRoundRanges(group.length).map(range=>group.slice(range.start,range.end)));
}
export function placementSourceTasks(words:readonly VocabularyWord[]){return placementTasks.flatMap(task=>{const word=words.find(word=>spatialSourceWord(word)?.id===task.wordId);return word?[{...task,wordId:word.id}]:[];});}
export function dictationSourceTasks(words:readonly VocabularyWord[]){const ids=new Set(words.map(word=>spatialSourceWord(word)?.id));return dictationTasks.filter(task=>task.commands.every(command=>ids.has(directionWords[command.direction].id)));}
