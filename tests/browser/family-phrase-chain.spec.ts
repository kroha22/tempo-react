import {test,expect,type Locator} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
const href="#/learning/quick-words?chain=family-ter",chainId="phrase-chain:family-ter:v1";
const answers=["Tenho um irmão.","Tenho uma irmã.","Ela tem uma irmã.","Ela tem irmãs.","Ela não tem irmãs.","Tenho um irmão.","Tenho uma filha.","O Miguel não tem filhos."];
async function answer(root:Locator,index:number){await root.getByRole("textbox",{name:"Твоя фраза",exact:true}).fill(answers[index]);await root.getByRole("button",{name:"Проверить фразу",exact:true}).click();await expect(root.getByRole("status",{name:"Проверка фразы",exact:true})).toContainText("Верно!");await root.getByRole("button",{name:index===7?"Завершить цепочку":"Следующая фраза",exact:true}).click();}

test("keyboard answer and accent insertion work; TER help returns to the same step",async({page})=>{
  await page.goto("./");await createAdult(page,"Chain keyboard QA");await page.goto(href);
  const root=page.getByRole("region",{name:"Семья: строим фразы",exact:true});await root.getByRole("button",{name:"Начать цепочку · 8 шагов",exact:true}).click();
  const input=root.getByRole("textbox",{name:"Твоя фраза",exact:true});await expect(input).toBeFocused();await input.fill("Tenho um irm");await input.press("Tab");
  await expect(root.getByRole("button",{name:"Вставить ã",exact:true})).toBeFocused();await page.keyboard.press("Space");await expect(input).toBeFocused();await page.keyboard.type("o.");await input.press("Enter");
  await expect(root.getByRole("status",{name:"Проверка фразы",exact:true})).toContainText("Верно!");await input.press("Enter");await expect(input).toHaveValue("");await expect(input).toBeFocused();await answer(root,1);
  const source=root.getByRole("link",{name:"Открыть объяснение TER · с помощью →",exact:true});await source.click();await page.getByRole("button",{name:"← Вернуться к источнику",exact:true}).click();
  await expect(source).toBeFocused();await expect(root.getByRole("textbox",{name:"Твоя фраза",exact:true})).toHaveValue("");expect((await exportBackup(page)).browser.learning.phraseChains?.[0].current.rows[2].help).toEqual(["source"]);expect(await page.pageErrors()).toEqual([]);
});

test("lesson and Words share a durable chain draft without rewriting old practice or card progress",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Chain resume QA");await importBackup(page,legacyBackup());const before=await exportBackup(page);
  await page.goto("#/learning/family?topic=close&phase=practice");await page.getByRole("button",{name:"Написать 6 слов",exact:true}).click();
  const lesson=page.getByRole("region",{name:"Моя семья и близкие: единый урок",exact:true});await lesson.getByRole("textbox",{name:"Твой ответ",exact:true}).fill("irm");await lesson.getByRole("link",{name:"Строим фразы · семья →",exact:true}).click();
  const root=page.getByRole("region",{name:"Семья: строим фразы",exact:true});await root.getByRole("button",{name:"Начать цепочку · 8 шагов",exact:true}).click();await answer(root,0);await answer(root,1);
  await root.getByRole("button",{name:"Подсказка",exact:true}).click();await root.getByRole("textbox",{name:"Твоя фраза",exact:true}).fill("Ela t");
  await root.getByRole("button",{name:"Вернуться к источнику",exact:true}).click();await expect(lesson.getByRole("textbox",{name:"Твой ответ",exact:true})).toHaveValue("irm");await lesson.getByRole("link",{name:"Строим фразы · семья →",exact:true}).click();
  await expect(root.getByRole("textbox",{name:"Твоя фраза",exact:true})).toHaveValue("Ela t");await page.reload();
  await expect(root.getByRole("textbox",{name:"Твоя фраза",exact:true})).toHaveValue("Ela t");await expect(root.getByRole("button",{name:"Подсказка",exact:true})).toHaveAttribute("aria-pressed","true");
  const after=await exportBackup(page);expect(after.learning).toEqual(before.learning);expect(after.browser.cards).toEqual(before.browser.cards);expect(after.browser.plan).toEqual(before.browser.plan);
  const {phraseChains,...oldFields}=after.browser.learning;expect(oldFields).toEqual(before.browser.learning);expect(phraseChains?.[0]).toMatchObject({chainId,current:{index:2}});expect(phraseChains?.[0].current.rows[2]).toMatchObject({answer:"Ela t",help:["clue","source"]});
  await importBackup(page,after);await page.goto("#/learning/quick-words?practice=expansion-family-close");await page.getByRole("link",{name:"Строим фразы · семья →",exact:true}).click();
  await expect(root.getByRole("textbox",{name:"Твоя фраза",exact:true})).toHaveValue("Ela t");await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("chain-resume.png")});
  expect((await exportBackup(page)).browser.learning.phraseChains).toEqual(phraseChains);expect(await page.pageErrors()).toEqual([]);
});

test("saving a reviewed family word adds the chain source without another card or resetting SRS",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Chain cards QA");
  const backup=legacyBackup(),brother="study:ga1:noun:irmao:entry",reviewItemId=`saved:${brother}`;
  backup.learning.items.push({studyItemId:brother,savedAt:123});backup.learning.sources.push({studyItemId:brother,sourceType:"lesson",sourceId:"lesson:family:close"});
  backup.learning.reviews.push({studyItemId:brother,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+10*86400000,interval:10,ease:2.4,repetitions:8,lapses:2,lastGrade:2}});
  await importBackup(page,backup);const before=await exportBackup(page);await page.goto(href);
  const root=page.getByRole("region",{name:"Семья: строим фразы",exact:true});await root.getByText("Слова для цепочки · 4",{exact:true}).click();
  const item=root.locator("li").filter({hasText:"o irmão — os irmãos"});await item.getByRole("button",{name:"Добавить в повторение",exact:true}).click();await expect(item.getByRole("button",{name:"В повторении ✓",exact:true})).toBeDisabled();
  const after=await exportBackup(page);expect(after.learning.items).toEqual(before.learning.items);expect(after.learning.reviews).toEqual(before.learning.reviews);expect(after.learning.reviewReceipts).toEqual(before.learning.reviewReceipts);expect(after.browser.cards).toEqual(before.browser.cards);
  for(const source of before.learning.sources)expect(after.learning.sources).toContainEqual(source);
  expect(after.learning.sources.filter(row=>row.studyItemId===brother&&row.sourceId==="lesson:family:phrase-chain")).toHaveLength(1);
  expect(after.browser.learning.phraseChains).toBeUndefined();await page.reload();expect((await exportBackup(page)).learning).toEqual(after.learning);
});

for(const child of [false,true])test(`complete chain distinguishes model, hints, corrections and transfer; child=${child}`,async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");
  if(child){await page.getByRole("textbox",{name:"Имя",exact:true}).fill("Chain child QA");await page.getByRole("radio",{name:"Ребёнок",exact:true}).check();await page.getByRole("button",{name:"Создать профиль и начать",exact:true}).click();}else await createAdult(page,"Chain complete QA");
  const backup=legacyBackup();backup.profile.child=child;backup.browser.learning.activities={"usage:family":{title:"Семья",group:"Слова в жизни",correct:5,total:6},"practice:words:expansion-family-close":{title:"Письмо",group:"Слова и игры",correct:6,total:6}};
  await importBackup(page,backup);const before=await exportBackup(page);await page.goto(href);const root=page.getByRole("region",{name:"Семья: строим фразы",exact:true});
  await root.getByRole("button",{name:"Начать цепочку · 8 шагов",exact:true}).click();
  for(let i=0;i<8;i++){
    if(i===2){await expect(root.getByText("Ela tem uma irmã.",{exact:true})).toHaveCount(0);await root.getByRole("button",{name:"Показать модель",exact:true}).click();}
    if(i===3){await root.getByRole("textbox",{name:"Твоя фраза",exact:true}).fill("Ela tem irmas.");await root.getByRole("button",{name:"Проверить фразу",exact:true}).click();await expect(root.getByRole("button",{name:"Следующая фраза",exact:true})).toHaveCount(0);}
    await answer(root,i);
  }
  const summary=root.getByLabel("Результат цепочки",{exact:true});await expect(summary.getByText("Вариации с первой попытки без подсказок: 2 / 4",{exact:true}).first()).toBeVisible();await expect(summary.getByText("Перенос с первой попытки без подсказок: 2 / 2",{exact:true}).first()).toBeVisible();
  await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath("chain-summary.png")});
  const after=await exportBackup(page);expect(after.learning).toEqual(before.learning);expect(after.browser.cards).toEqual(before.browser.cards);expect(after.browser.plan).toEqual(before.browser.plan);expect(after.browser.learning.activities).toEqual(before.browser.learning.activities);
  const completed=after.browser.learning.phraseChains![0];expect(completed.current.phase).toBe("summary");expect(completed.best?.id).toBe(completed.current.id);
  await root.getByRole("button",{name:"Повторить цепочку",exact:true}).click();await expect(root.getByRole("textbox",{name:"Твоя фраза",exact:true})).toHaveValue("");
  await importBackup(page,after);const restored=await exportBackup(page);expect(restored.browser.learning.phraseChains?.[0].best).toEqual(completed.best);expect(restored.learning).toEqual(after.learning);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();await createAdult(page,"Other chain QA");expect((await exportBackup(page)).browser.learning.phraseChains).toBeUndefined();
  expect(await page.pageErrors()).toEqual([]);
});
