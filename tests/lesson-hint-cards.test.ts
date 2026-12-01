import assert from "node:assert/strict";
import test from "node:test";
import {supplementaryLessonHintChoices as choices} from "../features/content/lesson-hint-card-links.ts";
import {lessonHintMeanings,lessonHintStudyItems,lessonHintExamples,supplementaryLessonHintIds} from "../features/content/lesson-hint-card-content.ts";
import {firstVerticalSliceContentPack as pack} from "../features/content/manifest.ts";
import {studyReviewCardById} from "../features/cards/study-review/catalog.ts";

test("lesson hints keep context, shared morphology and deliberate meaning selection",()=>{
  const id=(owner:keyof typeof supplementaryLessonHintIds,pt:string)=>choices(owner,pt).map(row=>row.studyItemId);
  assert.deepEqual(id("family","MINHA"),id("family","meu"));
  assert.deepEqual(id("family","tua"),id("family","teu"));
  assert.deepEqual(id("home","móvel"),id("home","móveis"));
  assert.deepEqual(id("home","aberta"),id("home","aberto"));
  for(const owner of ["family","food","body","home"] as const)assert.deepEqual(id(owner,"artigo"),["study:lesson-hint:artigo"]);
  assert.deepEqual(id("body","escrevemos"),id("family","escrever"));
  assert.deepEqual(id("body","bem"),["study:small-talk:estou-bem"]);
  assert.deepEqual(id("family","próximos"),["study:lesson-hint:proximo-close"]);
  assert.deepEqual(id("family","concorda"),["study:reading:concorda"]);
  assert.deepEqual(id("family","papel"),["study:lesson-hint:papel"]);
  assert.deepEqual(id("food","pratos"),["study:lesson-hint:prato-food"]);
  assert.deepEqual(id("home","divisão"),["study:lesson-hint:divisao"]);
  assert.deepEqual(id("food","nomes"),["study:lesson-hint:nome-label","study:lesson-hint:nome"]);
  assert.deepEqual(id("family","nome"),["study:lesson-hint:nome"]);
  assert.deepEqual(id("food","concorda"),[]); // A spelling in a different owner is not an approved bridge.
});

test("prepared hints have typed paradigms and real examples while old reading IDs survive",()=>{
  const unique=new Set(lessonHintMeanings.map(row=>row.id));
  assert.equal(unique.size,63);
  assert.equal(lessonHintStudyItems.filter(row=>row.id.startsWith("study:reading:")).length,15);
  for(const item of lessonHintStudyItems){
    assert.equal(pack.studyItems.filter(row=>row.id===item.id).length,1);
    const example=lessonHintExamples.find(row=>row.id===item.defaultExampleId)!;
    assert.ok(example.text.includes(" "));assert.deepEqual(example.targetIds,[item.id]);
    const review=studyReviewCardById.get(item.id)!;assert.equal(review.examples.length,1);
    assert.equal(review.examples[0].pt,example.text);
    if(item.display.type==="noun"){
      assert.ok(item.display.plural);assert.ok(["o","a"].includes(item.display.definiteArticle));
      assert.match(review.front,/ — (os|as) /);
    }
    if(item.display.type==="verb")assert.match(item.display.infinitive,/(ar|er|ir)$/);
  }
  for(const [owner,terms] of Object.entries(supplementaryLessonHintIds))for(const pt of Object.keys(terms)){
    assert.ok(choices(owner as keyof typeof supplementaryLessonHintIds,pt).every(row=>studyReviewCardById.has(row.studyItemId)));
  }
});
