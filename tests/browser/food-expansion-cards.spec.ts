import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("olive oil save preserves an old raw schedule and stays unique after JSON reload",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Food QA");
  const backup=legacyBackup(),wordId="general-vocabulary:noun:azeite",target="study:food-expansion:azeite";backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"o azeite — os azeites",back:"оливковое масло"},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"library:collection:expansion-food-seasoning:0",1);
  await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("o azeite");const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  const second=await openQuickWordCard(page,"deck:basic:29",1);await second.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(second.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual([target]);expect(after.learning.sources.filter(row=>row.studyItemId===target)).toHaveLength(2);expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.reviews.find(row=>row.studyItemId===target)?.progress).toBeNull();expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);await page.goto("#/learning/quick-words?set=library%3Acollection%3Aexpansion-food-seasoning%3A0");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("o azeite — os azeites",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: o azeite — os azeites",exact:true}).click();await expect(page.getByText("Ponho azeite na salada.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("olive-oil.png")});
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});


async function saveCheirar(page:import("@playwright/test").Page,label:string){
  const title=page.getByRole("group",{name:"cheirar · выбери значение",exact:true}).getByText(label,{exact:true}),block=title.locator("..");
  const button=block.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(button).toBeEnabled();await button.focus();await page.keyboard.press("Enter");await expect(block.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
}

test("cheirar choices preserve the broad raw schedule and do not copy it into the other meaning",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Food meanings QA");
  const backup=legacyBackup(),raw="general-vocabulary:verb:cheirar",sniff="study:food-expansion:cheirar-sniff",smell="study:food-expansion:cheirar-smell";
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  backup.browser.learning.wordDeck=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"cheirar",back:"пахнуть, нюхать"},"old","old-save",1),`word:${raw}`,2,2,{cardId:`word:${raw}`,due:browserNow+86400000,interval:30,ease:2.5,repetitions:5,lapses:2,lastGrade:2});
  await importBackup(page,backup);const before=await exportBackup(page);await openQuickWordCard(page,"deck:basic:23",5);
  await saveCheirar(page,"Нюхать");await saveCheirar(page,"Пахнуть");await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("cheirar-choices.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual([sniff,smell].sort());expect(after.browser.cards).toEqual(before.browser.cards);
  expect(after.browser.learning.wordDeck![0].progress).toEqual(before.browser.learning.wordDeck![0].progress);expect(after.browser.learning.wordDeck![0].addedAt).toBe(1);expect(after.browser.learning.wordDeck).toHaveLength(2);expect(after.browser.learning.wordDeck![1].progress).toBeNull();expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);
  await importBackup(page,after);const restored=await exportBackup(page);expect(restored.browser.learning.wordDeck).toEqual(after.browser.learning.wordDeck);expect(restored.learning.reviews).toEqual(after.learning.reviews);
  await page.goto("#/learning/quick-words?set=deck%3Abasic%3A23");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toHaveCount(2);
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 3/}).click();await page.getByRole("button",{name:"Все · 3",exact:true}).click();await expectNoOverflow(page);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});

test("food nouns and tasting verbs expose the prepared sense while the original thousand-verb history stays intact",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Food forms QA");
  const backup=legacyBackup();backup.browser.cards.push({...backup.browser.cards[0],cardId:"v0392"},{...backup.browser.cards[0],cardId:"v0460"});backup.browser.learning.wordDeck=[];backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};await importBackup(page,backup);const before=await exportBackup(page);
  let dialog=await openQuickWordCard(page,"library:collection:expansion-food-table:0",1);await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  dialog=await openQuickWordCard(page,"library:collection:vocabulary-lesson:cooking:0",5);await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("a colher — as colheres",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: a colher — as colheres",exact:true}).click();await expect(page.getByText("Como a sopa com uma colher.",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: provar",exact:true}).click();await expect(page.getByText("Пробовать на вкус",{exact:true})).toBeVisible();await expect(page.getByText("Provo a sopa para ver se precisa de sal.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("food-senses.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual(["study:food-expansion:colher","study:food-expansion:provar-taste"]);expect(after.browser.cards).toEqual(before.browser.cards);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);expect(after.learning.progress).toEqual(before.learning.progress);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
