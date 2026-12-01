import {it,expect,beforeEach} from "vitest";
import {phraseChains} from "@/features/content/phrase-chains";
import {startPhraseRun,changePhraseRun,type PhraseRun} from "@/features/practice/phrase-chain-progress";
import {startPhraseReview,changePhraseReview,mergePhraseReviews,phraseReviewsSchema,phraseReviewCounts,weakPhraseIndices} from "@/features/practice/phrase-review-progress";
import {phraseAvailability,phraseContinuations} from "@/features/practice/phrase-continuation";
import {backupSchema,mergeBrowserData} from "@/github-pages/local-backup";
import {createProfile,profileStores} from "@/github-pages/profiles";
import {legacyBackup} from "../browser/fixtures/legacy-profile";
import {preWorkshopChains} from "../browser/fixtures/pre-workshop-chains";
const saber=phraseChains.find(chain=>chain.key==="workshop-saber")!;
function finish(chain:typeof saber,weak=[1,2]){let run=startPhraseRun("phrase-run:source",100,chain);while(run.phase!=="summary"){if(weak.includes(run.index))run=changePhraseRun(run,{type:"help",help:"clue"},101,chain);run=changePhraseRun(run,{type:"answer",answer:chain.steps[run.index].task.answers[0]},102,chain);run=changePhraseRun(run,{type:"check"},103,chain);run=changePhraseRun(run,{type:"next"},104,chain);}return run;}
beforeEach(()=>localStorage.clear());
it("creates an independent repeat for recorded weak rows of all19 banks without changing full evidence",()=>{
 for(const chain of phraseChains){const full=finish(chain),before=structuredClone(full),review=startPhraseReview(chain,full,"phrase-review:one",200)!;expect(review.indices).toEqual([1,2]);expect(review.rows.every(row=>!row.wrong&&!row.help.length&&!row.done)).toBe(true);expect(phraseReviewsSchema.parse([review])).toEqual([review]);expect(full).toEqual(before);expect(weakPhraseIndices(full)).toEqual([1,2]);}
 expect(startPhraseReview(saber,finish(saber,[]),"phrase-review:empty",200)).toBeUndefined();expect(startPhraseReview(saber,startPhraseRun("phrase-run:incomplete",0,saber),"phrase-review:incomplete",200)).toBeUndefined();
});
it("preserves checked draft, correction and model assistance independently through monotonic merges",()=>{
 const full=finish(saber);let run=startPhraseReview(saber,full,"phrase-review:merge",200)!;const old=structuredClone(run);run=changePhraseReview(run,{type:"answer",answer:"sabia"},201);run=changePhraseReview(run,{type:"check"},202);const incorrect=structuredClone(run);run=changePhraseReview(run,{type:"help",help:"model"},203);run=changePhraseReview(run,{type:"answer",answer:"soube"},204);run=changePhraseReview(run,{type:"check"},205);run=changePhraseReview(run,{type:"next"},206);run=changePhraseReview(run,{type:"answer",answer:"sab"},207);
 const merged=mergePhraseReviews([run],[old],[incorrect])[0];expect(merged.index).toBe(1);expect(merged.rows[1].answer).toBe("sab");expect(merged.rows[0]).toMatchObject({done:true,wrong:1,help:["model"]});expect(phraseReviewCounts(merged)).toMatchObject({independent:0,helped:1,corrected:1});
 run=changePhraseReview(merged,{type:"answer",answer:"sabes"},208);run=changePhraseReview(run,{type:"check"},209);run=changePhraseReview(run,{type:"next"},210);expect(mergePhraseReviews([old],[run])[0]).toEqual(run);expect(run.phase).toBe("summary");expect(phraseReviewCounts(run).independent).toBe(1);
});
it("rejects malformed or forged review boundaries, duplicate steps, unknown banks and conflicting provenance",()=>{
 const run=startPhraseReview(saber,finish(saber),"phrase-review:validate",200)!;
 for(const bad of [{...run,indices:[2,1]},{...run,indices:[1,1]},{...run,index:2},{...run,rows:[]},{...run,chainId:"unknown"},{...run,phase:"summary"},{...run,rows:[{...run.rows[0],answer:"sabia",checked:true,done:true},run.rows[1]]}])expect(()=>phraseReviewsSchema.parse([bad])).toThrow();
 expect(()=>phraseReviewsSchema.parse([run,run])).toThrow();expect(()=>mergePhraseReviews([run],[{...run,sourceRunId:"phrase-run:other"}])).toThrow();
});
it("round-trips reviews and merges old JSON without losing old four banks, full/best, cards or plan",()=>{
 const seed=legacyBackup();seed.browser.learning.phraseChains=preWorkshopChains();const before=backupSchema.parse(seed),next=structuredClone(before);next.browser.learning.phraseReviews=[changePhraseReview(startPhraseReview(saber,finish(saber),"phrase-review:backup",200)!,{type:"answer",answer:"sou"},201)];
 const restored=backupSchema.parse(JSON.parse(JSON.stringify(next)));for(const browser of [mergeBrowserData(before.browser,restored.browser),mergeBrowserData(restored.browser,before.browser)]){expect(browser.learning.phraseReviews).toEqual(next.browser.learning.phraseReviews);expect({...browser.learning,phraseReviews:undefined}).toEqual({...before.browser.learning,phraseReviews:undefined});expect(browser.cards).toEqual(before.browser.cards);expect(browser.plan).toEqual(before.browser.plan);}expect(restored.learning).toEqual(before.learning);expect(before.browser.learning.phraseReviews).toBeUndefined();
});
it("keeps per-profile reviews through plan/card writes and does not create them in another profile",()=>{
 const a=createProfile("A",false,false),b=createProfile("B",true,false),store=profileStores(a.id),review=startPhraseReview(saber,finish(saber),"phrase-review:profile",200)!;store.learning.save({...store.learning.load(),phraseReviews:[review]});store.plan.save({...store.plan.load(),lastStepId:"practice:grammar:ser"});store.cards.save({cardId:"v0001",due:10,interval:1,ease:2.5,repetitions:1,lapses:0,lastGrade:2});expect(profileStores(a.id).learning.load().phraseReviews).toEqual([review]);expect(profileStores(b.id).learning.load().phraseReviews).toBeUndefined();
});
it("derives continuation and a single24-hour return from saved full attempts without writing or rescheduling cards",()=>{
 const cao=phraseChains.find(c=>c.key==="workshop-cognates-cao")!,ivo=phraseChains.find(c=>c.key==="workshop-cognates-ivo")!,recall=phraseChains.find(c=>c.key==="workshop-cognates-recall")!;
 const progress=[{chainId:cao.id,version:1 as const,current:finish(cao,[])},{chainId:ivo.id,version:1 as const,current:finish(ivo,[])}];const before=structuredClone(progress),at=104+86400000;
 expect(phraseAvailability(recall,progress,at-1)).toEqual({ready:false,at});expect(phraseContinuations(progress,undefined,at-1)).toEqual([]);expect(phraseContinuations(progress,undefined,at)).toMatchObject([{chainId:recall.id,kind:"due"}]);expect(progress).toEqual(before);
 const full=finish(saber),review=startPhraseReview(saber,full,"phrase-review:continue",200)!;const next=[...progress,{chainId:saber.id,version:1 as const,current:full}];expect(phraseContinuations(next,[review],at)[0]).toMatchObject({kind:"review",href:expect.stringContaining("review=1")});const done=finish(recall,[]) as PhraseRun;expect(phraseContinuations([...progress,{chainId:recall.id,version:1,current:done}],undefined,at)).toEqual([]);
});
