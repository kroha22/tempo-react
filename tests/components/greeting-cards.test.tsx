import {expect,it} from "vitest";
import {greetingCardWords,greetingCardId,greetingCardTarget} from "../../features/content/greeting-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

it("links all greeting occurrences by ID in both presentations to complete unique chunks",()=>{
  expect(greetingCardWords).toHaveLength(13);
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:greeting:")).map(item=>item.id)).toEqual(greetingCardWords.map(row=>greetingCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:greeting:/);
  for(const row of greetingCardWords){
    const id=greetingCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target.type).toBe("chunk");
    expect(pack.chunks.some(chunk=>item.target.type==="chunk"&&chunk.id===item.target.chunkId)).toBe(true);
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      // The child catalog intentionally omits this longer farewell; do not add content to it.
      expect(appearances.length,`${row.wordId}: child=${child}`).toBeGreaterThanOrEqual(child&&row.key==="ate-a-proxima"?0:1);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect(pack.studyItems.filter(item=>item.display.type==="chunk"&&item.display.text.replace(/[!?]/g,"").toLowerCase()===row.pt.replace(/[!?]/g,"").toLowerCase())).toHaveLength(1);
  }
  expect(greetingCardTarget("qa:same-spelling")).toBeUndefined();
  expect(greetingCardTarget("vocabulary:essential:ate-ja")).not.toBe(greetingCardTarget("greetings:goodbye:phrase:ate-logo"));
});

it("projects an old greeting and its canonical card once without replacing either stored schedule",()=>{
  const row=greetingCardWords[0],id=greetingCardId(row.key);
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
