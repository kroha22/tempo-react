import type {VocabularyWord} from "../content/vocabulary-model";
import type {WordLearningSet} from "../content/word-learning-library";
import type {PersonalWordSeed} from "./personal-word-deck";
import {wordMeaningKey} from "../content/word-display-projection";
import {isCatchTopicSet} from "./falling-word-round";
import {gameWordIdentity,gameSeedMatches,gameSeedWord,isHistoricalGameSeed} from "./game-card-identity";
import {personalWordIdentity} from "./personal-word-identity";
import {wordCardMeaningChoices} from "../content/reviewed-word-card-meanings";
export type CatchSource="viewed"|"deck"|"themes";
/** Filtering never creates words, changes IDs or broadens a player's selected pool. */
export function catchSourceSets(sets:readonly WordLearningSet[],source:CatchSource,viewed:readonly string[],deck:readonly PersonalWordSeed[],selected:readonly string[],eligible:(set:WordLearningSet)=>boolean=isCatchTopicSet,wordEligible:(word:VocabularyWord)=>boolean=()=>true,uniqueDeck=false){
  const ids=new Set(viewed),seeds=new Map<string,PersonalWordSeed>();
  const used=new Set<string>();
  const viewedMeanings=new Set(sets.flatMap(set=>set.words.filter(word=>ids.has(word.id)).map(wordMeaningKey)));
  const identities=new Set(sets.flatMap(set=>set.words.filter(word=>ids.has(word.id)).map(gameWordIdentity)));
  const byIdentity=new Map<string,PersonalWordSeed[]>();
  const historical=new Map<string,PersonalWordSeed[]>();
  for(const seed of deck){const id=personalWordIdentity(seed);byIdentity.set(id,[...(byIdentity.get(id)??[]),seed]);}
  for(const seed of deck.filter(isHistoricalGameSeed)){const key=wordMeaningKey({id:seed.wordId,label:seed.front,translation:seed.back});historical.set(key,[...(historical.get(key)??[]),seed]);}
  const result=sets.filter(set=>eligible(set)&&(source!=="themes"||selected.includes(set.id))).map(set=>({...set,words:set.words.flatMap(word=>{
    if(!wordEligible(word))return [];
    const matches=[...new Set([...new Set([gameWordIdentity(word),...wordCardMeaningChoices(word.id).map(choice=>`study:${choice.studyItemId}`)])].flatMap(id=>byIdentity.get(id)??[]).concat(historical.get(wordMeaningKey(word))??[]))].filter(seed=>gameSeedMatches(word,seed));
    if(source==="viewed"&&!ids.has(word.id)&&!identities.has(gameWordIdentity(word))&&!viewedMeanings.has(wordMeaningKey(word)))return [];
    if(source==="deck")return matches.flatMap(seed=>{const resolved=gameSeedWord(seed,word),identity=personalWordIdentity(seed);if(!wordEligible(resolved)||uniqueDeck&&used.has(identity))return [];used.add(identity);seeds.set(resolved.id,seed);return [resolved];});
    const seed=matches.find(seed=>personalWordIdentity(seed)===gameWordIdentity(word))??matches.find(isHistoricalGameSeed);
    if(seed)seeds.set(word.id,seed);return [word];
  })})).filter(set=>set.words.length>0);
  return {sets:result,seeds,count:new Set(result.flatMap(set=>set.words.map(wordMeaningKey))).size};
}
