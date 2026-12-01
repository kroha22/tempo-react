import {useState,type ReactNode} from "react";
import {beforeEach,afterEach,it,expect,vi} from "vitest";
import {render,fireEvent,within,waitFor,cleanup} from "@testing-library/react";
import {workshopPaths,workshopPathFor,workshopWordSetLinks} from "@/features/content/workshop-paths";
import {workshopChains} from "@/features/content/workshop-chains";
import {phraseChains} from "@/features/content/phrase-chains";
import {phraseChainWordSets} from "@/features/content/phrase-chain-word-sets";
import {wordSetSaveTargets} from "@/features/content/word-save-targets";
import {wordLibraryFor} from "@/features/content/word-learning-library";
import {recognisableSets} from "@/features/content/recognisable-words";
import {PhraseChainPractice} from "@/features/practice/PhraseChainPractice";
import {QuickWords} from "@/features/practice/QuickWords";
import {ProfileLearningContext,parseProfileLearning,type ProfileLearning} from "@/features/practice/profile-learning";
import {startPhraseRun,changePhraseRun} from "@/features/practice/phrase-chain-progress";
import {PracticePlanProvider} from "@/features/practice/plan/PracticePlanContext";
import {SessionQueryBoundary} from "@/shared/query/SessionQueryBoundary";
import {LearningNavigation} from "@/github-pages/LearningNavigation";
import {activateLocalTransport} from "@/shared/http/local-transport";
import {createLocalLearningApi} from "@/github-pages/local-learning-api";
import {localLearningSchema,type LearningStore} from "@/github-pages/local-learning-store";
import {backupSchema} from "@/github-pages/local-backup";
import {legacyBackup,browserNow} from "../browser/fixtures/legacy-profile";
import {preWorkshopChains} from "../browser/fixtures/pre-workshop-chains";
import {wordActivityId} from "@/features/practice/learning-rewards";
import {RelatedLearning} from "@/github-pages/RelatedLearning";
let learning:ProfileLearning,release:()=>void,data:ReturnType<typeof legacyBackup>["learning"];
let fail=false;
const profile={id:"n01-path",name:"Путь",child:false},savePlan=vi.fn(),write=vi.fn();
const chain=(key:string)=>workshopChains.find(row=>row.key===`workshop-${key}`)!;
function Provider({children}:{children:ReactNode}){const [state,setState]=useState(learning);return <ProfileLearningContext value={{profile,learning:state,savingError:false,update:change=>{write();if(fail)return false;learning=parseProfileLearning(change(learning));setState(learning);return true;}}}><PracticePlanProvider storage={{load:()=>legacyBackup().browser.plan,save:savePlan}}><SessionQueryBoundary scopeKey={profile.id}>{children}</SessionQueryBoundary></PracticePlanProvider></ProfileLearningContext>;}
beforeEach(()=>{localStorage.clear();fail=false;learning=legacyBackup().browser.learning;learning.phraseChains=preWorkshopChains();data=legacyBackup().learning;write.mockClear();savePlan.mockClear();vi.spyOn(window,"scrollTo").mockImplementation(()=>{});window.history.replaceState(null,"","/tempo-react/#/learning/quick-words?chain=workshop-cognates-cao");const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};release=activateLocalTransport(createLocalLearningApi(store));});
afterEach(()=>{cleanup();release();});

it("keeps19 banks/140 task identities, maps all15 new practices to real blocks and makes every support word saveable in either presentation",()=>{
 expect(phraseChains).toHaveLength(19);expect(workshopPaths).toHaveLength(15);expect(new Set(phraseChains.flatMap(c=>c.steps.map(s=>s.task.id))).size).toBe(140);
 expect(new Set(workshopPaths.map(path=>path.block)).size).toBe(10);
 for(const def of workshopChains){expect(workshopPathFor(def.key)).toBeDefined();for(const child of [false,true])for(const {word,set} of phraseChainWordSets(def,child))expect(wordSetSaveTargets({...set,words:[word]}),word.id).toHaveLength(1);}
 expect(chain("family-story").words.map(word=>word.id)).toContain("study:ga1:noun:irmao:entry");expect(chain("family-story").words.some(word=>word.id.includes(":amigo:"))).toBe(false);
 expect(chain("listen-directions").words.map(word=>word.label)).toEqual(["virar","para a direita","para a esquerda","para a frente"]);
 expect(chain("saber").words.find(word=>word.id.endsWith(":resposta"))?.noun).toMatchObject({article:"a",plural:"respostas"});
 for(const set of recognisableSets.slice(0,2))expect(workshopWordSetLinks(set.id)).toHaveLength(1);
 const family=wordLibraryFor(false).find(set=>set.aliases.includes("topic:vocabulary-family"))!;expect(workshopWordSetLinks(family.id,family.aliases).some(link=>link.href.endsWith("workshop-family-story"))).toBe(true);
});

it("opens a linked block with its existing49 core lessons and optional applications without changing progress",async()=>{
 const before=structuredClone(learning),view=render(<Provider><RelatedLearning href="/learning/plan?block=B03" onBack={()=>{}}/></Provider>);
 await within(view.container.querySelector("header")!).findByText("Базовые занятия · 0/49");const block=view.container.querySelector<HTMLElement>('details[data-route-block="B03"]')!;expect(block).toHaveAttribute("open");const applications=within(block).getByRole("navigation",{name:"Применение B03"});expect(within(applications).getByRole("link",{name:"Описываем другую комнату →"})).toHaveAttribute("href","/learning/quick-words?chain=workshop-new-room");expect(within(applications).getByRole("link",{name:"Предметы и расположение →"})).toHaveAttribute("href","/learning/quick-words?chain=workshop-room-scene");expect(learning).toEqual(before);expect(write).not.toHaveBeenCalled();expect(savePlan).not.toHaveBeenCalled();
});

it("returns from shared Words to the same chain and focus after a component remount, without mounting writes or losing old results",async()=>{
 const before=structuredClone(learning);let view=render(<Provider><LearningNavigation profile={profile}/></Provider>);
 const active=()=>within(document.querySelector<HTMLElement>("[data-learning-frame]:not([hidden])")!);
 fireEvent.click(active().getByText("Перед практикой: опоры и слова"));const words=active().getByRole("link",{name:"Слова: Знакомые слова на -ção →"});fireEvent.click(words);
 expect(window.location.hash).toContain("set=recognisable%3Acao");expect(active().getByRole("link",{name:"Применить слова: Знакомые слова на -ção →"})).toBeVisible();
 view.unmount();view=render(<Provider><LearningNavigation profile={profile}/></Provider>);
 fireEvent.click(active().getByRole("button",{name:"Вернуться к источнику"}));
 await waitFor(()=>expect(active().getByRole("heading",{name:"Знакомые слова на -ção"})).toBeVisible());
 expect(active().getByRole("link",{name:"Слова: Знакомые слова на -ção →",hidden:true})).toHaveFocus();expect(learning).toEqual(before);expect(write).not.toHaveBeenCalled();expect(savePlan).not.toHaveBeenCalled();
 view.unmount();const other={...profile,id:"n01-other"};render(<Provider><LearningNavigation profile={other}/></Provider>);expect(document.querySelectorAll("[data-learning-frame]")).toHaveLength(1);
});

it("offers the next lesson after a completed attempt and preserves the exact result through JSON parsing and remount",()=>{
 const def=chain("cognates-cao");let run=startPhraseRun("phrase-run:n01",browserNow,def);
 while(run.phase!=="summary"){run=changePhraseRun(run,{type:"answer",answer:def.steps[run.index].task.answers[0]},browserNow+1,def);run=changePhraseRun(run,{type:"check"},browserNow+2,def);run=changePhraseRun(run,{type:"next"},browserNow+3,def);}
 learning.phraseChains=[...preWorkshopChains(),{chainId:def.id,version:1,current:run}];const before=structuredClone(learning);const view=render(<Provider><PhraseChainPractice chain={def} onBack={()=>{}}/></Provider>);
 const path=within(view.container).getByRole("navigation",{name:"Путь занятия"});expect(within(path).getByRole("link",{name:"Дальше: Описания на -ivo/-iva →"})).toHaveAttribute("href","/learning/quick-words?chain=workshop-cognates-ivo");expect(within(path).getByRole("link",{name:"К блоку B01 →"})).toHaveAttribute("href","/learning/plan?block=B01");
 expect(learning).toEqual(before);expect(write).not.toHaveBeenCalled();view.unmount();const backup=legacyBackup();backup.browser.learning=learning;learning=backupSchema.parse(JSON.parse(JSON.stringify(backup))).browser.learning;render(<Provider><PhraseChainPractice chain={def} onBack={()=>{}}/></Provider>);expect(learning.phraseChains).toEqual(before.phraseChains);
});

it("keeps new onward links closed after a failed final save and opens them only after the same intent is confirmed",()=>{
 const def=chain("cognates-cao");let run=startPhraseRun("phrase-run:n01-final-save",browserNow,def);
 while(run.phase!=="summary"){run=changePhraseRun(run,{type:"answer",answer:def.steps[run.index].task.answers[0]},browserNow+1,def);run=changePhraseRun(run,{type:"check"},browserNow+2,def);run=changePhraseRun(run,{type:"next"},browserNow+3,def);}
 run={...run,phase:"practice"};learning.phraseChains=[...preWorkshopChains(),{chainId:def.id,version:1,current:run}];const before=structuredClone(learning);const view=render(<Provider><PhraseChainPractice chain={def} onBack={()=>{}}/></Provider>),ui=within(view.container);
 fail=true;fireEvent.click(ui.getByRole("button",{name:"Завершить цепочку"}));expect(ui.queryByRole("navigation",{name:"Путь занятия"})).toBeNull();expect(learning).toEqual(before);fail=false;fireEvent.click(ui.getByRole("button",{name:"Сохранить попытку ещё раз"}));expect(ui.getByRole("link",{name:"Дальше: Описания на -ivo/-iva →"})).toBeVisible();expect(learning.phraseChains?.at(-1)?.current.phase).toBe("summary");expect(learning.phraseChains?.slice(0,4)).toEqual(preWorkshopChains());
});

it("adds a lesson source to an already reviewed word once without changing its review or other saved data",async()=>{
 const target="study:ga1:noun:informacao:entry";data.items.push({studyItemId:target,savedAt:123});data.reviews.push({studyItemId:target,reviewItemId:`saved:${target}`,version:4,reviewedAt:browserNow-1000,progress:{cardId:`saved:${target}`,due:browserNow+864000000,interval:10,ease:2.4,repetitions:8,lapses:2,lastGrade:2}});const before=structuredClone(data),profileBefore=structuredClone(learning);
 const view=render(<Provider><PhraseChainPractice chain={chain("cognates-cao")} onBack={()=>{}}/></Provider>);fireEvent.click(within(view.container).getByText("Слова для цепочки · 6"));const item=within(view.container.querySelector(".phrase-chain-words li")! as HTMLElement);const button=await item.findByRole("button",{name:"Добавить в повторение"});await waitFor(()=>expect(button).toBeEnabled());fireEvent.click(button);await item.findByRole("button",{name:"В повторении ✓"});
 expect(data.items).toEqual(before.items);expect(data.reviews).toEqual(before.reviews);expect(data.reviewReceipts).toEqual(before.reviewReceipts);expect(data.sources.filter(row=>row.studyItemId===target&&row.sourceId==="lesson:workshop:cognates-cao")).toHaveLength(1);expect(learning).toEqual(profileBefore);
});

it("allows adult cognate writing with the existing checker and activity ID while keeping help separate and core plan untouched",()=>{
 const before=structuredClone(learning),set=recognisableSets[0],view=render(<Provider><QuickWords initialSetId={set.id} onBack={()=>{}}/></Provider>),ui=within(view.container);fireEvent.click(ui.getByRole("button",{name:/Написать/}));const writing=within(ui.getByRole("region",{name:"Напиши слово"}));
 for(const [index,word] of set.words.entries()){if(index===0)fireEvent.click(writing.getByRole("button",{name:"Подсказка"}));fireEvent.change(writing.getByRole("textbox",{name:"Твой ответ"}),{target:{value:word.label}});fireEvent.click(writing.getByRole("button",{name:"Проверить"}));expect(writing.getByRole("status",{name:"Результат проверки"})).toHaveTextContent("Верно");fireEvent.click(writing.getByRole("button",{name:index===5?"Завершить":"Дальше"}));}
 const id=wordActivityId("writing",set.words.map(word=>word.id));expect(learning.activities?.[id]).toMatchObject({correct:5,total:6});expect(learning.phraseChains).toEqual(before.phraseChains);expect(savePlan).not.toHaveBeenCalled();expect(learning.activities?.["lesson:a1-1:introduce-yourself"]).toBeUndefined();
});
