import {test,expect} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";

const cases=[
  {topic:"close",title:"Близкие",answers:["mãe","pai","irmão","irmã","avó","avô"]},
  {topic:"relatives",title:"Родственники",answers:["tio","tia","primo","prima","filho","filha"]},
] as const;

test("child result names first-attempt recall without asserting unrecorded independence",async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");
  await page.getByRole("textbox",{name:"Имя",exact:true}).fill("M04 child QA");
  await page.getByRole("radio",{name:"Ребёнок",exact:true}).check();
  await page.getByRole("button",{name:"Создать профиль и начать",exact:true}).click();
  const backup=legacyBackup();backup.profile.child=true;await importBackup(page,backup);const before=await exportBackup(page);expect(before.profile.child).toBe(true);
  await page.goto("#/learning/quick-words?practice=expansion-family-close");
  const words=page.getByRole("region",{name:"Практика слов: Близкие",exact:true});
  for(const entry of ["words","lesson"]){
    if(entry==="lesson"){await words.getByRole("link",{name:"К уроку: Близкие →",exact:true}).click();await page.getByRole("button",{name:"Написать 6 слов",exact:true}).click();}
    const root=entry==="words"?words:page.getByRole("region",{name:"Моя семья и близкие: единый урок",exact:true}),writing=root.getByRole("region",{name:"Напиши слово",exact:true});
    for(const [index,answer] of cases[0].answers.entries()){
      if(index===0)await writing.getByRole("button",{name:"Подсказка",exact:true}).click();
      await writing.getByRole("textbox",{name:"Твой ответ",exact:true}).fill(answer);
      await writing.getByRole("button",{name:"Проверить",exact:true}).click();
      await writing.getByRole("button",{name:index===5?"Завершить":"Дальше",exact:true}).click();
    }
    const result=root.getByRole("region",{name:"Результат занятия",exact:true});
    await expect(result.getByText("С первой попытки",{exact:true})).toBeVisible();
    await expect(result.getByText("Самостоятельно",{exact:true})).toHaveCount(0);
    for(const selector of ["[data-activity-score]","[data-activity-note]"]){
      const contrast=await result.locator(selector).evaluate(node=>{
        const rgb=(value:string)=>value.match(/[\d.]+/g)!.slice(0,3).map(Number).map(channel=>{const c=channel/255;return c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4;});
        const luminance=(value:string)=>rgb(value).reduce((sum,channel,index)=>sum+channel*[0.2126,0.7152,0.0722][index],0);
        const text=luminance(getComputedStyle(node.querySelector("span")??node).color),background=luminance(getComputedStyle(node).backgroundColor);
        return (Math.max(text,background)+0.05)/(Math.min(text,background)+0.05);
      });
      expect(contrast).toBeGreaterThanOrEqual(4.5);
    }
    await result.scrollIntoViewIfNeeded();await expectNoOverflow(page);await page.screenshot({path:test.info().outputPath(`child-first-attempt-${entry}.png`)});
  }
  const after=await exportBackup(page);expect(after.learning).toEqual(before.learning);expect(after.browser.cards).toEqual(before.browser.cards);
  expect(after.browser.learning.activities?.["practice:words:expansion-family-close"]).toMatchObject({correct:5,total:6});
  expect(await page.pageErrors()).toEqual([]);
});

for(const item of cases)test(`${item.topic}: Words and lesson share six-word writing and old result IDs without changing card progress`,async({page})=>{
  await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"M04 QA");
  const backup=legacyBackup();backup.browser.learning.activities={"prep:phonics:r-rr":{title:"R/RR",group:"Слова в жизни",correct:11,total:12}};
  await importBackup(page,backup);const before=await exportBackup(page);
  await page.goto(`#/learning/family?topic=${item.topic}&phase=practice`);
  if(item.topic==="close")await page.getByRole("button",{name:"Написать 6 слов",exact:true}).click();
  const lesson=page.getByRole("region",{name:"Моя семья и близкие: единый урок",exact:true});
  await lesson.getByRole("textbox",{name:"Твой ответ",exact:true}).fill(item.answers[0].slice(0,1));
  await lesson.getByRole("link",{name:`Практика в «Словах»: ${item.title} →`,exact:true}).click();
  const words=page.getByRole("region",{name:`Практика слов: ${item.title}`,exact:true});
  await expect(words.getByRole("heading",{level:1})).toHaveText(`${item.title} · 6 слов`);
  const writing=words.getByRole("region",{name:"Напиши слово",exact:true});
  for(const [index,answer] of item.answers.entries()){
    if(index===0)await writing.getByRole("button",{name:"Подсказка",exact:true}).click();
    await writing.getByRole("textbox",{name:"Твой ответ",exact:true}).fill(answer);
    if(index===0){await expect(writing.getByRole("textbox",{name:"Твой ответ",exact:true})).toBeInViewport({ratio:1});await expect(writing.getByRole("button",{name:"Проверить",exact:true})).toBeInViewport({ratio:1});await page.screenshot({path:test.info().outputPath("writing-controls.png")});}
    await writing.getByRole("button",{name:"Проверить",exact:true}).click();
    await expect(writing.getByRole("status",{name:"Результат проверки",exact:true})).toContainText("Верно!");
    await writing.getByRole("button",{name:index===5?"Завершить":"Дальше",exact:true}).click();
  }
  await expect(words.getByText("Вспомнилось: 5 из 6",{exact:true})).toBeVisible();
  await words.getByRole("button",{name:"Пары",exact:true}).click();
  for(let index=0;index<6;index++){
    const left=words.locator('.house-pair[data-side="left"]').first();
    await expect(left).toBeVisible();const id=await left.getAttribute("data-word-id");
    await left.press("Enter");await words.locator(`.house-pair[data-side="right"][data-word-id="${id}"]`).press("Enter");
    await expect(words.locator(`.house-pair[data-side="left"][data-word-id="${id}"]`)).toHaveCount(0);
  }
  await words.getByRole("button",{name:"К письму",exact:true}).click();
  await expect(words.getByText("Вспомнилось: 5 из 6",{exact:true})).toBeVisible();
  const paired=await exportBackup(page),writingId=`practice:words:expansion-family-${item.topic}`,pairsId=`pairs:collection:expansion-family-${item.topic}`;
  expect(paired.browser.learning.activities?.[writingId]).toMatchObject({correct:5,total:6});
  expect(paired.browser.learning.activities?.[pairsId]).toMatchObject({correct:6,total:6});
  expect(paired.learning).toEqual(before.learning);expect(paired.browser.cards).toEqual(before.browser.cards);
  expect({...paired.browser.learning,activities:undefined}).toEqual({...before.browser.learning,activities:undefined});
  await words.getByRole("button",{name:"Вернуться к источнику",exact:true}).click();
  await expect(lesson.getByRole("textbox",{name:"Твой ответ",exact:true})).toHaveValue(item.answers[0].slice(0,1));
  for(const [index,answer] of item.answers.entries()){
    await lesson.getByRole("textbox",{name:"Твой ответ",exact:true}).fill(answer);
    await lesson.getByRole("button",{name:"Проверить",exact:true}).click();
    await lesson.getByRole("button",{name:index===5?"Завершить":"Дальше",exact:true}).click();
  }
  const after=await exportBackup(page);
  expect(after.learning).toEqual(before.learning);expect(after.browser.cards).toEqual(before.browser.cards);
  expect({...after.browser.learning,activities:undefined}).toEqual({...before.browser.learning,activities:undefined});
  for(const [id,result] of Object.entries(before.browser.plan.completed))expect(after.browser.plan.completed[id]).toEqual(result);
  expect(after.browser.learning.activities).toEqual({...before.browser.learning.activities,[writingId]:expect.objectContaining({correct:6,total:6}),[pairsId]:expect.objectContaining({correct:6,total:6})});
  expect(after.browser.plan.completed[writingId]).toEqual({revision:1,needsReview:false});
  await page.goto("#/learning/quick-words?set=library%3Acollection%3Aexpansion-family-close%3A0");
  const collection=page.getByRole("dialog",{name:"Учить слова",exact:true});
  await expect(collection.getByRole("link",{name:`Практика урока: ${item.title} · 6 слов →`,exact:true})).toBeVisible();
  await collection.getByRole("link",{name:`Практика урока: ${item.title} · 6 слов →`,exact:true}).click();
  await words.getByRole("textbox",{name:"Твой ответ",exact:true}).fill("черновик");
  await page.locator(".learning-navigation").getByRole("link",{name:"Карточки",exact:true}).click();
  await page.getByRole("button",{name:"← Вернуться к источнику",exact:true}).click();
  await expect(words.getByRole("textbox",{name:"Твой ответ",exact:true})).toHaveValue("черновик");
  await expectNoOverflow(page);await words.screenshot({path:test.info().outputPath("shared-writing.png")});
  await page.reload();const reloaded=await exportBackup(page);
  expect(reloaded.learning).toEqual(after.learning);expect(reloaded.browser.learning.activities).toEqual(after.browser.learning.activities);
  expect(reloaded.browser.plan).toEqual(after.browser.plan);expect(reloaded.browser.cards).toEqual(after.browser.cards);
  await importBackup(page,reloaded);const restored=await exportBackup(page);
  expect(restored.learning).toEqual(after.learning);expect(restored.browser.learning.activities).toEqual(after.browser.learning.activities);
  expect(restored.browser.plan).toEqual(after.browser.plan);expect(restored.browser.cards).toEqual(after.browser.cards);
  expect(await page.pageErrors()).toEqual([]);expect((await page.requests()).filter(row=>new URL(row.url()).pathname.startsWith("/api/"))).toEqual([]);
});
