import {expect,it} from "vitest";
import {actionChangeMeanings,actionChangeCardId,actionChangeCardTarget,actionChangeFront} from "../../features/content/action-change-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";
const frozenSources=[{"wordId":"quick:phrase:again","adult":0,"child":2},{"wordId": "general-vocabulary:adjective:perigoso", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adjective:seguro", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:ainda", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:devagar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:outra-vez", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:rapidamente", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:talvez", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adverb-or-other:tambem", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:azar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:governo", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:guerra", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:lei", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:momento", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:paz", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:sociedade", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:sorte", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:acostumar-se", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:arriscar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:aumentar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:comecar-a", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:continuar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:deixar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:deixar-de", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:diminuir", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:evitar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:habituar-se", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:impedir", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:iniciar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:lutar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:melhorar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:permitir", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:piorar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:proibir", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:reduzir", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:tornar-se", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:transformar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:vencer", "adult": 2, "child": 2}];
const choices=["adjective:seguro","adverb-or-other:ainda","verb:deixar"].map(raw=>`general-vocabulary:${raw}`);

it("covers all 37 frozen sources and the reviewed child repeat alias and keeps choice-only verbs out of batch Save",()=>{
  expect([...new Set([...actionChangeMeanings.map(row=>row.wordId),"quick:phrase:again"])].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());expect(actionChangeMeanings).toHaveLength(40);
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){const choice=choices.includes(source.wordId),coverage=wordCardCoverage(word,set);expect(coverage.status).toBe(choice?"choice-required":"linked");expect(coverage.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(choice=>choice.studyItemId):[actionChangeCardTarget(source.wordId)]);if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);}
  }
  for(const row of actionChangeMeanings){const item=pack.studyItems.find(item=>item.id===actionChangeCardId(row.key))!;expect(item.display.type).toBe(row.partOfSpeech==="chunk"?"chunk":row.partOfSpeech==="verb"?"verb":row.partOfSpeech==="noun"?"noun":"word");expect(studyReviewCardById.get(item.id)).toMatchObject({front:actionChangeFront(row),back:row.ru,usageNote:row.note});expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);}
});

it("projects a raw peace noun and its prepared card once while retaining both stored records and grading idempotently",()=>{
  const raw="general-vocabulary:noun:paz",id="study:action-change:paz";
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"paz",back:"мир"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);
  rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"a paz — as pazes",back:"мир"},"new","new-save",3);const canonical=structuredClone(rows[1]);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
});

it("binds each broad relation source only after a choice without copying its schedule into another meaning",()=>{
  for(const raw of choices){const options=wordCardMeaningChoices(raw);expect(options).toHaveLength(2);expect(actionChangeCardTarget(raw)).toBeUndefined();let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:raw.split(":").at(-1)!,back:"old broad"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"new",back:"new"});
    rows=bindPersonalWordMeaning(rows,seed(options[0].studyItemId),"new","first",3);expect(rows[0].progress).toEqual(old.progress);rows=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",4);expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
    const repeated=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",5);expect(repeated).toHaveLength(2);expect(repeated[1]).toMatchObject({addedAt:rows[1].addedAt,progress:null,receipts:rows[1].receipts});
  }
});

it("keeps infinitive constructions, reflexives, adverbs and distinct lexical meanings",()=>{
 expect(Object.fromEntries(["noun","verb","adjective","adverb","chunk"].map(pos=>[pos,actionChangeMeanings.filter(row=>row.partOfSpeech===pos).length]))).toEqual({noun:8,verb:20,adjective:3,adverb:6,chunk:3});
 expect(actionChangeFront(actionChangeMeanings.find(row=>row.key==="paz")!)).toBe("a paz — as pazes");
 expect(actionChangeCardTarget("general-vocabulary:noun:paz")).not.toBe("study:movement-travel:mundo");
 for(const row of actionChangeMeanings.filter(row=>row.partOfSpeech==="chunk")){expect(pack.chunks.find(chunk=>chunk.id===`chunk:action-change:${row.key}`)?.text).toBe(row.lemma);expect(row.example.pt).not.toBe(row.lemma);}
 expect(actionChangeCardTarget("general-vocabulary:verb:deixar-de")).not.toBe(wordCardMeaningChoices("general-vocabulary:verb:deixar")[0].studyItemId);
 expect(actionChangeCardTarget("general-vocabulary:verb:comecar-a")).not.toBe(actionChangeCardTarget("general-vocabulary:verb:iniciar"));
 expect(actionChangeCardTarget("general-vocabulary:verb:acostumar-se")).not.toBe(actionChangeCardTarget("general-vocabulary:verb:habituar-se"));
 expect(actionChangeMeanings.find(row=>row.key==="tornar-se")?.example.pt).toBe("Ele tornou-se mais paciente.");
 expect(actionChangeCardTarget("general-vocabulary:verb:tornar")).toBeUndefined();
});

it("unifies two repeat sources without dropping their stored schedules",()=>{
 const target=actionChangeCardId("outra-vez"),rawIds=["quick:phrase:again","general-vocabulary:adverb-or-other:outra-vez"];
 let rows:ReturnType<typeof enrollPersonalWord>=[];
 for(const [i,raw] of rawIds.entries()){expect(actionChangeCardTarget(raw)).toBe(target);rows=ratePersonalWord(enrollPersonalWord(rows,{wordId:raw,owner:"word",targetId:raw,front:i?"outra vez":"Outra vez!",back:"Ещё раз"},"old",`old:${raw}`,i+1),`word:${raw}`,2,i+3);}
 const old=structuredClone(rows);
 for(const raw of rawIds)rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:target,front:"outra vez",back:"Снова / ещё раз"},"new",`new:${raw}`,10);
 expect(rows).toHaveLength(3);expect(rows.slice(0,2)).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);expect(rows[2].progress).toBeNull();
});
