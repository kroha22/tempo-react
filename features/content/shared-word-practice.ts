import {topicExpansion} from "./vocabulary-catalog";
import {topicSetDefinitions} from "./topic-expansion";
import {familyFlowHref,familyFlowTitles} from "./family-flow";
import {catalogGroups} from "./learning-catalog-view";
import {vocabularySets,type VocabularyWord,type VocabularySet} from "./vocabulary-model";

/** Exact authored subsets, not the larger display collection or a new progress namespace. */
export type SharedWordPractice={id:string;title:string;words:readonly VocabularyWord[];pairs:VocabularySet;lessonHref:string};
export const familyWordPractices=(["close","relatives"] as const).map(topic=>{
  const id=`expansion-family-${topic}`,source=topicSetDefinitions.find(set=>set.id===id)!;
  const words=source.keys.map(key=>topicExpansion.byKey.get(key)!);
  const pairs=catalogGroups.flatMap(vocabularySets).find(set=>set.id===`collection:${id}`)!;
  return {id,title:familyFlowTitles[topic],words,pairs,lessonHref:familyFlowHref(topic,"practice")} satisfies SharedWordPractice;
});
export const sharedWordPracticeFor=(id:string|null)=>familyWordPractices.find(practice=>practice.id===id);
export const sharedWordPracticeHref=(practice:SharedWordPractice)=>`/learning/quick-words?practice=${encodeURIComponent(practice.id)}`;
export function sharedPracticesForWords(words:readonly VocabularyWord[]){
  const ids=new Set(words.map(word=>word.id));
  return familyWordPractices.filter(practice=>practice.words.every(word=>ids.has(word.id)));
}
