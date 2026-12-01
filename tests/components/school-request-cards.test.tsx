import {expect,it} from "vitest";
import {schoolRequestCardWords,schoolRequestCardTarget} from "../../features/content/school-request-card-content";
import {firstVerticalSliceContentPack as pack} from "../../features/content/manifest";
import {studyReviewCardById} from "../../features/cards/study-review/catalog";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {wordCardCoverage} from "../../features/content/word-card-coverage";
import {wordSetSaveTargets} from "../../features/content/word-save-targets";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";
import {projectPersonalWords,ratePersonalWordIdentity} from "../../features/practice/personal-word-identity";
const frozenSources=[{"wordId": "quick:phrase:enter", "adult": 0, "child": 2}, {"wordId": "quick:phrase:leave", "adult": 0, "child": 2}, {"wordId": "quick:phrase:sit", "adult": 0, "child": 2}, {"wordId": "quick:phrase:what-do", "adult": 0, "child": 3}, {"wordId": "school:instruction:assinalar", "adult": 0, "child": 2}, {"wordId": "school:instruction:completar", "adult": 0, "child": 2}, {"wordId": "school:instruction:escolher", "adult": 0, "child": 2}, {"wordId": "school:instruction:escrever", "adult": 0, "child": 2}, {"wordId": "school:instruction:ler", "adult": 0, "child": 2}, {"wordId": "school:instruction:ligar", "adult": 0, "child": 2}, {"wordId": "school:instruction:pintar", "adult": 0, "child": 2}, {"wordId": "school:instruction:responder", "adult": 0, "child": 2}, {"wordId": "school:request:pencil", "adult": 0, "child": 3}, {"wordId": "school:request:toilet", "adult": 0, "child": 3}, {"wordId": "school:request:water", "adult": 0, "child": 3}, {"wordId": "tempo:phrase:study:another-example", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:answer-in-notebook", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:compare-answers", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:last-word", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:other-words", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:past-form", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:read-again", "adult": 2, "child": 0}, {"wordId": "tempo:phrase:study:thinking-time", "adult": 2, "child": 0}, {"wordId": "vocabulary:essential:abre-o-livro", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:arruma-o-material", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:como-se-escreve", "adult": 0, "child": 4}, {"wordId": "vocabulary:essential:em-que-pagina-estamos", "adult": 0, "child": 4}, {"wordId": "vocabulary:essential:esqueci-me-do-caderno", "adult": 0, "child": 3}, {"wordId": "vocabulary:essential:faz-uma-fila", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:fecha-o-caderno", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:levanta-a-mao", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:nao-consigo-ouvir", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:nao-consigo-ver", "adult": 0, "child": 3}, {"wordId": "vocabulary:essential:o-que-significa", "adult": 0, "child": 4}, {"wordId": "vocabulary:essential:pode-explicar-outra-vez", "adult": 0, "child": 3}, {"wordId": "vocabulary:essential:posso-abrir-a-janela", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:posso-fazer-uma-pergunta", "adult": 0, "child": 3}, {"wordId": "vocabulary:essential:posso-fechar-a-porta", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:posso-ir-ao-quadro", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:posso-ir-buscar-o-livro", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:posso-trabalhar-contigo", "adult": 0, "child": 2}, {"wordId": "vocabulary:essential:senta-te", "adult": 0, "child": 2}];

it("covers every existing school source without widening its presentation or converting a whole instruction to a verb",()=>{
 expect(schoolRequestCardWords).toHaveLength(42);expect(schoolRequestCardWords.map(row=>row.wordId).sort()).toEqual(frozenSources.map(row=>row.wordId));
 for(const source of frozenSources)for(const child of [false,true]){
  const appearances=[...wordLibraryFor(child),...wordBrowseSets(child)].flatMap(set=>set.words.filter(word=>word.id===source.wordId).map(word=>({set,word})));
  expect(appearances.length,source.wordId).toBe(source[child?"child":"adult"]);
  for(const {set,word} of appearances){const id=schoolRequestCardTarget(word.id)!;expect(wordCardCoverage(word,set)).toMatchObject({status:"linked",targetIds:[id]});expect(wordSetSaveTargets({...set,words:[word]}).map(row=>row.studyItemId)).toEqual([id]);expect(pack.studyItems.find(item=>item.id===id)?.display.type).toBe("chunk");expect(studyReviewCardById.get(id)?.front).toBe(word.label);}
 }
 expect(schoolRequestCardTarget("qa:school:instruction:ler")).toBeUndefined();
});

it("merges the same permission from two sets once while preserving raw and independently rated canonical schedules",()=>{
 const raw="school:request:pencil",target=schoolRequestCardTarget(raw)!;
 let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"Posso usar um lápis?",back:"old"},"old","raw",1),`word:${raw}`,2,2);
 rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:target,front:"Posso usar um lápis?",back:"new"},"requests","first",3);rows=ratePersonalWord(rows,`study:${target}`,1,4);const before=structuredClone(rows);
 rows=enrollPersonalWord(rows,{wordId:raw,owner:"study",targetId:target,front:"Posso usar um lápis?",back:"new"},"child-permission","second",5);expect(rows).toHaveLength(2);expect(rows.map(row=>row.progress)).toEqual(before.map(row=>row.progress));expect(rows.map(row=>row.addedAt)).toEqual(before.map(row=>row.addedAt));expect(projectPersonalWords(rows)).toHaveLength(1);
 const rated=ratePersonalWordIdentity(rows,rows[0].id,2,6,undefined,"one-review");expect(rated[0].progress?.repetitions).toBe(rows[0].progress!.repetitions+1);expect(rated[1]).toEqual(rows[1]);expect(ratePersonalWordIdentity(rated,rows[0].id,2,7,undefined,"one-review")).toEqual(rated);
});

it("keeps specific clarification, commands, intentions and permission questions as distinct stable goals",()=>{
 const instruction=schoolRequestCardTarget("school:instruction:escrever")!,report=schoolRequestCardTarget("tempo:phrase:study:answer-in-notebook")!;
 expect(instruction).not.toBe(report);expect(instruction).not.toBe("study:ga1:verb:escrever:entry");
 expect(studyReviewCardById.get(instruction)?.front).toBe("Escreve no caderno.");expect(studyReviewCardById.get(report)?.front).toBe("Escrevi a resposta no caderno.");
 const specific=schoolRequestCardTarget("tempo:phrase:study:last-word")!;expect(specific).not.toBe("study:everyday-request:nao-percebi");expect(studyReviewCardById.get(specific)?.front).toBe("Não percebi a última palavra.");expect(studyReviewCardById.get("study:everyday-request:nao-percebi")?.front).toBe("Não percebi.");
 expect(schoolRequestCardTarget("vocabulary:essential:abre-o-livro")).not.toBe("study:everyday-request:abra-por-favor");expect(schoolRequestCardTarget("vocabulary:essential:posso-abrir-a-janela")).not.toBe(schoolRequestCardTarget("vocabulary:essential:abre-o-livro"));
 expect(pack.chunks.find(row=>row.id==="chunk:school-request:senta-te")).toMatchObject({text:"Senta-te.",register:"informal"});expect(pack.chunks.find(row=>row.id==="chunk:school-request:pode-explicar-outra-vez")?.register).toBe("formal");
});
