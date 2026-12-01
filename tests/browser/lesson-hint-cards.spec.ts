import {expect,test,type Page} from "@playwright/test";
import {createAdult,exportBackup,importBackup,expectNoOverflow} from "./learning.helpers";
import {legacyBackup,browserNow} from "./fixtures/legacy-profile";

test.beforeEach(async({page})=>{await page.clock.setFixedTime(browserNow);await page.goto("./");await createAdult(page,"Hint QA");});
async function hint(page:Page,path:string,pt:string){
  await page.goto(`#${path}`);
  await page.getByRole("button",{name:`Перевод: ${pt}`,exact:true}).first().click();
  const popup=page.getByRole("dialog",{name:"Перевод слова",exact:true});
  await expect(popup).toHaveCSS("background-color","rgb(34, 44, 73)");
  await expect(popup).toHaveCSS("background-image","none");
  return popup;
}
const cases=[
  ["introduction?phase=explanation","conversa","study:lesson-hint:conversa","a conversa — as conversas"],
  ["family?topic=relatives&phase=explanation","próximos","study:lesson-hint:proximo-close","próximo / próxima"],
  ["food?topic=meals&phase=explanation","pratos","study:lesson-hint:prato-food","o prato — os pratos"],
  ["body?topic=face&phase=explanation","audição","study:lesson-hint:audicao","a audição — as audições"],
  ["body?topic=feelings&phase=explanation","bem","study:small-talk:estou-bem","Estou bem."],
  ["home?topic=rooms&phase=explanation","divisão","study:lesson-hint:divisao","a divisão — as divisões"],
  ["home?topic=objects&phase=explanation","móveis","study:lesson-hint:movel","o móvel — os móveis"],
] as const;
for(const [path,pt,id,front] of cases)test(`saves contextual ${pt} from its actual lesson`,async({page})=>{
  const before=await exportBackup(page),popup=await hint(page,`/learning/${path}`,pt);
  await expect(popup.getByText(front,{exact:pt!=="próximos"})).toBeVisible();
  await popup.getByRole("button",{name:"В карточки",exact:true}).click();
  await expect(popup.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
  await expectNoOverflow(page);await popup.screenshot({path:test.info().outputPath("saved-hint.png")});
  await page.reload();const restored=await hint(page,`/learning/${path}`,pt);
  await expect(restored.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
  const after=await exportBackup(page);
  expect(after.learning.items.map(row=>row.studyItemId)).toEqual([id]);
  expect(after.learning.reviews.filter(row=>row.studyItemId!==id)).toEqual(before.learning.reviews);
  expect(after.learning.reviews.find(row=>row.studyItemId===id)).toMatchObject({version:0,reviewedAt:null,progress:null});
  expect(after.learning.reviewReceipts).toEqual(before.learning.reviewReceipts);
  expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.events).toEqual(before.learning.events);
  expect(after.browser.learning.activities).toEqual(before.browser.learning.activities);
});

test("nomes requires a deliberate sense; each selected goal is saved once",async({page})=>{
  const popup=await hint(page,"/learning/food?topic=fruit&phase=explanation","nomes");
  await expect(popup.getByText("Выберите значение для карточки:")).toBeVisible();
  expect((await exportBackup(page)).learning.items).toHaveLength(0);
  for(const name of ["Название; имя","Существительное (грамматический термин)"]){
    const group=popup.getByRole("group",{name:`Карточка: ${name}`,exact:true});
    await group.getByRole("button",{name:"В карточки",exact:true}).click();
    await expect(group.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
  }
  await expectNoOverflow(page);
  const after=await exportBackup(page);expect(after.learning.items.map(row=>row.studyItemId)).toEqual(["study:lesson-hint:nome-label","study:lesson-hint:nome"]);
  expect(after.learning.reviews).toHaveLength(2);
  for(const row of after.learning.reviews)expect(row).toMatchObject({version:0,reviewedAt:null,progress:null});
});

for(const child of [false,true])test(`old enriched ID keeps SRS, JSON and preparation; child=${child}`,async({page})=>{
  if(child){
    await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();
    await page.getByRole("textbox",{name:"Имя",exact:true}).fill("Hint child QA");
    await page.getByRole("radio",{name:"Ребёнок",exact:true}).check();
    await page.getByRole("button",{name:"Создать профиль и начать",exact:true}).click();
    await expect(page.getByRole("button",{name:"Сменить профиль или настройки",exact:true})).toContainText("Hint child QA");
  }
  const backup=legacyBackup(),id="study:reading:singular",reviewItemId=`saved:${id}`;
  backup.profile.child=child;
  backup.learning.items.push({studyItemId:id,savedAt:123});
  backup.learning.sources.push({studyItemId:id,sourceType:"lesson",sourceId:"course:ga1:pt-pt",sourceContextId:"unit:ga1:u01"});
  backup.learning.reviews.push({studyItemId:id,reviewItemId,version:4,reviewedAt:browserNow-1000,progress:{cardId:reviewItemId,due:browserNow+864000000,interval:10,ease:2.4,repetitions:8,lapses:2,lastGrade:2}});
  backup.browser.learning.activities={"prep:phonics:r-rr":{title:"R/RR",group:"Слова в жизни",correct:11,total:12}};
  await importBackup(page,backup);const before=await exportBackup(page);expect(before.profile.child).toBe(child);
  for(const path of ["family?topic=close","food?topic=meals"]){
    const popup=await hint(page,`/learning/${path}&phase=explanation`,"singular");
    await popup.getByRole("button",{name:"В карточки",exact:true}).click();
    await expect(popup.getByRole("button",{name:"Уже в карточках ✓",exact:true})).toBeDisabled();
    const close=popup.getByRole("button",{name:"Закрыть подсказку",exact:true});
    await close.focus();await close.press("Escape");await expect(popup).toBeHidden();
  }
  await page.reload();const after=await exportBackup(page);
  expect(after.learning.items).toEqual(before.learning.items);expect(after.learning.reviews).toEqual(before.learning.reviews);
  expect(after.learning.reviewReceipts).toEqual(before.learning.reviewReceipts);expect(after.learning.progress).toEqual(before.learning.progress);expect(after.learning.events).toEqual(before.learning.events);
  expect(after.browser).toEqual(before.browser);expect(after.profile).toEqual(before.profile);
  expect(after.learning.sources.filter(row=>row.studyItemId===id).map(row=>row.sourceId)).toEqual(["course:ga1:pt-pt","lesson:family:close","lesson:food:meals"]);
  await importBackup(page,after);const roundtrip=await exportBackup(page);expect(roundtrip.learning).toEqual(after.learning);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();
  await createAdult(page,"Other hint learner");
  const other=await exportBackup(page);expect(other.learning.items).toEqual([]);expect(other.learning.reviews).toEqual([]);
  await page.getByRole("button",{name:"Сменить профиль или настройки",exact:true}).click();
  await page.getByRole("button",{name:`Продолжить — ${child?"Hint child QA":"Hint QA"}`,exact:true}).click();
  expect((await exportBackup(page)).learning).toEqual(after.learning);
  expect(await page.pageErrors()).toEqual([]);
  await expectNoOverflow(page);
});
