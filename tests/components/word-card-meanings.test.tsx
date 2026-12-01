import {useState,type ReactNode} from "react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
import {cleanup,fireEvent,render,screen,waitFor,within} from "@testing-library/react";
import {reviewedWordMeaningResolutions,wordCardMeaningChoices,wordCardMeaningMarker,boundWordCardMeaning} from "../../features/content/reviewed-word-card-meanings";
import {supplementaryWordMeanings,supplementaryWordStudyItems} from "../../features/content/supplementary-word-card-content";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {SaveWordSet} from "../../features/practice/SaveWordSet";
import {PersonalWordReview,TopicWordRating} from "../../features/practice/PersonalWordReview";
import {enrollPersonalWord,personalDeckSchema,ratePersonalWord,mergePersonalDeck} from "../../features/practice/personal-word-deck";
import {bindPersonalWordMeaning,personalWordIdentity,projectPersonalWords} from "../../features/practice/personal-word-identity";
import {personalReviewCounts} from "../../features/practice/personal-review-counts";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "../../features/practice/profile-learning";
import {activateLocalTransport} from "../../shared/http/local-transport";
import {createLocalLearningApi} from "../../github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "../../github-pages/local-learning-store";
import {StudyReview} from "../../features/cards/study-review/StudyReview";
import {parseSaveStudyItemInput} from "../../features/learning/progress/contracts";
vi.mock("../../features/cards/api/progress",()=>({loadCardProgress:vi.fn(async()=>[]),saveCardProgress:vi.fn(async value=>value)}));

const raw="general-vocabulary:verb:ficar",stay="study:ga1:verb:ficar:entry",location="study:verb:ficar:location";
const pack=wordLibraryFor(false).find(set=>set.words.some(word=>word.id===raw))!;
const word=pack.words.find(word=>word.id===raw)!;
const set={...pack,words:[word]};
let learning:ProfileLearning,data:ReturnType<typeof emptyLocalLearning>,release:()=>void,fail=false,failApi=false;
function Learner({children}:{children:ReactNode}){const [value,setValue]=useState(learning);return <ProfileLearningContext value={{profile:{id:"meanings-test",child:false},learning:value,savingError:false,update:change=>{if(fail)return false;learning=change(learning);setValue(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{
  fail=false;failApi=false;learning=emptyProfileLearning();data=emptyLocalLearning();
  const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{if(failApi){failApi=false;throw new Error("Storage failed");}data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};
  release=activateLocalTransport(createLocalLearningApi(store));
});
afterEach(()=>release());
it("saves both SABER senses explicitly from present and past sources into existing rated cards",async()=>{
 const fact="study:ga1:verb:saber:know-fact",how="study:ga1:verb:saber:know-how";
 data.items=[{studyItemId:fact,savedAt:123}];
 data.reviews=[{studyItemId:fact,reviewItemId:`saved:${fact}`,version:3,reviewedAt:1000,progress:{cardId:`saved:${fact}`,due:9999999999999,interval:30,ease:2.5,repetitions:8,lapses:1,lastGrade:2}}];
 const rated=structuredClone(data.reviews);
 for(const tense of ["present","past","past"]){
  const rawId=`tempo:form:saber:${tense}:eu`;
  const source=wordLibraryFor(false).find(set=>set.words.some(word=>word.id===rawId))!;
  render(<Learner><SaveWordSet set={{...source,words:source.words.filter(word=>word.id===rawId)}}/></Learner>);
  expect(data.items).toHaveLength(tense==="present"?1:2);
  if(tense==="past")expect(screen.getByText("Ontem soube que a escola estava fechada.")).toBeVisible();
  await waitFor(()=>{for(const button of screen.getAllByRole("button"))if(button.textContent!=="В повторении ✓")expect(button).toBeEnabled();});
  for(const button of screen.queryAllByRole("button",{name:"Добавить в повторение"})){fireEvent.click(button);await waitFor(()=>expect(button).toHaveTextContent("В повторении ✓"));}
  await waitFor(()=>expect(data.items.map(row=>row.studyItemId).sort()).toEqual([fact,how].sort()));
  cleanup();
 }
 expect(data.reviews.find(row=>row.studyItemId===fact)).toEqual(rated[0]);
 expect(data.reviews.find(row=>row.studyItemId===how)?.progress).toBeNull();
 expect(data.reviews).toHaveLength(2);
});
function oldDeck(due:number){return ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"ficar",back:"оставаться, находиться"},pack.id,"old-mistake",1,true),`word:${raw}`,2,2,{cardId:`word:${raw}`,due,interval:30,ease:2.5,repetitions:5,lapses:2,lastGrade:2});}
async function saveMeaning(label:string){const group=within(screen.getByRole("group",{name:/ficar · выбери значение/}));
  const title=group.getByText(label,{exact:true});const parent=title.closest("div")!;const button=within(parent).getByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(button).toBeEnabled());fireEvent.click(button);await within(parent).findByRole("button",{name:"В повторении ✓"});}

it("resolves all 92 IDs explicitly, with seventy-seven authored meaning choices and unchanged audience boundaries",()=>{
  expect(reviewedWordMeaningResolutions).toHaveLength(92);expect(new Set(reviewedWordMeaningResolutions.map(row=>row.wordId)).size).toBe(92);expect(reviewedWordMeaningResolutions.filter(row=>row.choices.length>1)).toHaveLength(77);
  expect(supplementaryWordMeanings).toHaveLength(15);expect(supplementaryWordStudyItems).toHaveLength(15);
  expect(reviewedWordMeaningResolutions.find(row=>row.wordId==="general-vocabulary:verb:ter")?.choices.map(choice=>choice.studyItemId)).toEqual(["study:ga1:verb:ter:entry"]);
  for(const row of reviewedWordMeaningResolutions){
    const appearances=[false,true].flatMap(child=>[...wordLibraryFor(child),...wordBrowseSets(child)]).flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));
    expect(appearances.length).toBeGreaterThan(0);
    for(const {set,word} of appearances){
      expect(wordSetSaveTargets({...set,words:[word]}).map(target=>target.studyItemId)).toEqual(row.choices.length===1?[row.choices[0].studyItemId]:[]);
      expect(wordCardCoverage(word,set).status).toBe(row.choices.length===1?"linked":"choice-required");
    }
    for(const choice of row.choices){expect(studyReviewCardById.has(choice.studyItemId)).toBe(true);expect(parseSaveStudyItemInput({studyItemId:choice.studyItemId,sourceType:"topic",sourceId:"topic:word-practice",clientEventId:"card:00000000-0000-4000-8000-000000000001"})).not.toBeNull();}
  }
  for(const item of supplementaryWordStudyItems){expect(studyReviewCardById.get(item.id)?.examples.length).toBeGreaterThan(0);if(item.display.type==="noun"){expect(item.display.definiteArticle).toMatch(/^[oa]$/);expect(item.display.plural).toBeTruthy();}}
});

it("preserves an old schedule for the first chosen meaning and never clones it into another meaning",async()=>{
  learning.wordDeck=oldDeck(Date.now()+86400000);const old=structuredClone(learning.wordDeck[0]);
  render(<Learner><SaveWordSet set={set}/></Learner>);expect(data.items).toEqual([]);
  await saveMeaning("Оставаться");expect(learning.wordDeck).toHaveLength(1);expect(learning.wordDeck?.[0]).toMatchObject({id:old.id,progress:old.progress,errors:old.errors,addedAt:old.addedAt});
  expect(personalWordIdentity(learning.wordDeck![0])).toBe(`study:${stay}`);
  await saveMeaning("Находиться, быть расположенным");expect(learning.wordDeck).toHaveLength(2);expect(data.items).toHaveLength(2);expect(data.reviews.every(row=>row.progress===null)).toBe(true);
  expect(personalReviewCounts(learning.wordDeck??[],[],data.reviews,Date.now())).toEqual({total:2,due:1,errors:0});
  expect(learning.wordDeck?.find(row=>row.targetId===location)?.progress).toBeNull();
  const saved=structuredClone(learning.wordDeck);cleanup();render(<Learner><SaveWordSet set={set}/></Learner>);expect(await screen.findAllByRole("button",{name:"В повторении ✓"})).toHaveLength(2);expect(learning.wordDeck).toEqual(saved);
  expect(personalDeckSchema.parse(JSON.parse(JSON.stringify(learning.wordDeck)))).toEqual(saved);
  cleanup();render(<Learner><PersonalWordReview/></Learner>);fireEvent.click(await screen.findByRole("button",{name:"Все · 2"}));
  expect(await screen.findByText("оставаться",{exact:true})).toBeVisible();expect(screen.queryByText("оставаться, находиться",{exact:true})).not.toBeInTheDocument();expect(learning.wordDeck).toEqual(saved);
});

it("does not bind a meaning on failed profile storage and retries an API failure without copying or resetting history",async()=>{
  learning.wordDeck=oldDeck(1);const old=structuredClone(learning.wordDeck);render(<Learner><SaveWordSet set={set}/></Learner>);
  const buttons=await screen.findAllByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(buttons[0]).toBeEnabled());fail=true;fireEvent.click(buttons[0]);await screen.findByRole("button",{name:"Повторить сохранение"});expect(learning.wordDeck).toEqual(old);expect(data.items).toEqual([]);
  fail=false;failApi=true;fireEvent.click(screen.getByRole("button",{name:"Повторить сохранение"}));await waitFor(()=>expect(screen.getByRole("button",{name:"Повторить сохранение"})).toBeEnabled());expect(learning.wordDeck?.[0].progress).toEqual(old![0].progress);
  fireEvent.click(screen.getByRole("button",{name:"Повторить сохранение"}));await screen.findByRole("button",{name:"В повторении ✓"});expect(learning.wordDeck).toHaveLength(1);expect(data.items).toHaveLength(1);expect(data.reviewReceipts).toEqual([]);
});

it("continues the chosen old schedule from shared review without altering canonical history",async()=>{
  learning.wordDeck=oldDeck(1);render(<Learner><SaveWordSet set={set}/></Learner>);await saveMeaning("Оставаться");cleanup();
  const before=structuredClone(data.reviews);render(<Learner><StudyReview studyItemIds={[stay]}/></Learner>);fireEvent.click(await screen.findByRole("button",{name:"Показать ответ"}));fireEvent.click(screen.getByRole("button",{name:/^Помню ·/}));await screen.findByText(/Оценено за эту сессию: 1/);
  expect(learning.wordDeck?.[0].progress?.repetitions).toBe(6);expect(data.reviews).toEqual(before);
});

it("retains the meaning binding after provenance saturation and backup source union",()=>{
  let rows=oldDeck(1);const seed={wordId:raw,owner:"study" as const,targetId:location,front:"ficar",back:"находиться"};rows=bindPersonalWordMeaning(rows,seed,pack.id,"bind",3);
  for(let n=0;n<150;n++)rows=enrollPersonalWord(rows,rows[0],`source:${n}`,`event:${n}`,n+4);
  expect(boundWordCardMeaning(raw,rows[0].sources)).toBe(location);expect(rows[0].sources).toHaveLength(100);
  const imported={...rows[0],sources:[wordCardMeaningMarker(raw,location),...Array.from({length:99},(_,i)=>`other:${i}`)]};
  expect(boundWordCardMeaning(raw,mergePersonalDeck(rows,[imported])[0].sources)).toBe(location);expect(projectPersonalWords(rows)).toHaveLength(1);
  expect(boundWordCardMeaning(raw,["card-meaning:study:unapproved"])).toBeUndefined();
});

it("does not grade a broad ambiguous word as an arbitrary first meaning",()=>{
  render(<Learner><TopicWordRating word={word} set={set}/></Learner>);expect(screen.queryByRole("button",{name:"Знаю"})).not.toBeInTheDocument();expect(wordCardMeaningChoices(raw)).toHaveLength(2);expect(data.reviews).toEqual([]);
});
