import type {SaveStudyItemInput} from "../learning/progress/contracts.ts";
import type {WordLearningSet} from "./word-learning-library.ts";
import {familyCardWords} from "./family-cards.ts";
import {foodProductWords} from "./food-cards.ts";
import {bodyCardWords} from "./body-cards.ts";
import {homeCardWords} from "./home-cards.ts";
import {timeDayWords} from "./time-day.ts";
import {studyReviewCardById} from "../cards/study-review/catalog.ts";
import {wordPracticeSource,wordSetSourceContext} from "./word-card-source.ts";
import {reviewedWordCardTarget} from "./reviewed-word-card-links.ts";

export function wordSetSaveTargets(set:WordLearningSet):Omit<SaveStudyItemInput,"clientEventId">[]{
  if(set.unit)return set.words.map(word=>({studyItemId:word.id,sourceType:"topic",sourceId:"course:ga1:pt-pt",sourceContextId:`unit:ga1:u${String(set.unit).padStart(2,"0")}`}));
  const bridges=[...familyCardWords.map(word=>({...word,sourceId:`lesson:family:${word.topic}`})),...foodProductWords.map(word=>({...word,sourceId:`lesson:food:${word.topic}`})),...bodyCardWords.map(word=>({...word,sourceId:`lesson:body:${word.topic}`})),...homeCardWords.map(word=>({...word,sourceId:`lesson:home:${word.topic}`})),...timeDayWords.map(word=>({...word,sourceId:`lesson:time-day:${word.topic}`}))];
  return set.words.flatMap<Omit<SaveStudyItemInput,"clientEventId">>(word=>{
    const bridge=bridges.find(row=>row.wordId===word.id||row.studyItemId===word.id);
    if(bridge)return [{studyItemId:bridge.studyItemId,sourceType:"lesson" as const,sourceId:bridge.sourceId,sourceContextId:wordSetSourceContext(set.id)}];
    // Exact authored identity only. Never infer a sense from spelling or translation.
    const target=reviewedWordCardTarget(word.id)??word.id;
    return studyReviewCardById.has(target)?[{studyItemId:target,sourceType:"topic" as const,sourceId:wordPracticeSource.id,sourceContextId:wordSetSourceContext(set.id)}]:[];
  });
}
