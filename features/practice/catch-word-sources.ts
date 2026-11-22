import type {VocabularyWord} from "../content/vocabulary-model";
import type {WordLearningSet} from "../content/word-learning-library";
import type {PersonalWordSeed} from "./personal-word-deck";
import {wordMeaningKey} from "../content/word-display-projection";
import {isCatchTopicSet} from "./falling-word-round";
export type CatchSource="viewed"|"deck"|"themes";
/** Filtering never creates words, changes IDs or broadens a player's selected pool. */
export function catchSourceSets(sets:readonly WordLearningSet[],source:CatchSource,viewed:readonly string[],deck:readonly PersonalWordSeed[],selected:readonly string[],eligible:(set:WordLearningSet)=>boolean=isCatchTopicSet,wordEligible:(word:VocabularyWord)=>boolean=()=>true){
  const ids=new Set(viewed),seeds=new Map<string,PersonalWordSeed>();
  const viewedMeanings=new Set(sets.flatMap(set=>set.words.filter(word=>ids.has(word.id)).map(wordMeaningKey)));
  const byId=new Map(deck.map(seed=>[seed.wordId,seed]));
  const byMeaning=new Map(deck.map(seed=>[wordMeaningKey({id:seed.wordId,label:seed.front,translation:seed.back}),seed]));
  const result=sets.filter(set=>eligible(set)&&(source!=="themes"||selected.includes(set.id))).map(set=>({...set,words:set.words.filter(word=>{
    if(!wordEligible(word))return false;
    const seed=byId.get(word.id)??byMeaning.get(wordMeaningKey(word));
    if(source==="viewed"&&!ids.has(word.id)&&!viewedMeanings.has(wordMeaningKey(word)))return false;
    if(source==="deck"&&!seed)return false;
    if(seed)seeds.set(word.id,seed);return true;
  })})).filter(set=>set.words.length>0);
  return {sets:result,seeds,count:new Set(result.flatMap(set=>set.words.map(wordMeaningKey))).size};
}
