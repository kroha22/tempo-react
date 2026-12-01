import {useState,type ReactNode} from "react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
import {fireEvent,render,screen,within,waitFor,cleanup} from "@testing-library/react";
import {QuickWords} from "../../features/practice/QuickWords";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "../../features/practice/profile-learning";
import {activateLocalTransport} from "../../shared/http/local-transport";
import {createLocalLearningApi} from "../../github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "../../github-pages/local-learning-store";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {personalWordSeed} from "../../features/practice/PersonalWordReview";
import {readingSource} from "../../features/content/reading-sources";
import {FamilyExplanation} from "../../features/practice/FamilyExplanation";
import {FoodExplanation} from "../../features/practice/FoodExplanation";
import {BodyExplanation} from "../../features/practice/BodyExplanation";
import {HomeExplanation} from "../../features/practice/HomeExplanation";
import {StudyReview} from "../../features/cards/study-review/StudyReview";
import {parseSaveStudyItemInput} from "../../features/learning/progress/contracts";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {enrollPersonalWord} from "../../features/practice/personal-word-deck";

let release:(()=>void)|undefined,data:ReturnType<typeof emptyLocalLearning>,learning:ProfileLearning;
const id="study:chunk:ola",reviewItemId=`saved:${id}`;
const hello=wordLibraryFor(false).find(set=>set.id==="hello")!;
const intro=wordLibraryFor(false).find(set=>set.id==="library:collection:pairs-introductions:0")!;
function Learner({children}:{children:ReactNode}){const [value,setValue]=useState(learning);return <ProfileLearningContext value={{profile:{id:"coverage-test",child:false},learning:value,savingError:false,update:change=>{learning=change(learning);setValue(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{
  data=emptyLocalLearning();learning=emptyProfileLearning();
  vi.spyOn(window,"scrollTo").mockImplementation(()=>{});
  const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};
  release=activateLocalTransport(createLocalLearningApi(store));
});
afterEach(()=>release?.());

it("links exact IDs only, keeps the former review owner and reports unsupported/ambiguous words",()=>{
  const ola=hello.words.find(word=>word.id===id)!;
  expect(wordSetSaveTargets({...hello,words:[ola]})).toEqual([{studyItemId:id,sourceType:"topic",sourceId:"topic:word-practice",sourceContextId:"word-set:hello"}]);
  expect(personalWordSeed(ola,hello)).toMatchObject({owner:"study",targetId:id});
  const homograph={id:"qa:unresolved",label:"português",translation:"португальский"};
  expect(wordCardCoverage(homograph,hello).status).toBe("ambiguous");
  expect(wordSetSaveTargets({...hello,words:[homograph]})).toEqual([]);
  expect(wordCardCoverage({id:"qa:noun",label:"o zzzzz",translation:"пример"},hello).status).toBe("missing-morphology");
  const raw=hello.words.find(word=>word.id==="greetings:hello:phrase:bom-dia")!;
  expect(personalWordSeed(raw,hello)).toMatchObject({owner:"study",targetId:"study:greeting:bom-dia"});
});

it("keeps all generated sources within the existing API contract",()=>{
  for(const child of [false,true])for(const set of [...wordLibraryFor(child),...wordBrowseSets(child)])for(const target of wordSetSaveTargets(set)){
    expect(parseSaveStudyItemInput({...target,clientEventId:"card:00000000-0000-4000-8000-000000000001"}),`${set.id}: ${target.studyItemId}`).not.toBeNull();
  }
});

it("saves the same rated card from two sets without another card, owner migration or a review reset",async()=>{
  data.items=[{studyItemId:id,savedAt:123}];
  data.sources=[{studyItemId:id,sourceType:"lesson",sourceId:"lesson:a1-1:introduce-yourself"}];
  data.reviews=[{studyItemId:id,reviewItemId,version:2,reviewedAt:1000,progress:{cardId:reviewItemId,due:9999999999999,interval:3,ease:2.5,repetitions:2,lapses:0,lastGrade:2}}];
  learning.wordDeck=enrollPersonalWord([],personalWordSeed(hello.words.find(word=>word.id===id)!,hello),"hello","existing-membership",1000);
  const oldMembership=structuredClone(learning.wordDeck);
  const old=structuredClone(data);
  for(const pack of [hello,intro,hello]){
    render(<Learner><QuickWords initialSetId={pack.id} onBack={()=>{}}/></Learner>);
    const dialog=within(screen.getByRole("dialog",{name:"Учить слова"}));
    const tile=dialog.queryByRole("button",{name:"Карточки слов"});if(tile)fireEvent.click(tile);
    if(pack===hello&&data.sources.length===3)expect(await dialog.findByRole("button",{name:"В повторении ✓"})).toBeDisabled();
    else{const save=await dialog.findByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(save).toBeEnabled());fireEvent.click(save);await dialog.findByRole("button",{name:"В повторении ✓"});}
    cleanup();
  }
  expect(data.items).toEqual(old.items);expect(data.reviews).toEqual(old.reviews);expect(data.reviewReceipts).toEqual(old.reviewReceipts);
  expect(data.sources).toHaveLength(3);expect(learning.wordDeck).toEqual(oldMembership);expect(learning.activities).toBeUndefined();
  expect(readingSource("topic:word-practice")?.href).toBe("/learning/quick-words");
});

it("saves escrever from family and food hints into one existing card and keeps its SRS",async()=>{
  const word="study:ga1:verb:escrever:entry";
  const view=render(<Learner><FamilyExplanation topic="relatives"/></Learner>);
  fireEvent.click(screen.getAllByRole("button",{name:"Перевод: escrever"})[0]);
  let popup=within(screen.getByRole("dialog",{name:"Перевод слова"}));
  fireEvent.click(await popup.findByRole("button",{name:"В карточки"}));await popup.findByRole("button",{name:"Уже в карточках ✓"});
  view.unmount();render(<Learner><StudyReview studyItemIds={[word]} embedded/></Learner>);
  fireEvent.click(await screen.findByRole("button",{name:"Показать ответ"}));
  fireEvent.click(screen.getByRole("button",{name:/^Помню ·/}));await screen.findByText(/Оценено за эту сессию: 1/);
  const rated=structuredClone(data.reviews);cleanup();
  render(<Learner><FoodExplanation topic="fruit"/></Learner>);
  fireEvent.click(screen.getAllByRole("button",{name:"Перевод: escrever"})[0]);
  popup=within(screen.getByRole("dialog",{name:"Перевод слова"}));
  fireEvent.click(await popup.findByRole("button",{name:"В карточки"}));await popup.findByRole("button",{name:"Уже в карточках ✓"});
  expect(data.items).toHaveLength(1);expect(data.items[0].studyItemId).toBe(word);expect(data.reviews).toEqual(rated);
  expect(data.sources.map(row=>row.sourceId)).toEqual(["lesson:family:relatives","lesson:food:fruit"]);
});

it("enriches the old singular reading card without losing its rated history across owners",async()=>{
  const studyItemId="study:reading:singular",reviewItemId=`saved:${studyItemId}`;
  data.items=[{studyItemId,savedAt:123}];
  data.sources=[{studyItemId,sourceType:"lesson",sourceId:"course:ga1:pt-pt",sourceContextId:"unit:ga1:u01"}];
  data.reviews=[{studyItemId,reviewItemId,version:4,reviewedAt:1000,progress:{cardId:reviewItemId,due:9999999999999,interval:30,ease:2.4,repetitions:8,lapses:2,lastGrade:2}}];
  const old=structuredClone(data);
  for(const lesson of [<FamilyExplanation key="family" topic="close"/>,<FoodExplanation key="food" topic="meals"/>]){
    render(<Learner>{lesson}</Learner>);
    fireEvent.click(screen.getAllByRole("button",{name:"Перевод: singular"})[0]);
    const popup=within(screen.getByRole("dialog",{name:"Перевод слова"}));
    expect(popup.getByText("o singular — os singulares")).toBeVisible();
    fireEvent.click(await popup.findByRole("button",{name:"В карточки"}));
    expect(await popup.findByRole("button",{name:"Уже в карточках ✓"})).toBeDisabled();cleanup();
  }
  expect(data.items).toEqual(old.items);expect(data.reviews).toEqual(old.reviews);expect(data.reviewReceipts).toEqual(old.reviewReceipts);
  expect(data.sources).toEqual([...old.sources,{studyItemId,sourceType:"lesson",sourceId:"lesson:family:close"},{studyItemId,sourceType:"lesson",sourceId:"lesson:food:meals"}]);
});

it("requires an explicit noun sense choice and shares artigo between body and home hints",async()=>{
  render(<Learner><FoodExplanation topic="fruit"/></Learner>);
  fireEvent.click(screen.getAllByRole("button",{name:"Перевод: nomes"})[0]);
  let popup=within(screen.getByRole("dialog",{name:"Перевод слова"}));
  const selected=within(popup.getByRole("group",{name:"Карточка: Название; имя"}));
  fireEvent.click(await selected.findByRole("button",{name:"В карточки"}));await selected.findByRole("button",{name:"Уже в карточках ✓"});
  expect(data.items.map(row=>row.studyItemId)).toEqual(["study:lesson-hint:nome-label"]);cleanup();
  for(const lesson of [<BodyExplanation key="body" topic="face"/>,<HomeExplanation key="home" topic="objects"/>]){
    render(<Learner>{lesson}</Learner>);fireEvent.click(screen.getAllByRole("button",{name:"Перевод: artigo"})[0]);
    popup=within(screen.getByRole("dialog",{name:"Перевод слова"}));
    fireEvent.click(await popup.findByRole("button",{name:"В карточки"}));await popup.findByRole("button",{name:"Уже в карточках ✓"});cleanup();
  }
  expect(data.items.map(row=>row.studyItemId)).toEqual(["study:lesson-hint:nome-label","study:lesson-hint:artigo"]);
  expect(data.reviews).toHaveLength(2);
  for(const row of data.reviews)expect(row).toMatchObject({version:0,reviewedAt:null,progress:null});
  expect(learning.activities).toBeUndefined();
});
