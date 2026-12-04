import {familyCardWords} from "../content/family-cards.ts";
import {foodProductWords} from "../content/food-cards.ts";
import {bodyCardWords} from "../content/body-cards.ts";
import {homeCardWords} from "../content/home-cards.ts";
import {timeDayWords} from "../content/time-day.ts";
import {reviewedWordCardTarget} from "../content/reviewed-word-card-links.ts";
import {studyReviewCardById} from "../cards/study-review/catalog.ts";
const bridges=new Map([...familyCardWords,...foodProductWords,...bodyCardWords,...homeCardWords,...timeDayWords].flatMap(word=>[[word.wordId,word.studyItemId],[word.studyItemId,word.studyItemId]] as [string,string][]));
/** Same authored bridges as Save; spelling alone never selects a meaning. */
export function personalWordTarget(wordId:string){return bridges.get(wordId)??reviewedWordCardTarget(wordId)??(studyReviewCardById.has(wordId)?wordId:undefined);}
