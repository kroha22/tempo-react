import {useState,type ReactNode} from "react";
import {beforeEach,afterEach,expect,it,vi} from "vitest";
import {act,fireEvent,render,screen,within} from "@testing-library/react";
import {FamilyPhraseChain} from "@/features/practice/FamilyPhraseChain";
import {ProfileLearningContext,emptyProfileLearning,parseProfileLearning,type ProfileLearning} from "@/features/practice/profile-learning";
import {familyPhraseChainId,familyPhraseSteps} from "@/features/content/family-phrase-chain";
import {activateLocalTransport} from "@/shared/http/local-transport";
import {createLocalLearningApi} from "@/github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "@/github-pages/local-learning-store";
let learning:ProfileLearning,fail=false,release:(()=>void)|undefined,recover:(()=>void)|undefined;
function Learner({children,child=false}:{children:ReactNode;child?:boolean}){const [state,setState]=useState(learning);return <ProfileLearningContext value={{profile:{id:"chain-test",child},learning:state,savingError:false,update:change=>{const next=parseProfileLearning(change(learning));if(fail){recover=()=>{learning=next;setState(next);};return false;}learning=next;setState(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{localStorage.clear();learning=emptyProfileLearning();learning.activities={"usage:family":{title:"Семья",group:"Слова в жизни",correct:5,total:6}};fail=false;let data=emptyLocalLearning();const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};release=activateLocalTransport(createLocalLearningApi(store));vi.spyOn(window,"scrollTo").mockImplementation(()=>{});});
afterEach(()=>release?.());
const root=()=>within(screen.getByRole("region",{name:"Семья: строим фразы"}));
const click=(name:string)=>fireEvent.click(root().getByRole("button",{name}));
function answer(index:number){fireEvent.change(root().getByRole("textbox",{name:"Твоя фраза"}),{target:{value:familyPhraseSteps[index].task.answers[0]}});click("Проверить фразу");click(index===7?"Завершить цепочку":"Следующая фраза");}

it("does not write on mount; resumes the answer, support flags and focus after remount",()=>{
  const view=render(<Learner><FamilyPhraseChain onBack={()=>{}}/></Learner>);expect(learning.phraseChains).toBeUndefined();
  click("Начать цепочку · 8 шагов");answer(0);answer(1);click("Подсказка");fireEvent.change(root().getByRole("textbox",{name:"Твоя фраза"}),{target:{value:"Ela t"}});
  const saved=structuredClone(learning);view.unmount();render(<Learner><FamilyPhraseChain onBack={()=>{}}/></Learner>);
  expect(root().getByRole("textbox",{name:"Твоя фраза"})).toHaveValue("Ela t");expect(root().getByRole("textbox")).toHaveFocus();expect(root().getByRole("button",{name:"Подсказка"})).toHaveAttribute("aria-pressed","true");expect(learning).toEqual(saved);
});
for(const child of [false,true])it(`records the same eight-step evidence without touching old results (child=${child})`,()=>{
  const old=structuredClone(learning.activities);render(<Learner child={child}><FamilyPhraseChain onBack={()=>{}}/></Learner>);click("Начать цепочку · 8 шагов");
  for(let i=0;i<8;i++){if(i===2)click("Показать модель");if(i===3){fireEvent.change(root().getByRole("textbox"),{target:{value:"wrong"}});click("Проверить фразу");}answer(i);}
  const summary=within(root().getByLabelText("Результат цепочки"));expect(summary.getAllByText("Вариации с первой попытки без подсказок: 2 / 4")[0]).toBeVisible();expect(summary.getAllByText("Перенос с первой попытки без подсказок: 2 / 2")[0]).toBeVisible();expect(learning.activities).toEqual(old);
  const best=structuredClone(learning.phraseChains![0].best);click("Повторить цепочку");expect(learning.phraseChains![0].current.phase).toBe("practice");expect(learning.phraseChains![0].best).toEqual(best);expect(learning.phraseChains![0].chainId).toBe(familyPhraseChainId);
});
it("keeps a failed write visible and locks checking until its exact intent is retried",()=>{
  render(<Learner><FamilyPhraseChain onBack={()=>{}}/></Learner>);click("Начать цепочку · 8 шагов");const before=structuredClone(learning);fail=true;
  fireEvent.change(root().getByRole("textbox"),{target:{value:"Tenho um irmão."}});expect(learning).toEqual(before);expect(root().getByRole("textbox")).toHaveValue("Tenho um irmão.");expect(root().getByRole("button",{name:"Проверить фразу"})).toBeDisabled();
  expect(fireEvent.click(root().getByRole("link",{name:"Открыть объяснение TER · с помощью →"}))).toBe(false);
  fail=false;click("Сохранить попытку ещё раз");expect(root().queryByRole("alert")).toBeNull();click("Проверить фразу");expect(root().getByRole("status",{name:"Проверка фразы"})).toHaveTextContent("Верно!");
});
it("unlocks the same pending intent when the profile writer acknowledges its global retry",()=>{
  render(<Learner><FamilyPhraseChain onBack={()=>{}}/></Learner>);click("Начать цепочку · 8 шагов");fail=true;
  fireEvent.change(root().getByRole("textbox"),{target:{value:"Tenho um irmão."}});expect(root().getByRole("button",{name:"Проверить фразу"})).toBeDisabled();
  fail=false;act(()=>recover?.());expect(root().queryByRole("alert")).toBeNull();expect(root().getByRole("textbox")).toHaveValue("Tenho um irmão.");click("Проверить фразу");expect(root().getByRole("status",{name:"Проверка фразы"})).toHaveTextContent("Верно!");
});
it("places the caret immediately after an inserted accent before another character can be typed",()=>{
  render(<Learner><FamilyPhraseChain onBack={()=>{}}/></Learner>);click("Начать цепочку · 8 шагов");const input=root().getByRole<HTMLInputElement>("textbox");fireEvent.change(input,{target:{value:"irmo"}});input.setSelectionRange(3,3);click("Вставить ã");expect(input).toHaveValue("irmão");expect(input.selectionStart).toBe(4);expect(input.selectionEnd).toBe(4);
});
