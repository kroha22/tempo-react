import {useState,type ReactNode} from "react";
import {afterEach,beforeEach,expect,it,vi} from "vitest";
import {fireEvent,render,screen,within,waitFor} from "@testing-library/react";
import {LegacyDemo} from "../../github-pages/Demo";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "../../features/practice/profile-learning";
import {activateLocalTransport} from "../../shared/http/local-transport";
import {createLocalLearningApi} from "../../github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "../../github-pages/local-learning-store";
import {introductionHref} from "../../features/content/introduction-flow";
import {introductionWordPractice,lessonWordPracticeHref,lessonWordPracticeFor} from "../../features/content/lesson-word-practice";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordActivityId} from "../../features/practice/learning-rewards";
import {readingSourceById} from "../../features/content/reading-sources";

let release:(()=>void)|undefined,learning:ProfileLearning,data:ReturnType<typeof emptyLocalLearning>;
const binding=introductionWordPractice,pack=wordLibraryFor(false).find(set=>set.id===binding.setId)!;
function Learner({children}:{children:ReactNode}){const [value,setValue]=useState(learning);return <ProfileLearningContext value={{profile:{id:"b01-words",child:false},learning:value,savingError:false,update:change=>{learning=change(learning);setValue(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{
  learning=emptyProfileLearning();data=emptyLocalLearning();localStorage.clear();
  window.history.replaceState(null,"",`/tempo-react/#${introductionHref("practice")}`);
  vi.spyOn(window,"scrollTo").mockImplementation(()=>{});
  const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};
  release=activateLocalTransport(createLocalLearningApi(store));
});
afterEach(()=>release?.());
function openWords(){fireEvent.click(screen.getByRole("link",{name:"Потренировать слова «Кто и откуда» →"}));return within(screen.getByRole("dialog",{name:"Учить слова"}));}

it("binds the exact existing U01 words and review definitions without new identities",()=>{
  expect(pack.words.map(word=>word.id)).toEqual([
    "study:ga1:noun:medico:entry","study:ga1:noun:enfermeiro:entry","study:ga1:noun:professor:entry","study:ga1:noun:portugues:person","study:ga1:adjective:portugues:origin",
    "study:ga1:noun:brasileiro:entry","study:ga1:adjective:casado:entry","study:ga1:adjective:solteiro:entry","study:ga1:adjective:inteligente:entry","study:ga1:noun:amigo:entry",
  ]);
  expect(pack.unit).toBe(1);expect(lessonWordPracticeFor("unknown")).toBeUndefined();
  expect(readingSourceById.get(binding.source.id)?.href).toBe("/learning/introduction?phase=words");
  for(const word of pack.words){expect(studyReviewCardById.has(word.id)).toBe(true);expect(binding.studyItemIds).toContain(word.id);}
});

it("returns from pairs and writing to the same conversation draft and restores the originating link",()=>{
  render(<Learner><LegacyDemo/></Learner>);
  fireEvent.click(screen.getByRole("button",{name:"Применить в разговоре"}));
  const conversation=within(screen.getByRole("region",{name:"Итоговый разговор знакомства"}));
  fireEvent.click(conversation.getByRole("button",{name:"Самостоятельно"}));
  fireEvent.change(conversation.getByRole("textbox",{name:"Ваша реплика"}),{target:{value:"Bom d"}});
  const words=openWords();
  expect(window.location.hash).toBe(`#${introductionHref("practice",lessonWordPracticeHref(binding))}`);
  expect(words.getByRole("heading",{level:1})).toHaveTextContent("Урок 1");
  fireEvent.click(words.getByRole("button",{name:"Пары"}));
  expect(words.getByRole("button",{name:pack.words[0].label})).toBeVisible();
  fireEvent.click(words.getByRole("button",{name:"Назад"}));
  fireEvent.click(words.getByRole("button",{name:"Написать"}));
  expect(words.getByRole("textbox",{name:"Твой ответ"})).toBeVisible();
  fireEvent.change(words.getByRole("textbox",{name:"Твой ответ"}),{target:{value:"médico"}});
  fireEvent.click(words.getByRole("button",{name:"Проверить"}));
  expect(words.getByText("Верно!",{exact:false})).toBeVisible();
  expect(data).toEqual(emptyLocalLearning());expect(learning.activities).toBeUndefined();
  fireEvent.click(words.getByRole("button",{name:"Вернуться в урок"}));
  expect(conversation.getByRole("textbox",{name:"Ваша реплика"})).toHaveValue("Bom d");
  expect(screen.getByRole("link",{name:"Потренировать слова «Кто и откуда» →"})).toHaveFocus();
});

it("records completed writing under its original word activity without completing the lesson",()=>{
  render(<Learner><LegacyDemo/></Learner>);const words=openWords();
  fireEvent.click(words.getByRole("button",{name:"Написать"}));
  const round=pack.words.slice(0,5);
  for(const [index,word] of round.entries()){
    fireEvent.change(words.getByRole("textbox",{name:"Твой ответ"}),{target:{value:word.label}});
    fireEvent.click(words.getByRole("button",{name:"Проверить"}));
    fireEvent.click(words.getByRole("button",{name:index===round.length-1?"Завершить":"Дальше"}));
  }
  expect(words.getByRole("heading",{name:"Раунд завершён"})).toBeVisible();
  expect(Object.keys(learning.activities!)).toEqual([wordActivityId("writing",round.map(word=>word.id))]);
  expect(Object.values(learning.activities!)[0]).toMatchObject({correct:5,total:5});
  expect(data).toEqual(emptyLocalLearning());
});

it("saves one card with lesson and U01 sources, grades it separately and preserves the review on repeated save",async()=>{
  render(<Learner><LegacyDemo/></Learner>);const words=openWords();
  fireEvent.click(words.getByRole("button",{name:"Карточки слов"}));
  const add=await words.findByRole("button",{name:"Добавить в повторение"});
  await waitFor(()=>expect(add).toBeEnabled());fireEvent.click(add);
  await words.findByRole("button",{name:"В повторении ✓"});
  expect(data.items).toHaveLength(1);expect(data.items[0].studyItemId).toBe(pack.words[0].id);
  expect(data.sources).toEqual(expect.arrayContaining([
    {studyItemId:pack.words[0].id,sourceType:"topic",sourceId:"course:ga1:pt-pt",sourceContextId:"unit:ga1:u01"},
    {studyItemId:pack.words[0].id,sourceType:"lesson",sourceId:binding.source.id},
  ]));
  expect(data.reviews).toEqual([expect.objectContaining({studyItemId:pack.words[0].id,version:0,reviewedAt:null,progress:null})]);
  expect(data.reviewReceipts).toHaveLength(0);
  fireEvent.click(words.getByRole("button",{name:"Повторить карточки урока"}));
  fireEvent.click(await words.findByRole("button",{name:"Показать ответ"}));
  fireEvent.click(words.getByRole("button",{name:/^Помню ·/}));
  await words.findByText(/Оценено за эту сессию: 1/);
  const reviewed=structuredClone(data);
  fireEvent.click(words.getByRole("button",{name:"Вернуться в урок"}));
  const reopened=openWords();
  expect(await reopened.findByRole("button",{name:"В повторении ✓"})).toBeDisabled();
  expect(data).toEqual(reviewed);expect(data.sources).toHaveLength(2);expect(learning.activities).toBeUndefined();
});

it("adds the B01 source to an already rated U01 card without resetting savedAt or its review",async()=>{
  const id=pack.words[0].id,reviewItemId=`saved:${id}`;
  data.items=[{studyItemId:id,savedAt:123}];
  data.sources=[{studyItemId:id,sourceType:"topic",sourceId:"course:ga1:pt-pt",sourceContextId:"unit:ga1:u01"}];
  data.reviews=[{studyItemId:id,reviewItemId,version:2,reviewedAt:1000,progress:{cardId:reviewItemId,due:9999999999999,interval:3,ease:2.5,repetitions:2,lapses:0,lastGrade:2}}];
  const old=structuredClone(data);
  render(<Learner><LegacyDemo/></Learner>);const words=openWords();
  fireEvent.click(words.getByRole("button",{name:"Карточки слов"}));
  const add=await words.findByRole("button",{name:"Добавить в повторение"});
  await waitFor(()=>expect(add).toBeEnabled());fireEvent.click(add);
  await words.findByRole("button",{name:"В повторении ✓"});
  expect(data.items).toEqual(old.items);expect(data.reviews).toEqual(old.reviews);
  expect(data.sources).toHaveLength(2);expect(data.sources[0]).toEqual(old.sources[0]);
});
