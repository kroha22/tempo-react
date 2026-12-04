import type {VocabularyWord} from "../content/vocabulary-model";
import {personalWordTarget} from "./personal-word-target";
import {wordCardMeaningChoices} from "../content/reviewed-word-card-meanings";
import {studyReviewCardById} from "../cards/study-review/catalog";
import {verbCards} from "../cards/data/verb-cards";
import {personalWordIdentity} from "./personal-word-identity";
import type {PersonalWordSeed} from "./personal-word-deck";
import {wordMeaningKey} from "../content/word-display-projection";
const legacyIds=new Set(verbCards.map(card=>card.id));

export function gameWordSeed(word:VocabularyWord):PersonalWordSeed {
  const legacy=legacyIds.has(word.id);
  const target=legacy?undefined:personalWordTarget(word.id);
  return {wordId:word.id,owner:legacy?"legacy":target?"study":"word",targetId:target??word.id,front:word.label,back:word.translation};
}
export const gameWordIdentity=(word:VocabularyWord)=>personalWordIdentity(gameWordSeed(word));
/** A broad word never silently selects one of its different meanings. */
export function gameSeedMatches(word:VocabularyWord,seed:PersonalWordSeed){
  const identity=personalWordIdentity(seed);
  return gameWordIdentity(word)===identity||wordCardMeaningChoices(word.id).some(choice=>identity===`study:${choice.studyItemId}`)||isHistoricalGameSeed(seed)&&!wordCardMeaningChoices(word.id).length&&wordMeaningKey(word)===wordMeaningKey({id:seed.wordId,label:seed.front,translation:seed.back});
}
/** Compatibility for old, unbound IDs only; known different senses never match by text. */
export function isHistoricalGameSeed(seed:PersonalWordSeed){const identity=personalWordIdentity(seed);return identity.startsWith("study:")?!studyReviewCardById.has(identity.slice(6)):seed.owner==="word"&&!personalWordTarget(seed.targetId)&&!wordCardMeaningChoices(seed.targetId).length;}
export function gameSeedWord(seed:PersonalWordSeed,original?:VocabularyWord):VocabularyWord {
  const identity=personalWordIdentity(seed),card=identity.startsWith("study:")?studyReviewCardById.get(identity.slice(6)):undefined;
  if(original&&!card&&gameSeedMatches(original,seed))return original;
  // An image or accepted answer from a broad word may describe a different sense.
  const compatible=original&&gameWordIdentity(original)===identity?original:undefined;
  if(compatible)return compatible;
  return {id:identity.startsWith("study:")?identity.slice(6):seed.wordId,label:card?.front??seed.front,translation:card?.back??seed.back,...(card?.examples[0]?{example:card.examples[0]}:{})};
}
