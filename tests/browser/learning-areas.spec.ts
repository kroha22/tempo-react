import {expect,test,type Page} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";
const doctor="study:ga1:noun:medico:entry";
const wordEntry="Потренировать слова «Кто и откуда» →";
function preparedBackup(){
  const backup=legacyBackup(),reviewItemId=`saved:${doctor}`;
  backup.learning.items.push({studyItemId:doctor,savedAt:123});
  backup.learning.sources.push({studyItemId:doctor,sourceType:"topic",sourceId:"topic:word-practice",sourceContextId:"word-set:book:u1:0"});
  backup.learning.reviews.push({studyItemId:doctor,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+10*86400000,interval:10,ease:2.4,repetitions:8,lapses:2,lastGrade:2}});
  backup.browser.learning.activities={"prep:phonics:r-rr":{title:"R/RR",group:"Слова в жизни",correct:11,total:12},"prep:phonics:letters:vowels":{title:"Алфавит",group:"Слова в жизни",correct:1,total:1}};
  return backup;
}
async function area(page:Page,name:string){const dialog=page.locator('dialog[open][aria-label="Учить слова"]');const root=await dialog.count()?dialog:page.locator(".learning-navigation");await root.getByRole("navigation",{name:"Разделы Tempo",exact:true}).getByRole("link",{name,exact:true}).click();}
async function healthy(page:Page){await expectNoOverflow(page);expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(row=>new URL(row.url()).pathname.startsWith("/api/"))).toEqual([]);}
test.beforeEach(async({page})=>{await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"M03 QA");});

test("three entries, native history and source return keep the words filter and focus",async({page})=>{
  await importBackup(page,preparedBackup());const before=await exportBackup(page);
  const nav=page.getByRole("navigation",{name:"Разделы Tempo",exact:true});
  await expect(nav.getByRole("link")).toHaveText(["Уроки","Слова","Карточки"]);
  await area(page,"Слова");const words=page.getByRole("dialog",{name:"Учить слова",exact:true});
  await words.getByRole("button",{name:"Поиск подборок",exact:true}).click();
  await words.getByRole("searchbox",{name:"Найти подборку",exact:true}).fill("Знакомство");
  await area(page,"Карточки");await expect(page.getByRole("heading",{name:"Карточки",exact:true})).toBeVisible();
  await expect(words).toBeHidden();await page.goBack();
  await expect(words.getByRole("searchbox",{name:"Найти подборку",exact:true})).toHaveValue("Знакомство");
  await expect(words.getByRole("link",{name:"Карточки",exact:true})).toBeFocused();
  await page.goForward();await expect(page.getByRole("heading",{name:"Карточки",exact:true})).toBeVisible();
  await page.getByRole("button",{name:"← Вернуться к источнику",exact:true}).click();
  await expect(words.getByRole("searchbox",{name:"Найти подборку",exact:true})).toHaveValue("Знакомство");
  await healthy(page);await page.screenshot({path:test.info().outputPath("words-navigation.png")});
  await area(page,"Карточки");const after=await exportBackup(page);
  expect(after.learning).toEqual(before.learning);expect(after.browser).toEqual(before.browser);
});

test("B01 keeps both independent conversation and word-input drafts across Cards",async({page})=>{
  await importBackup(page,preparedBackup());const before=await exportBackup(page);
  await page.goto("#/learning/introduction?phase=practice");
  await page.getByRole("button",{name:"Применить в разговоре",exact:true}).click();
  const conversation=page.getByRole("region",{name:"Итоговый разговор знакомства",exact:true});
  await conversation.getByRole("button",{name:"Самостоятельно",exact:true}).click();
  await conversation.getByRole("textbox",{name:"Ваша реплика",exact:true}).fill("Bom d");
  await page.getByRole("link",{name:wordEntry,exact:true}).click();
  const words=page.getByRole("dialog",{name:"Учить слова",exact:true});
  await words.getByRole("button",{name:"Написать",exact:true}).click();
  await words.getByRole("textbox",{name:"Твой ответ",exact:true}).fill("méd");
  await expect(words.getByRole("button",{name:"Другие игры",exact:true})).toHaveAttribute("aria-expanded","false");
  await expect(words.getByRole("button",{name:"Проверить",exact:true})).toBeInViewport({ratio:1});
  await words.screenshot({path:test.info().outputPath("word-writing.png")});
  await area(page,"Карточки");await expect(words).toBeHidden();
  await page.getByRole("button",{name:"← Вернуться к источнику",exact:true}).click();
  await expect(words.getByRole("textbox",{name:"Твой ответ",exact:true})).toHaveValue("méd");
  await expect(words.getByRole("link",{name:"Карточки",exact:true})).toBeFocused();
  await words.getByRole("button",{name:"Вернуться в урок",exact:true}).click();
  await expect(conversation.getByRole("textbox",{name:"Ваша реплика",exact:true})).toHaveValue("Bom d");
  await expect(page.getByRole("link",{name:wordEntry,exact:true})).toBeFocused();
  const after=await exportBackup(page);expect(after.learning).toEqual(before.learning);
  expect(after.browser.cards).toEqual(before.browser.cards);expect(after.browser.learning.activities).toEqual(before.browser.learning.activities);
  await healthy(page);
});

test("a card's exact set and lesson return through reload to Sources without resetting SRS",async({page})=>{
  await importBackup(page,preparedBackup());const before=await exportBackup(page);
  await area(page,"Карточки");await page.getByRole("button",{name:"Источники",exact:true}).click();
  const article=page.locator(`[data-study-item-id="${doctor}"]`);
  await article.getByRole("link",{name:"К набору слов →",exact:true}).click();
  const words=page.getByRole("dialog",{name:"Учить слова",exact:true});
  await expect(words.getByRole("heading",{level:1})).toHaveText("Урок 1");
  await words.getByRole("link",{name:"К уроку: Первые разговоры →",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Первые разговоры и чтение",exact:true})).toBeVisible();
  await page.reload();
  await page.getByRole("button",{name:"← Вернуться к источнику",exact:true}).click();
  await expect(words.getByRole("heading",{level:1})).toHaveText("Урок 1");
  await words.getByRole("button",{name:"Вернуться к источнику",exact:true}).click();
  await expect(page.getByRole("button",{name:"Источники",exact:true})).toHaveAttribute("aria-pressed","true");
  await expect(article.getByRole("link",{name:"К набору слов →",exact:true})).toBeFocused();
  await expect(page.getByRole("heading",{level:1})).toHaveCount(1);
  await page.screenshot({path:test.info().outputPath("card-source-return.png")});
  const after=await exportBackup(page);expect(after.learning).toEqual(before.learning);
  expect(after.browser.cards).toEqual(before.browser.cards);expect(after.browser.learning.activities).toEqual(before.browser.learning.activities);
  await healthy(page);
});

test("the family bridge saves one existing name sense with a precise return source",async({page})=>{
  await page.goto("#/learning/introduction?phase=practice&activity=family");
  await page.getByRole("button",{name:"Перевод: nome",exact:true}).first().click();
  const popup=page.getByRole("dialog",{name:"Перевод слова",exact:true});
  const sense=popup.getByRole("group",{name:"Карточка: Название; имя",exact:true});
  await sense.getByRole("button",{name:"В карточки",exact:true}).click();
  await expect(sense.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
  await popup.getByRole("button",{name:"Закрыть подсказку",exact:true}).click();
  await area(page,"Карточки");
  await expect(page.getByRole("link",{name:"К объяснению: Представить близкого →",exact:true})).toBeVisible();
  await page.getByRole("button",{name:"Показать ответ",exact:true}).click();
  for(const name of ["Не знаю","Сложно","Помню","Легко"])await expect(page.getByRole("button",{name:new RegExp(`^${name}`)})).toBeInViewport({ratio:1});
  await page.screenshot({path:test.info().outputPath("cards-review.png")});
  await page.getByRole("link",{name:"К объяснению: Представить близкого →",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Брат или сестра?",exact:true})).toBeVisible();
  const after=await exportBackup(page);
  expect(after.learning.items.map(row=>row.studyItemId)).toEqual(["study:lesson-hint:nome-label"]);
  expect(after.learning.sources.map(row=>row.sourceId)).toEqual(["lesson:introduction:family-bridge"]);
  expect(after.learning.reviews[0]).toMatchObject({version:0,progress:null});expect(after.learning.events).toEqual([]);
  await healthy(page);
});

for(const child of [false,true])test(`navigation metadata and JSON stay isolated by profile; child=${child}`,async({page})=>{
  if(child){await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();await page.getByRole("textbox",{name:"Имя",exact:true}).fill("M03 child");await page.getByRole("radio",{name:"Ребёнок",exact:true}).check();await page.getByRole("button",{name:"Создать профиль и начать",exact:true}).click();}
  const backup=preparedBackup();backup.profile.child=child;await importBackup(page,backup);const before=await exportBackup(page);
  expect(before.profile.child).toBe(child);await area(page,"Слова");await area(page,"Карточки");
  await page.reload();const after=await exportBackup(page);
  expect(after.learning).toEqual(before.learning);expect(after.browser).toEqual(before.browser);
  await importBackup(page,after);expect((await exportBackup(page)).learning).toEqual(after.learning);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();await createAdult(page,"M03 other");
  await page.goBack();await area(page,"Карточки");const other=await exportBackup(page);
  expect(other.learning.items).toEqual([]);expect(other.learning.reviews).toEqual([]);expect(other.browser.cards).toEqual([]);
  expect(await page.evaluate(()=>history.state.tempoNavigation.profileId)).toBe(other.profile.id);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();await page.getByRole("button",{name:`Продолжить — ${child?"M03 child":"M03 QA"}`,exact:true}).click();
  const returned=await exportBackup(page);expect(returned.learning).toEqual(after.learning);expect(returned.browser).toEqual(after.browser);
  await healthy(page);
});
