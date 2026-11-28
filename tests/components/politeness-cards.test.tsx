import {expect,it} from "vitest";
import {politenessCardWords,politenessCardId,politenessCardTarget} from "../../features/content/politeness-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

it("links all politeness occurrences by ID in both presentations to complete unique chunks",()=>{
  expect(politenessCardWords).toHaveLength(12);
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:politeness:")).map(item=>item.id)).toEqual(politenessCardWords.map(row=>politenessCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:politeness:/);
  for(const row of politenessCardWords){
    const id=politenessCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target.type).toBe("chunk");
    expect(pack.chunks.some(chunk=>item.target.type==="chunk"&&chunk.id===item.target.chunkId)).toBe(true);
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBeGreaterThan(0);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect(pack.studyItems.filter(item=>item.display.type==="chunk"&&item.display.text.replace(/[.!?]/g,"").toLowerCase()===row.pt.replace(/[.!?]/g,"").toLowerCase())).toHaveLength(1);
  }
  expect(politenessCardTarget("qa:same-spelling")).toBeUndefined();
  expect(new Set(["quick:obrigado","quick:obrigada","vocabulary:essential:muito-obrigado","vocabulary:essential:muito-obrigada"].map(politenessCardTarget)).size).toBe(4);
  expect(politenessCardTarget("quick:desculpa")).not.toBe(politenessCardTarget("vocabulary:essential:desculpe"));
  expect(politenessCardTarget("vocabulary:cooperation:help")).not.toBe("study:ga1:noun:ajuda:entry");
});

it("projects an old politeness and its canonical card once without replacing either stored schedule",()=>{
  const row=politenessCardWords[0],id=politenessCardId(row.key);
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
