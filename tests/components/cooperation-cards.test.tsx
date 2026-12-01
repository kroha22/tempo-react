import {expect,it} from "vitest";
import {cooperationMeanings,cooperationCardId,cooperationCardTarget,cooperationFront} from "../../features/content/cooperation-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId": "vocabulary:cooperation:calm", "adult": 2, "child": 2}, {"wordId": "vocabulary:cooperation:dialogue", "adult": 3, "child": 3}, {"wordId": "vocabulary:cooperation:dislike", "adult": 2, "child": 2}, {"wordId": "vocabulary:cooperation:share", "adult": 2, "child": 4}, {"wordId": "vocabulary:cooperation:stop", "adult": 2, "child": 4}, {"wordId": "vocabulary:cooperation:your-turn", "adult": 2, "child": 4}];

it("links all cooperation occurrences by ID in both presentations to complete cooperation senses",()=>{
  expect(cooperationMeanings.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:cooperation:")).map(item=>item.id)).toEqual(cooperationMeanings.map(row=>cooperationCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:cooperation:/);
  for(const row of cooperationMeanings){
    const id=cooperationCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target.type).toBe(row.partOfSpeech==="noun"?"lexeme-sense":"chunk");
    expect(item.display.type).toBe(row.partOfSpeech);
    expect(studyReviewCardById.get(id)?.front).toBe(cooperationFront(row));
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBe(frozenSources.find(source=>source.wordId===row.wordId)![child?"child":"adult"]);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect([...studyReviewCardById.values()].filter(card=>card.front===cooperationFront(row))).toHaveLength(1);
  }
  expect(cooperationCardTarget("qa:same-spelling")).toBeUndefined();
});

it("projects an old cooperation and its canonical card once without replacing either stored schedule",()=>{
  const row=cooperationMeanings[0],id=cooperationCardId(row.key);
  let rows=enrollPersonalWord([],{wordId:row.wordId,owner:"word",targetId:row.wordId,front:cooperationFront(row),back:row.ru},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${row.wordId}`,2,2);
  const old=structuredClone(rows[0]);
  const seed={wordId:row.wordId,owner:"study" as const,targetId:id,front:cooperationFront(row),back:row.ru};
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

it("retains the noun paradigm and five whole replies without merging with verbs",()=>{
 expect(cooperationMeanings.filter(row=>row.partOfSpeech==="chunk")).toHaveLength(5);
 expect(cooperationFront(cooperationMeanings.find(row=>row.key==="dialogue")!)).toBe("o diálogo — os diálogos");
 for(const row of cooperationMeanings.filter(row=>row.partOfSpeech==="chunk")){expect(pack.chunks.find(chunk=>chunk.id===`chunk:cooperation:${row.key}`)?.text).toBe(row.lemma);expect(row.example.pt).not.toBe(row.lemma);}
 expect(cooperationCardTarget("general-vocabulary:verb:partilhar")).toBeUndefined();
 expect(cooperationCardTarget("vocabulary:cooperation:share")).not.toBe(cooperationCardTarget("vocabulary:cooperation:your-turn"));
});
