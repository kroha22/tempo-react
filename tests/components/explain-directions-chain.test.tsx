import {it,expect} from "vitest";
import {explainDirectionsChain as chain} from "@/features/content/explain-directions-chain";
import {phraseChains,checkPhrase} from "@/features/content/phrase-chains";
import {phraseChainWordSets} from "@/features/content/phrase-chain-word-sets";
import {wordSetSaveTargets} from "@/features/content/word-save-targets";
import {startPhraseRun,changePhraseRun,phraseCounts,phraseChainsSchema,mergePhraseChains,type PhraseRun} from "@/features/practice/phrase-chain-progress";
import {backupSchema,mergeBrowserData} from "@/github-pages/local-backup";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {oldPhraseChains} from "../browser/fixtures/old-phrase-chains";
const progress=(run:PhraseRun)=>({chainId:chain.id,version:1 as const,current:run});
function finish(helped=false){let run=startPhraseRun("phrase-run:explain",100,chain);for(let i=0;i<8;i++){
  if(helped&&i===2)run=changePhraseRun(run,{type:"help",help:"clue"},101,chain);
  if(helped&&i===4){run=changePhraseRun(run,{type:"answer",answer:"Vire para a direita. Depois, vá para a frente."},101,chain);run=changePhraseRun(run,{type:"check"},101,chain);}
  if(helped&&i===6)run=changePhraseRun(run,{type:"help",help:"model"},101,chain);
  run=changePhraseRun(run,{type:"answer",answer:chain.steps[i].task.answers[0]},102,chain);run=changePhraseRun(run,{type:"check"},102,chain);run=changePhraseRun(run,{type:"next"},102,chain);
}return run;}
it("keeps three disjoint banks and eight existing, saveable word identities in both presentations",()=>{
  expect(phraseChains.slice(0,4)).toHaveLength(4);expect(new Set(phraseChains.slice(0,4).flatMap(chain=>chain.steps.map(step=>step.task.id))).size).toBe(32);
  expect(chain.steps.map(step=>step.mode)).toEqual(["guided","guided","practice","practice","practice","practice","transfer","transfer"]);
  for(const child of [false,true]){const targets=[];const sets=phraseChainWordSets(chain,child);for(const {word,set} of sets){const rows=wordSetSaveTargets({...set,words:[word]});expect(rows,word.id).toHaveLength(1);targets.push(rows[0].studyItemId);}expect(new Set(targets).size).toBe(8);expect(sets.find(row=>row.word.id==="prep-keyword:timeline:2")?.set.id).toBe("school:words:time");}
});
it("accepts authored forward variants and rejects missing accents, wrong addressee, wrong turn and reversed order",()=>{
  for(const [i,step] of chain.steps.entries())for(const answer of step.task.answers)expect(checkPhrase(chain,i,answer),`${i}: ${answer}`).toBe(true);
  for(const answer of ["Va em frente.","Vai em frente.","Vou para a frente.","Vá em frente de."])expect(checkPhrase(chain,1,answer)).toBe(false);
  expect(checkPhrase(chain,0,"Vira para a direita.")).toBe(false);expect(checkPhrase(chain,2,"Vire para a direita.")).toBe(false);expect(checkPhrase(chain,3,"Vire para a esquerda.")).toBe(false);
  expect(checkPhrase(chain,7,"Vá para a frente. Depois, vire para a direita.")).toBe(false);
});
it("separates guided, assisted, corrected and transfer evidence in the existing model",()=>{const run=finish(true);expect(phraseCounts(run,chain)).toEqual({guided:2,practice:2,transfer:1,helped:2,corrected:1});expect(phraseChainsSchema.parse([progress(run)])[0].current).toEqual(run);});
it("round-trips both literal old drafts and best runs while adding and restarting the third chain",()=>{
  const backup=legacyBackup();backup.browser.learning.phraseChains=oldPhraseChains();const before=backupSchema.parse(backup),next=structuredClone(before);next.browser.learning.phraseChains=mergePhraseChains(before.browser.learning.phraseChains,[progress(finish())]);
  const merged=mergeBrowserData(next.browser,before.browser);expect(merged.learning.phraseChains?.slice(0,2)).toEqual(before.browser.learning.phraseChains);expect(merged.cards).toEqual(before.browser.cards);expect(merged.plan).toEqual(before.browser.plan);
  const {phraseChains,...fields}=merged.learning;const {phraseChains:old,...original}=before.browser.learning;expect(fields).toEqual(original);expect(old).toHaveLength(2);expect(phraseChains).toHaveLength(3);
  const fresh=mergePhraseChains(phraseChains,[progress(startPhraseRun("phrase-run:new-explain",200,chain))]);expect(fresh.slice(0,2)).toEqual(old);expect(fresh[2].best?.phase).toBe("summary");
});
it("validates each bank before merging and never erases help or mistakes from one attempt",()=>{
  const clean=progress(finish()),helped=structuredClone(clean);helped.current.rows[6].help=["source"];helped.current.rows[6].wrong=1;helped.current.revision--;
  for(const rows of [mergePhraseChains([clean],[helped]),mergePhraseChains([helped],[clean])]){expect(phraseCounts(rows[0].best!,chain).transfer).toBe(1);expect(mergePhraseChains(rows,rows)).toEqual(rows);}
  expect(()=>phraseChainsSchema.parse([{...clean,chainId:"phrase-chain:city-directions:v1"}])).toThrow();expect(()=>phraseChainsSchema.parse([clean,clean])).toThrow();
  const bad=structuredClone(clean);bad.current.rows[1].answer="Tenho um irmão.";expect(()=>mergePhraseChains([clean],[bad])).toThrow();
});
