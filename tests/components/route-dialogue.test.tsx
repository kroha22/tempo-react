import {useState,type ReactNode} from "react";
import {it,expect,vi} from "vitest";
import {render,fireEvent,screen,within} from "@testing-library/react";
import {routeDialogueChain as chain} from "@/features/content/route-dialogue-chain";
import {checkPhrase} from "@/features/content/phrase-chains";
import {phraseChainWordSets} from "@/features/content/phrase-chain-word-sets";
import {wordSetSaveTargets} from "@/features/content/word-save-targets";
import {startPhraseRun,changePhraseRun,mergePhraseChains,phraseCounts,type PhraseRun} from "@/features/practice/phrase-chain-progress";
import {dialogueView} from "@/features/practice/phrase-chain-dialogue";
import {PhraseChainPractice} from "@/features/practice/PhraseChainPractice";
import {ProfileLearningContext,emptyProfileLearning,parseProfileLearning,type ProfileLearning} from "@/features/practice/profile-learning";
import {backupSchema,mergeBrowserData} from "@/github-pages/local-backup";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {preDialogueChains} from "../browser/fixtures/pre-dialogue-chains";
function advance(run:PhraseRun){for(const action of [{type:"answer",answer:chain.steps[run.index].task.answers[0]},{type:"check"},{type:"next"}] as const)run=changePhraseRun(run,action,100,chain);return run;}
const progress=(run:PhraseRun)=>({chainId:chain.id,version:1 as const,current:run});
it("reuses fourteen distinct save targets in both presentations and preserves strict authored answers",()=>{
  expect(chain.words).toHaveLength(14);for(const child of [false,true]){const targets=phraseChainWordSets(chain,child).flatMap(({word,set})=>wordSetSaveTargets({...set,words:[word]}));expect(targets).toHaveLength(14);expect(new Set(targets.map(row=>row.studyItemId)).size).toBe(14);}
  for(const [i,step] of chain.steps.entries())for(const answer of step.task.answers)expect(checkPhrase(chain,i,answer),answer).toBe(true);
  for(const [i,answer] of [[5,"Obrigado."],[7,"Vá para a frente. Depois, vire para a direita."],[7,"Vire para a direita. Depois, vá para a frente."],[7,"Vire para a esquerda. Depois, va em frente."],[4,"Vire para a direita."]] as const)expect(checkPhrase(chain,i,answer)).toBe(false);
});
it("reveals only reached checked turns, retains the actual variant and isolates the new situation",()=>{
  let run=startPhraseRun("phrase-run:dialogue",100,chain);expect(dialogueView(chain,run)?.messages).toEqual([]);
  run=changePhraseRun(run,{type:"answer",answer:"unchecked"},100,chain);expect(dialogueView(chain,run)?.messages).toEqual([]);
  run=changePhraseRun(run,{type:"answer",answer:chain.steps[0].task.answers[1]},100,chain);run=changePhraseRun(run,{type:"check"},100,chain);run=changePhraseRun(run,{type:"next"},100,chain);
  expect(dialogueView(chain,run)?.partner?.pt).toBe(chain.steps[0].task.answers[1]);
  while(run.index<5)run=advance(run);expect(dialogueView(chain,run)?.partner?.pt).toBe("Sim.");expect(dialogueView(chain,run)?.messages.some(row=>row.pt==="De nada.")).toBe(false);
  run=advance(run);expect(dialogueView(chain,run)?.scene.id).toBe("hotel");expect(dialogueView(chain,run)?.messages).toEqual([]);expect(dialogueView(chain,run,"station")?.messages.at(-1)?.pt).toBe("De nada.");
  run=advance(run);expect(dialogueView(chain,run)?.messages).toHaveLength(1);run=advance(run);expect(dialogueView(chain,run)?.messages.map(row=>row.speaker)).toEqual(["Мигел","Руй","Мигел","Руй"]);
});
it("round-trips three literal old drafts and bests, unrelated progress and schedules through completion and restart",()=>{
  const backup=legacyBackup();backup.browser.learning.phraseChains=preDialogueChains();const before=backupSchema.parse(backup);let run=startPhraseRun("phrase-run:dialogue",100,chain);
  while(run.phase!=="summary"){if(run.index===2)run=changePhraseRun(run,{type:"help",help:"source"},100,chain);if(run.index===7)run=changePhraseRun(run,{type:"help",help:"model"},100,chain);run=advance(run);}
  expect(phraseCounts(run,chain)).toEqual({guided:2,practice:3,transfer:1,helped:2,corrected:0});
  const next=structuredClone(before);next.browser.learning.phraseChains=mergePhraseChains(before.browser.learning.phraseChains,[progress(run)]);const merged=mergeBrowserData(next.browser,before.browser);
  expect(merged.learning.phraseChains?.slice(0,3)).toEqual(before.browser.learning.phraseChains);expect({...merged.learning,phraseChains:undefined}).toEqual({...before.browser.learning,phraseChains:undefined});expect(merged.cards).toEqual(before.browser.cards);expect(merged.plan).toEqual(before.browser.plan);
  next.browser=merged;expect(backupSchema.parse(JSON.parse(JSON.stringify(next))).learning).toEqual(before.learning);
  const restart=mergePhraseChains(merged.learning.phraseChains,[progress(startPhraseRun("phrase-run:restart",200,chain))]);expect(restart.slice(0,3)).toEqual(before.browser.learning.phraseChains);expect(restart[3].best).toEqual(run);
});
it("saves history help before revealing it, blocks on failure, and never writes on mount or remount",()=>{
  let run=startPhraseRun("phrase-run:ui",100,chain);run=advance(advance(run));let learning:ProfileLearning={...emptyProfileLearning(),phraseChains:mergePhraseChains(preDialogueChains(),[progress(run)])},fail=false;
  const update=vi.fn((change:Parameters<NonNullable<React.ContextType<typeof ProfileLearningContext>>["update"]>[0])=>{if(fail)return false;learning=parseProfileLearning(change(learning));return true;});
  function Learner({children}:{children:ReactNode}){const [state,setState]=useState(learning);return <ProfileLearningContext value={{profile:{id:"dialogue-test",child:false},learning:state,savingError:false,update:change=>{const okay=update(change);if(okay)setState(learning);return okay;}}}>{children}</ProfileLearningContext>;}
  const mount=()=>render(<Learner><PhraseChainPractice chain={chain} onBack={()=>{}}/></Learner>);const view=mount();expect(update).not.toHaveBeenCalled();const context=()=>within(screen.getByRole("region",{name:"Контекст диалога"}));
  fail=true;fireEvent.click(context().getByRole("button",{name:"История диалога · с помощью"}));expect(context().getByRole("button")).toHaveAttribute("aria-expanded","false");expect(screen.getByRole("button",{name:"Проверить фразу"})).toBeDisabled();
  fail=false;fireEvent.click(screen.getByRole("button",{name:"Сохранить попытку ещё раз"}));fireEvent.click(context().getByRole("button"));expect(context().getByRole("button")).toHaveAttribute("aria-expanded","true");expect(learning.phraseChains?.at(-1)?.current.rows[2].help).toEqual(["source"]);
  view.unmount();const calls=update.mock.calls.length;mount();expect(update).toHaveBeenCalledTimes(calls);expect(context().getByRole("button")).toHaveAttribute("aria-expanded","false");expect(learning.phraseChains?.slice(0,3)).toEqual(preDialogueChains());
});
