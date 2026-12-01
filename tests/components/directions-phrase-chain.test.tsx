import {useState,type ReactNode} from "react";
import {beforeEach,afterEach,it,expect} from "vitest";
import {render,screen,within,fireEvent} from "@testing-library/react";
import {directionsPhraseChain as chain,directionsPhraseSteps,directionsPhraseWords} from "@/features/content/directions-phrase-chain";
import {familyPhraseChain} from "@/features/content/family-phrase-chain";
import {checkPhrase} from "@/features/content/phrase-chains";
import {wordLibraryFor} from "@/features/content/word-learning-library";
import {wordSetSaveTargets} from "@/features/content/word-save-targets";
import {PhraseChainPractice} from "@/features/practice/PhraseChainPractice";
import {startPhraseRun,changePhraseRun,phraseCounts,phraseChainsSchema,mergePhraseChains,type PhraseRun} from "@/features/practice/phrase-chain-progress";
import {emptyProfileLearning,parseProfileLearning,ProfileLearningContext,type ProfileLearning} from "@/features/practice/profile-learning";
import {backupSchema,mergeBrowserData} from "@/github-pages/local-backup";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {activateLocalTransport} from "@/shared/http/local-transport";
import {createLocalLearningApi} from "@/github-pages/local-learning-api";
import {emptyLocalLearning,localLearningSchema,type LearningStore} from "@/github-pages/local-learning-store";

const progress=(run:PhraseRun)=>({chainId:chain.id,version:1 as const,current:run});
const finish=(assisted=false)=>{
  let run=startPhraseRun("phrase-run:directions",100,chain);
  for(let i=0;i<8;i++){
    if(assisted&&i===2)run=changePhraseRun(run,{type:"help",help:"clue"},101,chain);
    if(assisted&&i===3){run=changePhraseRun(run,{type:"answer",answer:"Onde fica o hotel?"},101,chain);run=changePhraseRun(run,{type:"check"},101,chain);}
    if(assisted&&i===6)run=changePhraseRun(run,{type:"help",help:"model"},101,chain);
    run=changePhraseRun(run,{type:"answer",answer:chain.steps[i].task.answers[0]},102,chain);run=changePhraseRun(run,{type:"check"},102,chain);run=changePhraseRun(run,{type:"next"},102,chain);
  }return run;
};
// Literal pre-M05 rows: importing a family save must not reinterpret it as directions.
const familyDraft={chainId:"phrase-chain:family-ter:v1",version:1,current:{id:"phrase-run:pre-m05",startedAt:10,updatedAt:20,revision:7,phase:"practice",index:2,rows:[
  {answer:"Tenho um irmão.",help:[],wrong:0,checked:true,done:true},{answer:"Tenho uma irmã.",help:[],wrong:0,checked:true,done:true},{answer:"Ela t",help:["clue"],wrong:1,checked:false,done:false},
  ...Array.from({length:5},()=>({answer:"",help:[],wrong:0,checked:false,done:false})),
]}};

it("reuses eight existing save targets and canonical noun morphology in both presentations",()=>{
  expect(new Set(directionsPhraseWords.map(word=>word.id)).size).toBe(8);expect(chain.steps.map(step=>step.mode)).toEqual(["guided","guided","practice","practice","practice","practice","transfer","transfer"]);
  for(const child of [false,true])for(const word of directionsPhraseWords){
    const set=wordLibraryFor(child).find(set=>set.words.some(item=>item.id===word.id));expect(set,word.id).toBeDefined();
    expect(wordSetSaveTargets({...set!,words:[word]}),word.id).toHaveLength(1);
  }
  expect(directionsPhraseWords[0].noun).toEqual({lemma:"estação",article:"a",plural:"estações",pluralArticle:"as"});
  expect(new Set([...chain.steps,...familyPhraseChain.steps].map(step=>step.task.id)).size).toBe(16);
});
it("accepts authored variants with the old strict grammar policy, without accepting another place or intent",()=>{
  for(const [i,step] of directionsPhraseSteps.entries())for(const answer of step.task.answers)expect(checkPhrase(chain,i,answer),`${i}: ${answer}`).toBe(true);
  for(const answer of ["Onde fica o estação?","Onde fica estação?","Onde fica a estacao?","Где находится станция?"])expect(checkPhrase(chain,0,answer)).toBe(false);
  expect(checkPhrase(chain,2,"Com licença, onde fica a farmacia?")).toBe(false);expect(checkPhrase(chain,4,"A farmácia fica na centro?")).toBe(false);
  expect(checkPhrase(chain,3,"Onde fica o hotel?")).toBe(false);expect(checkPhrase(chain,7,"Onde fica o hotel?")).toBe(false);
});
it("counts guidance, help, correction and transfer independently in the shared executor",()=>{
  const run=finish(true);expect(phraseCounts(run,chain)).toEqual({guided:2,practice:2,transfer:1,helped:2,corrected:1});expect(phraseChainsSchema.parse([progress(run)])[0].current).toEqual(run);
});
it("keeps a literal old family draft and every old backup section while merging directions",()=>{
  const old=legacyBackup();old.browser.learning.phraseChains=phraseChainsSchema.parse([familyDraft]);const before=backupSchema.parse(old);
  const next=structuredClone(before);next.browser.learning.phraseChains=mergePhraseChains(before.browser.learning.phraseChains,[progress(finish())]);
  const merged=mergeBrowserData(next.browser,before.browser);expect(merged.learning.phraseChains?.find(row=>row.chainId===familyDraft.chainId)).toEqual(familyDraft);
  const {phraseChains,...fields}=merged.learning;const {phraseChains:original,...oldFields}=before.browser.learning;expect(fields).toEqual(oldFields);expect(original).toHaveLength(1);expect(phraseChains).toHaveLength(2);expect(merged.cards).toEqual(before.browser.cards);expect(merged.plan).toEqual(before.browser.plan);
  const fresh=startPhraseRun("phrase-run:fresh-directions",200,chain);const restarted=mergePhraseChains(phraseChains,[progress(fresh)]);expect(restarted.find(row=>row.chainId===chain.id)?.best?.phase).toBe("summary");expect(restarted.find(row=>row.chainId===familyDraft.chainId)).toEqual(familyDraft);
});
it("rejects unknown chains and mixed-bank completed answers before they can replace existing progress",()=>{
  const complete=progress(finish());expect(()=>phraseChainsSchema.parse([{...complete,chainId:familyPhraseChain.id}])).toThrow();expect(()=>phraseChainsSchema.parse([{...complete,chainId:"phrase-chain:unknown"}])).toThrow();expect(()=>phraseChainsSchema.parse([complete,complete])).toThrow();
  const broken=structuredClone(complete);broken.current.rows[0].answer="Tenho um irmão.";expect(()=>mergePhraseChains([complete],[broken])).toThrow();
});
it("does not erase assistance or the best whole directions run on import",()=>{
  const clean=progress(finish()),helped=structuredClone(clean);helped.current.rows[6].help=["source"];helped.current.rows[6].wrong=1;helped.current.revision--;
  for(const rows of [mergePhraseChains([clean],[helped]),mergePhraseChains([helped],[clean])]){expect(phraseCounts(rows[0].best!,chain).transfer).toBe(1);expect(mergePhraseChains(rows,rows)).toEqual(rows);}
});

let learning:ProfileLearning,release:(()=>void)|undefined;
function Learner({children,child}:{children:ReactNode;child:boolean}){const [state,setState]=useState(learning);return <ProfileLearningContext value={{profile:{id:"directions",child},learning:state,savingError:false,update:change=>{learning=parseProfileLearning(change(learning));setState(learning);return true;}}}>{children}</ProfileLearningContext>;}
beforeEach(()=>{localStorage.clear();learning=emptyProfileLearning();learning.phraseChains=phraseChainsSchema.parse([familyDraft]);learning.activities={"usage:family":{title:"Семья",group:"Слова в жизни",correct:5,total:6}};let data=emptyLocalLearning();const store:LearningStore={read:async()=>structuredClone(data),update:async change=>{data=localLearningSchema.parse(change(structuredClone(data)));return structuredClone(data);},close(){}};release=activateLocalTransport(createLocalLearningApi(store));});
afterEach(()=>release?.());
for(const child of [false,true])it(`shared UI resumes directions and leaves family and old results untouched; child=${child}`,()=>{
  const old=structuredClone(learning),view=render(<Learner child={child}><PhraseChainPractice chain={chain} onBack={()=>{}}/></Learner>);
  expect(learning).toEqual(old);const root=()=>within(screen.getByRole("region",{name:chain.region}));fireEvent.click(root().getByRole("button",{name:"Начать цепочку · 8 шагов"}));
  for(let i=0;i<8;i++){
    if(i===2){fireEvent.click(root().getByRole("button",{name:"Подсказка"}));fireEvent.change(root().getByRole("textbox"),{target:{value:"Com licença, onde"}});view.unmount();render(<Learner child={child}><PhraseChainPractice chain={chain} onBack={()=>{}}/></Learner>);expect(root().getByRole("textbox")).toHaveValue("Com licença, onde");expect(root().getByRole("button",{name:"Подсказка"})).toHaveAttribute("aria-pressed","true");}
    fireEvent.change(root().getByRole("textbox"),{target:{value:chain.steps[i].task.answers[0]}});fireEvent.click(root().getByRole("button",{name:"Проверить фразу"}));fireEvent.click(root().getByRole("button",{name:i===7?"Завершить цепочку":"Следующая фраза"}));
  }
  expect(root().getAllByText("Вариации с первой попытки без подсказок: 3 / 4")[0]).toBeVisible();expect(root().getAllByText("Перенос с первой попытки без подсказок: 2 / 2")[0]).toBeVisible();
  expect(learning.activities).toEqual(old.activities);expect(learning.phraseChains?.find(row=>row.chainId===familyDraft.chainId)).toEqual(old.phraseChains![0]);
});
