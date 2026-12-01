import {expect,it} from "vitest";
import {studyDecisionMeanings,studyDecisionCardId,studyDecisionCardTarget,studyDecisionFront} from "../../features/content/study-decision-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";
const frozenSources=[{"wordId": "general-vocabulary:adjective:igual", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adjective:importante", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adjective:interessante", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adjective:mesmo", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:adjective:proprio", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:apoio", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:arte", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:cultura", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:decisao", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:exame", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:exemplo", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:licao", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:mensagem", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:mentira", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:motivo", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:opiniao", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:pergunta", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:razao", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:resposta", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:solucao", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:sonho", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:noun:verdade", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:achar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:concordar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:discordar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:duvidar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:entender", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:explicar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:imaginar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:precisar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:reconhecer", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:sonhar", "adult": 2, "child": 2}, {"wordId": "general-vocabulary:verb:tentar", "adult": 2, "child": 2}];
const reused=["general-vocabulary:noun:exame","general-vocabulary:noun:solucao"];
const choices=["noun:razao","noun:sonho","verb:achar","verb:reconhecer"].map(raw=>`general-vocabulary:${raw}`);

it("covers all 33 frozen sources and keeps choice-only verbs out of batch Save",()=>{
  expect([...new Set([...studyDecisionMeanings.map(row=>row.wordId),...reused])].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());expect(studyDecisionMeanings).toHaveLength(35);
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){const choice=choices.includes(source.wordId),coverage=wordCardCoverage(word,set);expect(coverage.status).toBe(choice?"choice-required":"linked");expect(coverage.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(choice=>choice.studyItemId):[studyDecisionCardTarget(source.wordId)]);if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);}
  }
  for(const row of studyDecisionMeanings){const item=pack.studyItems.find(item=>item.id===studyDecisionCardId(row.key))!;expect(item.display.type).toBe(row.partOfSpeech==="chunk"?"chunk":row.partOfSpeech==="verb"?"verb":row.partOfSpeech==="noun"?"noun":"word");expect(studyReviewCardById.get(item.id)).toMatchObject({front:studyDecisionFront(row),back:row.ru,usageNote:row.note});expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);}
});

it("projects a raw exam noun and its prepared card once while retaining both stored records and grading idempotently",()=>{
  const raw="general-vocabulary:noun:exame",id="study:noun-morphology:exame";
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"exame",back:"экзамен"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);
  rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"o exame — os exames",back:"экзамен"},"new","new-save",3);const canonical=structuredClone(rows[1]);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
});

it("binds each broad relation source only after a choice without copying its schedule into another meaning",()=>{
  for(const raw of choices){const options=wordCardMeaningChoices(raw);expect(options).toHaveLength(2);expect(studyDecisionCardTarget(raw)).toBeUndefined();let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:raw.split(":").at(-1)!,back:"old broad"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"new",back:"new"});
    rows=bindPersonalWordMeaning(rows,seed(options[0].studyItemId),"new","first",3);expect(rows[0].progress).toEqual(old.progress);rows=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",4);expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
    const repeated=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",5);expect(repeated).toHaveLength(2);expect(repeated[1]).toMatchObject({addedAt:rows[1].addedAt,progress:null,receipts:rows[1].receipts});
  }
});

it("reuses prepared nouns, distinguishes decisions from solutions and retains noun and determiner forms",()=>{
 expect(Object.fromEntries(["noun","verb","adjective","determiner"].map(pos=>[pos,studyDecisionMeanings.filter(row=>row.partOfSpeech===pos).length]))).toEqual({noun:17,verb:13,adjective:4,determiner:1});
 expect(studyDecisionCardTarget("general-vocabulary:noun:exame")).toBe("study:noun-morphology:exame");
 expect(studyDecisionCardTarget("general-vocabulary:noun:solucao")).toBe("study:noun-morphology:solucao-solution");
 expect(studyDecisionCardTarget("general-vocabulary:noun:decisao")).not.toBe(studyDecisionCardTarget("general-vocabulary:noun:solucao"));
 expect(studyDecisionFront(studyDecisionMeanings.find(row=>row.key==="decisao")!)).toBe("a decisão — as decisões");
 expect(studyDecisionFront(studyDecisionMeanings.find(row=>row.key==="mesmo")!)).toBe("o mesmo / a mesma — os mesmos / as mesmas");
 expect(studyDecisionMeanings.find(row=>row.key==="mesmo")?.partOfSpeech).toBe("determiner");
 expect(studyDecisionCardTarget("qa:exame")).toBeUndefined();
});
