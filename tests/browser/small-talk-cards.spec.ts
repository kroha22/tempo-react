import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("social-deck phrases save once across two sources and keep their old schedule through JSON",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Small talk QA");
  const backup=legacyBackup(),wordId="tempo:phrase:social:recent-resident";backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"Vivo aqui há pouco tempo.",back:"Я недавно здесь живу."},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  for(const [index,set] of ["deck:tempo:deck:phrases:social:0","browse:deck:tempo:deck:phrases:social"].entries()){
    // The browse view resumes the same phrase slice instead of showing the activity picker again.
    if(index>0)await page.goto(`#/learning/quick-words?set=${encodeURIComponent(set)}`);
    const dialog=index===0?await openQuickWordCard(page,set,0):page.getByRole("dialog",{name:"Учить слова",exact:true});await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("Vivo aqui há pouco tempo.");
    const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(save).toBeEnabled();await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  }
  await page.screenshot({path:test.info().outputPath("small-talk-saved.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual(["study:small-talk:vivo-aqui-ha-pouco-tempo"]);expect(after.learning.sources).toHaveLength(2);
  expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);
  await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  await page.goto("#/learning/quick-words?set=browse%3Adeck%3Atempo%3Adeck%3Aphrases%3Asocial");await expect(page.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("Vivo aqui há pouco tempo.");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Все · 1",exact:true}).click();await expect(page.getByText("Vivo aqui há pouco tempo.",{exact:true})).toBeVisible();await expectNoOverflow(page);
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
