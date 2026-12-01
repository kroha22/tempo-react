import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("direction save preserves an old raw schedule and stays unique after JSON reload",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Direction QA");
  const backup=legacyBackup(),wordId="vocabulary:space:baixo",target="study:spatial:para-baixo";backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"para baixo",back:"вниз"},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"library:collection:space-directions:0",3);
  await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("para baixo");const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual([target]);expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.reviews.find(row=>row.studyItemId===target)?.progress).toBeNull();expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);await page.goto("#/learning/quick-words?set=library%3Acollection%3Aspace-directions%3A0");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("para baixo",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: para baixo",exact:true}).click();await expect(page.getByText("A seta aponta para baixo.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("direction.png")});
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});

test("position and forward motion stay separate from the rated à frente de card through JSON",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Position QA");
  const backup=legacyBackup(),expression="study:ga1:chunk:a-frente-de:entry",reviewItemId=`saved:${expression}`;backup.browser.cards=[];backup.browser.learning.wordDeck=[];
  backup.learning={...backup.learning,items:[{studyItemId:expression,savedAt:123}],sources:[],reviews:[{studyItemId:expression,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+2*86400000,interval:25,ease:2.5,repetitions:9,lapses:1,lastGrade:2}}],reviewReceipts:[]};await importBackup(page,backup);const before=await exportBackup(page);
  let dialog=await openQuickWordCard(page,"library:collection:space-positions:0",4);await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("em frente de");await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("à frente de",{exact:true})).toBeVisible();await expect(page.getByText("em frente de",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: em frente de",exact:true}).click();await expect(page.getByText("A cadeira está em frente da mesa.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("position.png")});
  dialog=await openQuickWordCard(page,"library:collection:space-directions:0",4);await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("para a frente");await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("para a frente",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: para a frente",exact:true}).click();await expect(page.getByText("Dou dois passos para a frente.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("motion.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual([expression,"study:spatial:em-frente-de","study:spatial:para-a-frente"].sort());expect(after.learning.reviews.find(row=>row.studyItemId===expression)).toEqual(before.learning.reviews.find(row=>row.studyItemId===expression));expect(after.learning.reviews.filter(row=>row.studyItemId!==expression).every(row=>row.progress===null)).toBe(true);expect(after.browser.learning.wordDeck).toEqual([]);expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);const restored=await exportBackup(page);expect(restored.learning.items).toEqual(after.learning.items);expect(restored.learning.reviews).toEqual(after.learning.reviews);
  await page.goto("#/learning/quick-words?set=library%3Acollection%3Aspace-positions%3A0");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
