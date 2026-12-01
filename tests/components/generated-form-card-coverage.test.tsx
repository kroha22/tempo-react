import {expect,it} from "vitest";
import {tempoPracticeDecks} from "../../features/cards/data/tempo-decks";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordCardMeaningChoices,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {pastFormExample} from "../../features/content/past-form-card-content";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {enrollPersonalWord,ratePersonalWord,personalDeckSchema,mergePersonalDeck} from "../../features/practice/personal-word-deck";
import {bindPersonalWordMeaning,projectPersonalWords} from "../../features/practice/personal-word-identity";

const sets=[...wordLibraryFor(false),...wordBrowseSets(false)];
const forms=tempoPracticeDecks.filter(deck=>deck.category==="forms").flatMap(deck=>deck.cards);
const senses=["study:ga1:verb:saber:know-fact","study:ga1:verb:saber:know-how"];

it("requires reviewed Save coverage for every actually generated form, including future trainer additions",()=>{
  expect(forms.length).toBeGreaterThan(0);
  expect(new Set(forms.map(card=>card.id)).size).toBe(forms.length);
  for(const card of forms){
    const appearances=sets.flatMap(set=>set.words.filter(word=>word.id===card.id).map(word=>({word,set})));
    expect(appearances.length,card.id).toBeGreaterThan(0);
    for(const {word,set} of appearances){
      const coverage=wordCardCoverage(word,set);
      expect(["linked","choice-required"],card.id).toContain(coverage.status);
      expect(coverage.targetIds.length,card.id).toBeGreaterThan(0);
      for(const target of coverage.targetIds)expect(studyReviewCardById.has(target),`${card.id}: ${target}`).toBe(true);
    }
  }
});

it("offers the two existing SABER senses for all twelve forms without guessing a sense from spelling or tense",()=>{
  const saber=forms.filter(card=>card.form?.infinitive==="saber");
  expect(saber).toHaveLength(12);
  for(const card of saber){
    expect(wordCardMeaningChoices(card.id).map(choice=>choice.studyItemId)).toEqual(senses);
    const set=sets.find(set=>set.words.some(word=>word.id===card.id))!;
    expect(wordSetSaveTargets({...set,words:set.words.filter(word=>word.id===card.id)})).toEqual([]);
    expect(boundWordCardMeaning(card.id,[])).toBeUndefined();
    for(const id of senses)expect(studyReviewCardById.get(id)?.front).toBe("saber");
    if(card.id.includes(":past:")){
      expect(pastFormExample(card.id,senses[0])).toEqual({pt:"Ontem soube que a escola estava fechada.",ru:"Вчера я узнал, что школа была закрыта."});
      expect(pastFormExample(card.id,senses[1])).toEqual({pt:"A Ana soube responder à pergunta.",ru:"Ана сумела ответить на вопрос."});
    }
  }
});

it("retains every old SABER schedule and ID through choice, repeated Save and JSON merge without cloning grades to the other sense",()=>{
  for(const card of forms.filter(card=>card.form?.infinitive==="saber"))for(const first of senses){
    const other=senses.find(id=>id!==first)!;
    let rows=ratePersonalWord(enrollPersonalWord([],{wordId:card.id,owner:"word",targetId:card.id,front:card.portuguese,back:"old"},"old-source","old-event",1),`word:${card.id}`,2,2);
    const old=structuredClone(rows[0]);
    const seed=(targetId:string)=>({wordId:card.id,owner:"study" as const,targetId,front:"saber",back:"sense"});
    rows=bindPersonalWordMeaning(rows,seed(first),"new-source","choose",3);
    rows=bindPersonalWordMeaning(rows,seed(first),"new-source","choose-again",4);
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({id:old.id,owner:old.owner,targetId:old.targetId,progress:old.progress,receipts:old.receipts,addedAt:old.addedAt});
    expect(boundWordCardMeaning(card.id,rows[0].sources)).toBe(first);
    rows=bindPersonalWordMeaning(rows,seed(other),"new-source","other",5);
    expect(rows).toHaveLength(2);expect(rows[1].progress).toBeNull();
    const restored=personalDeckSchema.parse(JSON.parse(JSON.stringify(rows)));
    expect(mergePersonalDeck(restored,restored)).toEqual(restored);
    expect(projectPersonalWords(restored)).toHaveLength(2);
    expect(restored[0].progress).toEqual(old.progress);
  }
});
