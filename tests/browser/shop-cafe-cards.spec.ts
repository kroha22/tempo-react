import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("a cafe bill saves from two sets as one card and retains its old schedule through JSON",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Shop cafe QA");
  const backup=legacyBackup(),wordId="quick:phrase:bill";backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"A conta, por favor.",back:"Счёт, пожалуйста."},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  for(const [set,index] of [["adult-shopping",3],["browse:essentials",41]] as const){
    const dialog=await openQuickWordCard(page,set,index);await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("A conta, por favor.");
    const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(save).toBeEnabled();await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  }
  await page.screenshot({path:test.info().outputPath("shop-cafe-saved.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual(["study:shop-cafe:a-conta-por-favor"]);expect(after.learning.sources).toHaveLength(2);
  expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);
  await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  await page.goto("#/learning/quick-words?set=browse%3Aessentials");await expect(page.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("A conta, por favor.");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Все · 1",exact:true}).click();await expect(page.getByText("A conta, por favor.",{exact:true})).toBeVisible();await expectNoOverflow(page);
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
