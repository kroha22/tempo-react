import {expect,it} from "vitest";
import {schoolActionCardWords,schoolActionCardTarget} from "../../features/content/school-action-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity} from "../../features/practice/personal-word-identity";
const frozenSources=["quick:phrase:finished", "quick:phrase:go-home", "quick:phrase:go-school", "quick:phrase:reading", "quick:phrase:want-play", "quick:phrase:writing", "vocabulary:essential:arrumo-a-mochila", "vocabulary:essential:estou-a-comer", "vocabulary:essential:estou-a-desenhar", "vocabulary:essential:estou-a-estudar", "vocabulary:essential:lavo-as-maos", "vocabulary:essential:vou-ao-recreio"];

it("covers all twelve original child actions as whole chunks without expanding the adult catalogue",()=>{
 expect(schoolActionCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources);
 for(const raw of frozenSources)for(const child of [false,true]){
  const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===raw).map(word=>({set,word})));expect(appearances.length,raw).toBe(child?2:0);
  for(const {set,word} of appearances){const id=schoolActionCardTarget(raw)!;expect(wordCardCoverage(word,set)).toMatchObject({status:"linked",targetIds:[id]});expect(wordSetSaveTargets({...set,words:[word]}).map(row=>row.studyItemId)).toEqual([id]);expect(pack.studyItems.find(item=>item.id===id)?.display.type).toBe("chunk");expect(studyReviewCardById.get(id)?.front).toBe(word.label);}
 }
 expect(schoolActionCardTarget("qa:reading")).toBeUndefined();
});
it("keeps an old raw reading schedule and an independently graded canonical record while showing one word",()=>{
 const raw="quick:phrase:reading",id=schoolActionCardTarget(raw)!;let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"Estou a ler.",back:"old"},"old","first",1),`word:${raw}`,2,2);
 rows=ratePersonalWord(enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"Estou a ler.",back:"Я читаю."},"new","second",3),`study:${id}`,1,4);const before=structuredClone(rows);rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"Estou a ler.",back:"Я читаю."},"new","third",5);expect(rows).toHaveLength(2);expect(rows.map(row=>row.progress)).toEqual(before.map(row=>row.progress));expect(rows.map(row=>row.addedAt)).toEqual(before.map(row=>row.addedAt));expect(projectPersonalWords(rows)).toHaveLength(1);
 const rated=ratePersonalWordIdentity(rows,rows[0].id,2,6,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(rows[0].progress!.repetitions+1);expect(rated[1]).toEqual(rows[1]);expect(ratePersonalWordIdentity(rated,rows[0].id,2,7,undefined,"one-review")).toEqual(rated);
});
it("distinguishes ongoing actions, intentions, completed work and teacher commands from infinitives",()=>{
 const reading=schoolActionCardTarget("quick:phrase:reading")!;expect(reading).not.toBe("study:ga1:verb:ler:entry");expect(reading).not.toBe("study:school-request:le-o-texto");expect(studyReviewCardById.get(reading)?.front).toBe("Estou a ler.");
 expect(schoolActionCardTarget("quick:phrase:writing")).not.toBe("study:school-request:escreve-no-caderno");expect(schoolActionCardTarget("quick:phrase:writing")).not.toBe("study:school-request:escrevi-a-resposta-no-caderno");
 expect(schoolActionCardTarget("quick:phrase:go-home")).not.toBe(schoolActionCardTarget("quick:phrase:go-school"));expect(schoolActionCardTarget("quick:phrase:want-play")).not.toBe("study:ga1:verb:brincar:entry");
 expect(studyReviewCardById.get(schoolActionCardTarget("quick:phrase:finished")!)?.front).toBe("Já acabei.");expect(pack.chunks.find(row=>row.id==="chunk:school-action:lavo-as-maos")?.text).toBe("Lavo as mãos.");
});
