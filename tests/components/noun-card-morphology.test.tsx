import {useState,type ReactNode} from "react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
import {cleanup,fireEvent,render,screen,waitFor} from "@testing-library/react";
import {nounMorphologySources} from "../fixtures/noun-morphology-sources";
import {reviewedNounMorphology,reviewedNounCardLinks,nounMorphologyCardTarget,nounMorphologyFront,nounMorphologyStudyItems} from "../../features/content/noun-card-morphology";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {SaveWordSet} from "../../features/practice/SaveWordSet";
import {PersonalWordReview} from "../../features/practice/PersonalWordReview";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords} from "../../features/practice/personal-word-identity";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "../../features/practice/profile-learning";
import {activateLocalTransport} from "../../shared/http/local-transport";
import {createLocalLearningApi} from "../../github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "../../github-pages/local-learning-store";
import {StudyReview} from "../../features/cards/study-review/StudyReview";
import {parseSaveStudyItemInput} from "../../features/learning/progress/contracts";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {parseBackup} from "../../github-pages/local-backup";

vi.mock("../../features/cards/api/progress",()=>({loadCardProgress:vi.fn(async()=>[]),saveCardProgress:vi.fn(async value=>value)}));
const sets=[false,true].flatMap(child=>[...wordLibraryFor(child),...wordBrowseSets(child)]);
function source(id:string){const set=sets.find(set=>set.words.some(word=>word.id===id))!;return {...set,words:[set.words.find(word=>word.id===id)!]};}
const jacket="study:noun-morphology:casaco";
let learning:ProfileLearning,data:ReturnType<typeof emptyLocalLearning>,release:()=>void,failWrite=false;
function Learner({children}:{children:ReactNode}){const [value,setValue]=useState(learning);return <ProfileLearningContext value={{profile:{id:"noun-test",child:false},learning:value,savingError:false,update:change=>{learning=change(learning);setValue(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{failWrite=false;learning=emptyProfileLearning();data=emptyLocalLearning();const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{if(failWrite){failWrite=false;throw new Error("Storage failed");}data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};release=activateLocalTransport(createLocalLearningApi(store));});
afterEach(()=>release());
function history(due:number){let rows=learning.wordDeck??[];for(const [index,id] of ["clothing-casaco","scene-word:o-casaco"].entries()){rows=enrollPersonalWord(rows,{wordId:id,owner:"word",targetId:id,front:"o casaco",back:"Куртка"},`old:${index}`,`old-event:${index}`,index+1);rows=ratePersonalWord(rows,`word:${id}`,2,index+10,{cardId:`word:${id}`,due,interval:30+index,ease:2.5,repetitions:5+index,lapses:2,lastGrade:2});}return rows;}
async function save(id:string){render(<Learner><SaveWordSet set={source(id)}/></Learner>);const button=await screen.findByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(button).toBeEnabled());fireEvent.click(button);await screen.findByRole("button",{name:"В повторении ✓"});cleanup();}

it("covers all 163 frozen IDs in both presentations without changing the source text or inventing runtime matches",()=>{
  expect(nounMorphologySources).toHaveLength(163);expect(reviewedNounMorphology).toHaveLength(153);expect(nounMorphologyStudyItems).toHaveLength(153);expect(reviewedNounCardLinks).toHaveLength(165);
  expect(new Set(reviewedNounCardLinks.map(row=>row.wordId)).size).toBe(165);expect(new Set(reviewedNounCardLinks.map(row=>row.studyItemId)).size).toBe(154);
  for(const row of nounMorphologySources){
    const target=nounMorphologyCardTarget(row.wordId);expect(target,row.wordId).toBeTruthy();const appearances=sets.flatMap(set=>set.words.filter(word=>word.id===row.wordId).map(word=>({set,word})));expect(appearances.length,row.wordId).toBeGreaterThan(0);
    for(const {set,word} of appearances){expect(word.label).toBe(row.pt);expect(word.translation).toBe(row.ru);expect(wordSetSaveTargets({...set,words:[word]}).map(target=>target.studyItemId)).toEqual([target]);expect(wordCardCoverage(word,set).status).toBe("linked");}
    const item=pack.studyItems.find(item=>item.id===target)!;expect(item.display.type).toBe("noun");expect(studyReviewCardById.get(target!)?.examples.length).toBeGreaterThan(0);expect(parseSaveStudyItemInput({studyItemId:target,sourceType:"topic",sourceId:"topic:word-practice",clientEventId:"card:00000000-0000-4000-8000-000000000001"})).not.toBeNull();
  }
  const set=source("clothing-casaco");expect(wordSetSaveTargets({...set,words:[{id:"qa:same-spelling",label:"o casaco",translation:"Куртка"}]})).toEqual([]);
  expect(nounMorphologyCardTarget("house-cadeiras")).toBe("study:noun:cadeira");
  expect(nounMorphologyCardTarget("vocabulary:cooperation:agreement")).toBe(nounMorphologyCardTarget("prep-keyword:cooperation:2"));
  expect(nounMorphologyCardTarget("house-guarda-sol")).not.toBe(nounMorphologyCardTarget("scene-word:o-guarda-chuva"));
});

it("uses reviewed irregular, invariant, compound and plural clothing forms",()=>{
  const plurals={ananás:"ananases",limão:"limões",cachecol:"cachecóis",caracol:"caracóis",cão:"cães",corrimão:"corrimões",sótão:"sótãos","guarda-sol":"guarda-sóis","guarda-fatos":"guarda-fatos","rés do chão":"rés do chão","primeiro andar":"primeiros andares","lava-louça":"lava-louças",lápis:"lápis",vírus:"vírus",higiene:"higienes","lápis de cor":"lápis de cor"};
  for(const [lemma,plural] of Object.entries(plurals))expect(reviewedNounMorphology.find(row=>row.lemma===lemma)?.plural).toBe(plural);
  expect(reviewedNounMorphology.find(row=>row.lemma==="corrimão")?.alternatePlurals).toEqual(["corrimãos"]);
  for(const lemma of ["calças","calções"]){const row=reviewedNounMorphology.find(row=>row.lemma===lemma)!;expect(row.pluralOnly).toBe(true);expect(nounMorphologyFront(row)).toBe(lemma==="calças"?"as calças":"os calções");}
});

it.each([["clothing-calcas","as calças"],["house-guarda-fatos","o guarda-fatos — os guarda-fatos"],["scene-word:o-lapis","o lápis — os lápis"],["house-primeiro-andar","o primeiro andar — os primeiros andares"]])("shows prepared forms for %s before any save",async(id,front)=>{
  render(<Learner><SaveWordSet set={source(id)}/></Learner>);expect(screen.getByText(front,{exact:true})).toBeVisible();expect(data.items).toEqual([]);expect(data.reviews).toEqual([]);
});

it("saves two aliases as one noun without replacing either existing raw history",async()=>{
  learning.wordDeck=history(Date.now()+86400000);const old=structuredClone(learning.wordDeck);
  await save("clothing-casaco");const first=structuredClone(data);await save("scene-word:o-casaco");expect(data.items).toEqual(first.items);expect(data.reviews).toEqual(first.reviews);expect(data.sources).toHaveLength(2);expect(data.items[0].studyItemId).toBe(jacket);expect(learning.wordDeck).toEqual(old);
  render(<Learner><PersonalWordReview/></Learner>);await screen.findByText("На сегодня всё");fireEvent.click(screen.getByRole("button",{name:"Все · 1"}));expect(screen.getByText("o casaco — os casacos",{exact:true})).toBeVisible();expect(learning.wordDeck).toEqual(old);
  const backup=legacyBackup();backup.browser.learning={...backup.browser.learning,wordDeck:learning.wordDeck};backup.learning={...backup.learning,items:data.items,sources:data.sources,reviews:data.reviews,reviewReceipts:data.reviewReceipts};const restored=parseBackup(JSON.stringify(backup));expect(restored.browser.learning.wordDeck).toEqual(old);expect(projectPersonalWords(restored.browser.learning.wordDeck??[])).toHaveLength(1);
});

it("shared review grades the prior owner once and retains the inactive and canonical schedules",async()=>{
  learning.wordDeck=history(1);await save("clothing-casaco");await save("scene-word:o-casaco");const old=structuredClone(learning.wordDeck),canonical=structuredClone(data.reviews);
  render(<Learner><StudyReview studyItemIds={[jacket]}/></Learner>);fireEvent.click(await screen.findByRole("button",{name:"Показать ответ"}));fireEvent.click(screen.getByRole("button",{name:/^Помню ·/}));await screen.findByText(/Оценено за эту сессию: 1/);
  expect(learning.wordDeck?.find(row=>row.id==="word:clothing-casaco")?.progress?.repetitions).toBe(6);expect(learning.wordDeck?.find(row=>row.id==="word:scene-word:o-casaco")?.progress).toEqual(old?.find(row=>row.id==="word:scene-word:o-casaco")?.progress);expect(data.reviews).toEqual(canonical);expect(data.reviewReceipts).toEqual([]);
});

it("reuses the rated chair card and retries a failed new source without a new schedule",async()=>{
  const id="study:noun:cadeira",reviewItemId=`saved:${id}`;data.items=[{studyItemId:id,savedAt:123}];data.reviews=[{studyItemId:id,reviewItemId,version:7,reviewedAt:1,progress:{cardId:reviewItemId,due:9999999999999,interval:20,ease:2.5,repetitions:4,lapses:1,lastGrade:2}}];const before=structuredClone(data);
  render(<Learner><SaveWordSet set={source("house-cadeiras")}/></Learner>);const button=await screen.findByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(button).toBeEnabled());failWrite=true;fireEvent.click(button);await screen.findByRole("button",{name:"Повторить сохранение"});expect(data).toEqual(before);fireEvent.click(screen.getByRole("button",{name:"Повторить сохранение"}));await screen.findByRole("button",{name:"В повторении ✓"});expect(data.items).toEqual(before.items);expect(data.reviews).toEqual(before.reviews);expect(data.sources).toHaveLength(1);
});
