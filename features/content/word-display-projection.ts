import type {VocabularyWord} from "./vocabulary-model";
import type {WordLearningSet} from "./word-learning-library";

const normalized=(text:string)=>text.normalize("NFC").trim().replace(/\s+/g," ").toLocaleLowerCase("pt-PT");
// Keep accents, articles, punctuation and different translations distinct.
export const wordMeaningKey=(word:VocabularyWord)=>JSON.stringify([normalized(word.label),normalized(word.translation)]);

export function uniqueDisplayWords(words:readonly VocabularyWord[]){
  const seen=new Set<string>();
  return words.filter(word=>{const key=wordMeaningKey(word);if(seen.has(key))return false;seen.add(key);return true;});
}

/** Read-only session projection. Review identities and persisted source records are never merged. */
export function displayWordPosition(set:WordLearningSet,session:{index:number;viewed:readonly string[]},source?:WordLearningSet){
  const byId=new Map(set.words.map((word,index)=>[word.id,index]));
  const byMeaning=new Map(set.words.map((word,index)=>[wordMeaningKey(word),index]));
  const original=new Map(source?.words.map(word=>[word.id,word]));
  const find=(word:VocabularyWord)=>byId.get(word.id)??byMeaning.get(wordMeaningKey(word));
  const previous=source?.words[session.index];
  const index=previous?find(previous):undefined;
  const viewed=session.viewed.flatMap(id=>{
    const at=byId.get(id)??(original.has(id)?find(original.get(id)!):undefined);
    return at===undefined?[]:[set.words[at].id];
  });
  return {index:Math.min(index??session.index,Math.max(0,set.words.length-1)),viewed:[...new Set(viewed)]};
}
