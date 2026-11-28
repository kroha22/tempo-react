import {useState,type ReactNode} from "react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
import {cleanup,fireEvent,render,screen,waitFor} from "@testing-library/react";
import {reviewedWordCardLinks,reviewedWordCardTarget} from "../../features/content/reviewed-word-card-links";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {personalWordSeed,PersonalWordReview,TopicWordRating} from "../../features/practice/PersonalWordReview";
import {enrollPersonalWord,personalDeckSchema,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {existingPersonalWordSeed,projectPersonalWords} from "../../features/practice/personal-word-identity";
import {personalReviewCounts} from "../../features/practice/personal-review-counts";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "../../features/practice/profile-learning";
import {activateLocalTransport} from "../../shared/http/local-transport";
import {createLocalLearningApi} from "../../github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "../../github-pages/local-learning-store";
import {StudyReview} from "../../features/cards/study-review/StudyReview";
import {SaveWordSet} from "../../features/practice/SaveWordSet";
import {WordReviewEntry} from "../../features/practice/UnifiedWordReview";
vi.mock("../../features/cards/api/progress",()=>({loadCardProgress:vi.fn(async()=>[]),saveCardProgress:vi.fn(async value=>value)}));

const raw="house-mesa",id="study:noun:mesa";
const pack=wordLibraryFor(false).find(set=>set.words.some(word=>word.id===raw))!;
const word=pack.words.find(word=>word.id===raw)!;
let learning:ProfileLearning,data:ReturnType<typeof emptyLocalLearning>,release:()=>void,fail=false;
function Learner({children}:{children:ReactNode}){const [value,setValue]=useState(learning);return <ProfileLearningContext value={{profile:{id:"alias-test",child:false},learning:value,savingError:false,update:change=>{if(fail)return false;learning=change(learning);setValue(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{
  fail=false;learning=emptyProfileLearning();data=emptyLocalLearning();
  const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};
  release=activateLocalTransport(createLocalLearningApi(store));
});
afterEach(()=>release());
function oldDeck(due:number){
  return ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"a mesa",back:"Стол"},pack.id,"old-error",1,true),`word:${raw}`,2,2,{cardId:`word:${raw}`,due,interval:30,ease:2.5,repetitions:5,lapses:2,lastGrade:2});
}
function saved(){data.items=[{studyItemId:id,savedAt:1}];data.reviews=[{studyItemId:id,reviewItemId:`saved:${id}`,version:0,reviewedAt:null,progress:null}];}

it("preserves the historical 82 decisions and the 66 original links in both presentations",()=>{
  expect(reviewedWordCardLinks).toHaveLength(82);expect(new Set(reviewedWordCardLinks.map(row=>row.wordId)).size).toBe(82);
  expect(reviewedWordCardLinks.filter(row=>row.decision==="link")).toHaveLength(66);
  for(const row of reviewedWordCardLinks){
    expect(studyReviewCardById.has(row.studyItemId)).toBe(true);
    if(row.decision!=="link")continue;
    expect(reviewedWordCardTarget(row.wordId)).toBe(row.studyItemId);
    const appearances=[false,true].flatMap(child=>[...wordLibraryFor(child),...wordBrowseSets(child)]).flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
    expect(appearances.length).toBeGreaterThan(0);
    for(const {set,word} of appearances)expect(wordSetSaveTargets({...set,words:[word]}).map(target=>target.studyItemId)).toEqual([row.studyItemId]);
  }
  expect(wordSetSaveTargets({...pack,words:[{...word,id:"unreviewed:same-spelling"}]})).toEqual([]);
});

it("projects one card without mutating any stored history, including two old aliases and a canonical owner",()=>{
  let rows=oldDeck(Date.now()+86400000);
  rows=enrollPersonalWord(rows,{wordId:"scene-word:a-mesa",owner:"word",targetId:"scene-word:a-mesa",front:"a mesa",back:"Стол"},"scene","old2",3,true);
  rows=enrollPersonalWord(rows,personalWordSeed(word,pack),pack.id,"canonical",4);
  const before=structuredClone(rows),view=projectPersonalWords(rows);
  expect(view).toHaveLength(1);expect(view[0].id).toBe(`word:${raw}`);expect(view[0].progress).toEqual(before[0].progress);expect(view[0].needsPractice).toBe(true);
  expect(rows).toEqual(before);expect(personalDeckSchema.parse(JSON.parse(JSON.stringify(rows)))).toEqual(before);
  expect(existingPersonalWordSeed(rows,personalWordSeed(word,pack)).targetId).toBe(raw);
  expect(personalReviewCounts(rows,[],[{studyItemId:id,progress:null}],Date.now())).toEqual({total:1,due:1,errors:1});
});

it("saving an alias adds provenance while keeping the old future schedule and one personal card",async()=>{
  learning.wordDeck=oldDeck(Date.now()+86400000);const before=structuredClone(learning.wordDeck);
  render(<Learner><SaveWordSet set={{...pack,words:[word]}}/><WordReviewEntry onOpen={()=>{}}/></Learner>);
  const button=await screen.findByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(button).toBeEnabled());fireEvent.click(button);
  await screen.findByRole("button",{name:"В повторении ✓"});await screen.findByText("Моя колода · 1");
  expect(learning.wordDeck).toEqual(before);expect(data.items).toHaveLength(1);expect(data.reviews[0].progress).toBeNull();
  cleanup();render(<Learner><PersonalWordReview/></Learner>);await screen.findByText("На сегодня всё");expect(screen.getByRole("button",{name:"Все · 1"})).toBeVisible();
  cleanup();render(<Learner><StudyReview studyItemIds={[id]}/></Learner>);await screen.findByRole("heading",{name:"На сейчас всё"});expect(learning.wordDeck).toEqual(before);
});

it("shared review continues a fallback schedule, retries failed storage, and never writes fake canonical progress",async()=>{
  learning.wordDeck=oldDeck(1);saved();const canonical=structuredClone(data.reviews);
  render(<Learner><StudyReview studyItemIds={[id]}/></Learner>);
  fireEvent.click(await screen.findByRole("button",{name:"Показать ответ"}));fail=true;
  fireEvent.click(screen.getByRole("button",{name:/^Помню ·/}));
  await screen.findByRole("button",{name:"Повторить сохранение оценки"});expect(learning.wordDeck?.[0].progress?.repetitions).toBe(5);
  fail=false;fireEvent.click(screen.getByRole("button",{name:"Повторить сохранение оценки"}));await screen.findByText(/Оценено за эту сессию: 1/);
  expect(learning.wordDeck?.[0].id).toBe(`word:${raw}`);expect(learning.wordDeck?.[0].progress?.repetitions).toBe(6);expect(learning.wordDeck?.[0].progress?.interval).toBeGreaterThan(30);
  expect(data.reviews).toEqual(canonical);expect(data.reviewReceipts).toEqual([]);
  cleanup();render(<Learner><StudyReview studyItemIds={[id]}/></Learner>);await screen.findByRole("heading",{name:"На сейчас всё"});
});

it("topic rating reuses the old owner rather than enrolling another canonical membership",async()=>{
  learning.wordDeck=oldDeck(1);const before=learning.wordDeck[0];
  render(<Learner><TopicWordRating word={word} set={pack}/></Learner>);fireEvent.click(screen.getByRole("button",{name:"Знаю"}));await screen.findByText("✓ В моей колоде");
  expect(learning.wordDeck).toHaveLength(1);expect(learning.wordDeck?.[0].id).toBe(before.id);expect(learning.wordDeck?.[0].progress?.repetitions).toBe(6);expect(data.reviews).toEqual([]);
});

it("an ungraded fallback cannot replace an already rated canonical schedule",async()=>{
  learning.wordDeck=enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"a mesa",back:"Стол"},pack.id,"old-ungraded",1);
  saved();data.reviews[0]={...data.reviews[0],version:4,reviewedAt:2,progress:{cardId:`saved:${id}`,due:Date.now()+86400000,interval:20,ease:2.5,repetitions:4,lapses:0,lastGrade:2}};
  expect(existingPersonalWordSeed(learning.wordDeck,personalWordSeed(word,pack)).owner).toBe("study");
  expect(personalReviewCounts(learning.wordDeck,[],data.reviews,Date.now())).toEqual({total:1,due:0,errors:0});
  render(<Learner><StudyReview studyItemIds={[id]}/></Learner>);await screen.findByRole("heading",{name:"На сейчас всё"});
  cleanup();render(<Learner><TopicWordRating word={word} set={pack}/></Learner>);fireEvent.click(screen.getByRole("button",{name:"Знаю"}));await screen.findByText("✓ В моей колоде");
  expect(data.reviews[0].progress?.repetitions).toBe(5);expect(learning.wordDeck?.find(row=>row.owner==="word")?.progress).toBeNull();expect(projectPersonalWords(learning.wordDeck??[])).toHaveLength(1);
});

it("shared review respects errors from another alias and clears the group without touching its inactive schedule",async()=>{
  learning.wordDeck=enrollPersonalWord(oldDeck(Date.now()+86400000),{wordId:"scene-word:a-mesa",owner:"word",targetId:"scene-word:a-mesa",front:"a mesa",back:"Стол"},"scene","mistake",3,true);
  saved();const inactive=structuredClone(learning.wordDeck[1]);
  render(<Learner><StudyReview studyItemIds={[id]}/></Learner>);fireEvent.click(await screen.findByRole("button",{name:"Показать ответ"}));fireEvent.click(screen.getByRole("button",{name:/^Помню ·/}));await screen.findByText(/Оценено за эту сессию: 1/);
  expect(learning.wordDeck?.every(row=>!row.needsPractice)).toBe(true);expect(learning.wordDeck?.[1].progress).toEqual(inactive.progress);expect(learning.wordDeck?.[1].errors).toBe(inactive.errors);
});
