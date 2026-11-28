import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test.beforeEach(async({page})=>{await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Coverage QA");});

test("two word sets add provenance to one rated card without replacing its history",async({page})=>{
  const backup=legacyBackup(),id="study:chunk:ola",reviewItemId=`saved:${id}`;
  backup.learning.reviews.push({studyItemId:id,reviewItemId,version:2,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+86400000,interval:1,ease:2.5,repetitions:2,lapses:0,lastGrade:2}});
  await importBackup(page,backup);const before=await exportBackup(page);
  for(const set of ["hello","library:collection:pairs-introductions:0"]){
    await page.goto(`#/learning/quick-words?set=${encodeURIComponent(set)}`);
    const dialog=page.getByRole("dialog",{name:"Учить слова",exact:true});
    await dialog.getByRole("button",{name:"Карточки слов",exact:true}).click();
    await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();
    await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
    await expectNoOverflow(page);
  }
  await page.getByRole("dialog",{name:"Учить слова",exact:true}).screenshot({path:`/private/tmp/tempo-m02-cards-${test.info().project.name}.png`});
  await page.goto("#/learning/gramatica-ativa/saved");
  const after=await exportBackup(page);
  expect(after.learning.items).toEqual(before.learning.items);expect(after.learning.reviews).toEqual(before.learning.reviews);
  expect(after.learning.reviewReceipts).toEqual(before.learning.reviewReceipts);expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.events).toEqual(before.learning.events);
  expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(after.learning.sources).toHaveLength(before.learning.sources.length+2);
  const ola=page.locator(".saved-library article").filter({has:page.getByText("Olá!",{exact:true})});
  await ola.locator('a[href="#/learning/quick-words?set=hello"]').click();
  const dialog=page.getByRole("dialog",{name:"Учить слова",exact:true});
  await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.reload();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/plan");expect((await exportBackup(page)).learning).toEqual(after.learning);
  await importBackup(page,after);expect((await exportBackup(page)).learning).toEqual(after.learning);
});

test("family and food hints reuse the same escrever card and keep its confirmed SRS",async({page})=>{
  await page.goto("#/learning/family?topic=relatives&phase=explanation");
  await page.getByRole("button",{name:"Перевод: escrever",exact:true}).first().click();
  let popup=page.getByRole("dialog",{name:"Перевод слова",exact:true});
  await popup.getByRole("button",{name:"В карточки",exact:true}).click();
  await expect(popup.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/review");
  await page.getByRole("button",{name:"Показать ответ",exact:true}).click();
  await page.getByRole("button",{name:/^Помню ·/}).click();
  await expect(page.getByText(/Оценено за эту сессию: 1/)).toBeVisible();
  const rated=await exportBackup(page);
  await page.goto("#/learning/food?topic=fruit&phase=explanation");
  await page.getByRole("button",{name:"Перевод: escrever",exact:true}).first().click();
  popup=page.getByRole("dialog",{name:"Перевод слова",exact:true});
  await popup.getByRole("button",{name:"В карточки",exact:true}).click();
  await expect(popup.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
  await expectNoOverflow(page);
  await page.getByRole("button",{name:"Закрыть подсказку",exact:true}).click();
  const after=await exportBackup(page);
  expect(after.learning.items).toEqual(rated.learning.items);expect(after.learning.items).toHaveLength(1);
  expect(after.learning.reviews).toEqual(rated.learning.reviews);expect(after.learning.reviewReceipts).toEqual(rated.learning.reviewReceipts);
  expect(after.learning.sources.map(row=>row.sourceId)).toEqual(["lesson:family:relatives","lesson:food:fruit"]);
});

function aliasBackup(due:number){
  const backup=legacyBackup();backup.browser.cards=[];
  backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};
  backup.browser.learning.wordDeck=ratePersonalWord(enrollPersonalWord([],{wordId:"house-mesa",owner:"word",targetId:"house-mesa",front:"a mesa",back:"Стол"},"old-source","old-event",1),"word:house-mesa",2,2,{cardId:"word:house-mesa",due,interval:30,ease:2.5,repetitions:5,lapses:2,lastGrade:2});
  return backup;
}

test("reviewed aliases save from two sets with one visible card and unchanged fallback progress through JSON",async({page})=>{
  await importBackup(page,aliasBackup(browserNow+86400000));const before=await exportBackup(page);
  for(const set of ["library:collection:house-room-set-cozinha:0","library:collection:scene-set-breakfast:0"]){
    await page.goto(`#/learning/quick-words?set=${encodeURIComponent(set)}`);
    const dialog=page.getByRole("dialog",{name:"Учить слова",exact:true});
    await dialog.getByRole("button",{name:"Карточки слов",exact:true}).click();
    for(let i=0;i<3;i++){await dialog.getByRole("button",{name:"Перевернуть карточку",exact:true}).click();await dialog.getByRole("button",{name:"Следующая карточка",exact:true}).click();}
    await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("a mesa");
    await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();
    await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);
  }
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(after.learning.items.map(row=>row.studyItemId)).toEqual(["study:noun:mesa"]);expect(after.learning.sources).toHaveLength(2);expect(after.learning.reviews[0].progress).toBeNull();
  expect(after.learning.progress).toEqual(before.learning.progress);
  await page.goto("#/learning/quick-words");
  await page.getByRole("button",{name:/^Моя колода · 1/}).click();
  await expect(page.getByRole("button",{name:"Все · 1",exact:true})).toBeVisible();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();
  for(const tab of await page.getByRole("group",{name:"Карточки для повторения",exact:true}).getByRole("button").all())expect(await tab.evaluate(element=>element.scrollWidth<=element.clientWidth)).toBe(true);
  await page.screenshot({path:test.info().outputPath("alias-one-card.png")});await expectNoOverflow(page);
  await page.goto("#/learning/plan");await importBackup(page,after);expect((await exportBackup(page)).learning).toEqual(after.learning);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  await page.goto("#/learning/gramatica-ativa/review");await expect(page.getByRole("heading",{name:"На сейчас всё",exact:true})).toBeVisible();
});

test("common review grades the existing fallback owner and preserves an independently rated canonical history",async({page})=>{
  const backup=aliasBackup(browserNow-1000),id="study:noun:mesa",reviewItemId=`saved:${id}`;
  backup.learning.items=[{studyItemId:id,savedAt:123}];
  backup.learning.reviews=[{studyItemId:id,reviewItemId,version:7,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow-500,interval:10,ease:2.5,repetitions:3,lapses:1,lastGrade:2}}];
  await importBackup(page,backup);const before=await exportBackup(page);
  await page.goto("#/learning/gramatica-ativa/review");
  await expect(page.getByRole("button",{name:"Показать ответ",exact:true})).toContainText("a mesa");
  await page.getByRole("button",{name:"Показать ответ",exact:true}).click();await page.getByRole("button",{name:/^Помню ·/}).click();
  await expect(page.getByText(/Оценено за эту сессию: 1/)).toBeVisible();await expect(page.getByRole("heading",{name:"На сейчас всё",exact:true})).toBeVisible();await expectNoOverflow(page);
  const after=await exportBackup(page);expect(after.learning).toEqual(before.learning);
  expect(after.browser.learning.wordDeck).toHaveLength(1);expect(after.browser.learning.wordDeck?.[0]).toMatchObject({id:"word:house-mesa",progress:{cardId:"word:house-mesa",repetitions:6,lapses:2}});
  expect(after.browser.learning.wordDeck![0].progress!.interval).toBeGreaterThan(30);
  await page.reload();await expect(page.getByRole("heading",{name:"На сейчас всё",exact:true})).toBeVisible();
  await page.goto("#/learning/plan");await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(after.browser.learning.wordDeck);
  expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);expect(await page.pageErrors()).toEqual([]);
});
