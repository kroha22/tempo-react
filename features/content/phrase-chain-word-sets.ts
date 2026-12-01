import {wordLibraryFor} from "./word-learning-library";
import {wordBrowseSets} from "./word-browse-sets";
import type {PhraseChainDefinition} from "./phrase-chain-types";

/** Preserve existing library provenance; school-only words use their existing Words set. */
export function phraseChainWordSets(chain:PhraseChainDefinition,child:boolean){
  const library=wordLibraryFor(child),common=library.find(set=>chain.words.every(word=>set.words.some(item=>item.id===word.id)));
  return chain.words.map(word=>{
    const set=common??library.find(set=>set.words.some(item=>item.id===word.id))??wordBrowseSets(child).find(set=>set.words.some(item=>item.id===word.id));
    if(!set)throw new Error(`Missing word set: ${word.id}`);return {word,set};
  });
}
