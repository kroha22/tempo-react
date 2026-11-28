import {expect,test,type Page} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard as openCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test.beforeEach(async({page})=>{await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Meanings QA");});
test.afterEach(async({page})=>{expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);});
function emptyBackup(){const backup=legacyBackup();backup.browser.cards=[];backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};return backup;}
async function saveChoice(page:Page,label:string,keyboard=false){
  const title=page.getByRole("group",{name:/выбери значение/}).getByText(label,{exact:true});
  const block=title.locator(".."),button=block.getByRole("button",{name:"Добавить в повторение",exact:true});
  await expect(button).toBeEnabled();await expect(button).toHaveAccessibleDescription(/.+/);
  if(keyboard){await button.focus();await expect(button).toBeFocused();await page.keyboard.press("Enter");}else await button.click();
  await expect(block.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
}

test("explicit ficar choice keeps the broad old schedule and an independent canonical history through JSON",async({page})=>{
  const backup=emptyBackup(),raw="general-vocabulary:verb:ficar",stay="study:ga1:verb:ficar:entry",location="study:verb:ficar:location",reviewItemId=`saved:${stay}`;
  backup.browser.learning.wordDeck=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"ficar",back:"оставаться, находиться"},"deck:basic:0","old",1),`word:${raw}`,2,2,{cardId:`word:${raw}`,due:browserNow+86400000,interval:30,ease:2.5,repetitions:5,lapses:2,lastGrade:2});
  backup.learning.items=[{studyItemId:stay,savedAt:123}];backup.learning.sources=[{studyItemId:stay,sourceType:"topic",sourceId:"topic:word-practice",sourceContextId:"word-set:deck:basic:0"}];
  backup.learning.reviews=[{studyItemId:stay,reviewItemId,version:3,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow-500,interval:10,ease:2.5,repetitions:3,lapses:1,lastGrade:2}}];
  await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openCard(page,"deck:basic:0",6);await expect(dialog.getByRole("group",{name:"ficar · выбери значение",exact:true})).toBeVisible();
  // Its canonical source already exists, but an explicit action must still bind the old broad owner.
  await saveChoice(page,"Оставаться",true);await saveChoice(page,"Находиться, быть расположенным");await expectNoOverflow(page);
  await page.screenshot({path:test.info().outputPath("ficar-meaning-choice.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.browser.learning.wordDeck).toHaveLength(2);expect(after.browser.learning.wordDeck![0]).toMatchObject({id:`word:${raw}`,progress:before.browser.learning.wordDeck![0].progress,errors:0,addedAt:1});
  expect(after.learning.reviews.find(row=>row.studyItemId===stay)).toEqual(before.learning.reviews[0]);expect(after.learning.reviews.find(row=>row.studyItemId===location)?.progress).toBeNull();expect(after.learning.reviewReceipts).toEqual(before.learning.reviewReceipts);
  expect(after.learning.sources).toHaveLength(2);expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(after.browser.learning.wordDeck);
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 2/}).click();await page.getByRole("button",{name:"Все · 2",exact:true}).click();await expect(page.getByText("оставаться",{exact:true})).toBeVisible();await expect(page.getByText("оставаться, находиться",{exact:true})).toHaveCount(0);await expectNoOverflow(page);
});

test("touch and instrument meanings save independently without using the phone-ringing card",async({page})=>{
  await importBackup(page,emptyBackup());const dialog=await openCard(page,"deck:basic:4",3);
  await saveChoice(page,"Трогать, касаться");await saveChoice(page,"Играть на инструменте");await expectNoOverflow(page);
  await dialog.getByRole("button",{name:"Перевернуть карточку",exact:true}).click();await expect(dialog.getByRole("button",{name:"Знаю",exact:true})).toHaveCount(0);
  await page.goto("#/learning/plan");const saved=await exportBackup(page);
  expect(saved.learning.items.map(row=>row.studyItemId).sort()).toEqual(["study:word-meaning:tocar-instrument","study:word-meaning:tocar-touch"]);
  expect(saved.browser.learning.wordDeck).toHaveLength(2);expect(saved.browser.learning.wordDeck?.every(row=>row.owner==="study"&&row.progress===null)).toBe(true);
  await page.goto("#/learning/gramatica-ativa/review");await page.getByRole("button",{name:"Показать ответ",exact:true}).click();await page.getByRole("button",{name:/^Помню ·/}).click();await expect(page.getByText(/Оценено за эту сессию: 1/)).toBeVisible();
  const rated=await exportBackup(page);expect(rated.learning.reviews.filter(row=>row.progress?.repetitions===1)).toHaveLength(1);expect(rated.learning.reviews.filter(row=>row.progress===null)).toHaveLength(1);expect(rated.learning.reviewReceipts).toHaveLength(1);
});

test("muito and pouco require a choice, batch membership does not pick meanings, and profiles stay isolated",async({page})=>{
  await importBackup(page,emptyBackup());const dialog=await openCard(page,"deck:basic:43",0);
  await dialog.getByRole("button",{name:"Добавить однозначные слова набора",exact:true}).click();
  await saveChoice(page,"Очень");await saveChoice(page,"Много");
  await dialog.getByRole("button",{name:"Перевернуть карточку",exact:true}).click();await dialog.getByRole("button",{name:"Следующая карточка",exact:true}).click();
  await saveChoice(page,"Мало — о действии");await saveChoice(page,"Мало — количество предметов или времени");await expectNoOverflow(page);
  await page.goto("#/learning/plan");const saved=await exportBackup(page);
  expect(saved.learning.items).toHaveLength(4);expect(saved.learning.reviews.every(row=>row.progress===null)).toBe(true);
  expect(saved.browser.learning.wordDeck?.some(row=>row.owner==="word"&&["general-vocabulary:adverb-or-other:muito","general-vocabulary:adverb-or-other:pouco"].includes(row.targetId))).toBe(false);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();await createAdult(page,"Other meanings QA");const other=await exportBackup(page);expect(other.learning.items).toEqual([]);expect(other.browser.learning.wordDeck??[]).toEqual([]);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();await page.getByRole("button",{name:"Продолжить — Meanings QA",exact:true}).click();expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(saved.browser.learning.wordDeck);
});

test("the noun jantar gets article and plural without changing the old verb schedule",async({page})=>{
  const backup=emptyBackup(),verb="study:ga1:verb:jantar:entry",reviewItemId=`saved:${verb}`;
  backup.learning.items=[{studyItemId:verb,savedAt:123}];backup.learning.reviews=[{studyItemId:verb,reviewItemId,version:7,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+86400000,interval:15,ease:2.5,repetitions:5,lapses:1,lastGrade:2}}];
  await importBackup(page,backup);const before=await exportBackup(page);const dialog=await openCard(page,"deck:basic:28",5);
  await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("o jantar — os jantares",{exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Показать перевод: o jantar — os jantares",exact:true}).click();await expect(page.getByText("O jantar está na mesa.",{exact:true})).toBeVisible();await expectNoOverflow(page);
  const after=await exportBackup(page);expect(after.learning.reviews.find(row=>row.studyItemId===verb)).toEqual(before.learning.reviews[0]);expect(after.learning.reviews.find(row=>row.studyItemId==="study:word-meaning:jantar-meal")?.progress).toBeNull();expect(after.learning.items).toHaveLength(2);
});

test("ter reuses the dictionary card already present in the same set without a second saved card",async({page})=>{
  const backup=emptyBackup(),raw="general-vocabulary:verb:ter",id="study:ga1:verb:ter:entry",reviewItemId=`saved:${id}`;
  backup.browser.learning.wordDeck=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:"ter",back:"иметь"},"deck:basic:0","old",1),`word:${raw}`,2,2,{cardId:`word:${raw}`,due:browserNow+86400000,interval:30,ease:2.5,repetitions:5,lapses:2,lastGrade:2});
  backup.learning.items=[{studyItemId:id,savedAt:123}];backup.learning.reviews=[{studyItemId:id,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+86400000,interval:20,ease:2.5,repetitions:4,lapses:1,lastGrade:2}}];
  await importBackup(page,backup);const before=await exportBackup(page);const dialog=await openCard(page,"deck:basic:0",0);
  await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/plan");const after=await exportBackup(page);expect(after.learning.items).toEqual(before.learning.items);expect(after.learning.reviews).toEqual(before.learning.reviews);expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 1/}).click();await expect(page.getByRole("button",{name:"Все · 1",exact:true})).toBeVisible();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();await expectNoOverflow(page);
});
