import {expect,it} from "vitest";
import {schoolFriendCardWords,schoolFriendCardTarget} from "../../features/content/school-friend-card-content";
import {reviewedWordCardTarget} from "../../features/content/reviewed-word-card-links";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity} from "../../features/practice/personal-word-identity";
const frozenSources=["quick:phrase:come-play", "quick:phrase:help-friend", "quick:phrase:my-turn", "quick:phrase:open-friend", "quick:phrase:play-question", "quick:phrase:together", "quick:phrase:wait-friend", "quick:phrase:well-done", "quick:phrase:won", "vocabulary:essential:agora-es-tu", "vocabulary:essential:espera-pela-tua-vez", "vocabulary:essential:quais-sao-as-regras", "vocabulary:essential:quem-comeca", "vocabulary:essential:queres-ser-meu-amigo", "vocabulary:essential:queres-ser-minha-amiga", "vocabulary:essential:queres-vir-comigo", "vocabulary:essential:senta-te-aqui", "vocabulary:essential:vamos-jogar-a-bola", "vocabulary:essential:vamos-partilhar", "vocabulary:essential:vamos-tentar-outra-vez"];

it("covers all twenty pending child sources while retaining the already linked short repeat formula",()=>{
 expect(schoolFriendCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources);
 for(const raw of frozenSources)for(const child of [false,true]){
  const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===raw).map(word=>({set,word})));expect(appearances.length,raw).toBe(child?2:0);
  for(const {set,word} of appearances){const id=schoolFriendCardTarget(raw)!;expect(wordCardCoverage(word,set)).toMatchObject({status:"linked",targetIds:[id]});expect(wordSetSaveTargets({...set,words:[word]}).map(row=>row.studyItemId)).toEqual([id]);expect(pack.studyItems.find(item=>item.id===id)?.display.type).toBe("chunk");expect(studyReviewCardById.get(id)?.front).toBe(word.label);}
 }
 expect(reviewedWordCardTarget("quick:phrase:again")).toBe("study:action-change:outra-vez");expect(schoolFriendCardTarget("quick:phrase:again")).toBeUndefined();expect(schoolFriendCardTarget("qa:help-friend")).toBeUndefined();
});
it("shows one peer request without dropping either independently graded raw or canonical history",()=>{
 const raw="quick:phrase:help-friend",id=schoolFriendCardTarget(raw)!;let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"Podes ajudar-me?",back:"old"},"old","first",1),`word:${raw}`,2,2);
 rows=ratePersonalWord(enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"Podes ajudar-me?",back:"new"},"new","second",3),`study:${id}`,1,4);const before=structuredClone(rows);rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:id,front:"Podes ajudar-me?",back:"new"},"new","third",5);expect(rows).toHaveLength(2);expect(rows.map(row=>row.progress)).toEqual(before.map(row=>row.progress));expect(rows.map(row=>row.addedAt)).toEqual(before.map(row=>row.addedAt));expect(projectPersonalWords(rows)).toHaveLength(1);
 const rated=ratePersonalWordIdentity(rows,rows[0].id,2,6,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(rows[0].progress!.repetitions+1);expect(rated[1]).toEqual(rows[1]);expect(ratePersonalWordIdentity(rated,rows[0].id,2,7,undefined,"one-review")).toEqual(rated);
});
it("distinguishes tu and formal requests, addressee gender and full retry invitations",()=>{
 for(const [raw,formal] of [["quick:phrase:help-friend","study:everyday-request:pode-ajudar-me"],["quick:phrase:open-friend","study:everyday-request:abra-por-favor"],["quick:phrase:wait-friend","study:everyday-request:espere-por-favor"]])expect(schoolFriendCardTarget(raw)).not.toBe(formal);
 expect(schoolFriendCardTarget("vocabulary:essential:queres-ser-meu-amigo")).not.toBe(schoolFriendCardTarget("vocabulary:essential:queres-ser-minha-amiga"));
 expect(studyReviewCardById.get(schoolFriendCardTarget("vocabulary:essential:queres-ser-minha-amiga")!)?.front).toBe("Queres ser minha amiga?");
 expect(schoolFriendCardTarget("vocabulary:essential:vamos-tentar-outra-vez")).not.toBe(reviewedWordCardTarget("quick:phrase:again"));expect(schoolFriendCardTarget("vocabulary:essential:senta-te-aqui")).not.toBe("study:school-request:senta-te");
 expect(pack.chunks.find(row=>row.id==="chunk:school-friend:vem-brincar")?.register).toBe("informal");expect(studyReviewCardById.get(schoolFriendCardTarget("vocabulary:essential:vamos-jogar-a-bola")!)?.front).toBe("Vamos jogar à bola!");
});
