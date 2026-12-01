import {expect,it} from "vitest";
import {readingContrastMeanings,readingContrastCardId,readingContrastCardTarget,readingContrastFront} from "../../features/content/reading-contrast-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";
const frozenSources=[{"wordId": "phonics-word:ameixa", "adult": 1, "child": 1}, {"wordId": "phonics-word:azul", "adult": 1, "child": 1}, {"wordId": "phonics-word:banho", "adult": 1, "child": 1}, {"wordId": "phonics-word:barata", "adult": 1, "child": 1}, {"wordId": "phonics-word:barraca", "adult": 1, "child": 1}, {"wordId": "phonics-word:bloco", "adult": 1, "child": 1}, {"wordId": "phonics-word:cachorro", "adult": 1, "child": 1}, {"wordId": "phonics-word:camisa", "adult": 1, "child": 1}, {"wordId": "phonics-word:claro", "adult": 1, "child": 1}, {"wordId": "phonics-word:cravo", "adult": 1, "child": 1}, {"wordId": "phonics-word:dez", "adult": 1, "child": 1}, {"wordId": "phonics-word:drag\u00e3o", "adult": 1, "child": 1}, {"wordId": "phonics-word:exemplo", "adult": 1, "child": 1}, {"wordId": "phonics-word:fixo", "adult": 1, "child": 1}, {"wordId": "phonics-word:fruta", "adult": 1, "child": 1}, {"wordId": "phonics-word:garrafa", "adult": 1, "child": 1}, {"wordId": "phonics-word:gema", "adult": 1, "child": 1}, {"wordId": "phonics-word:gigante", "adult": 1, "child": 1}, {"wordId": "phonics-word:globo", "adult": 1, "child": 1}, {"wordId": "phonics-word:grilo", "adult": 1, "child": 1}, {"wordId": "phonics-word:guerra", "adult": 1, "child": 1}, {"wordId": "phonics-word:guia", "adult": 1, "child": 1}, {"wordId": "phonics-word:la\u00e7o", "adult": 1, "child": 1}, {"wordId": "phonics-word:milho", "adult": 1, "child": 1}, {"wordId": "phonics-word:mundo", "adult": 1, "child": 1}, {"wordId": "phonics-word:m\u00e1ximo", "adult": 1, "child": 1}, {"wordId": "phonics-word:planta", "adult": 1, "child": 1}, {"wordId": "phonics-word:sombra", "adult": 1, "child": 1}, {"wordId": "phonics-word:terra", "adult": 1, "child": 1}, {"wordId": "phonics-word:tr\u00eas", "adult": 1, "child": 1}, {"wordId": "prep-keyword:r-rr:0", "adult": 1, "child": 1}, {"wordId": "prep-keyword:x-sounds:2", "adult": 1, "child": 1}];
const reused=["phonics-word:ameixa", "phonics-word:azul", "phonics-word:camisa", "phonics-word:exemplo", "phonics-word:guerra", "phonics-word:mundo"];
const choices=["phonics-word:cravo","phonics-word:terra"];

it("covers all 32 frozen sources and keeps choice-only sources out of batch Save",()=>{
  expect([...new Set([...readingContrastMeanings.map(row=>row.wordId),...reused])].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());expect(readingContrastMeanings).toHaveLength(28);
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){const choice=choices.includes(source.wordId),coverage=wordCardCoverage(word,set);expect(coverage.status).toBe(choice?"choice-required":"linked");expect(coverage.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(choice=>choice.studyItemId):[readingContrastCardTarget(source.wordId)]);if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);}
  }
  for(const row of readingContrastMeanings){const item=pack.studyItems.find(item=>item.id===readingContrastCardId(row.key))!;expect(item.display.type).toBe(row.partOfSpeech==="chunk"?"chunk":row.partOfSpeech==="verb"?"verb":row.partOfSpeech==="noun"?"noun":"word");expect(studyReviewCardById.get(item.id)).toMatchObject({front:readingContrastFront(row),back:row.ru,usageNote:row.note});expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);}
});

it("projects a raw phonics shirt and its prepared card once while retaining both stored records and grading idempotently",()=>{
  const raw="phonics-word:camisa",id="study:noun-morphology:camisa";
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"camisa",back:"рубашка"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);
  rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"a camisa — as camisas",back:"рубашка"},"new","new-save",3);const canonical=structuredClone(rows[1]);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
});

it("binds each broad relation source only after a choice without copying its schedule into another meaning",()=>{
  for(const raw of choices){const options=wordCardMeaningChoices(raw);expect(options).toHaveLength(2);expect(readingContrastCardTarget(raw)).toBeUndefined();let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:raw.split(":").at(-1)!,back:"old broad"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"new",back:"new"});
    rows=bindPersonalWordMeaning(rows,seed(options[0].studyItemId),"new","first",3);expect(rows[0].progress).toEqual(old.progress);rows=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",4);expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
    const repeated=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",5);expect(repeated).toHaveLength(2);expect(repeated[1]).toMatchObject({addedAt:rows[1].addedAt,progress:null,receipts:rows[1].receipts});
  }
});

it("keeps insects distinct from adjective forms, planet names singular and source spelling unchanged",()=>{
 expect(Object.fromEntries(["noun","adjective","determiner","chunk"].map(pos=>[pos,readingContrastMeanings.filter(row=>row.partOfSpeech===pos).length]))).toEqual({noun:20,adjective:5,determiner:2,chunk:1});
 const reusedTargets={"phonics-word:ameixa": "study:noun-morphology:ameixa", "phonics-word:azul": "study:color:azul", "phonics-word:camisa": "study:noun-morphology:camisa", "phonics-word:exemplo": "study:study-decision:exemplo", "phonics-word:guerra": "study:action-change:guerra", "phonics-word:mundo": "study:movement-travel:mundo"};for(const [raw,id] of Object.entries(reusedTargets))expect(readingContrastCardTarget(raw)).toBe(id);
 expect(readingContrastCardTarget("phonics-word:barata")).not.toBe("study:shopping-service:barato");
 expect(readingContrastFront(readingContrastMeanings.find(row=>row.key==="dragao")!)).toBe("o dragão — os dragões");
 expect(readingContrastMeanings.find(row=>row.key==="terra-planet")?.partOfSpeech).toBe("chunk");expect(pack.chunks.find(row=>row.id==="chunk:reading-contrast:terra-planet")?.text).toBe("a Terra");
 expect(readingContrastMeanings.find(row=>row.key==="guia")?.note).toContain("a guia — as guias");
 expect(readingContrastCardTarget("phonics-word:carro")).not.toBe(readingContrastCardTarget("prep-keyword:r-rr:0"));
 expect(readingContrastCardTarget("qa:barata")).toBeUndefined();
});
