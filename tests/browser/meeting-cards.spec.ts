import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("late-arrival forms keep two independent old schedules without duplicate saved cards",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Meeting QA");
  const backup=legacyBackup();backup.browser.cards=[];backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=backup.browser.learning.wordDeck??[];
  for(const [index,wordId] of ["quick:phrase:late","quick:phrase:late-f"].entries()){
    rows=enrollPersonalWord(rows,{wordId,owner:"word",targetId:wordId,front:index===0?"Vou chegar atrasado.":"Vou chegar atrasada.",back:"Я опоздаю."},`old:${index}`,`old-save:${index}`,index+1);
    rows=ratePersonalWord(rows,`word:${wordId}`,2,index+10,{cardId:`word:${wordId}`,due:browserNow+(index+1)*86400000,interval:20+index,ease:2.5,repetitions:7+index,lapses:1,lastGrade:2});
  }
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"adult-plans",1);
  for(const front of ["Vou chegar atrasado.","Vou chegar atrasada."]){
    await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText(front);
    const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(save).toBeEnabled();await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
    if(front==="Vou chegar atrasado."){await dialog.getByRole("button",{name:"Перевернуть карточку",exact:true}).click();await dialog.getByRole("button",{name:"Следующая карточка",exact:true}).click();}
  }
  await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("meeting-saved.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId).sort()).toEqual(["study:meeting:vou-chegar-atrasada","study:meeting:vou-chegar-atrasado"]);
  expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);
  await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  await page.goto("#/learning/quick-words?set=adult-plans");await expect(page.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("Vou chegar atrasada.");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 2/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Все · 2",exact:true}).click();await expect(page.getByText("Vou chegar atrasado.",{exact:true})).toBeVisible();await expect(page.getByText("Vou chegar atrasada.",{exact:true})).toBeVisible();await expectNoOverflow(page);
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
