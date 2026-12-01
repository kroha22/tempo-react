import {expect,it} from "vitest";
import {colorCardWords,colorCardId,colorCardTarget,colorCardFront} from "../../features/content/color-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"vocabulary:color:amarelo","adult":2,"child":2},{"wordId":"vocabulary:color:azul","adult":2,"child":2},{"wordId":"vocabulary:color:bege","adult":2,"child":2},{"wordId":"vocabulary:color:branco","adult":2,"child":2},{"wordId":"vocabulary:color:castanho","adult":2,"child":2},{"wordId":"vocabulary:color:cinzento","adult":2,"child":2},{"wordId":"vocabulary:color:laranja","adult":2,"child":2},{"wordId":"vocabulary:color:preto","adult":2,"child":2},{"wordId":"vocabulary:color:rosa","adult":2,"child":2},{"wordId":"vocabulary:color:roxo","adult":2,"child":2},{"wordId":"vocabulary:color:verde","adult":2,"child":2},{"wordId":"vocabulary:color:vermelho","adult":2,"child":2}];

it("links all colour occurrences by ID in both presentations to complete adjective senses",()=>{
  expect(colorCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:color:")).map(item=>item.id)).toEqual(colorCardWords.map(row=>colorCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:color:/);
  for(const row of colorCardWords){
    const id=colorCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target).toEqual({type:"lexeme-sense",senseId:`sense:color:${row.key}:appearance`,partOfSpeech:"adjective"});
    expect(item.display.type).toBe("word");
    expect(studyReviewCardById.get(id)?.front).toBe(colorCardFront(row));
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBe(frozenSources.find(source=>source.wordId===row.wordId)![child?"child":"adult"]);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect(pack.studyItems.filter(item=>item.display.type==="word"&&item.display.text===colorCardFront(row))).toHaveLength(1);
  }
  expect(colorCardTarget("qa:same-spelling")).toBeUndefined();
  expect(colorCardTarget("vocabulary:color:laranja")).not.toBe("study:food:noun:laranja:fruit");
  expect(colorCardTarget("vocabulary:color:rosa")).not.toBe("study:noun-morphology:rosa-flower");
});

it("projects an old colour and its canonical card once without replacing either stored schedule",()=>{
  const row=colorCardWords[0],id=colorCardId(row.key);
  let rows=enrollPersonalWord([],{wordId:row.wordId,owner:"word",targetId:row.wordId,front:row.lemma,back:row.ru},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${row.wordId}`,2,2);
  const old=structuredClone(rows[0]);
  const seed={wordId:row.wordId,owner:"study" as const,targetId:id,front:row.lemma,back:row.ru};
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

it("uses gender and number paradigms without treating fruit or flower plurals as colour forms",()=>{
  const expected={amarelo:"amarelo / amarela — amarelos / amarelas",azul:"azul — azuis",bege:"bege — beges",branco:"branco / branca — brancos / brancas",castanho:"castanho / castanha — castanhos / castanhas",cinzento:"cinzento / cinzenta — cinzentos / cinzentas",laranja:"laranja",preto:"preto / preta — pretos / pretas",rosa:"rosa",roxo:"roxo / roxa — roxos / roxas",verde:"verde — verdes",vermelho:"vermelho / vermelha — vermelhos / vermelhas"};
  expect(Object.fromEntries(colorCardWords.map(row=>[row.key,colorCardFront(row)]))).toEqual(expected);
  for(const key of ["rosa","laranja"]){const row=colorCardWords.find(row=>row.key===key)!;expect(new Set(Object.values(row.forms))).toEqual(new Set([key]));}
  expect(studyReviewCardById.get("study:food:noun:laranja:fruit")?.front).toBe("a laranja — as laranjas");
  expect(studyReviewCardById.get("study:noun-morphology:rosa-flower")?.front).toBe("a rosa — as rosas");
});
