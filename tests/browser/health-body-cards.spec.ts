import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("heart save preserves an old raw schedule and stays unique after JSON reload",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Body QA");
  const backup=legacyBackup(),wordId="general-vocabulary:noun:coracao",target="study:health-body:coracao";backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"o coração — os corações",back:"сердце"},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"library:collection:expansion-body-inside:0",0);
  await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("o coração");const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  const second=await openQuickWordCard(page,"deck:basic:32",0);await second.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(second.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual([target]);expect(after.learning.sources.filter(row=>row.studyItemId===target)).toHaveLength(2);expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.reviews.find(row=>row.studyItemId===target)?.progress).toBeNull();expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);await page.goto("#/learning/quick-words?set=library%3Acollection%3Aexpansion-body-inside%3A0");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("o coração — os corações",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: o coração — os corações",exact:true}).click();await expect(page.getByText("O coração bate.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("heart.png")});
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});

async function saveMeaning(page:import("@playwright/test").Page,word:string,label:string){const title=page.getByRole("group",{name:`${word} · выбери значение`,exact:true}).getByText(label,{exact:true}),block=title.locator("..");const button=block.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(button).toBeEnabled();await button.focus();await page.keyboard.press("Enter");await expect(block.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();}

test("injury/feelings and conduct/treatment choices retain two old schedules through JSON",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Health choices QA");const backup=legacyBackup();backup.browser.cards=[];backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=backup.browser.learning.wordDeck??[];
  for(const [i,word] of ["magoar-se","tratar"].entries()){const raw=`general-vocabulary:verb:${word}`;rows=enrollPersonalWord(rows,{wordId:raw,owner:"word",targetId:raw,front:word,back:"old broad meaning"},"old",`old:${word}`,i+1);rows=ratePersonalWord(rows,`word:${raw}`,2,3,{cardId:`word:${raw}`,due:browserNow+86400000,interval:30,ease:2.5,repetitions:5+i,lapses:2,lastGrade:2});}
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  await openQuickWordCard(page,"deck:basic:25",0);await saveMeaning(page,"magoar-se","Ушибиться / пораниться");await saveMeaning(page,"magoar-se","Обидеться / почувствовать себя задетым");await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("injury-choices.png")});
  await openQuickWordCard(page,"deck:basic:7",0);await saveMeaning(page,"tratar","Обращаться с кем-либо");await saveMeaning(page,"tratar","Лечить / оказывать лечение");await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("treatment-choices.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual(["study:health-body:magoar-se-injury","study:health-body:magoar-se-feelings","study:health-body:tratar-conduct","study:health-body:tratar-treatment"].sort());
  for(const old of before.browser.learning.wordDeck!){const kept=after.browser.learning.wordDeck!.find(row=>row.id===old.id)!;expect(kept.progress).toEqual(old.progress);expect(kept.addedAt).toBe(old.addedAt);}
  expect(after.browser.learning.wordDeck).toHaveLength(4);expect(after.browser.learning.wordDeck!.filter(row=>row.owner==="study").every(row=>row.progress===null)).toBe(true);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);const restored=await exportBackup(page);expect(restored.browser.learning.wordDeck).toEqual(after.browser.learning.wordDeck);expect(restored.learning.reviews).toEqual(after.learning.reviews);
  await page.goto("#/learning/quick-words?set=deck%3Abasic%3A7");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toHaveCount(2);
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 4/}).click();await page.getByRole("button",{name:"Все · 4",exact:true}).click();await expectNoOverflow(page);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});

test("plural lung source saves a full noun and cansar-se stays separate from the rated adjective cansado",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Body forms QA");const backup=legacyBackup(),adjective="study:ga1:adjective:cansado:entry",reviewItemId=`saved:${adjective}`;backup.browser.learning.wordDeck=[];
  backup.learning={...backup.learning,items:[{studyItemId:adjective,savedAt:123}],sources:[],reviews:[{studyItemId:adjective,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+2*86400000,interval:25,ease:2.5,repetitions:9,lapses:1,lastGrade:2}}],reviewReceipts:[]};await importBackup(page,backup);const before=await exportBackup(page);
  let dialog=await openQuickWordCard(page,"library:collection:expansion-body-inside:0",1);await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("os pulmões");await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  dialog=await openQuickWordCard(page,"deck:basic:12",2);await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("o pulmão — os pulmões",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: o pulmão — os pulmões",exact:true}).click();await expect(page.getByText("Os pulmões ajudam-nos a respirar.",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: cansar-se",exact:true}).click();await expect(page.getByText("Canso-me depois da caminhada.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("body-forms.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual([adjective,"study:health-body:pulmao","study:health-body:cansar-se"].sort());expect(after.learning.reviews.find(row=>row.studyItemId===adjective)).toEqual(before.learning.reviews[0]);expect(after.learning.reviews.filter(row=>row.studyItemId!==adjective).every(row=>row.progress===null)).toBe(true);expect(after.browser.cards).toEqual(before.browser.cards);expect(after.learning.progress).toEqual(before.learning.progress);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
