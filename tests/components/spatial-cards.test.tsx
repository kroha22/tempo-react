import {expect,it} from "vitest";
import {spatialCardWords,spatialCardId,spatialCardTarget} from "../../features/content/spatial-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"vocabulary:space:baixo","adult":2,"child":2},{"wordId":"vocabulary:space:cima","adult":2,"child":2},{"wordId":"vocabulary:space:direita","adult":2,"child":2},{"wordId":"vocabulary:space:em-frente-de","adult":2,"child":2},{"wordId":"vocabulary:space:esquerda","adult":2,"child":2},{"wordId":"vocabulary:space:frente","adult":2,"child":2},{"wordId":"vocabulary:space:longe-de","adult":2,"child":2},{"wordId":"vocabulary:space:tras","adult":2,"child":2}];

it("links all spatial occurrences by ID in both presentations to complete spatial senses",()=>{
  expect(spatialCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:spatial:")).map(item=>item.id)).toEqual(spatialCardWords.map(row=>spatialCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:spatial:/);
  for(const row of spatialCardWords){
    const id=spatialCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target).toEqual({type:"chunk",chunkId:`chunk:spatial:${row.key}`});
    expect(item.display.type).toBe("chunk");
    expect(studyReviewCardById.get(id)?.front).toBe(row.pt);
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBe(frozenSources.find(source=>source.wordId===row.wordId)![child?"child":"adult"]);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect([...studyReviewCardById.values()].filter(card=>card.front===row.pt)).toHaveLength(1);
  }
  expect(spatialCardTarget("qa:same-spelling")).toBeUndefined();
  expect(spatialCardTarget("vocabulary:space:em-frente-de")).not.toBe("study:ga1:chunk:a-frente-de:entry");
});

it("projects an old spatial and its canonical card once without replacing either stored schedule",()=>{
  const row=spatialCardWords[0],id=spatialCardId(row.key);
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

it("keeps whole directions distinct from positional chunks and preserves their contracted examples",()=>{
  expect(spatialCardWords.map(row=>row.pt)).toEqual(["para baixo","para cima","para a direita","em frente de","para a esquerda","para a frente","longe de","para trás"]);
  const frontTarget=spatialCardTarget("vocabulary:space:frente"),positionTarget=spatialCardTarget("vocabulary:space:em-frente-de");
  expect(frontTarget).not.toBe(positionTarget);
  expect(studyReviewCardById.get("study:ga1:chunk:a-frente-de:entry")?.front).toBe("à frente de");
  expect(studyReviewCardById.get(positionTarget!)?.examples[0].pt).toBe("A cadeira está em frente da mesa.");
  expect(studyReviewCardById.get(spatialCardTarget("vocabulary:space:longe-de")!)?.examples[0].pt).toBe("A escola fica longe da minha casa.");
  expect(spatialCardTarget("study:chunk:em-cima-de")).toBeUndefined();
  expect(studyReviewCardById.get("study:chunk:em-cima-de")?.front).toBe("em cima de");
});
