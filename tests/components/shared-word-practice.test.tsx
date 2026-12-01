import {useState,type ReactNode} from "react";
import {beforeEach,afterEach,expect,it,vi} from "vitest";
import {fireEvent,render,within} from "@testing-library/react";
import {familyWordPractices,sharedPracticesForWords,sharedWordPracticeFor} from "@/features/content/shared-word-practice";
import {wordLibraryFor} from "@/features/content/word-learning-library";
import {wordActivityId} from "@/features/practice/learning-rewards";
import {SharedWordPracticeEntry} from "@/features/practice/SharedWordPracticeEntry";
import {FamilyFlow} from "@/features/practice/FamilyFlow";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "@/features/practice/profile-learning";
import {PracticePlanProvider} from "@/features/practice/plan/PracticePlanContext";
import {browserPracticePlanStorage} from "@/github-pages/practice-plan-storage";
import {activateLocalTransport} from "@/shared/http/local-transport";
import {createLocalLearningApi} from "@/github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "@/github-pages/local-learning-store";
let learning:ProfileLearning,release:(()=>void)|undefined;
function Learner({children,child=false}:{children:ReactNode;child?:boolean}){const [value,setValue]=useState(learning);return <ProfileLearningContext value={{profile:{id:"shared-practice",child},learning:value,savingError:false,update:change=>{learning=change(learning);setValue(learning);return true;}}}><PracticePlanProvider storage={browserPracticePlanStorage}>{children}</PracticePlanProvider></ProfileLearningContext>;}
beforeEach(()=>{localStorage.clear();learning=emptyProfileLearning();vi.spyOn(window,"scrollTo").mockImplementation(()=>{});let data=emptyLocalLearning();const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};release=activateLocalTransport(createLocalLearningApi(store));});
afterEach(()=>release?.());

it("keeps the two exact authored sets, old pair/result IDs and larger catalogue intact",()=>{
  const library=wordLibraryFor(false),before=JSON.stringify(library);
  expect(familyWordPractices.map(set=>set.pairs.id)).toEqual(["collection:expansion-family-close","collection:expansion-family-relatives"]);
  for(const set of familyWordPractices){expect(set.words).toHaveLength(6);expect(set.pairs.words).toEqual(set.words.map(word=>word.id));expect(wordActivityId("writing",set.words.map(word=>word.id))).toBe(`practice:words:${set.id}`);expect(sharedWordPracticeFor(set.id)).toBe(set);}
  const family=library.find(set=>familyWordPractices.every(practice=>
    practice.words.every(word=>set.words.some(row=>row.id===word.id))))!;
  expect(sharedPracticesForWords(family.words)).toEqual(familyWordPractices);
  expect(sharedPracticesForWords(family.words.slice(0,2))).toEqual([]);
  expect(sharedWordPracticeFor("unknown")).toBeUndefined();expect(JSON.stringify(library)).toBe(before);
});

for(const child of [false,true])for(const practice of familyWordPractices)it(`${practice.id}, child=${child}: lesson and Words give the same feedback, independent score and result owner`,()=>{
  const snapshots=[];
  for(const entry of ["lesson","words"]){
    learning=emptyProfileLearning();localStorage.clear();
    const view=render(<Learner child={child}>{entry==="lesson"?<FamilyFlow topic={practice.id.endsWith("close")?"close":"relatives"} phase="practice"/>:<SharedWordPracticeEntry practice={practice} onBack={()=>{}}/>}</Learner>);
    if(entry==="lesson"&&practice.id.endsWith("close"))fireEvent.click(within(view.container).getByRole("button",{name:"Написать 6 слов"}));
    const writing=within(within(view.container).getByRole("region",{name:"Напиши слово"}));
    const messages=[];
    for(const [index,word] of practice.words.entries()){
      const input=writing.getByRole("textbox",{name:"Твой ответ"});
      if(index===0){fireEvent.change(input,{target:{value:word.translation}});fireEvent.click(writing.getByRole("button",{name:"Проверить"}));messages.push(writing.getByRole("status",{name:"Результат проверки"}).textContent);}
      if(index===1)fireEvent.click(writing.getByRole("button",{name:"Подсказка"}));
      if(word.label==="a avó"){fireEvent.change(input,{target:{value:"avo"}});fireEvent.click(writing.getByRole("button",{name:"Проверить"}));messages.push(writing.getByRole("status",{name:"Результат проверки"}).textContent);}
      fireEvent.change(input,{target:{value:`  ${word.label.toUpperCase()}.  `}});fireEvent.click(writing.getByRole("button",{name:"Проверить"}));messages.push(writing.getByRole("status",{name:"Результат проверки"}).textContent?.split("Верно!")[1]);
      fireEvent.click(writing.getByRole("button",{name:index===5?"Завершить":"Дальше"}));
    }
    const result=learning.activities?.[`practice:words:${practice.id}`];
    if(child)expect(within(view.container).getByText("С первой попытки")).toBeVisible();
    expect(result).toMatchObject({total:6,correct:practice.id.endsWith("close")?3:4});
    expect(Object.keys(learning.activities!)).toEqual([`practice:words:${practice.id}`]);
    expect(learning.activities?.["usage:family"]).toBeUndefined();
    snapshots.push({messages,result,plan:browserPracticePlanStorage.load().completed});view.unmount();
  }
  expect(snapshots[0]).toEqual(snapshots[1]);
});
