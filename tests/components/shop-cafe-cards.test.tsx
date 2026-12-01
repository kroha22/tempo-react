import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {expect,it} from "vitest";
import {shopCafeCardWords,shopCafeCardId,shopCafeCardTarget} from "../../features/content/shop-cafe-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"quick:phrase:bill","adult":3,"child":0},{"wordId":"quick:phrase:card","adult":3,"child":0},{"wordId":"quick:phrase:coffee","adult":3,"child":0},{"wordId":"quick:phrase:only-that","adult":3,"child":0},{"wordId":"quick:phrase:price","adult":3,"child":0},{"wordId":"quick:phrase:water-order","adult":3,"child":0},{"wordId":"tempo:phrase:cafe:cheese-sandwich","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:coffee-no-sugar","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:extra-napkin","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:hot-soup","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:seat-by-window","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:soup-and-water","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:split-bill","adult":2,"child":0},{"wordId":"tempo:phrase:cafe:walnut-ingredient","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:carry-bag","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:closing-time","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:different-size","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:discount-included","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:keep-receipt","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:lighter-coat","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:part-cash","adult":2,"child":0},{"wordId":"tempo:phrase:shopping:try-shoes","adult":2,"child":0},{"wordId":"vocabulary:essential:para-levar-por-favor","adult":3,"child":0},{"wordId":"vocabulary:essential:pode-trazer-o-menu","adult":3,"child":0},{"wordId":"vocabulary:essential:posso-experimentar","adult":3,"child":0},{"wordId":"vocabulary:essential:preciso-do-recibo","adult":3,"child":0},{"wordId":"vocabulary:essential:queria-este-por-favor","adult":3,"child":0},{"wordId":"vocabulary:essential:sem-acucar-por-favor","adult":3,"child":0},{"wordId":"vocabulary:essential:tem-outro-tamanho","adult":3,"child":0},{"wordId":"vocabulary:essential:tem-pao","adult":3,"child":0}];

it("links all shop/cafe occurrences by ID in both presentations to complete unique chunks",()=>{
  expect(shopCafeCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:shop-cafe:")).map(item=>item.id)).toEqual(shopCafeCardWords.map(row=>shopCafeCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:shop-cafe:/);
  for(const row of shopCafeCardWords){
    const id=shopCafeCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target.type).toBe("chunk");
    expect(pack.chunks.some(chunk=>item.target.type==="chunk"&&chunk.id===item.target.chunkId)).toBe(true);
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBe(frozenSources.find(source=>source.wordId===row.wordId)![child?"child":"adult"]);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect(pack.studyItems.filter(item=>item.display.type==="chunk"&&item.display.text.replace(/[.!?]/g,"").toLowerCase()===row.pt.replace(/[.!?]/g,"").toLowerCase())).toHaveLength(1);
  }
  expect(shopCafeCardTarget("qa:same-spelling")).toBeUndefined();
  expect(shopCafeCardTarget("tempo:phrase:shopping:carry-bag")).not.toBe("study:everyday-request:preciso-de-um-saco");
  expect(shopCafeCardTarget("vocabulary:essential:sem-acucar-por-favor")).not.toBe(shopCafeCardTarget("tempo:phrase:cafe:coffee-no-sugar"));
  expect(shopCafeCardTarget("vocabulary:essential:posso-experimentar")).not.toBe(shopCafeCardTarget("tempo:phrase:shopping:try-shoes"));
  const shopping=wordBrowseSets(false).find(set=>set.id==="adult-shopping")!;
  const polite=wordBrowseSets(false).find(set=>set.id==="polite")!;
  const thanks=polite.words.find(word=>word.id==="quick:obrigado")!;
  expect(shopping.words.some(word=>word.id==="quick:phrase:bill")).toBe(true);
  expect(wordSetSaveTargets({...polite,words:[thanks]}).map(target=>target.studyItemId)).toEqual(["study:politeness:obrigado"]);
});

it("projects an old shop/cafe and its canonical card once without replacing either stored schedule",()=>{
  const row=shopCafeCardWords[0],id=shopCafeCardId(row.key);
  let rows=enrollPersonalWord([],{wordId:row.wordId,owner:"word",targetId:row.wordId,front:row.pt,back:row.ru},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${row.wordId}`,2,2);
  const old=structuredClone(rows[0]);
  const seed={wordId:row.wordId,owner:"study" as const,targetId:id,front:row.pt,back:row.ru};
  expect(existingPersonalWordSeed(rows,seed).targetId).toBe(row.wordId);
  rows=enrollPersonalWord(rows,seed,"canonical","new-save",3);
  expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const canonical=structuredClone(rows[1]);
  const rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");
  expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);
  expect(rated[1]).toEqual(canonical);
  expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
  expect(rows[0]).toEqual(old);
});

it("corrects the prepared shoe translation without changing the old source or raw history",()=>{
  const set=wordLibraryFor(false).find(set=>set.words.some(word=>word.id==="tempo:phrase:shopping:try-shoes"))!;
  const word=set.words.find(word=>word.id==="tempo:phrase:shopping:try-shoes")!;
  expect(word.translation).toBe("Можно примерить эти ботинки?");
  const target=shopCafeCardTarget(word.id)!;expect(studyReviewCardById.get(target)?.back).toBe("Можно примерить эти туфли?");
  let rows=enrollPersonalWord([],{wordId:word.id,owner:"word",targetId:word.id,front:word.label,back:word.translation},"old-shoes","save-shoes",1);
  rows=ratePersonalWord(rows,`word:${word.id}`,2,2);const before=structuredClone(rows);
  expect(existingPersonalWordSeed(rows,{wordId:word.id,owner:"study",targetId:target,front:word.label,back:"Можно примерить эти туфли?"}).targetId).toBe(word.id);
  expect(rows).toEqual(before);
});
