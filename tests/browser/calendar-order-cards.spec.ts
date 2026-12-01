import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("weekday save preserves an old raw schedule and stays unique after JSON reload",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Calendar QA");
  const backup=legacyBackup(),wordId="vocabulary:calendar:segunda-feira",target="study:calendar-order:segunda-feira";backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"segunda-feira",back:"понедельник"},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"library:collection:calendar-week:0",0);
  await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("segunda-feira");const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId)).toEqual([target]);expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);expect(after.learning.reviews.find(row=>row.studyItemId===target)?.progress).toBeNull();expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);await page.goto("#/learning/quick-words?set=library%3Acollection%3Acalendar-week%3A0");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("a segunda-feira — as segundas-feiras",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: a segunda-feira — as segundas-feiras",exact:true}).click();await expect(page.getByText("À segunda-feira tenho uma aula de português.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("weekday.png")});
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});

test("ordinal card shows agreement while depois and depois de retain separate schedules",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Order QA");
  const backup=legacyBackup(),expression="study:ga1:chunk:depois-de:entry",reviewItemId=`saved:${expression}`;backup.browser.cards=[];backup.browser.learning.wordDeck=[];
  backup.learning={...backup.learning,items:[{studyItemId:expression,savedAt:123}],sources:[],reviews:[{studyItemId:expression,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+2*86400000,interval:25,ease:2.5,repetitions:9,lapses:1,lastGrade:2}}],reviewReceipts:[]};await importBackup(page,backup);const before=await exportBackup(page);
  let dialog=await openQuickWordCard(page,"school:words:time",16);await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("primeiro");await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("primeiro / primeira — primeiros / primeiras",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: primeiro / primeira — primeiros / primeiras",exact:true}).click();await expect(page.getByText("A primeira pessoa da fila tem o primeiro bilhete.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("ordinal.png")});
  // Resume the saved position at primeiro and continue to the timeline entry.
  await page.goto("#/learning/quick-words?set=school%3Awords%3Atime");dialog=page.getByRole("dialog",{name:"Учить слова",exact:true});
  for(let i=0;i<10;i++){
    await dialog.getByRole("button",{name:"Перевернуть карточку",exact:true}).click();
    const next=dialog.getByRole("button",{name:"Следующая карточка",exact:true});
    if(await next.count())await next.click();
    else{await dialog.getByRole("button",{name:"Завершить карточки",exact:true}).click();await dialog.getByRole("button",{name:"Следующие слова →",exact:true}).click();await dialog.getByRole("button",{name:"Карточки слов",exact:true}).click();}
  }
  await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("depois");await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("depois de",{exact:true})).toBeVisible();await expect(page.getByText("depois",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: depois",exact:true}).click();await expect(page.getByText("Primeiro estudo e depois vou ao parque.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("sequence.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId).sort()).toEqual([expression,"study:calendar-order:primeiro","study:calendar-order:depois"].sort());expect(after.learning.reviews.find(row=>row.studyItemId===expression)).toEqual(before.learning.reviews.find(row=>row.studyItemId===expression));expect(after.learning.reviews.filter(row=>row.studyItemId!==expression).every(row=>row.progress===null)).toBe(true);expect(after.browser.learning.wordDeck).toEqual([]);
  await importBackup(page,after);const restored=await exportBackup(page);expect(restored.learning.items).toEqual(after.learning.items);expect(restored.learning.reviews).toEqual(after.learning.reviews);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
