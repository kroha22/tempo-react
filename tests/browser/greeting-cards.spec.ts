import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("a greeting saves once, retains old progress and survives JSON import",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Greeting QA");
  const backup=legacyBackup(),wordId="greetings:hello:phrase:bom-dia";
  backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"Bom dia!",back:"Доброе утро!"},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"hello",1);
  const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(save).toBeEnabled();await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  await page.screenshot({path:test.info().outputPath("greeting-saved.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual(["study:greeting:bom-dia"]);
  expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);
  await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  // Reopening the same set resumes its card, rather than returning to the activity chooser.
  await page.goto("#/learning/quick-words?set=hello");await expect(page.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("Bom dia!");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Все · 1",exact:true}).click();await expect(page.getByText("Bom dia!",{exact:true})).toBeVisible();await expectNoOverflow(page);
  await page.goto("#/learning/plan");expect((await exportBackup(page)).learning.items).toHaveLength(1);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
