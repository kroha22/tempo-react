import {expect,it} from "vitest";
import {homeTechMeanings,homeTechCardId,homeTechCardTarget,homeTechFront} from "../../features/content/home-tech-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";
const frozenSources=[{"wordId":"general-vocabulary:adjective:cheio","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:duro","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:leve","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:macio","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:molhado","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:pesado","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:seco","adult":2,"child":2},{"wordId":"general-vocabulary:adjective:vazio","adult":2,"child":2},{"wordId":"general-vocabulary:noun:camisa","adult":2,"child":2},{"wordId":"general-vocabulary:verb:acender","adult":2,"child":2},{"wordId":"general-vocabulary:verb:apagar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:calcar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:carregar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:descarregar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:desligar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:dividir","adult":2,"child":2},{"wordId":"general-vocabulary:verb:esconder","adult":2,"child":2},{"wordId":"general-vocabulary:verb:filmar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:funcionar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:gravar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:guardar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:imprimir","adult":2,"child":2},{"wordId":"general-vocabulary:verb:instalar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:juntar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:manter","adult":2,"child":2},{"wordId":"general-vocabulary:verb:pentear","adult":2,"child":2},{"wordId":"general-vocabulary:verb:quebrar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:reparar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:secar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:separar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:utilizar","adult":2,"child":2},{"wordId":"tempo:phrase:home:books-on-shelf","adult":2,"child":0},{"wordId":"tempo:phrase:home:clean-kitchen","adult":2,"child":0},{"wordId":"tempo:phrase:home:extra-chair","adult":2,"child":0},{"wordId":"tempo:phrase:home:key-on-table","adult":2,"child":0},{"wordId":"tempo:phrase:home:lamp-not-working","adult":2,"child":0},{"wordId":"tempo:phrase:home:lower-volume","adult":2,"child":0},{"wordId":"tempo:phrase:home:open-window","adult":2,"child":0},{"wordId":"tempo:phrase:home:washing-finished","adult":2,"child":0}];
const choices=["apagar","carregar","descarregar","reparar"].map(verb=>`general-vocabulary:verb:${verb}`);

it("covers all 39 frozen sources, reuses the shirt and keeps choice-only verbs out of batch Save",()=>{
  expect([...new Set([...homeTechMeanings.map(row=>row.wordId),"general-vocabulary:noun:camisa"])].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());expect(homeTechMeanings).toHaveLength(42);
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){const choice=choices.includes(source.wordId),coverage=wordCardCoverage(word,set);expect(coverage.status).toBe(choice?"choice-required":"linked");expect(coverage.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(choice=>choice.studyItemId):[homeTechCardTarget(source.wordId)]);if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);}
  }
  expect(homeTechCardTarget("general-vocabulary:noun:camisa")).toBe("study:noun-morphology:camisa");expect(studyReviewCardById.get("study:noun-morphology:camisa")?.front).toBe("a camisa — as camisas");expect(homeTechCardTarget("qa:camisa")).toBeUndefined();
  for(const row of homeTechMeanings){const item=pack.studyItems.find(item=>item.id===homeTechCardId(row.key))!;expect(item.display.type).toBe(row.partOfSpeech==="chunk"?"chunk":row.partOfSpeech==="verb"?"verb":"word");expect(studyReviewCardById.get(item.id)).toMatchObject({front:homeTechFront(row),back:row.ru,usageNote:row.note});expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);}
});

it("projects a raw shirt and its prepared card once while retaining both stored records and grading idempotently",()=>{
  const raw="general-vocabulary:noun:camisa",id="study:noun-morphology:camisa";
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"camisa",back:"рубашка"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);
  rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"a camisa — as camisas",back:"рубашка"},"new","new-save",3);const canonical=structuredClone(rows[1]);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
});

it("binds each broad home verb only after a choice without copying its schedule into another meaning",()=>{
  for(const raw of choices){const options=wordCardMeaningChoices(raw);expect(options).toHaveLength(2);expect(homeTechCardTarget(raw)).toBeUndefined();let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:raw.split(":").at(-1)!,back:"old broad"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"new",back:"new"});
    rows=bindPersonalWordMeaning(rows,seed(options[0].studyItemId),"new","first",3);expect(rows[0].progress).toEqual(old.progress);rows=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",4);expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
    const repeated=bindPersonalWordMeaning(rows,seed(options[1].studyItemId),"new","second",5);expect(repeated).toHaveLength(2);expect(repeated[1]).toMatchObject({addedAt:rows[1].addedAt,progress:null,receipts:rows[1].receipts});
  }
});

it("keeps eight whole phrases, adjective paradigms and distinct practical verb meanings",()=>{
  expect(homeTechMeanings.filter(row=>row.partOfSpeech==="chunk")).toHaveLength(8);expect(homeTechMeanings.filter(row=>row.partOfSpeech==="verb")).toHaveLength(26);expect(homeTechMeanings.filter(row=>row.partOfSpeech==="adjective")).toHaveLength(8);
  const adjectives=homeTechMeanings.filter(row=>row.partOfSpeech==="adjective");expect(Object.fromEntries(adjectives.map(row=>[row.key,homeTechFront(row)]))).toEqual({cheio:"cheio / cheia — cheios / cheias",duro:"duro / dura — duros / duras",leve:"leve — leves",macio:"macio / macia — macios / macias",molhado:"molhado / molhada — molhados / molhadas",pesado:"pesado / pesada — pesados / pesadas",seco:"seco / seca — secos / secas",vazio:"vazio / vazia — vazios / vazias"});
  for(const row of homeTechMeanings.filter(row=>row.partOfSpeech==="chunk")){expect(pack.chunks.find(chunk=>chunk.id===`chunk:home-tech:${row.key}`)?.text).toBe(row.lemma);expect(row.example.pt).not.toBe(row.lemma);}
  expect(homeTechCardTarget("tempo:phrase:home:lamp-not-working")).not.toBe(homeTechCardTarget("general-vocabulary:verb:funcionar"));expect(homeTechMeanings.find(row=>row.key==="reparar-notice")?.example.pt).toBe("Reparei numa mancha na camisa.");expect(homeTechMeanings.find(row=>row.key==="calcar")?.lemma).toBe("calçar");
});
