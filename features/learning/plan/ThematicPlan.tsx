"use client";
import {useMemo} from "react";
import {useQuery} from "@tanstack/react-query";
import {useQueryScope} from "../../../shared/query/SessionQueryBoundary";
import {learningProgressOptions} from "../query/queries";
import {useProfileLearning} from "../../practice/profile-learning";
import {usePracticePlan} from "../../practice/plan/PracticePlanContext";
import {practicePlanSteps,isPracticeStepComplete} from "../../practice/plan/model";
import {LegacyLessonLink} from "../../practice/LegacyLessonLink";
import {PhraseContinuationLinks} from "../../practice/PhraseContinuationLinks";
import {CatalogThumbnail} from "../../practice/CatalogThumbnail";
import {wordLibraryFor} from "../../content/word-learning-library";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {preparationUnits} from "../../content/test-preparation";
import {generalPlanUnits,bookState,planStepHref} from "./model";
import {wordBatchHref} from "../gramatica/first-units";
import {learningThemes,laterThemes,legacyBlockTheme,type LearningTheme,type ThemeResource} from "./thematic-plan";
import styles from "./ThematicPlan.module.css";
import {thematicMaterials} from "./thematic-materials";
import {ThemeRowIcon,resourceIcon,unitIcon} from "./ThemeRowIcon";

const wordHref=(id:string)=>`/learning/quick-words?set=${encodeURIComponent(id)}&returnTo=%2Flearning%2Fplan`;
const statusLabels={new:"Не начато",active:"В процессе",done:"Пройдено",review:"Стоит повторить"};
export function ThematicPlan({practiceOnly=false,initialBlock}:{practiceOnly?:boolean;initialBlock?:string}){
  const learner=useProfileLearning(),practice=usePracticePlan(),scope=useQueryScope();
  const child=learner?.profile.child??false;
  const sets=useMemo(()=>[...wordBrowseSets(child),...wordLibraryFor(child)],[child]);
  const query=useQuery({...learningProgressOptions(scope.scopeKey),enabled:!practiceOnly&&!scope.blocked,staleTime:0,refetchOnMount:"always"});
  const known=!practiceOnly&&!scope.blocked&&!query.isError&&!!query.data;
  const rows=new Map((known?query.data:[] as NonNullable<typeof query.data>)?.map(row=>[row.lessonId,row]));
  const extra=useMemo(()=>thematicMaterials(child),[child]);
  const openBlock=initialBlock&&legacyBlockTheme[initialBlock]?`theme:${legacyBlockTheme[initialBlock]}`:initialBlock;
  const active=known?generalPlanUnits.filter(unit=>unit.lesson&&bookState(unit.lesson,rows.get(unit.lesson.id))==="active").sort((a,b)=>(rows.get(b.lesson!.id)?.updatedAt??0)-(rows.get(a.lesson!.id)?.updatedAt??0))[0]:undefined;
  const session=learner&&!learner.savingError?learner.learning.wordSession:undefined;
  const savedSet=session?sets.find(set=>set.id===session.setId||set.aliases.includes(session.setId)):undefined;
  const lastPractice=practice&&!practice.error?practicePlanSteps.find(step=>step.id===practice.progress.lastStepId&&!isPracticeStepComplete(practice.progress,step)):undefined;
  function resource(item:ThemeResource){
    if(item.adultOnly&&child)return null;
    const set=item.wordSource?sets.find(set=>set.id===item.wordSource||set.aliases.includes(item.wordSource!)):undefined;
    if(item.wordSource&&!set)return null; // Respect the current audience; never substitute an adult set.
    const href=set?wordHref(set.id):item.href;
    if(!href)return null;
    const result=item.schoolId&&!learner?.savingError?learner?.learning.activities?.[`prep:${item.schoolId}`]:undefined;
    const total=item.schoolId?preparationUnits.find(unit=>unit.id===item.schoolId)?.questions.length:undefined;
    const iconKey=item.wordSource?`words:${item.wordSource}`:item.href!;
    return <li key={`${item.title}:${href}`}><LegacyLessonLink href={href}><ThemeRowIcon kind={resourceIcon(iconKey)}/><span>{item.title}</span><small>{set?`Слова · ${set.words.length}`:result&&result.total===total?`Практика · ${result.correct}/${result.total}`:"Открыть"} <span aria-hidden="true">→</span></small></LegacyLessonLink></li>;
  }
  function unitRow(number:number){
    const unit=generalPlanUnits.find(unit=>unit.unit===number)!;
    const state=unit.lesson&&known?bookState(unit.lesson,rows.get(unit.lesson.id)):undefined;
    return <li key={number}><details className={styles.unit}><summary><ThemeRowIcon kind={unitIcon(number)}/><span><strong>{unit.title}</strong><small>{!unit.lesson?"Словарь · полный урок готовится":state?statusLabels[state]:"Отметка недоступна"}</small></span><b aria-hidden="true">＋</b></summary><nav aria-label={`Материалы U${number}`}>
      {unit.lesson&&<><LegacyLessonLink href={`/learning/gramatica-ativa/${unit.lesson.slug}/explanation`}>Разбор</LegacyLessonLink><LegacyLessonLink href={`/learning/gramatica-ativa/${unit.lesson.slug}`}>{state==="active"?"Продолжить":"Практика"}</LegacyLessonLink></>}
      <LegacyLessonLink href={wordBatchHref(number)}>Слова</LegacyLessonLink>
    </nav></details></li>;
  }
  function theme(theme:LearningTheme,index:number){
    const additional=extra.get(theme.id)??[];
    const sectionRows=(section:"work"|"advanced")=>[...theme.resources,...additional].filter(item=>item.section===section&&!(child&&item.adultOnly));
    const work=sectionRows("work"),advanced=sectionRows("advanced");
    return <details className={styles.theme} key={theme.id} data-tone={index%5} data-route-block={`theme:${theme.id}`} open={openBlock===`theme:${theme.id}`}>
      <summary><CatalogThumbnail id={theme.art}/><span><strong>{theme.title}</strong><small>{theme.cue}</small></span><b aria-hidden="true">＋</b></summary>
      <div className={styles.materials}>
        {theme.id==="people"&&<p>Имя, происхождение, профессии, характер и настроение. Возраст — дальше с TER.</p>}
        {theme.id==="space"&&<p>ESTAR — где находится; HÁ — что есть. Сложные формы HAVER — в дальнейшей практике ниже.</p>}
        {theme.id==="weather"&&<p>Состояние и погода возвращают к U02/U03. Погодные выражения используем по смыслу, не только с ESTAR.</p>}
        {theme.id==="needs"&&<p>Опора: глаголы U07/U09 и TER. Полный раздел модальных значений U31 ещё готовится.</p>}
        <ul>{theme.resources.filter(item=>!item.section).map(resource)}</ul>
        {!!theme.reviewUnits?.length&&<details className={styles.support}><summary><ThemeRowIcon kind="book"/>Грамматическая опора</summary><ul>{theme.reviewUnits.map(number=>{const unit=generalPlanUnits.find(unit=>unit.unit===number)!;return unit.lesson?<li key={number}><LegacyLessonLink href={`/learning/gramatica-ativa/${unit.lesson.slug}/explanation`}><ThemeRowIcon kind={unitIcon(number)}/><span>{unit.title}</span><small>Разбор →</small></LegacyLessonLink></li>:null;})}</ul></details>}
        {theme.units.length>0&&<ul className={styles.units}>{theme.units.map(unitRow)}</ul>}
        {work.length>0&&<details className={styles.support} data-theme-section="work"><summary><ThemeRowIcon kind="calendar"/>{child?"Учёба и другие дела":"Работа и встречи"}</summary><ul>{work.map(resource)}</ul></details>}
        {(advanced.length>0||!!theme.advancedUnits?.length)&&<details className={styles.support} data-theme-section="advanced"><summary><ThemeRowIcon kind="book"/>Дальнейшая практика</summary><ul>{advanced.map(resource)}</ul><ul className={styles.units}>{theme.advancedUnits?.map(unitRow)}</ul></details>}
        {additional.some(item=>!item.wordSource&&!item.section)&&<details className={styles.support}><summary><ThemeRowIcon kind="practice"/>Ещё занятия и повторы</summary><ul>{additional.filter(item=>!item.wordSource&&!item.section).map(resource)}</ul></details>}
        {(!!theme.furtherUnits?.length||additional.some(item=>item.wordSource&&!item.section))&&<details className={styles.support}><summary><ThemeRowIcon kind="words"/>Слова и выражения</summary><ul>{additional.filter(item=>item.wordSource&&!item.section).map(resource)}</ul><ul className={styles.units}>{theme.furtherUnits?.map(unitRow)}</ul></details>}

      </div>
    </details>;
  }
  return <section className={styles.plan} aria-label="Общий тематический план">
    <header><h1 tabIndex={-1}>Темы</h1><p>Уроки, слова и практика вместе</p></header>
    {learner&&<p><LegacyLessonLink href="/learning/sequence"><ThemeRowIcon kind="compass"/> {learner.learning.sequence?.phase==="done"?"Повторить подборку":learner.learning.sequence?"Продолжить подборку":"Шаг за шагом · первая подборка"} →</LegacyLessonLink></p>}
    {(active?.lesson||savedSet||lastPractice)&&<details className={styles.resume}><summary>Продолжить начатое</summary><ul>
      {active?.lesson&&<li><LegacyLessonLink href={`/learning/gramatica-ativa/${active.lesson.slug}`}>{active.title} →</LegacyLessonLink></li>}
      {savedSet&&<li><LegacyLessonLink href={`${wordHref(savedSet.id)}&resume=1`}>Слова: {savedSet.title} →</LegacyLessonLink></li>}
      {lastPractice&&<li><LegacyLessonLink href={planStepHref(lastPractice.id)}>{lastPractice.title} →</LegacyLessonLink></li>}
    </ul></details>}
    {(!child&&!!learner?.learning.phraseChains?.length)&&<details className={styles.resume}><summary>Сохранённая практика и повторы</summary><PhraseContinuationLinks/></details>}
    {!practiceOnly&&(query.isError||scope.blocked)&&<p role="alert">Отметки уроков не загружены. Материалы доступны, сохранения не изменены. <button type="button" onClick={()=>scope.blocked?scope.retryAccess():void query.refetch()}>Повторить загрузку</button></p>}
    <div aria-label="Темы старта">{learningThemes.map(theme)}</div>
    <details className={styles.more} open={openBlock?.startsWith("theme:")&&laterThemes.some(theme=>`theme:${theme.id}`===openBlock)}><summary>Ещё темы</summary>{laterThemes.map(theme)}</details>
    <footer><small>Любую подборку можно открыть отдельно. Уроки и слова сохраняют свои отметки.</small></footer>
  </section>;
}
