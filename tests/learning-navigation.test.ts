import test from "node:test";
import assert from "node:assert/strict";
import {learningAreas,learningArea,learningViewOwner,safeLearningHref,withLearningReturn,learningReturnHref,learningHistoryHrefs,readLearningNavigation,nativeLearningDestination} from "../features/learning/navigation.ts";

test("three entries classify old routes without replacing their content owners",()=>{
  assert.deepEqual(learningAreas.map(row=>row.label),["Уроки","Слова","Карточки"]);
  assert.equal(learningArea("/learning/quick-words?set=hello"),"words");
  assert.equal(learningArea("/learning/gramatica-ativa/review/u01"),"cards");
  assert.equal(learningArea("/cards/house"),"words");
  assert.equal(learningViewOwner("/cards/house"),learningViewOwner("/learning/home?phase=words"));
  assert.equal(learningViewOwner("/learning/family?phase=explanation"),learningViewOwner("/learning/family?phase=practice"));
  assert.equal(learningViewOwner("/learning/practice?lesson=ser"),learningViewOwner("/learning/practice?verb=estar"));
});
test("return URLs remain internal and keep exact query/phase and encoded sets",()=>{
  const source="/learning/introduction?phase=practice&activity=family";
  const href=withLearningReturn("/learning/quick-words?set=book%3Au1%3A0",source);
  assert.equal(learningReturnHref(href),source);assert.deepEqual(learningHistoryHrefs(href),[source,href]);
  for(const bad of ["https://evil.invalid","//evil.invalid","javascript:alert(1)","/api/study-items","/learning/../api","/learning/%2e%2e/cards","/learning/\\evil","/learning/hello#bad","/learning/%zz"]){
    assert.equal(safeLearningHref(bad),undefined,bad);
  }
  assert.equal(learningReturnHref("/learning/quick-words?returnTo=https%3A%2F%2Fevil.invalid"),undefined);
  const fromCards=withLearningReturn("/learning/family?phase=words","/cards");
  assert.equal(learningReturnHref(nativeLearningDestination("/learning/family?phase=practice",fromCards)),"/cards");
  assert.equal(nativeLearningDestination("/cards",fromCards),"/cards");
});
test("history restores only the active profile and validated navigation, never learner state",()=>{
  const frames=[{key:"nav:one",href:"/learning/plan",block:"B01"},{key:"nav:two",href:"/cards"}];
  const state={tempoNavigation:{version:1,profileId:"one",frames}};
  assert.deepEqual(readLearningNavigation(state,"one","/cards"),frames);
  assert.equal(readLearningNavigation(state,"two","/cards"),undefined);
  assert.equal(readLearningNavigation(state,"one","/learning/topics"),undefined);
  assert.equal(readLearningNavigation({tempoNavigation:{...state.tempoNavigation,frames:[...frames,{key:"nav:two",href:"/cards"}]}},"one","/cards"),undefined);
  assert.equal(readLearningNavigation({tempoNavigation:{...state.tempoNavigation,frames:[{key:"nav:bad",href:"//evil.invalid"}]}},"one","/cards"),undefined);
});
