import {readingCardChoices} from "./reading-cards.ts";
import {supplementaryLessonHintIds} from "./lesson-hint-card-content.ts";
import {studyReviewCardById} from "../cards/study-review/catalog.ts";
export {supplementaryLessonHintIds};
export type SupplementaryHintOwner=keyof typeof supplementaryLessonHintIds;
/** Explicit context wins; retain the introduction's existing general reading hints. */
export function supplementaryLessonHintChoices(owner:SupplementaryHintOwner,pt:string){
  const form=pt.normalize("NFC").toLocaleLowerCase("pt-PT");
  const links:Readonly<Record<string,string|readonly string[]>>=supplementaryLessonHintIds[owner];
  const value=links[form];
  if(!value)return owner==="introduction"?readingCardChoices(pt):[];
  return (typeof value==="string"?[value]:value).map(id=>{
    const card=studyReviewCardById.get(id);
    if(!card)throw new Error(`Unprepared lesson hint: ${owner}/${form}: ${id}`);
    return {studyItemId:id,pt:card.front,ru:card.back};
  });
}
