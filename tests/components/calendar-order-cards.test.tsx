import {expect,it} from "vitest";
import {calendarOrderCardWords,calendarOrderCardId,calendarOrderCardTarget,calendarOrderCardFront} from "../../features/content/calendar-order-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"vocabulary:calendar:segunda-feira","adult":2,"child":2},{"wordId":"vocabulary:calendar:terça-feira","adult":2,"child":2},{"wordId":"vocabulary:calendar:quarta-feira","adult":2,"child":2},{"wordId":"vocabulary:calendar:quinta-feira","adult":2,"child":2},{"wordId":"vocabulary:calendar:sexta-feira","adult":2,"child":2},{"wordId":"vocabulary:calendar:sábado","adult":2,"child":2},{"wordId":"vocabulary:calendar:domingo","adult":2,"child":2},{"wordId":"prep-keyword:ordinals-first:0","adult":1,"child":1},{"wordId":"prep-keyword:ordinals-first:1","adult":1,"child":1},{"wordId":"prep-keyword:ordinals-first:2","adult":1,"child":1},{"wordId":"prep-keyword:ordinals-first:3","adult":1,"child":1},{"wordId":"prep-keyword:ordinals-last:2","adult":1,"child":1},{"wordId":"prep-keyword:ordinals-last:0","adult":1,"child":1},{"wordId":"prep-keyword:ordinals-last:1","adult":1,"child":1},{"wordId":"prep-keyword:timeline:2","adult":1,"child":1}];

it("links all calendar/order occurrences by ID in both presentations to complete calendar/order senses",()=>{
  expect(calendarOrderCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:calendar-order:")).map(item=>item.id)).toEqual(calendarOrderCardWords.map(row=>calendarOrderCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:calendar-order:/);
  for(const row of calendarOrderCardWords){
    const id=calendarOrderCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target).toEqual({type:"lexeme-sense",senseId:`sense:calendar-order:${row.key.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}:${row.sense}`,partOfSpeech:row.partOfSpeech});
    expect(item.display.type).toBe(row.partOfSpeech==="noun"?"noun":"word");
    expect(studyReviewCardById.get(id)?.front).toBe(calendarOrderCardFront(row));
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBe(frozenSources.find(source=>source.wordId===row.wordId)![child?"child":"adult"]);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect([...studyReviewCardById.values()].filter(card=>card.front===calendarOrderCardFront(row))).toHaveLength(1);
  }
  expect(calendarOrderCardTarget("qa:same-spelling")).toBeUndefined();
  expect(calendarOrderCardTarget("prep-keyword:timeline:2")).not.toBe("study:ga1:chunk:depois-de:entry");
});

it("projects an old calendar/order and its canonical card once without replacing either stored schedule",()=>{
  const row=calendarOrderCardWords[0],id=calendarOrderCardId(row.key);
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

it("keeps weekdays, ordinal agreement and sequence senses distinct from nearby prepared expressions",()=>{
  const fronts=Object.fromEntries(calendarOrderCardWords.map(row=>[row.key,calendarOrderCardFront(row)]));
  expect(fronts).toEqual({"segunda-feira":"a segunda-feira — as segundas-feiras","terça-feira":"a terça-feira — as terças-feiras","quarta-feira":"a quarta-feira — as quartas-feiras","quinta-feira":"a quinta-feira — as quintas-feiras","sexta-feira":"a sexta-feira — as sextas-feiras","sábado":"o sábado — os sábados","domingo":"o domingo — os domingos",primeiro:"primeiro / primeira — primeiros / primeiras",terceiro:"terceiro / terceira — terceiros / terceiras",quinto:"quinto / quinta — quintos / quintas",décimo:"décimo / décima — décimos / décimas",vigésimo:"vigésimo / vigésima — vigésimos / vigésimas",anterior:"anterior — anteriores",sucessor:"o sucessor — os sucessores",depois:"depois"});
  expect(calendarOrderCardWords.filter(row=>row.partOfSpeech==="noun")).toHaveLength(8);
  expect(calendarOrderCardWords.find(row=>row.key==="depois")?.partOfSpeech).toBe("adverb");
  expect(studyReviewCardById.get("study:ga1:chunk:depois-de:entry")?.front).toBe("depois de");
  expect(studyReviewCardById.get("study:noun-morphology:primeiro-andar")?.front).toBe("o primeiro andar — os primeiros andares");
});
