import {expect,it} from "vitest";
import {everydayRequestCardWords,everydayRequestCardId,everydayRequestCardTarget} from "../../features/content/everyday-request-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"quick:phrase:help-formal","adult":3,"child":4},{"wordId":"quick:phrase:open-formal","adult":3,"child":3},{"wordId":"quick:phrase:wait-formal","adult":3,"child":3},{"wordId":"school:request:repeat","adult":3,"child":4},{"wordId":"school:request:slow","adult":3,"child":2},{"wordId":"school:request:understand","adult":3,"child":4},{"wordId":"vocabulary:essential:ja-volto","adult":3,"child":0},{"wordId":"vocabulary:essential:nao-falo-bem-portugues","adult":3,"child":0},{"wordId":"vocabulary:essential:nao-sei","adult":3,"child":0},{"wordId":"vocabulary:essential:onde-fica-a-casa-de-banho","adult":3,"child":0},{"wordId":"vocabulary:essential:pode-escrever-por-favor","adult":3,"child":0},{"wordId":"vocabulary:essential:preciso-de-um-saco","adult":3,"child":0}];

it("links all everyday request occurrences by ID in both presentations to complete unique chunks",()=>{
  expect(everydayRequestCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:everyday-request:")).map(item=>item.id)).toEqual(everydayRequestCardWords.map(row=>everydayRequestCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:everyday-request:/);
  for(const row of everydayRequestCardWords){
    const id=everydayRequestCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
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
  expect(everydayRequestCardTarget("qa:same-spelling")).toBeUndefined();
  expect(everydayRequestCardTarget("school:request:understand")).not.toBe(everydayRequestCardTarget("vocabulary:essential:nao-sei"));
  expect(everydayRequestCardTarget("quick:phrase:help-formal")).not.toBe("study:politeness:preciso-de-ajuda");
  expect(everydayRequestCardTarget("vocabulary:essential:onde-fica-a-casa-de-banho")).not.toBe("study:home:noun:casa-de-banho:room");
});

it("projects an old everyday request and its canonical card once without replacing either stored schedule",()=>{
  const row=everydayRequestCardWords[0],id=everydayRequestCardId(row.key);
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
