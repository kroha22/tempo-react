import {lessonHintMeanings,lessonHintFront} from "../../content/lesson-hint-card-content.ts";
import {recognisableEntries,recognisableId,recognisableFront} from "../../content/recognisable-words.ts";
import {presentFormMeanings,presentFormCardId} from "../../content/present-form-card-content.ts";
import {schoolFriendCardWords,schoolFriendCardId} from "../../content/school-friend-card-content.ts";
import {schoolActionCardWords,schoolActionCardId} from "../../content/school-action-card-content.ts";
import {schoolRequestCardWords,schoolRequestCardId} from "../../content/school-request-card-content.ts";
import {readingContrastMeanings,readingContrastCardId,readingContrastFront} from "../../content/reading-contrast-card-content.ts";
import {shoppingServiceMeanings,shoppingServiceCardId,shoppingServiceFront} from "../../content/shopping-service-card-content.ts";
import {actionChangeMeanings,actionChangeCardId,actionChangeFront} from "../../content/action-change-card-content.ts";
import {studyDecisionMeanings,studyDecisionCardId,studyDecisionFront} from "../../content/study-decision-card-content.ts";
import {relationsMeanings,relationsCardId,relationsFront} from "../../content/relations-card-content.ts";
import {cooperationMeanings,cooperationCardId,cooperationFront} from "../../content/cooperation-card-content.ts";
import {movementTravelMeanings,movementTravelCardId,movementTravelFront} from "../../content/movement-travel-card-content.ts";
import {homeTechMeanings,homeTechCardId,homeTechFront} from "../../content/home-tech-card-content.ts";
import {healthBodyMeanings,healthBodyCardId,healthBodyFront} from "../../content/health-body-card-content.ts";
import {foodExpansionMeanings,foodExpansionCardId,foodExpansionFront} from "../../content/food-expansion-card-content.ts";
import {spatialCardWords,spatialCardId} from "../../content/spatial-card-content.ts";
import {calendarOrderCardWords,calendarOrderCardId,calendarOrderCardFront} from "../../content/calendar-order-card-content.ts";
import {colorCardWords,colorCardId,colorCardFront} from "../../content/color-card-content.ts";
import {shopCafeCardWords,shopCafeCardId} from "../../content/shop-cafe-card-content.ts";
import {meetingCardWords,meetingCardId} from "../../content/meeting-card-content.ts";
import {smallTalkCardWords,smallTalkCardId} from "../../content/small-talk-card-content.ts";
import {everydayRequestCardWords,everydayRequestCardId} from "../../content/everyday-request-card-content.ts";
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
for(const row of everydayRequestCardWords){
  const studyItemId=everydayRequestCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate everyday request: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of smallTalkCardWords){
  const studyItemId=smallTalkCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate small talk: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of meetingCardWords){
  const studyItemId=meetingCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate meeting: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of shopCafeCardWords){
  const studyItemId=shopCafeCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate shop/cafe: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of colorCardWords){
  const studyItemId=colorCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate colour: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:colorCardFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of calendarOrderCardWords){
  const studyItemId=calendarOrderCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate calendar/order: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:calendarOrderCardFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of spatialCardWords){
  const studyItemId=spatialCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate spatial expression: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of foodExpansionMeanings){
  const studyItemId=foodExpansionCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate food expansion: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:foodExpansionFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of healthBodyMeanings){
  const studyItemId=healthBodyCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate health/body: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:healthBodyFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of homeTechMeanings){
  const studyItemId=homeTechCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate home/tech: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:homeTechFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of movementTravelMeanings){
  const studyItemId=movementTravelCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate movement/travel: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:movementTravelFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of cooperationMeanings){
  const studyItemId=cooperationCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate cooperation: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:cooperationFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of relationsMeanings){
  const studyItemId=relationsCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate relations: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:relationsFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of studyDecisionMeanings){
  const studyItemId=studyDecisionCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate study/decision: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:studyDecisionFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of actionChangeMeanings){
  const studyItemId=actionChangeCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate action/change: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:actionChangeFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of shoppingServiceMeanings){
  const studyItemId=shoppingServiceCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate shopping/service: ${studyItemId}`);
  const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
  cards.set(studyItemId,{studyItemId,front:shoppingServiceFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
for(const row of readingContrastMeanings){
  const studyItemId=readingContrastCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate reading contrast: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:readingContrastFront(row),back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of schoolRequestCardWords){
  const studyItemId=schoolRequestCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate school request: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of schoolActionCardWords){
  const studyItemId=schoolActionCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate school action: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of schoolFriendCardWords){
  const studyItemId=schoolFriendCardId(row.key);
  if(cards.has(studyItemId))throw new Error(`Duplicate school friend: ${studyItemId}`);
  cards.set(studyItemId,{studyItemId,front:row.pt,back:row.ru,examples:[row.example],units:[],lowerPriority:false,usageNote:row.note});
}
for(const row of presentFormMeanings){
 const studyItemId=presentFormCardId(row.key);
 if(cards.has(studyItemId))throw new Error(`Duplicate present-form sense: ${studyItemId}`);
 const frequency=frequencyByInfinitive.get(row.lemma);
 cards.set(studyItemId,{studyItemId,front:row.lemma,back:row.ru,examples:[row.example],units:[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,usageNote:row.note});
}
// Enrich saved reading identities in place; a typed paradigm must never create a second review.
for(const row of lessonHintMeanings){
 const old=cards.get(row.id);
 if(old&&!row.id.startsWith("study:reading:"))throw new Error(`Duplicate lesson-hint identity: ${row.id}`);
 const frequency=row.partOfSpeech==="verb"?frequencyByInfinitive.get(row.lemma):undefined;
 cards.set(row.id,{studyItemId:row.id,front:lessonHintFront(row),back:row.ru,examples:[row.example],units:old?.units??[],lowerPriority:frequency?hasLowerPresentationPriority(frequency):false,...(row.note?{usageNote:row.note}:{})});
}
for(const row of recognisableEntries){if(row.reuseId&&!row.reuseId.startsWith("study:reading:"))continue;const studyItemId=recognisableId(row),old=cards.get(studyItemId);if(old&&!row.reuseId)throw new Error(`Duplicate recognisable target: ${studyItemId}`);cards.set(studyItemId,{studyItemId,front:recognisableFront(row),back:row.ru,examples:[row.example],units:old?.units??[],lowerPriority:old?.lowerPriority??false,usageNote:row.group==="ista"?"О человеке: o/a; множественное число -istas. Артикль выбираем по человеку.":"Английское сходство помогает узнать слово, но значение проверяется в контексте."});}
export const studyReviewCards = [...cards.values()];
export const studyReviewCardById = new Map(cards);
export const reviewHref = (unit?: number) => `/learning/gramatica-ativa/review${unit ? `/u${String(unit).padStart(2, "0")}` : ""}`;
export { vocabularyHref };
