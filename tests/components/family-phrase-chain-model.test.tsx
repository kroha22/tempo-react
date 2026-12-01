import {expect,it} from "vitest";
import {familyPhraseSteps,familyPhraseChainId,familyPhraseWords,checkFamilyPhrase} from "@/features/content/family-phrase-chain";
import {changePhraseRun,startPhraseRun,phraseCounts,mergePhraseChains,phraseChainsSchema,type PhraseRun} from "@/features/practice/phrase-chain-progress";
import {parseProfileLearning,emptyProfileLearning} from "@/features/practice/profile-learning";
import {mergeBrowserData,backupSchema} from "@/github-pages/local-backup";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {readingSourceById} from "@/features/content/reading-sources";
import {wordSetSaveTargets} from "@/features/content/word-save-targets";
import {wordLibraryFor} from "@/features/content/word-learning-library";

const progress=(run:PhraseRun)=>({chainId:familyPhraseChainId,version:1 as const,current:run});
function finish(run=startPhraseRun("phrase-run:one",10),assisted=false){for(let i=0;i<8;i++){if(assisted&&i===2)run=changePhraseRun(run,{type:"help",help:"clue"},11);if(assisted&&i===3){run=changePhraseRun(run,{type:"answer",answer:"wrong"},11);run=changePhraseRun(run,{type:"check"},11);}run=changePhraseRun(run,{type:"answer",answer:familyPhraseSteps[i].task.answers[0]},12);run=changePhraseRun(run,{type:"check"},12);run=changePhraseRun(run,{type:"next"},12);}return run;}

it("uses four existing nouns, canonical full variants and strict phrase spelling",()=>{
  expect(familyPhraseWords.map(word=>word.noun?.lemma)).toEqual(["irmão","irmã","filho","filha"]);
  expect(familyPhraseSteps.map(step=>step.mode)).toEqual(["guided","guided","practice","practice","practice","practice","transfer","transfer"]);
  expect(new Set(familyPhraseSteps.map(step=>step.task.id)).size).toBe(8);
  expect(checkFamilyPhrase(0,"  EU TENHO UM IRMÃO! ")).toBe(true);expect(checkFamilyPhrase(0,"Tenho um irma\u0303o.")).toBe(true);
  for(const answer of ["Tenho um irmao","Tenho irmão","Tenho uma irmão","У меня есть брат"] )expect(checkFamilyPhrase(0,answer)).toBe(false);
  expect(checkFamilyPhrase(2,"Ela têm uma irmã.")).toBe(false);expect(checkFamilyPhrase(4,"Ela tem irmãs.")).toBe(false);
  expect(checkFamilyPhrase(7,"O Miguel não tem filhos.")).toBe(true);expect(checkFamilyPhrase(7,"Não tem filhos.")).toBe(true);
});
it("separates guided, helped, corrected and near-transfer evidence without modifying old activity IDs",()=>{
  const run=finish(undefined,true);expect(phraseCounts(run)).toEqual({guided:2,practice:2,transfer:2,helped:1,corrected:1});
  expect(phraseChainsSchema.parse([progress(run)])[0].current).toEqual(run);
  const old=emptyProfileLearning();old.activities={"usage:family":{title:"Семья",group:"Слова в жизни",correct:6,total:6}};
  expect(parseProfileLearning({...old,phraseChains:mergePhraseChains([progress(run)])}).activities).toEqual(old.activities);
});
it("does not reveal, check or advance an empty answer and does not auto-finish a revealed model",()=>{
  let run=startPhraseRun("phrase-run:two",10);expect(changePhraseRun(run,{type:"check"},11)).toBe(run);expect(changePhraseRun(run,{type:"next"},11)).toBe(run);
  run=changePhraseRun(run,{type:"help",help:"model"},11);expect(run.rows[0]).toMatchObject({done:false,answer:"",help:["model"]});
  expect(changePhraseRun(run,{type:"next"},12)).toBe(run);
});
it("merges completed best runs atomically while newer partial attempts keep continuation",()=>{
  const best=finish(),partial=startPhraseRun("phrase-run:new",100),older=finish(startPhraseRun("phrase-run:old",1),true);
  const merged=mergePhraseChains([progress(best)],[progress(partial)],[progress(older)]);
  expect(merged[0].current.id).toBe(partial.id);expect(merged[0].best?.id).toBe(best.id);
  expect(mergePhraseChains(merged,merged)).toEqual(merged);
});
it("never removes help or corrections from the same attempt during JSON merge",()=>{
  const clean=finish(),tainted=structuredClone(clean);tainted.rows[3].help=["model"];tainted.rows[3].wrong=1;tainted.revision--;
  for(const merged of [mergePhraseChains([progress(clean)],[progress(tainted)]),mergePhraseChains([progress(tainted)],[progress(clean)])]){
    expect(merged[0].current.rows[3]).toMatchObject({help:["model"],wrong:1});
    // Best must not retain a clean copy of this same attempt.
    expect(phraseCounts(merged[0].best!).practice).toBe(3);
  }
});
it("validates new data before import and round-trips old backups without adding the optional field",()=>{
  const old=legacyBackup(),before=backupSchema.parse(old);expect(before.browser.learning.phraseChains).toBeUndefined();
  const current=structuredClone(before);current.browser.learning.phraseChains=mergePhraseChains([progress(finish())]);
  const merged=mergeBrowserData(current.browser,before.browser);expect(merged.learning.phraseChains?.[0].best?.phase).toBe("summary");
  const {phraseChains,...other}=merged.learning;expect(other).toEqual(before.browser.learning);expect(phraseChains).toHaveLength(1);expect(merged.cards).toEqual(before.browser.cards);expect(merged.plan).toEqual(before.browser.plan);
  const broken=structuredClone(current);broken.browser.learning.phraseChains![0].current.rows[0].answer="wrong";expect(()=>backupSchema.parse(broken)).toThrow();
  expect(()=>phraseChainsSchema.parse([progress(startPhraseRun("phrase-run:x",10)),progress(startPhraseRun("phrase-run:y",20))])).toThrow();
});
it("saves only existing study items with an exact backlink to the new source",()=>{
  const set=wordLibraryFor(false).find(set=>familyPhraseWords.every(word=>set.words.some(item=>item.id===word.id)))!;
  const targets=wordSetSaveTargets({...set,words:familyPhraseWords});expect(new Set(targets.map(row=>row.studyItemId)).size).toBe(4);
  expect(readingSourceById.get("lesson:family:phrase-chain")?.href).toBe("/learning/quick-words?chain=family-ter");
});
