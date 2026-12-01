import {expect,it} from "vitest";
import {movementTravelMeanings,movementTravelCardId,movementTravelCardTarget,movementTravelFront} from "../../features/content/movement-travel-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";
const frozenSources=[{"wordId": "general-vocabulary:adjective:estreito", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adjective:largo", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:fora", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:aldeia", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:ar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:bairro", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:barco", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:chao", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:espaco", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:montanha", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:mundo", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:natureza", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:vizinhanca", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:apressar-se", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:atrasar-se", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:caminhar", "adult": 4, "child": 4}, {"wordId": "general-vocabulary:verb:demorar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:durar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:lancar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:mover", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:mudar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:mudar-se", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:pegar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:segurar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:soltar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:visitar", "adult": 2, "child": 2}, {"wordId": "tempo:phrase:transport:change-line", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:exit-across-street", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:late-train", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:next-bus", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:next-stop", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:stop-near-market", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:top-up-pass", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:transport:walk-to-library", "adult": 2, "child": 0}];
const choices=["demorar","lancar","mudar"].map(verb=>`general-vocabulary:verb:${verb}`);

it("covers all 34 frozen sources, reuses the boat and keeps choice-only verbs out of batch Save",()=>{
  expect([...new Set([...movementTravelMeanings.map(row=>row.wordId),"general-vocabulary:noun:barco"])].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());expect(movementTravelMeanings).toHaveLength(36);
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){const choice=choices.includes(source.wordId),coverage=wordCardCoverage(word,set);expect(coverage.status).toBe(choice?"choice-required":"linked");expect(coverage.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(choice=>choice.studyItemId):[movementTravelCardTarget(source.wordId)]);if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);}
  }
  expect(movementTravelCardTarget("general-vocabulary:noun:barco")).toBe("study:noun-morphology:barco");expect(studyReviewCardById.get("study:noun-morphology:barco")?.front).toBe("o barco — os barcos");expect(movementTravelCardTarget("qa:barco")).toBeUndefined();
  for(const row of movementTravelMeanings){const item=pack.studyItems.find(item=>item.id===movementTravelCardId(row.key))!;expect(item.display.type).toBe(row.partOfSpeech==="chunk"?"chunk":row.partOfSpeech==="verb"?"verb":row.partOfSpeech==="noun"?"noun":"word");expect(studyReviewCardById.get(item.id)).toMatchObject({front:movementTravelFront(row),back:row.ru,usageNote:row.note});expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);}
});

it("projects a raw boat and its prepared card once while retaining both stored records and grading idempotently",()=>{
  const raw="general-vocabulary:noun:barco",id="study:noun-morphology:barco";
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"barco",back:"лодка"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);
  rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"o barco — os barcos",back:"лодка"},"new","new-save",3);const canonical=structuredClone(rows[1]);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
});

it("binds each broad movement verb only after a choice without copying its schedule into another meaning",()=>{
  for(const raw of choices){const options=wordCardMeaningChoices(raw);expect(options).toHaveLength(2);expect(movementTravelCardTarget(raw)).toBeUndefined();let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:raw.split(":").at(-1)!,back:"old broad"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"new",back:"new"});
    rows=bindPersonalWordMeaning(rows,seed(options[0].studyItemId),"new","first",3);expect(rows[0].progress).toEqual(old.progress);rows=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",4);expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
    const repeated=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",5);expect(repeated).toHaveLength(2);expect(repeated[1]).toMatchObject({addedAt:rows[1].addedAt,progress:null,receipts:rows[1].receipts});
  }
});

it("keeps whole transport phrases, noun forms and reflexives distinct",()=>{
  const counts=Object.fromEntries(["noun","verb","adjective","adverb","chunk"].map(pos=>[pos,movementTravelMeanings.filter(row=>row.partOfSpeech===pos).length]));expect(counts).toEqual({noun:9,verb:16,adjective:2,adverb:1,chunk:8});
  expect(movementTravelFront(movementTravelMeanings.find(row=>row.key==="chao")!)).toBe("o chão — os chãos");
  expect(movementTravelFront(movementTravelMeanings.find(row=>row.key==="estreito")!)).toBe("estreito / estreita — estreitos / estreitas");
  expect(movementTravelMeanings.find(row=>row.key==="mudar-se")?.example.pt).toBe("Mudo-me para outra cidade.");
  for(const row of movementTravelMeanings.filter(row=>row.partOfSpeech==="chunk")){expect(pack.chunks.find(chunk=>chunk.id===`chunk:movement-travel:${row.key}`)?.text).toBe(row.lemma);expect(row.example.pt).not.toBe(row.lemma);}
  expect(movementTravelCardTarget("tempo:phrase:transport:top-up-pass")).not.toBe("study:home-tech:carregar-charge");
  expect(movementTravelCardTarget("general-vocabulary:verb:mudar-se")).not.toBe(wordCardMeaningChoices("general-vocabulary:verb:mudar")[0].studyItemId);
});
