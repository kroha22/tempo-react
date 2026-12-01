import {expect,test} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow,openQuickWordCard} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
import {enrollPersonalWord,ratePersonalWord} from "../../features/practice/personal-word-deck";

test("pink colour and rose flower remain separate and retain their independent histories through JSON",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Colour QA");
  const backup=legacyBackup(),wordId="vocabulary:color:rosa",flower="study:noun-morphology:rosa-flower",reviewItemId=`saved:${flower}`;backup.browser.cards=[];
  backup.learning={...backup.learning,items:[{studyItemId:flower,savedAt:123}],sources:[],reviews:[{studyItemId:flower,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+2*86400000,interval:25,ease:2.5,repetitions:9,lapses:1,lastGrade:2}}],reviewReceipts:[]};
  let rows=enrollPersonalWord([],{wordId,owner:"word",targetId:wordId,front:"rosa",back:"Розовый"},"old","old-save",1);
  rows=ratePersonalWord(rows,`word:${wordId}`,2,2,{cardId:`word:${wordId}`,due:browserNow+86400000,interval:20,ease:2.5,repetitions:7,lapses:1,lastGrade:2});
  backup.browser.learning.wordDeck=rows;await importBackup(page,backup);const before=await exportBackup(page);
  const dialog=await openQuickWordCard(page,"colors-basic",7);
  await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("rosa");const save=dialog.getByRole("button",{name:"Добавить в повторение",exact:true});await expect(save).toBeEnabled();await save.focus();await page.keyboard.press("Enter");await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("colour-saved.png")});
  await page.goto("#/learning/plan");const after=await exportBackup(page);
  expect(after.learning.items.map(item=>item.studyItemId).sort()).toEqual(["study:color:rosa",flower]);expect(after.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(after.learning.reviews.find(row=>row.studyItemId===flower)).toEqual(before.learning.reviews.find(row=>row.studyItemId===flower));expect(after.learning.reviews.find(row=>row.studyItemId==="study:color:rosa")?.progress).toBeNull();expect(after.learning.progress).toEqual(before.learning.progress);
  await importBackup(page,after);expect((await exportBackup(page)).browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  await page.goto("#/learning/quick-words?set=colors-basic");await expect(page.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("a rosa — as rosas",{exact:true})).toBeVisible();await expect(page.getByText("rosa",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: rosa",exact:true}).click();await expect(page.getByText("O vestido é rosa e as camisas são rosa.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("colour-and-flower.png")});
  await page.goto("#/learning/quick-words");await page.getByRole("button",{name:/^Моя колода · 2/}).click();await expect(page.getByText("На сегодня всё",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Все · 2",exact:true}).click();await expect(page.getByText("rosa",{exact:true})).toBeVisible();await expect(page.getByText("a rosa — as rosas",{exact:true})).toBeVisible();await expectNoOverflow(page);
  await page.goto("#/learning/plan");const final=await exportBackup(page);expect(final.learning.items).toEqual(after.learning.items);expect(final.learning.reviews).toEqual(after.learning.reviews);expect(final.browser.learning.wordDeck).toEqual(before.browser.learning.wordDeck);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});

test("saved colour cards expose common-gender plurals and four agreement forms without grading",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Colour forms QA");
  const backup=legacyBackup();backup.browser.cards=[];backup.browser.learning.wordDeck=[];backup.learning={...backup.learning,items:[],sources:[],reviews:[],reviewReceipts:[]};await importBackup(page,backup);
  let dialog=await openQuickWordCard(page,"colors-basic",1);await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("azul — azuis",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: azul — azuis",exact:true}).click();await expect(page.getByText("O céu é azul e as portas são azuis.",{exact:true})).toBeVisible();await expectNoOverflow(page);
  await page.goto("#/learning/quick-words?set=colors-basic");dialog=page.getByRole("dialog",{name:"Учить слова",exact:true});await dialog.getByRole("button",{name:"Предыдущая карточка",exact:true}).click();await expect(dialog.getByRole("button",{name:"Перевернуть карточку",exact:true})).toContainText("vermelho");await dialog.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(dialog.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  await page.goto("#/learning/gramatica-ativa/saved");await expect(page.getByText("vermelho / vermelha — vermelhos / vermelhas",{exact:true})).toBeVisible();await page.getByRole("button",{name:"Показать перевод: vermelho / vermelha — vermelhos / vermelhas",exact:true}).click();await expect(page.getByText("A mala é vermelha e os livros são vermelhos.",{exact:true})).toBeVisible();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("colour-forms.png")});
  await page.goto("#/learning/plan");const saved=await exportBackup(page);expect(saved.learning.items.map(row=>row.studyItemId).sort()).toEqual(["study:color:azul","study:color:vermelho"]);expect(saved.learning.reviews.every(row=>row.progress===null)).toBe(true);expect(saved.browser.learning.wordDeck).toEqual([]);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(request=>new URL(request.url()).pathname.startsWith("/api/"))).toEqual([]);
});
