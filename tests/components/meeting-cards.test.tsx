import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {expect,it} from "vitest";
import {meetingCardWords,meetingCardId,meetingCardTarget} from "../../features/content/meeting-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"quick:phrase:agreed","adult":2,"child":2},{"wordId":"quick:phrase:hour","adult":2,"child":0},{"wordId":"quick:phrase:late","adult":2,"child":0},{"wordId":"quick:phrase:late-f","adult":2,"child":0},{"wordId":"quick:phrase:on-my-way","adult":2,"child":0},{"wordId":"quick:phrase:today-cant","adult":2,"child":0},{"wordId":"quick:phrase:tomorrow-can","adult":2,"child":0},{"wordId":"quick:phrase:where-meet","adult":2,"child":0},{"wordId":"vocabulary:essential:encontramo-nos-a-entrada","adult":2,"child":0},{"wordId":"vocabulary:essential:ja-cheguei","adult":2,"child":0},{"wordId":"vocabulary:essential:pode-ser-as-cinco","adult":2,"child":0},{"wordId":"vocabulary:essential:tens-tempo-hoje","adult":2,"child":0},{"wordId":"vocabulary:essential:vou-de-autocarro","adult":2,"child":0}];

it("links all meeting occurrences by ID in both presentations to complete unique chunks",()=>{
  expect(meetingCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:meeting:")).map(item=>item.id)).toEqual(meetingCardWords.map(row=>meetingCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:meeting:/);
  for(const row of meetingCardWords){
    const id=meetingCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
    expect(item.target.type).toBe("chunk");
    expect(pack.chunks.some(chunk=>item.target.type==="chunk"&&chunk.id===item.target.chunkId)).toBe(true);
    expect(pack.examples.find(example=>example.id===item.defaultExampleId)?.text).toBe(row.example.pt);
    expect(studyReviewCardById.get(id)?.usageNote).toBe(row.note);
    for(const child of [false,true]){
      const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
      expect(appearances.length,`${row.wordId}: child=${child}`).toBe(frozenSources.find(source=>source.wordId===row.wordId)![child?"child":"adult"]);
      for(const {set,word} of appearances){expect(wordCardCoverage(word,set).status).toBe("linked");expect(wordCardCoverage(word,set).targetIds).toEqual([id]);}
    }
    expect(pack.studyItems.filter(item=>item.display.type==="chunk"&&item.display.text.replace(/[.!?]/g,"").toLowerCase()===row.pt.replace(/[.!?]/g,"").toLowerCase())).toHaveLength(1);
  }
  expect(meetingCardTarget("qa:same-spelling")).toBeUndefined();
  expect(meetingCardTarget("quick:phrase:late")).not.toBe(meetingCardTarget("quick:phrase:late-f"));
  expect(meetingCardTarget("vocabulary:essential:ja-cheguei")).not.toBe("study:everyday-request:ja-volto");
  expect(meetingCardTarget("vocabulary:essential:tens-tempo-hoje")).not.toBe("study:small-talk:hoje-tenho-tempo-para-conversar");
  const plans=wordBrowseSets(false).find(set=>set.id==="adult-plans")!;
  const goodbye=plans.words.find(word=>word.label==="Até logo!")!;
  expect(wordSetSaveTargets({...plans,words:[goodbye]}).map(target=>target.studyItemId)).toEqual(["study:greeting:ate-logo"]);
});

it("projects an old meeting and its canonical card once without replacing either stored schedule",()=>{
  const row=meetingCardWords[0],id=meetingCardId(row.key);
  let rows=enrollPersonalWord([],{wordId:row.wordId,owner:"word",targetId:row.wordId,front:row.pt,back:row.ru},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${row.wordId}`,2,2);
  const old=structuredClone(rows[0]);
  const seed={wordId:row.wordId,owner:"study" as const,targetId:id,front:row.pt,back:row.ru};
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
