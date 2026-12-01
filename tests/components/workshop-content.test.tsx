import {it,expect} from "vitest";
import {recognisableEntries,recognisableWords,recognisableStudyItems,recognisableEnrichedStudyItems,recognisableId,recognisableSets} from "@/features/content/recognisable-words";
import {workshopChains,applicationChains} from "@/features/content/workshop-chains";
import {phraseChains,checkPhrase} from "@/features/content/phrase-chains";
import {saberChain,saberParadigm} from "@/features/content/saber-practice";
import {verbs} from "@/features/conjugation/data";
import {workshopCoverage} from "@/features/content/workshop-coverage";
import {wordSetSaveTargets} from "@/features/content/word-save-targets";
import {wordLibraryFor} from "@/features/content/word-learning-library";
import {phraseChainWordSets} from "@/features/content/phrase-chain-word-sets";
import {studyReviewCardById} from "@/features/cards/study-review/catalog";
import {firstVerticalSliceContentPack as pack} from "@/features/content/manifest";
import {changePhraseRun,startPhraseRun,mergePhraseChains,phraseChainsSchema,phraseCounts} from "@/features/practice/phrase-chain-progress";
import {backupSchema,mergeBrowserData} from "@/github-pages/local-backup";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {preWorkshopChains} from "../browser/fixtures/pre-workshop-chains";
function finish(chain:typeof workshopChains[number]){let run=startPhraseRun("phrase-run:workshop-test",100,chain);for(const step of chain.steps){run=changePhraseRun(run,{type:"answer",answer:step.task.answers[0]},101,chain);run=changePhraseRun(run,{type:"check"},102,chain);run=changePhraseRun(run,{type:"next"},103,chain);}return run;}
it("keeps36 explicit goals,9 previous identities and27 new cards, saveable in both presentations",()=>{
 expect(recognisableEntries).toHaveLength(36);expect(recognisableStudyItems).toHaveLength(27);expect(recognisableEnrichedStudyItems.map(row=>row.id)).toEqual(["study:reading:situacao","study:reading:acao","study:reading:movimento"]);
 expect(new Set(recognisableWords.map(word=>word.id)).size).toBe(36);expect(recognisableEntries.filter(row=>row.reuseId)).toHaveLength(9);
 for(const child of [false,true])for(const set of recognisableSets){expect(wordLibraryFor(child).find(row=>row.id===set.id)?.words).toEqual(set.words);const targets=wordSetSaveTargets(set);expect(targets).toHaveLength(set.words.length);for(const target of targets){expect(pack.studyItems.filter(item=>item.id===target.studyItemId)).toHaveLength(1);expect(studyReviewCardById.get(target.studyItemId)?.examples.length).toBeGreaterThan(0);}}
 expect(recognisableId(recognisableEntries[27])).toBe("study:action-change:perigoso");
 for(const row of recognisableEnrichedStudyItems){expect(row.contentRevision).toBe(2);expect(row.display.type).toBe("noun");}
});
it("registers19 disjoint banks/140 tasks without changing the first four bank identities",()=>{
 expect(phraseChains).toHaveLength(19);expect(workshopChains).toHaveLength(15);expect(new Set(phraseChains.flatMap(chain=>chain.steps.map(step=>step.task.id))).size).toBe(140);
 expect(phraseChains.slice(0,4).map(row=>row.id)).toEqual(["phrase-chain:family-ter:v1","phrase-chain:city-directions:v1","phrase-chain:city-explain-directions:v1","phrase-chain:city-route-dialogue:v1"]);
 for(const chain of workshopChains){for(const [i,step] of chain.steps.entries()){for(const answer of step.task.answers)expect(checkPhrase(chain,i,answer),`${chain.key}:${i}`).toBe(true);expect(checkPhrase(chain,i,"não sei")).toBe(false);}for(const child of [false,true]){for(const {word,set} of phraseChainWordSets(chain,child))expect(wordSetSaveTargets({...set,words:[word]}),word.id).toHaveLength(1);}expect(phraseChainsSchema.parse([{chainId:chain.id,version:1,current:finish(chain)}])[0].current.phase).toBe("summary");}
 expect(checkPhrase(workshopChains.find(row=>row.key==="workshop-cognates-cao")!,0,"information")).toBe(false);
 expect(checkPhrase(workshopChains.find(row=>row.key==="workshop-cognates-ivo")!,1,"A Rita é ativo.")).toBe(false);
});
it("covers all12 selected SABER cells across10 gaps and10 full phrases from one forms owner",()=>{
 expect(saberChain.steps).toHaveLength(20);expect(saberChain.steps.slice(0,10).every(step=>step.label==="Форма в пропуске")).toBe(true);expect(new Set(saberChain.steps.map(step=>step.task.target)).size).toBe(12);
 expect(saberParadigm.find(row=>row.person==="nós")).toMatchObject({present:verbs.saber.forms.present.nos,past:verbs.saber.forms.past.nos});expect(saberParadigm.find(row=>row.person==="vós")).toMatchObject({present:"sabeis",past:"soubestes"});
 expect(checkPhrase(saberChain,1,"sabia")).toBe(false);expect(checkPhrase(saberChain,10,"souberam")).toBe(false);
});
it("keeps all old bank drafts/bests and unrelated JSON progress through completion and restart of15 new banks",()=>{
 const seed=legacyBackup();seed.browser.learning.phraseChains=preWorkshopChains();const before=backupSchema.parse(seed),next=structuredClone(before);
 next.browser.learning.phraseChains=mergePhraseChains(before.browser.learning.phraseChains,workshopChains.map(chain=>({chainId:chain.id,version:1,current:finish(chain)})));
 const merged=mergeBrowserData(next.browser,before.browser);expect(merged.learning.phraseChains?.slice(0,4)).toEqual(before.browser.learning.phraseChains);expect({...merged.learning,phraseChains:undefined}).toEqual({...before.browser.learning,phraseChains:undefined});expect(merged.cards).toEqual(before.browser.cards);expect(merged.plan).toEqual(before.browser.plan);expect(next.learning).toEqual(before.learning);
 for(const chain of workshopChains){const restarted=mergePhraseChains(merged.learning.phraseChains,[{chainId:chain.id,version:1,current:startPhraseRun("phrase-run:restart",200,chain)}]);expect(restarted.find(row=>row.chainId===chain.id)?.best).toEqual(finish(chain));}
 const run=finish(saberChain);run.rows[1].help=["source"];expect(phraseCounts(run,saberChain).helped).toBe(1);
});
it("maps actual10 blocks/49 required keys to bounded applications and records remaining scope",()=>{
 expect(workshopCoverage).toHaveLength(10);expect(workshopCoverage.flatMap(row=>row.requiredKeys)).toHaveLength(49);expect(applicationChains).toHaveLength(8);
 for(const row of workshopCoverage){expect(row.materialReferences.length).toBeGreaterThan(0);expect(row.applicationHref).toMatch(/^\/learning\//);expect(row.scope).toContain("не полное");}
});
