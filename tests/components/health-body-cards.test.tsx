import {expect,it} from "vitest";
import {healthBodyMeanings,healthBodyCardId,healthBodyCardTarget,healthBodyFront} from "../../features/content/health-body-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed,bindPersonalWordMeaning} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"general-vocabulary:adjective:saudavel","adult":2,"child":2},{"wordId":"general-vocabulary:noun:coracao","adult":5,"child":5},{"wordId":"general-vocabulary:noun:corpo","adult":2,"child":2},{"wordId":"general-vocabulary:noun:doenca","adult":2,"child":2},{"wordId":"general-vocabulary:noun:dor","adult":2,"child":2},{"wordId":"general-vocabulary:noun:morte","adult":2,"child":2},{"wordId":"general-vocabulary:noun:remedio","adult":2,"child":2},{"wordId":"general-vocabulary:noun:saude","adult":2,"child":2},{"wordId":"general-vocabulary:verb:adoecer","adult":2,"child":2},{"wordId":"general-vocabulary:verb:cansar-se","adult":2,"child":2},{"wordId":"general-vocabulary:verb:cuidar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:curar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:engravidar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:espirrar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:ferir","adult":2,"child":2},{"wordId":"general-vocabulary:verb:magoar-se","adult":2,"child":2},{"wordId":"general-vocabulary:verb:matar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:morrer","adult":2,"child":2},{"wordId":"general-vocabulary:verb:relaxar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:respirar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:salvar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:sangrar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:sarar","adult":4,"child":4},{"wordId":"general-vocabulary:verb:suar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:tossir","adult":4,"child":4},{"wordId":"general-vocabulary:verb:tratar","adult":2,"child":2},{"wordId":"general-vocabulary:verb:tremer","adult":2,"child":2},{"wordId":"vocabulary:noun:estomago","adult":2,"child":2},{"wordId":"vocabulary:noun:musculo","adult":2,"child":2},{"wordId":"vocabulary:noun:osso","adult":3,"child":3},{"wordId":"vocabulary:noun:pulmao","adult":2,"child":2},{"wordId":"vocabulary:noun:rim","adult":2,"child":2}];
const choiceSources=["general-vocabulary:verb:magoar-se","general-vocabulary:verb:tratar"];

it("covers all 32 frozen body/health source IDs with explicit meaning choices in both presentations",()=>{
  expect([...new Set(healthBodyMeanings.map(row=>row.wordId))].sort()).toEqual(frozenSources.map(row=>row.wordId).sort());expect(healthBodyMeanings).toHaveLength(34);
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:health-body:")).map(item=>item.id)).toEqual(healthBodyMeanings.map(row=>healthBodyCardId(row.key)));
  for(const source of frozenSources)for(const child of [false,true]){
    const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
    expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
    for(const {set,word} of appearances){const choice=choiceSources.includes(source.wordId),result=wordCardCoverage(word,set);
      expect(result.status).toBe(choice?"choice-required":"linked");expect(result.targetIds).toEqual(choice?wordCardMeaningChoices(source.wordId).map(row=>row.studyItemId):[healthBodyCardTarget(source.wordId)]);
      if(choice)expect(wordSetSaveTargets({...set,words:[word]})).toEqual([]);
    }
  }
  for(const row of healthBodyMeanings){const id=healthBodyCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target).toEqual({type:"lexeme-sense",senseId:`sense:health-body:${row.key}`,partOfSpeech:row.partOfSpeech});
    expect(studyReviewCardById.get(id)).toMatchObject({front:healthBodyFront(row),back:row.ru,usageNote:row.note});expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
  }
  expect(healthBodyCardTarget("qa:coracao")).toBeUndefined();for(const raw of choiceSources)expect(healthBodyCardTarget(raw)).toBeUndefined();
});

it("keeps an old heart schedule as the only projected owner and grades it idempotently",()=>{
  const row=healthBodyMeanings.find(row=>row.key==="coracao")!,id=healthBodyCardId(row.key);
  let rows=enrollPersonalWord([],{wordId:row.wordId,owner:"word",targetId:row.wordId,front:"o coração",back:row.ru},"old","old-save",1);rows=ratePersonalWord(rows,`word:${row.wordId}`,2,2);const old=structuredClone(rows[0]);
  const seed={wordId:row.wordId,owner:"study" as const,targetId:id,front:healthBodyFront(row),back:row.ru};expect(existingPersonalWordSeed(rows,seed).targetId).toBe(row.wordId);
  rows=enrollPersonalWord(rows,seed,"canonical","new-save",3);expect(rows[0]).toEqual(old);expect(projectPersonalWords(rows)).toHaveLength(1);
  const canonical=structuredClone(rows[1]),rated=ratePersonalWordIdentity(rows,old.id,2,4,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(old.progress!.repetitions+1);expect(rated[1]).toEqual(canonical);expect(ratePersonalWordIdentity(rated,old.id,2,5,undefined,"one-review")).toEqual(rated);
});

it("binds each broad verb only after selection and never copies its old schedule into its second sense",()=>{
  for(const raw of choiceSources){const choices=wordCardMeaningChoices(raw);expect(choices).toHaveLength(2);
    let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:raw.split(":").at(-1)!,back:"old broad meaning"},"old","old-save",1),`word:${raw}`,2,2);const old=structuredClone(rows[0]);expect(boundWordCardMeaning(raw,old.sources)).toBeUndefined();
    const seed=(targetId:string)=>({wordId:raw,owner:"study" as const,targetId,front:"new",back:"new"});
    rows=bindPersonalWordMeaning(rows,seed(choices[0].studyItemId),"new","first",3);expect(rows[0].progress).toEqual(old.progress);expect(boundWordCardMeaning(raw,rows[0].sources)).toBe(choices[0].studyItemId);
    rows=bindPersonalWordMeaning(rows,seed(choices[1].studyItemId),"new","second",4);expect(rows[0].progress).toEqual(old.progress);expect(rows[1].progress).toBeNull();expect(projectPersonalWords(rows)).toHaveLength(2);
    const repeated=bindPersonalWordMeaning(rows,seed(choices[1].studyItemId),"new","second",5);expect(repeated).toHaveLength(2);expect(repeated[0]).toEqual(rows[0]);expect(repeated[1]).toMatchObject({addedAt:rows[1].addedAt,progress:null,receipts:rows[1].receipts});
  }
});

it("prepares full noun paradigms, common-gender adjective and pronominal infinitives without changing their senses",()=>{
  expect(healthBodyMeanings.filter(row=>row.partOfSpeech==="noun")).toHaveLength(12);expect(healthBodyMeanings.filter(row=>row.partOfSpeech==="verb")).toHaveLength(21);
  const front=(key:string)=>healthBodyFront(healthBodyMeanings.find(row=>row.key===key)!);
  expect(Object.fromEntries(["coracao","pulmao","rim","estomago","saude","saudavel-health","cansar-se","magoar-se-injury"].map(key=>[key,front(key)]))).toEqual({coracao:"o coração — os corações",pulmao:"o pulmão — os pulmões",rim:"o rim — os rins",estomago:"o estômago — os estômagos",saude:"a saúde — as saúdes","saudavel-health":"saudável — saudáveis","cansar-se":"cansar-se","magoar-se-injury":"magoar-se"});
  expect(healthBodyMeanings.find(row=>row.key==="saude")?.note).toMatch(/редкая/);expect(healthBodyMeanings.find(row=>row.key==="pulmao")?.noun?.plural).toBe("pulmões");
  expect(new Set([healthBodyCardTarget("general-vocabulary:noun:morte"),healthBodyCardTarget("general-vocabulary:verb:morrer"),healthBodyCardTarget("general-vocabulary:verb:matar")]).size).toBe(3);
  expect(healthBodyCardTarget("general-vocabulary:verb:cansar-se")).not.toBe("study:ga1:adjective:cansado:entry");
});
