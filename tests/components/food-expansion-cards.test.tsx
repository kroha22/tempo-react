import {expect,it} from "vitest";
import {foodExpansionMeanings,foodExpansionCardId,foodExpansionCardTarget,foodExpansionFront} from "../../features/content/food-expansion-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"general-vocabulary:adjective:amargo","adult":2,"child":2},{"wordId":"general-vocabulary:noun:azeite","adult":4,"child":4},{"wordId":"general-vocabulary:noun:legume","adult":2,"child":2},{"wordId":"general-vocabulary:noun:vinho","adult":2,"child":2},{"wordId":"general-vocabulary:verb:assar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:cheirar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:cortar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:cozer","adult":4,"child":4},{"wordId":"general-vocabulary:verb:engolir","adult":2,"child":2},{"wordId":"general-vocabulary:verb:fritar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:mastigar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:misturar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:provar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:saborear","adult":2,"child":2},{"wordId":"scene-word:a-cenoura","adult":7,"child":7},{"wordId":"scene-word:a-colher","adult":4,"child":4},{"wordId":"scene-word:o-ovo","adult":6,"child":6},{"wordId":"scene-word:o-prato","adult":5,"child":5},{"wordId":"scene-word:o-tomate","adult":6,"child":6},{"wordId":"vocabulary:noun:aveia","adult":2,"child":2},{"wordId":"vocabulary:noun:bacalhau","adult":2,"child":2},{"wordId":"vocabulary:noun:bife","adult":2,"child":2},{"wordId":"vocabulary:noun:bolo","adult":2,"child":2},{"wordId":"vocabulary:noun:camarao","adult":2,"child":2},{"wordId":"vocabulary:noun:cebola","adult":2,"child":2},{"wordId":"vocabulary:noun:couve","adult":2,"child":2},{"wordId":"vocabulary:noun:curgete","adult":2,"child":2},{"wordId":"vocabulary:noun:diospiro","adult":2,"child":2},{"wordId":"vocabulary:noun:faca","adult":2,"child":2},{"wordId":"vocabulary:noun:feijao","adult":2,"child":2},{"wordId":"vocabulary:noun:fiambre","adult":2,"child":2},{"wordId":"vocabulary:noun:framboesas","adult":2,"child":2},{"wordId":"vocabulary:noun:garfo","adult":2,"child":2},{"wordId":"vocabulary:noun:gelado","adult":2,"child":2},{"wordId":"vocabulary:noun:guardanapo","adult":2,"child":2},{"wordId":"vocabulary:noun:hamburguer","adult":2,"child":2},{"wordId":"vocabulary:noun:iogurte","adult":3,"child":3},{"wordId":"vocabulary:noun:ketchup","adult":2,"child":2},{"wordId":"vocabulary:noun:maionese","adult":2,"child":2},{"wordId":"vocabulary:noun:manga","adult":3,"child":3},{"wordId":"vocabulary:noun:manteiga","adult":2,"child":2},{"wordId":"vocabulary:noun:massa","adult":4,"child":4},{"wordId":"vocabulary:noun:mostarda","adult":2,"child":2},{"wordId":"vocabulary:noun:oleo","adult":2,"child":2},{"wordId":"vocabulary:noun:pepino","adult":2,"child":2},{"wordId":"vocabulary:noun:pimenta","adult":2,"child":2},{"wordId":"vocabulary:noun:pimento","adult":2,"child":2},{"wordId":"vocabulary:noun:presunto","adult":2,"child":2},{"wordId":"vocabulary:noun:quivi","adult":2,"child":2},{"wordId":"vocabulary:noun:roma","adult":2,"child":2},{"wordId":"vocabulary:noun:sal","adult":2,"child":2},{"wordId":"vocabulary:noun:salmao","adult":2,"child":2},{"wordId":"vocabulary:noun:salsa","adult":2,"child":2},{"wordId":"vocabulary:noun:salsicha","adult":2,"child":2},{"wordId":"vocabulary:noun:sardinha","adult":2,"child":2},{"wordId":"vocabulary:noun:tangerina","adult":3,"child":3},{"wordId":"vocabulary:noun:uvas","adult":2,"child":2},{"wordId":"vocabulary:noun:vinagre","adult":2,"child":2}];

it("covers every frozen food source in both presentations with explicit sense identity",()=>{
  expect([...new Set(foodExpansionMeanings.map(row=>row.wordId))].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(foodExpansionMeanings).toHaveLength(59);
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:food-expansion:")).map(item=>item.id)).toEqual(foodExpansionMeanings.map(row=>foodExpansionCardId(row.key)));
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){
      const result=wordCardCoverage(word,set),choice=source.wordId==="general-vocabulary:verb:cheirar";
      expect(result.status).toBe(choice?"choice-required":"linked");
      expect(result.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(row=>row.studyItemId):[foodExpansionCardTarget(source.wordId)]);
      if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);
    }
  }
  for(const row of foodExpansionMeanings){
    const id=foodExpansionCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target).toEqual({type:"lexeme-sense",senseId:`sense:food-expansion:${row.key}`,partOfSpeech:row.partOfSpeech});
    expect(studyReviewCardById.get(id)).toMatchObject({front:foodExpansionFront(row),back:row.ru,usageNote:row.note});
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
  }
  expect(foodExpansionCardTarget("qa:azeite")).toBeUndefined();expect(foodExpansionCardTarget("general-vocabulary:verb:cheirar")).toBeUndefined();
});

it("reuses the rated raw food owner without resetting either stored schedule or duplicating a review receipt",()=>{
  const row=foodExpansionMeanings.find(row=>row.key==="azeite")!,id=foodExpansionCardId(row.key);
  let rows=enrollPersonalWord([],{wordId:row.wordId,owner:"word",targetId:row.wordId,front:row.lemma,back:row.ru},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${row.wordId}`,2,2);const old=structuredClone(rows[0]);
  const seed={wordId:row.wordId,owner:"study" as const,targetId:id,front:foodExpansionFront(row),back:row.ru};
  expect(existingPersonalWordSeed(rows,seed).targetId).toBe(row.wordId);
  rows=enrollPersonalWord(rows,seed,"canonical","new-save",3);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const canonical=structuredClone(rows[1]),rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");
  expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);
  expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
  let plates=enrollPersonalWord([],{wordId:"house-prato",owner:"word",targetId:"house-prato",front:"o prato",back:"Тарелка"},"kitchen","old-kitchen",1);
  plates=ratePersonalWord(plates,"word:house-prato",2,2);
  plates=enrollPersonalWord(plates,{wordId:"scene-word:o-prato",owner:"word",targetId:"scene-word:o-prato",front:"o prato",back:"Тарелка"},"breakfast","old-breakfast",3);
  plates=ratePersonalWord(plates,"word:scene-word:o-prato",2,4);
  const stored=structuredClone(plates);expect(projectPersonalWords(plates)).toHaveLength(1);expect(plates).toEqual(stored);
  expect(projectPersonalWords(plates)[0].id).toBe("word:house-prato");
});

it("binds cheirar only after a choice and leaves its other meaning with independent progress",()=>{
  const raw="general-vocabulary:verb:cheirar",sniff="study:food-expansion:cheirar-sniff",smell="study:food-expansion:cheirar-smell";
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"cheirar",back:"пахнуть, нюхать"},"old","old-save",1),`word:${raw}`,2,2);
  const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();
  const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"cheirar",back:targetId===sniff?"Нюхать":"Пахнуть"});
  rows=bindPersonalWordMeaning(rows,seed(sniff),"new","choose-sniff",3);
  expect(rows[0].progress).toEqual(old.progress);expect(boundWordCardMeaning(raw,rows[0].sources)).toBe(sniff);
  rows=bindPersonalWordMeaning(rows,seed(smell),"new","choose-smell",4);
  expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
  const repeated=bindPersonalWordMeaning(rows,seed(smell),"new","choose-smell",5);
  expect(repeated).toHaveLength(2);expect(repeated[0]).toEqual(rows[0]);
  expect(repeated[1]).toMatchObject({id:rows[1].id,addedAt:rows[1].addedAt,progress:rows[1].progress,receipts:rows[1].receipts});
});

it("preserves reviewed noun paradigms, food senses and adjective agreement without fake portions",()=>{
  expect(foodExpansionMeanings.filter(row=>row.partOfSpeech==="noun")).toHaveLength(47);
  const front=(key:string)=>foodExpansionFront(foodExpansionMeanings.find(row=>row.key===key)!);
  expect(Object.fromEntries(["sal","camarao","feijao","salmao","hamburguer","ketchup","uvas","framboesas","colher","amargo-taste"].map(key=>[key,front(key)]))).toEqual({sal:"o sal — os sais",camarao:"o camarão — os camarões",feijao:"o feijão — os feijões",salmao:"o salmão — os salmões",hamburguer:"o hambúrguer — os hambúrgueres",ketchup:"o ketchup — os ketchups",uvas:"a uva — as uvas",framboesas:"a framboesa — as framboesas",colher:"a colher — as colheres","amargo-taste":"amargo / amarga — amargos / amargas"});
  for(const key of ["azeite","oleo","sal","massa","manteiga","ketchup"]){expect(foodExpansionMeanings.find(row=>row.key===key)?.note).toMatch(/единственн/);}
  expect(foodExpansionMeanings.find(row=>row.key==="provar-taste")?.ru).toBe("Пробовать на вкус");
  expect(foodExpansionCardTarget("vocabulary:noun:pimenta")).not.toBe(foodExpansionCardTarget("vocabulary:noun:pimento"));
  expect(foodExpansionCardTarget("general-vocabulary:noun:azeite")).not.toBe(foodExpansionCardTarget("vocabulary:noun:oleo"));
  expect(foodExpansionCardTarget("house-prato")).toBe(foodExpansionCardTarget("scene-word:o-prato"));
  for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id==="house-prato").map(word=>({set,word})));
    expect(appearances).toHaveLength(3);
    for(const {word,set} of appearances)expect(wordCardCoverage(word,set)).toMatchObject({status:"linked",targetIds:["study:food-expansion:prato"]});
  }
});
