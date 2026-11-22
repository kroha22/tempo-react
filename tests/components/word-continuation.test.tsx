import {useState} from "react";
import {render,screen,fireEvent,within,act} from "@testing-library/react";
import {expect,it,vi,afterEach} from "vitest";
import {QuickWords} from "@/features/practice/QuickWords";
import {emptyProfileLearning,parseProfileLearning,ProfileLearningContext,type ProfileLearning} from "@/features/practice/profile-learning";
import {mergeWordSessions,type WordLearningSession} from "@/features/practice/word-learning-session";
import {personalReviewCounts} from "@/features/practice/personal-review-counts";
import {enrollPersonalWord} from "@/features/practice/personal-word-deck";
import {mergeBrowserData} from "@/github-pages/local-backup";
import {parseProfileData} from "@/github-pages/profiles";
import {emptyPracticePlanProgress} from "@/features/practice/plan/model";
afterEach(()=>vi.useRealTimers());
const session:WordLearningSession={setId:"fruit",stage:"cards",index:1,viewed:[],mode:"pairs",updatedAt:1};
let stored:ProfileLearning;
function Harness({child=false}:{child?:boolean}){const [learning,setLearning]=useState(stored);return <ProfileLearningContext value={{profile:{id:"continuation",child},learning,savingError:false,update:fn=>{stored=fn(stored);setLearning(stored);return true;}}}><QuickWords initialSetId="fruit" onBack={()=>{}}/></ProfileLearningContext>;}
it.each([false,true])("resumes a normal topic entry, retains viewed cards and finishes with a common summary (child=%s)",(child)=>{
  stored={...emptyProfileLearning(),wordSession:session};
  const first=render(<Harness child={child}/>);
  expect(screen.getByText("2 / 5")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Перевернуть карточку"}));
  fireEvent.click(screen.getByRole("button",{name:"Следующая карточка"}));
  expect(stored.viewedWordIds?.length).toBeGreaterThan(0);
  first.unmount();render(<Harness child={child}/>);
  expect(screen.getByText("3 / 5")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Предыдущая карточка"}));
  fireEvent.click(screen.getByRole("button",{name:"Предыдущая карточка"}));
  for(let i=0;i<5;i++){
    fireEvent.click(screen.getByRole("button",{name:"Перевернуть карточку"}));
    fireEvent.click(screen.getByRole("button",{name:i===4?"Завершить карточки":"Следующая карточка"}));
  }
  expect(screen.getByRole("region",{name:"Итог занятия"})).toBeVisible();
  expect(stored.wordSession?.stage).toBe("summary");
  expect(screen.getByRole("button",{name:"Следующие слова →"})).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Выбрать активность"}));
  expect(screen.getByRole("group",{name:"Выбери активность"})).toBeVisible();
});
it("keeps one continuation per set when merging old and new JSON backups",()=>{
  const newer={...session,index:3,updatedAt:20};
  const other={...session,setId:"colors-basic",updatedAt:10};
  const a=parseProfileData({version:1,learning:{...emptyProfileLearning(),wordSession:session,viewedWordIds:["word:a"]},cards:[],plan:emptyPracticePlanProgress()});
  const b=parseProfileData({...a,learning:{...a.learning,wordSessions:[newer,other],wordSession:other,viewedWordIds:["word:b"]}});
  const merged=mergeBrowserData(a,b);
  expect(merged.learning.wordSessions?.find(row=>row.setId==="fruit")).toEqual(newer);
  expect(parseProfileLearning(JSON.parse(JSON.stringify(merged.learning))).wordSessions).toHaveLength(2);
  expect(mergeWordSessions([session],[newer])).toEqual([newer]);
  expect(merged.learning.viewedWordIds).toEqual(["word:a","word:b"]);
});
it("counts personal, legacy and study cards once, including unscheduled and difficult cards",()=>{
  const deck=enrollPersonalWord([],{wordId:"v",owner:"legacy",targetId:"v",front:"ir",back:"идти"},"verbs","e",1,true);
  expect(personalReviewCounts(deck,[{cardId:"v",due:100}],[{studyItemId:"s",progress:null}],10)).toEqual({total:2,due:2,errors:1});
});
it("finishes pairs into the same summary and can repeat just the mistaken words",()=>{
  vi.useFakeTimers();stored={...emptyProfileLearning(),wordSession:{...session,index:0,stage:"choice"}};
  render(<Harness/>);fireEvent.click(screen.getByRole("button",{name:"Пары"}));
  const buttons=within(screen.getByLabelText("Русские переводы")).getAllByRole("button");
  fireEvent.click(within(screen.getByLabelText("Португальские слова")).getAllByRole("button")[0]);
  const firstId=within(screen.getByLabelText("Португальские слова")).getAllByRole("button")[0].getAttribute("data-word-id");
  fireEvent.click(buttons.find(button=>button.getAttribute("data-word-id")!==firstId)!);
  expect(stored.wordSession?.mistakeIds?.length).toBeGreaterThan(0);
  act(()=>vi.advanceTimersByTime(600));
  for(let index=0;index<5;index++){
    const left=within(screen.getByLabelText("Португальские слова")).getAllByRole("button")[0];
    const id=left.getAttribute("data-word-id");
    const right=within(screen.getByLabelText("Русские переводы")).getAllByRole("button").find(button=>button.getAttribute("data-word-id")===id)!;
    fireEvent.click(left);fireEvent.click(right);act(()=>vi.advanceTimersByTime(700));
  }
  expect(screen.getByRole("region",{name:"Итог занятия"})).toBeVisible();
  expect(stored.wordSession?.stage).toBe("summary");
  fireEvent.click(screen.getByRole("button",{name:/Повторить трудные/}));
  expect(stored.wordSession?.practiceIds).toHaveLength(2);
  expect(screen.getByRole("button",{name:"Перевернуть карточку"})).toBeVisible();
});
