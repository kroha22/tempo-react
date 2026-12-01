import {expect,it} from "vitest";
import {smallTalkCardWords,smallTalkCardId,smallTalkCardTarget} from "../../features/content/small-talk-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity,existingPersonalWordSeed} from "../../features/practice/personal-word-identity";

const frozenSources=[{"wordId":"greetings:conversation:phrase:como-estas","adult":2,"child":0},{"wordId":"greetings:conversation:phrase:e-tu","adult":2,"child":0},{"wordId":"greetings:conversation:phrase:estou-bem","adult":2,"child":0},{"wordId":"quick:phrase:all-good","adult":2,"child":0},{"wordId":"quick:phrase:weather","adult":2,"child":0},{"wordId":"quick:phrase:weekend-question","adult":2,"child":0},{"wordId":"tempo:phrase:social:coffee-tomorrow","adult":2,"child":0},{"wordId":"tempo:phrase:social:daily-study","adult":2,"child":0},{"wordId":"tempo:phrase:social:informal-address","adult":2,"child":0},{"wordId":"tempo:phrase:social:know-neighborhood","adult":2,"child":0},{"wordId":"tempo:phrase:social:recent-resident","adult":2,"child":0},{"wordId":"tempo:phrase:social:speak-slowly","adult":2,"child":0},{"wordId":"tempo:phrase:social:spell-surname","adult":2,"child":0},{"wordId":"tempo:phrase:social:time-to-chat","adult":2,"child":0},{"wordId":"vocabulary:essential:de-onde-es","adult":2,"child":0},{"wordId":"vocabulary:essential:moro-aqui-perto","adult":2,"child":0},{"wordId":"vocabulary:essential:o-que-fazes","adult":2,"child":0},{"wordId":"vocabulary:essential:que-bom","adult":2,"child":0}];

it("links all small-talk occurrences by ID in both presentations to complete unique chunks",()=>{
  expect(smallTalkCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId).sort());
  expect(pack.studyItems.filter(item=>item.id.startsWith("study:small-talk:")).map(item=>item.id)).toEqual(smallTalkCardWords.map(row=>smallTalkCardId(row.key)));
  expect(pack.studyItems[0].id).not.toMatch(/^study:small-talk:/);
  for(const row of smallTalkCardWords){
    const id=smallTalkCardId(row.key),item=pack.studyItems.find(item=>item.id===id)!;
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
  expect(smallTalkCardTarget("qa:same-spelling")).toBeUndefined();
  expect(smallTalkCardTarget("quick:phrase:all-good")).not.toBe("study:politeness:esta-tudo-bem");
  expect(smallTalkCardTarget("quick:phrase:all-good")).not.toBe("study:greeting:ola-tudo-bem");
  expect(smallTalkCardTarget("tempo:phrase:social:speak-slowly")).not.toBe("study:everyday-request:pode-falar-mais-devagar");
});

it("projects an old small-talk and its canonical card once without replacing either stored schedule",()=>{
  const row=smallTalkCardWords[0],id=smallTalkCardId(row.key);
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
