import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

const entries=[{key:"your-turn",index:0},{key:"share",index:1},{key:"calm",index:2},{key:"dislike",index:7},{key:"stop",index:8},{key:"dialogue",index:9}];
test("six cooperation sources preserve old raw progress and remain unique through JSON",async({page})=>{
 await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Cooperation QA");const backup=legacyBackup();backup.browser.cards=[];backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
 const raw="vocabulary:cooperation:share";backup.browser.learning.wordDeck=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"Podemos partilhar.",back:"Мы можем поделиться."},"old","old-save",1),`word:${raw}`,2,2,{cardId:`word:${raw}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
 await importBackup(page,backup);const before=await exportBackup(page);
 const dialog=await openQuickWordCard(page,"library:collection:cooperation-rules:0",0);
 for(let index=0;index<=9;index++){
  if(entries.some(entry=>entry.index===index)){const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);}
  if(index<9){await dialog.getByRole("button",{name:"Перевернуть карточку",exact:true}).click();const next=dialog.getByRole("button",{name:"Следующая карточка",exact:true});if(await next.count())await next.click();else{await dialog.getByRole("button",{name:"Завершить карточки",exact:true}).click();await dialog.getByRole("button",{name:"Следующие слова →",exact:true}).click();await dialog.getByRole("button",{name:"Карточки слов",exact:true}).click();}}
 }
 await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("o diálogo — os diálogos",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: o diálogo — os diálogos",exact:true}).click();await expect(page.getByText("O diálogo ajuda a resolver o problema.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("cooperation-cards.png")});
 await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual(entries.map(row=>`study:cooperation:${row.key}`).sort());expect(after.browser.learning.wordDeck!.find(row=>row.id===before.browser.learning.wordDeck![0].id)).toEqual(before.browser.learning.wordDeck![0]);expect(after.learning.reviews.every(row=>row.progress===null)).toBe(true);expect(after.learning.progress).toEqual(before.learning.progress);
 await importBackup(page,after);const restored=await exportBackup(page);expect(restored.browser.learning.wordDeck).toEqual(after.browser.learning.wordDeck);expect(restored.learning.reviews).toEqual(after.learning.reviews);
 await page.goto("#/learning/quick-words?set=library%3Acollection%3Acooperation-rules%3A0");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 6/}).click();await page.getByRole("button",{name:"Все · 6",exact:true}).click();await expectNoOverflow(page);
 expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
