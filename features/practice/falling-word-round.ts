import type {WordLearningSet} from "../content/word-learning-library";
import type {VocabularyWord} from "../content/vocabulary-model";
import {wordMeaningKey} from "../content/word-display-projection";

export type CatchTopic={id:string;title:string;pt:string;source:WordLearningSet};
export type FallingWord={id:string;word:VocabularyWord;source:WordLearningSet;target:boolean};
export type CatchResult="correct"|"wrong"|"missed"|"ignored";
const key=wordMeaningKey;
export const isCatchTopicSet=(source:WordLearningSet)=>source.kind!=="phrases"&&source.origin==="topics"&&!source.id.startsWith("browse:")&&source.id!=="school:words:reading"&&!source.aliases.includes("pairs-familiar-objects");
export function catchTopics(sets:readonly WordLearningSet[],all=false):CatchTopic[]{
  if(all)return sets.filter(source=>isCatchTopicSet(source)&&source.words.length>0).map(source=>({id:source.id,title:source.title,pt:source.pt,source}));
  return ([['fruit','Фрукты','Fruta'],['farm-animals','Животные фермы','Animais da quinta'],['clothes-basic','Одежда','Roupa']] as const).flatMap(([id,title,pt])=>{
    const source=sets.find(set=>set.id===id);return source&&source.words.length>=6?[{id,title,pt,source}]:[];
  });
}
function shuffle<T>(values:readonly T[],seed:number){
  const result=[...values];let state=seed>>>0;
  for(let i=result.length-1;i>0;i--){state=(Math.imul(state,1664525)+1013904223)>>>0;const j=state%(i+1);[result[i],result[j]]=[result[j],result[i]];}
  return result;
}
export function fallingWordRound(topics:readonly CatchTopic[],topicId:string,seed:number):FallingWord[]{
  const topic=topics.find(item=>item.id===topicId);if(!topic)return [];
  const targetKeys=new Set(topic.source.words.map(key)),seen=new Set<string>();
  const unique=(items:FallingWord[])=>items.filter(item=>{const k=key(item.word);if(seen.has(k))return false;seen.add(k);return true;});
  const targets=unique(shuffle(topic.source.words,seed).map(word=>({id:word.id,word,source:topic.source,target:true}))).slice(0,6);
  const others=unique(shuffle(topics.filter(item=>item.id!==topicId).flatMap(item=>item.source.words.filter(word=>!targetKeys.has(key(word))).map(word=>({id:word.id,word,source:item.source,target:false}))),seed+7)).slice(0,6);
  const count=Math.min(targets.length,others.length);
  return count?shuffle([...targets.slice(0,count),...others.slice(0,count)],seed+31):[];
}
export const fallingWordResult=(word:FallingWord,caught:boolean):CatchResult=>caught?(word.target?"correct":"wrong"):(word.target?"missed":"ignored");
