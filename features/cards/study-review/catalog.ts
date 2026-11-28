import {politenessCardWords,politenessCardId} from "../../content/politeness-card-content.ts";
import {greetingCardWords,greetingCardId} from "../../content/greeting-card-content.ts";
import {legacySrsWords} from "../../content/legacy-srs.ts";
import { gramaticaVocabulary, vocabularyFront, vocabularyHref } from "../../content/gramatica-vocabulary.ts";
import { gramaticaLessons,allGramaticaLessons } from "../../content/gramatica-ativa.ts";
import { verbCards } from "../data/verb-cards.ts";
import { hasLowerPresentationPriority } from "../scheduler.ts";
import {readingStudyItems,readingRu,readingCardChoices} from "../../content/reading-cards.ts";
import {grammarReading,grammarReadingGlossary} from "../../content/grammar-reading.ts";
import {timeDayWords} from "../../content/time-day.ts";
import {familyCardWords} from "../../content/family-cards.ts";
import {foodProductWords} from "../../content/food-cards.ts";
import {bodyCardWords} from "../../content/body-cards.ts";
import {homeCardWords} from "../../content/home-cards.ts";
import {supplementaryWordMeanings,supplementaryWordCardId} from "../../content/supplementary-word-card-content.ts";
import {reviewedNounMorphology,nounMorphologyCardId,nounMorphologyFront} from "../../content/noun-card-morphology.ts";

export type StudyReviewCard = {
  studyItemId: string; front: string; back: string; examples: { pt: string; ru: string }[]; units: number[]; lowerPriority: boolean; usageNote?:string;
};
const cards = new Map<string, StudyReviewCard>();
const frequencyByInfinitive = new Map(verbCards.map((card) => [card.pt, card]));
for (const entry of gramaticaVocabulary) {
  const frequency = entry.partOfSpeech === "verb" ? frequencyByInfinitive.get(entry.lemma) : undefined;
  cards.set(entry.studyItemId, { studyItemId: entry.studyItemId, front: vocabularyFront(entry), back: entry.translation, examples: entry.examples, units: [...entry.units], lowerPriority: frequency ? hasLowerPresentationPriority(frequency) : false });
}
for (const lesson of gramaticaLessons) for (const word of lesson.vocabulary) {
  const studyItemId = `study:chunk:ga1:${word.slug}`;
  const existing = cards.get(studyItemId);
  if (existing) { existing.units = [...new Set([...existing.units, lesson.unit])].sort((a, b) => a - b); continue; }
  cards.set(studyItemId, { studyItemId, front: word.pt, back: word.ru, examples: [{ pt: word.example, ru: word.exampleRu }], units: [lesson.unit], lowerPriority: false });
}
for(const item of readingStudyItems){
  const text=item.display.type==="chunk"?item.display.text:"";
  cards.set(item.id,{studyItemId:item.id,front:text,back:readingRu[item.display.translationKey],examples:[],units:[],lowerPriority:false});
}
// Add explanation appearances without removing the dictionary's original 54-unit links.
for(const lesson of allGramaticaLessons){
  const reading=grammarReading[lesson.slug];if(!reading)continue;
  const text=`${reading.goal} ${reading.rule} ${lesson.examples.map(example=>example.pt).join(" ")}`;
  for(const form of Object.keys(grammarReadingGlossary)){
    const escaped=form.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    if(!new RegExp(`(?<![\\p{L}])${escaped}(?![\\p{L}])`,"iu").test(text))continue;
    for(const choice of readingCardChoices(form)){const card=cards.get(choice.studyItemId);if(card&&!card.units.includes(lesson.unit))card.units.push(lesson.unit);}
  }
}
for(const word of timeDayWords.filter(word=>!word.reused)){
  const frequency=frequencyByInfinitive.get(word.pt);
  cards.set(word.studyItemId,{studyItemId:word.studyItemId,front:word.pt,back:word.ru,examples:[word.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false});
}
for(const word of familyCardWords.filter(word=>!word.reused)){
  cards.set(word.studyItemId,{studyItemId:word.studyItemId,front:word.pt,back:word.ru,examples:[word.example],units:[],lowerPriority:false});
}
for(const word of foodProductWords){
  cards.set(word.studyItemId,{studyItemId:word.studyItemId,front:word.pt,back:word.ru,examples:[word.example],units:[],lowerPriority:false,...(word.usageNote?{usageNote:word.usageNote}:{})});
}
for(const word of bodyCardWords.filter(word=>!word.reused)){
  cards.set(word.studyItemId,{studyItemId:word.studyItemId,front:word.pt,back:word.ru,examples:[word.example],units:[],lowerPriority:false});
}
for(const word of homeCardWords){
  if(cards.has(word.studyItemId))continue;
  cards.set(word.studyItemId,{studyItemId:word.studyItemId,front:word.pt,back:word.ru,examples:[word.example],units:[],lowerPriority:false});
}
for(const word of legacySrsWords){
  if(cards.has(word.studyItemId))continue;
  const frequency=word.infinitive?frequencyByInfinitive.get(word.infinitive):undefined;
  cards.set(word.studyItemId,{studyItemId:word.studyItemId,front:word.pt,back:word.ru,examples:[word.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false});
}
for(const row of supplementaryWordMeanings){
  const studyItemId=supplementaryWordCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate supplementary word: ${studyItemId}`);
  const front=row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front,back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of reviewedNounMorphology){
  const studyItemId=nounMorphologyCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate noun morphology: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:nounMorphologyFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of greetingCardWords){
  const studyItemId=greetingCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate greeting: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of politenessCardWords){
  const studyItemId=politenessCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate politeness: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
export const studyReviewCards = [...cards.values()];
export const studyReviewCardById = new Map(cards);
export const reviewHref = (unit?: number) => `/learning/gramatica-ativa/review${unit ? `/u${String(unit).padStart(2, "0")}` : ""}`;
export { vocabularyHref };
