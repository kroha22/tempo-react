"use client";

import { useState } from "react";
import { catalogWords as pairVocabulary, catalogGroups as studyVocabularyGroups } from "../content/learning-catalog-view";
import { learningCatalog } from "../content/learning-catalog";
import {lessonCovers} from "./lesson-covers";
import {publicAssetUrl} from "../../shared/public-asset";
import {VocabularyIllustration} from "./VocabularyIllustration";
import type {VocabularyWord} from "../content/vocabulary-model";
import { vocabularySets } from "../content/vocabulary-model";
import { WordPairs } from "./WordPairs";
import {WordLearningEntry} from "./WordLearningEntry";
import { VocabularyWriting } from "./VocabularyWriting";
import { OddWordExercise } from "./OddWordExercise";
import { ImageMatchingExercise } from "./ImageMatchingExercise";
import { WordSearch } from "./WordSearch";
import { UsagePractice } from "./UsagePractice";
import { searchWords } from "./word-search";
import { vocabularyImages } from "../content/vocabulary-images";
import { vocabularyTitlesPt } from "../content/vocabulary-titles";
import styles from "./VocabularyStudy.module.css";
import { TopicCover } from "./TopicCover";
import {MyDayOverview} from "./MyDayOverview";
import {CooperationLesson} from "./CooperationLesson";
import {TestPreparation} from "./TestPreparation";
import {schoolLessonSections,permanentLessonTopic,permanentLessonForTopic,sectionForUnit} from "../content/permanent-preparation-lessons";
import {SchoolLessonLinks} from "./SchoolLessonLinks";
import {timeDayHref} from "../content/time-day";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {CalendarLesson} from "./CalendarLesson";
import {ClockLesson} from "./ClockLesson";
import {FeelingsLesson} from "./FeelingsLesson";
import {FamilyLesson} from "./FamilyLesson";
import {familyCardsHref} from "../content/family-cards";
import {familyFlowHref} from "../content/family-flow";
import {foodCardsHref} from "../content/food-cards";
import {foodFlowHref} from "../content/food-flow";
import {bodyCardsHref} from "../content/body-cards";
import {bodyFlowHref} from "../content/body-flow";
import {homeCardsHref} from "../content/home-cards";
import {FirstSteps} from "./FirstSteps";
import {useProfileLearning} from "./profile-learning";
import {navigationTopics,topicForLegacyId} from "../content/topic-navigation";
import {RegisteredTopicCard} from "./RegisteredTopicCard";
import {LearningLibrary} from "./LearningLibrary";
import {AdultLearningCatalog} from "./AdultLearningCatalog";
import type {AdultRouteBlockKey} from "../content/adult-route";
import {QuickWords} from "./QuickWords";

const foundationTopics=[
  {id:"foundation:hello",pt:"Olá!",ru:"Приветствия и общение",step:0,cover:lessonCovers["foundation:hello"]},
  {id:"foundation:identity",pt:"Quem sou?",ru:"Кто я",step:1,cover:lessonCovers["foundation:identity"]},
  {id:"foundation:being",pt:"SER / ESTAR",ru:"Характеристика и состояние",step:2,cover:"/estar-guide-adult.webp"},
] as const;

type Mode = "cooperation" | "calendar" | "feelings" | "cards" | "writing" | "pairs" | "odd" | "common" | "image" | "search" | "usage" | "routine" | "clock" | "family";
const modeLabels: Record<Mode, string> = {cooperation:"Уроки",calendar:"Уроки",feelings:"Самочувствие",family:"Моя семья", routine:"Распорядок",clock:"Часы",cards: "Карточки", writing: "Напиши слово", pairs: "Пары", odd: "Найди лишнее", common: "Что общего?", image: "Картинка", search: "Поиск слов", usage: "Фразы" };
const modeLabelsPt: Record<Mode, string> = {cooperation:"Aprender",calendar:"Aprender",feelings:"Aprender",family:"Aprender",routine:"O meu dia",clock:"Horas", cards:"Cartões", writing:"Escreve", pairs:"Pares", odd:"Intruso", common:"Em comum", image:"Imagem", search:"Procura", usage:"Frases" };
const modePaths: Record<Mode, string> = {
  cooperation:"M3 4h18v13H9l-6 4V4Z M7 8h10 M7 12h7",
  calendar:"M4 5h16v16H4z M8 2v6 M16 2v6 M4 10h16",
  feelings:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M8 14q4 4 8 0 M8 9h1 M15 9h1",
  family:"M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1V5Z M12 6v15",
  routine:"M4 5h16v16H4z M8 2v6 M16 2v6 M4 10h16 M8 14h3 M8 17h7",clock:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l4 2",
  cards:"M7 7h13v14H7z M4 17V3h12", writing:"m4 16 12-12 4 4L8 20H4v-4Z M13 7l4 4", pairs:"M3 4h7v7H3z M14 13h7v7h-7z M14 7h5v3 M10 17H5v-3",
  odd:"M4 5h6v6H4z M14 5h6v6h-6z M4 15h6v6H4z m10 0 6 6 m0-6-6 6", common:"M14 6a5 5 0 1 0 0 12 M10 6a5 5 0 1 1 0 12 M10 12h4",
  image:"M3 4h18v16H3z m0 12 6-6 5 5 3-3 4 4 M16 8h.01", search:"M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z m-1 5 6 6", usage:"M3 4h18v13H9l-6 4V4Z M7 8h10 M7 12h7",
};
function ModeIcon({ mode }: {mode:Mode}) { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={modePaths[mode]} /></svg>; }
function TopicTitle({title}:{title:string}) { return <><span lang="pt-PT">{vocabularyTitlesPt[title] ?? title}</span>{vocabularyTitlesPt[title] && <span className={styles.translation} lang="ru"> — {title}</span>}</>; }
const images = vocabularyImages;
const timeLibraryTopics=["topic:vocabulary-calendar","topic:vocabulary-my-day"];
function FoundationCover({src}:{src:string|NonNullable<VocabularyWord["illustration"]>}) {
  if(typeof src!=="string")return <VocabularyIllustration illustration={src}/>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={publicAssetUrl(src)} alt="" loading="lazy"/>;
}

export function VocabularyStudy({ onOpenCards,onBackToOrigin,initialChildMode=false,initialTopicId,initialTarget }: { onOpenCards?: () => void;onBackToOrigin?:()=>void;initialChildMode?:boolean;initialTopicId?:string|null;initialTarget?:import("../content/test-preparation").PrepTarget } = {}) {
  const learner=useProfileLearning();
  const [catalogQuery,setCatalogQuery]=useState("");
  const [catalogBlocks,setCatalogBlocks]=useState<AdultRouteBlockKey[]>([]);
  const [groupId, setCurrentGroup] = useState<string | null>(initialTopicId==="school:preparation"?null:initialTopicId??null);
  function setGroupId(id:string|null){if(id)learner?.update(current=>({...current,lastTopicId:id}));setCurrentGroup(id);}
  const [prepUnitId,setPrepUnitId]=useState<string|null>(()=>permanentLessonForTopic(initialTopicId)?.id??null);
  const [permanentUnitId,setPermanentUnitId]=useState<string|null>(()=>permanentLessonForTopic(initialTopicId)?.id??null);
  const [returnToPrep,setReturnToPrep]=useState(false);
  const [calendarStart,setCalendarStart]=useState(initialTarget?.calendarLessonId??"hours");
  const [setId, setSetId] = useState<string | null>(initialTarget?.collectionId??null);
  const [mode, setMode] = useState<Mode | null>(initialTarget?.mode??(initialTopicId==="topic:vocabulary-cooperation"?"cooperation":initialTopicId==="topic:vocabulary-calendar"?"calendar":initialTopicId==="topic:people"?"feelings":initialTopicId==="topic:vocabulary-family"?"family":initialTopicId==="topic:vocabulary-my-day"?"routine":"cards"));
  const [imageId, setImageId] = useState<string | null>(null);
  const [usageId, setUsageId] = useState<string | null>(null);
  const lessonActive=!!permanentLessonForTopic(groupId);
  const permanentSection=permanentUnitId?sectionForUnit(permanentUnitId):undefined;
  const topicSection=schoolLessonSections.find(section=>section.topicId===groupId);
  function openPermanentLesson(id:string){setPrepUnitId(id);setPermanentUnitId(id);setReturnToPrep(false);setGroupId(permanentLessonTopic(id));}
  function returnToSource(){setGroupId(permanentUnitId?permanentLessonTopic(permanentUnitId):null);}
  const preparationPanel=(lessonActive||returnToPrep)&&<div key="preparation" hidden={!lessonActive}><TestPreparation key={permanentUnitId??"legacy"} active={lessonActive} permanentTitle={permanentSection?.title} initialChildMode={initialChildMode} initialUnitId={prepUnitId} onUnitChange={setPrepUnitId} onBack={()=>{setGroupId(permanentSection?.topicId??null);setReturnToPrep(false);setPermanentUnitId(null);}} onOpen={target=>{setReturnToPrep(true);setGroupId(target.topicId);setSetId(target.collectionId??null);setMode(target.mode);setUsageId(null);setCalendarStart(target.calendarLessonId??"hours");}}/></div>;
  if(groupId==="quick:words")return <QuickWords child={initialChildMode} onBack={()=>setGroupId(null)}/>;
  if(groupId==="topic:reading")return <TestPreparation reading initialChildMode={initialChildMode} initialUnitId={null} onUnitChange={()=>{}} onBack={()=>setGroupId(null)} onOpen={()=>{}}/>;
  if(lessonActive)return <>{preparationPanel}</>;
  if(topicSection&&!topicSection.existingTopic)return <section className="house-activity vocabulary-study"><button type="button" className="pair-back" onClick={()=>setGroupId(null)}>← Ко всем темам</button><h1>{topicSection.title}</h1><SchoolLessonLinks section={topicSection} onOpen={openPermanentLesson}/></section>;
  const foundation=foundationTopics.find(topic=>topic.id===groupId);
  if(foundation)return <FirstSteps key={foundation.id} topicStep={foundation.step} initialChildMode={initialChildMode} onBack={()=>setGroupId(null)}/>;
  const group = studyVocabularyGroups.find(group => group.id === groupId);
  const registryEnabled=!(learner?.profile.child??initialChildMode);
  if(!group&&learner&&!learner.profile.child)return <AdultLearningCatalog query={catalogQuery} onQueryChange={setCatalogQuery} openBlocks={catalogBlocks} onToggleBlock={(key,open)=>setCatalogBlocks(current=>open?current.includes(key)?current:[...current,key]:current.includes(key)?current.filter(id=>id!==key):current)} onOpenLegacy={id=>{setGroupId(id);setMode(id==="topic:vocabulary-cooperation"?"cooperation":id==="topic:vocabulary-calendar"?"calendar":id==="topic:people"?"feelings":id==="topic:vocabulary-family"?"family":"cards");}}/>;
  const orderedGroups=[...studyVocabularyGroups.filter(group=>group.id==="topic:vocabulary-family"),...studyVocabularyGroups.filter(group=>group.id==="topic:people"),...studyVocabularyGroups.filter(group=>group.id!=="topic:vocabulary-family"&&group.id!=="topic:people")];
  const renderTopic=(group:(typeof studyVocabularyGroups)[number],index:number)=>{
    if(group.id==="topic:vocabulary-house")return <div key={group.id}><LegacyLessonLink className={styles.topicCard} href="/learning/home?topic=rooms&phase=explanation"><strong>Дом и расположение</strong><span>Комнаты · предметы · положение</span><small>Объяснение → слова → задания → повторение</small></LegacyLessonLink><details><summary>Отдельные материалы дома</summary><button type="button" onClick={()=>{setGroupId(group.id);setMode("cards");}}>Прежние наборы дома и полная схема</button></details></div>;
    if(group.id==="topic:vocabulary-body")return <div key={group.id}><LegacyLessonLink className={styles.topicCard} href={bodyFlowHref()}><strong>Тело и самочувствие</strong><span>Части тела · действия · состояния</span><small>Объяснение → слова → задания → повторение</small></LegacyLessonLink><details><summary>Отдельные материалы тела</summary><button type="button" data-topic-id={group.id} className={styles.topicCard} onClick={()=>{setGroupId(group.id);setMode("cards");}}><TopicCover group={group} words={pairVocabulary} images={images}/><strong lang="pt-PT">O corpo</strong><small>Тело · схемы и прежние упражнения</small></button></details></div>;
    if(group.id==="topic:food")return <div key={group.id}><LegacyLessonLink className={styles.topicCard} href={foodFlowHref()}><strong>Еда и предпочтения</strong><span>Фрукты · продукты · GOSTAR DE</span><small>Объяснение → слова → задания → повторение</small></LegacyLessonLink><details><summary>Отдельные материалы еды</summary><button type="button" className={styles.topicCard} data-topic-id={group.id} onClick={()=>{setGroupId(group.id);setMode("cards");}}><strong>{vocabularyTitlesPt[group.title]??group.title}</strong><small>{group.title} · прежние наборы и упражнения</small></button></details></div>;
    if(group.id==="topic:vocabulary-family")return <div key={group.id}><LegacyLessonLink className={styles.topicCard} href={familyFlowHref()}><strong>Моя семья и близкие</strong><span>Близкие · родственники</span><small>Объяснение → слова → задания → повторение</small></LegacyLessonLink><details><summary>Отдельные материалы семьи</summary><button type="button" className={styles.topicCard} data-topic-id={group.id} onClick={()=>{setGroupId(group.id);setMode("family");}}><strong>Família e amigos</strong><small>Семья и друзья · прежние наборы и упражнения</small></button></details></div>;
    const wordCount = new Set(group.subgroups.flatMap(subgroup => subgroup.sets.flatMap(set => set.words))).size;
    return <button type="button" className={styles.topicCard} data-tone={(index+3)%5} key={group.id} data-topic-id={group.id} onClick={() => { setGroupId(group.id); setMode(group.id==="topic:vocabulary-cooperation"?"cooperation":group.id==="topic:vocabulary-calendar"?"calendar":group.id==="topic:people"?"feelings":group.id==="topic:vocabulary-my-day"?"routine":group.id==="topic:vocabulary-family"?"family":"cards"); }}><TopicCover group={group} words={pairVocabulary} images={images}/><strong lang="pt-PT">{group.id==="topic:people"?"Como me sinto?":vocabularyTitlesPt[group.title] ?? group.title}</strong><small className={styles.catalogTranslation}>{group.id==="topic:people"?"Как я себя чувствую":group.title}</small><span className={styles.topicCount}>{wordCount} слов</span></button>;
  };
  if (!group) return <section className="house-activity vocabulary-study"><span className="tempo-kicker" lang="pt-PT">Temas · Темы</span><h2><span lang="pt-PT">Escolhe uma aula</span><span className={styles.translation}> — Выбери урок</span></h2><p>Слова, объяснения и практика — внутри каждой темы.</p><nav aria-label="Блоки уроков"><button type="button" onClick={()=>{const heading=document.getElementById("grammar-lessons");heading?.focus({preventScroll:true});heading?.scrollIntoView({block:"start",behavior:"instant"});}}>Времена и формы ↓</button></nav><div className={styles.catalogGrid}><button type="button" className={styles.topicCard} data-tone="1" onClick={()=>setGroupId("quick:words")}><strong>Учить слова</strong><span>Слова и короткие фразы по ситуациям</span><small>Карточки с озвучкой и пары</small></button>{registryEnabled?navigationTopics.map(topic=><RegisteredTopicCard key={topic.id} topic={topic} className={styles.topicCard} onOpenLegacy={id=>{setGroupId(id);setMode(id==="topic:vocabulary-cooperation"?"cooperation":id==="topic:vocabulary-calendar"?"calendar":id==="topic:vocabulary-my-day"?"routine":id==="topic:people"?"feelings":id==="topic:vocabulary-family"?"family":"cards");}}/>):<LegacyLessonLink className={styles.topicCard} href={timeDayHref()}><strong>Время и мой день</strong><span>Часы · месяцы · распорядок</span><small>Объяснение → слова → задания → повторение</small></LegacyLessonLink>}{!registryEnabled&&<button type="button" className={styles.topicCard} data-tone="2" onClick={()=>setGroupId("topic:reading")}><strong>Буквы и чтение</strong><small lang="pt-PT">Letras e leitura</small><span>Алфавит · звуки · сочетания букв</span></button>}{foundationTopics.filter(topic=>topic.step!==2&&(!registryEnabled||!topicForLegacyId(topic.id))).map((topic,index)=><button type="button" key={topic.id} className={styles.topicCard} data-tone={index} onClick={()=>setGroupId(topic.id)}><span className={styles.topicCover} aria-hidden="true"><FoundationCover src={topic.cover}/></span><strong lang="pt-PT">{topic.pt}</strong><small className={styles.catalogTranslation}>{topic.ru}</small><span className={styles.topicCount}>Объяснение и практика</span></button>)}{orderedGroups.filter(item=>item.id!=="topic:vocabulary-cooperation"&&!timeLibraryTopics.includes(item.id)&&(!registryEnabled||!topicForLegacyId(item.id))).map(renderTopic)}</div>{!registryEnabled&&<details><summary>Отдельные материалы времени и распорядка</summary><div className={styles.catalogGrid}>{orderedGroups.filter(item=>timeLibraryTopics.includes(item.id)).map(renderTopic)}</div></details>}<section aria-label="Школьные материалы"><h2>Para a escola — Для школы</h2><p>Материалы для текущих школьных тем.</p><div className={styles.catalogGrid}>{schoolLessonSections.filter(section=>!section.existingTopic&&(!registryEnabled||!topicForLegacyId(section.topicId))).map(section=><button type="button" key={section.topicId} data-topic-id={section.topicId} className={styles.topicCard} data-tone="2" onClick={()=>setGroupId(section.topicId)}><strong>{section.title}</strong><span>Тем: {section.unitIds.length}</span></button>)}{orderedGroups.filter(item=>item.id==="topic:vocabulary-cooperation"&&!registryEnabled).map(renderTopic)}</div></section><LearningLibrary/>{onOpenCards && <p><button type="button" onClick={onOpenCards}>Мои карточки и повторение</button></p>}</section>;
  const allSets = vocabularySets(group);
  const hasFamilyLesson=group.id==="topic:vocabulary-family"&&(!setId||setId==="collection:expansion-family-close");
  const sets = setId ? allSets.filter(set => set.id === setId) : allSets.filter(set => set.id !== "collection:expansion-body-inside");
  const ids = new Set(sets.flatMap(set => set.words));
  const words = pairVocabulary.filter(word => ids.has(word.id));
  const oddSets = sets.filter(set => set.oddOneOut);
  const availableImages = images.filter(image => group.imageActivityIds?.includes(image.id) && image.wordIds.every(id => ids.has(id)));
  const activeImage = availableImages.find(image => image.id === imageId) ?? availableImages[0];
  const usageModules = learningCatalog.usageModules.filter(module => module.collectionIds.some(id => sets.some(set => set.id === id)));
  const activeUsage = usageModules.find(module => module.id === usageId) ?? usageModules[0];
  const hasSearch = searchWords(words).length > 0;
  const isMyDay=group.id==="topic:vocabulary-my-day";
  const modes: Mode[] = [...(group.id==="topic:vocabulary-cooperation"?["cooperation"] as const:[]),...(group.id==="topic:vocabulary-calendar"?["calendar"] as const:[]),...(group.id==="topic:people"&&(!setId||setId==="collection:feelings-now")?["feelings"] as const:[]),...(hasFamilyLesson?["family"] as const:[]),...(isMyDay?["routine","clock"] as const:[]),"cards", "writing", "pairs", ...(usageModules.length ? ["usage"] as const : []), ...(hasSearch ? ["search"] as const : []), ...(oddSets.length ? ["odd", "common"] as const : []), ...(availableImages.length ? ["image"] as const : [])];
  return <>{preparationPanel}<section className="house-activity vocabulary-study" data-lesson-surface="vocabulary">
    {returnToPrep&&<button type="button" className="pair-back" aria-label={permanentUnitId?"Вернуться к уроку":"Вернуться к заданию подготовки"} onClick={returnToSource}>← К заданию: {preparationUnits.find(unit=>unit.id===prepUnitId)?.title[1]??"Подготовка"}</button>}
    <div className="vocabulary-topic-heading"><button type="button" className="pair-back" aria-label={returnToPrep?(permanentUnitId?"Назад к уроку":"Назад к заданию подготовки"):onBackToOrigin?"Назад":"Назад ко всем темам"} onClick={() => { if(returnToPrep){returnToSource();return;} if(onBackToOrigin){onBackToOrigin();return;} setGroupId(null); setSetId(null); setMode(null); setUsageId(null); }}><svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="m15 6-6 6 6 6" /></svg></button><div><span className="tempo-kicker">Palavras · Слова</span><h1><TopicTitle title={group.title} /></h1></div><span>{words.length} слов</span></div>
    <SchoolLessonLinks section={topicSection} onOpen={openPermanentLesson}/>
    {group.id==="topic:food"&&<p><LegacyLessonLink href={foodCardsHref(setId==="collection:expansion-food-meals"?"meals":"fruit")}>Продукты в личные карточки и повторение →</LegacyLessonLink></p>}
    {group.id==="topic:vocabulary-body"&&<p><LegacyLessonLink href={bodyCardsHref(setId==="collection:expansion-body-movement"?"movement":"face")}>Тело в личные карточки и повторение →</LegacyLessonLink></p>}
    {group.id==="topic:people"&&<p><LegacyLessonLink href={bodyCardsHref("feelings")}>Состояния в личные карточки и повторение →</LegacyLessonLink></p>}
    {group.id==="topic:people"&&<p><LegacyLessonLink href={bodyFlowHref("feelings")}>Тело и самочувствие · весь урок →</LegacyLessonLink></p>}
    {group.id==="topic:vocabulary-house"&&<p><LegacyLessonLink href={homeCardsHref()}>Дом в личные карточки и повторение →</LegacyLessonLink></p>}
    {group.id==="topic:vocabulary-space"&&<p><LegacyLessonLink href={homeCardsHref("location")}>Расположение в личные карточки и повторение →</LegacyLessonLink></p>}
    {group.id==="topic:vocabulary-family"&&<p><LegacyLessonLink href={familyCardsHref(setId==="collection:expansion-family-relatives"?"relatives":"close")}>Семейные карточки и повторение →</LegacyLessonLink></p>}
    {timeLibraryTopics.includes(group.id)&&<p><LegacyLessonLink href={timeDayHref(group.id==="topic:vocabulary-my-day"?"routine":"hours")}>Время и мой день · единый урок →</LegacyLessonLink></p>}
    <details className="vocabulary-picker"><summary>Набор: {setId?sets[0]?.title:"Все слова темы"}</summary><div className={styles.selector}><div className={styles.tags} role="group" aria-label="Набор слов">
      <button type="button" className={styles.tag} data-tone="all" aria-pressed={!setId} onClick={() => {setSetId(null);setMode("cards");setUsageId(null);}}><strong lang="pt-PT">{group.id==="topic:vocabulary-body"?"O essencial":"Todos"}</strong><small>{group.id==="topic:vocabulary-body"?"Основные слова":"Все слова темы"}</small></button>
      {allSets.map((set,index)=><button type="button" key={set.id} className={styles.tag} data-tone={index%5} aria-pressed={setId===set.id} onClick={()=>{setSetId(set.id);setMode("cards");setUsageId(null);}}><strong lang="pt-PT">{vocabularyTitlesPt[set.title] ?? set.title}</strong><small>{set.title}{set.id==="collection:expansion-body-inside"?" · по желанию":""}</small><em>{set.words.length}</em></button>)}
    </div></div></details>
    <details className="vocabulary-picker"><summary>Упражнение: {mode?modeLabels[mode]:"Выбери режим"}</summary>
    <nav className={styles.modes} aria-label="Способ изучения">{modes.map(value => <button type="button" className={styles.mode} key={value} aria-pressed={mode === value} onClick={() => setMode(value)}><ModeIcon mode={value}/><span><b lang="pt-PT">{modeLabelsPt[value]}</b><small>{modeLabels[value]}</small></span></button>)}</nav></details>
    {!mode && <p className="vocabulary-mode-prompt">Выбери способ изучения.</p>}
    {/* Keep each visited mechanic mounted while switching modes in this theme. */}
    {group.id==="topic:people"&&<div hidden={mode!=="feelings"}><FeelingsLesson initialChildMode={initialChildMode}/></div>}
    {group.id==="topic:vocabulary-family"&&<div hidden={mode!=="family"}><FamilyLesson initialChildMode={initialChildMode}/></div>}
    {group.id==="topic:vocabulary-cooperation"&&<div hidden={mode!=="cooperation"}><CooperationLesson initialChildMode={initialChildMode} active={mode==="cooperation"} onFeelings={()=>{setGroupId("topic:people");setSetId(null);setUsageId(null);setMode("feelings");}}/></div>}
    {group.id==="topic:vocabulary-calendar"&&<div hidden={mode!=="calendar"}><CalendarLesson initialLessonId={calendarStart} initialChildMode={initialChildMode} active={mode==="calendar"} onRoutine={()=>{setGroupId("topic:vocabulary-my-day");setSetId(null);setUsageId(null);setMode("routine");}}/></div>}
    {isMyDay&&<><div hidden={mode!=="routine"}><MyDayOverview onClock={()=>setMode("clock")} onPhrases={()=>setMode("usage")} onWords={()=>{setSetId("collection:my-day-actions");setMode("cards");}}/></div><div hidden={mode!=="clock"}><ClockLesson embedded/></div></>}
    <div hidden={mode !== "cards"}><WordLearningEntry sources={sets.map(set=>set.id)}/></div>
    <div hidden={mode !== "writing"}><VocabularyWriting key={`writing-${setId}`} words={words} title={setId?sets[0]?.title:group.title} active={mode === "writing"} /></div>
    {hasSearch && <div hidden={mode !== "search"}><WordSearch key={`search-${setId}`} words={words} title={setId?sets[0]?.title:group.title} /></div>}
    <div hidden={mode !== "pairs"}><WordPairs key={`pairs-${setId}`} words={pairVocabulary} blocks={sets} onComplete={() => setMode(null)} completionLabel="Выбрать способ изучения" /></div>
    {activeUsage && <div hidden={mode !== "usage"}>{usageModules.length > 1 && <label className="vocabulary-set-label">Блок фраз<select aria-label="Блок фраз" value={activeUsage.id} onChange={event => setUsageId(event.target.value)}>{usageModules.map(module => <option key={module.id} value={module.id}>{module.title}</option>)}</select></label>}<UsagePractice key={activeUsage.id} module={activeUsage} active={mode === "usage"} /></div>}
    {!!oddSets.length && <><div hidden={mode !== "odd"}><OddWordExercise key={`odd-${setId}`} words={pairVocabulary} sets={oddSets} /></div><div hidden={mode !== "common"}><OddWordExercise key={`common-${setId}`} words={pairVocabulary} sets={oddSets} mode="common" /></div></>}
    {activeImage && <div hidden={mode !== "image"}>{availableImages.length > 1 && <label className="vocabulary-set-label">Картинка<select aria-label="Картинка" value={activeImage.id} onChange={event => setImageId(event.target.value)}>{availableImages.map(image => <option key={image.id} value={image.id}>{image.title}</option>)}</select></label>}<ImageMatchingExercise key={activeImage.id} definition={activeImage} words={pairVocabulary} /></div>}
  </section></>;
}
import {preparationUnits} from "../content/test-preparation";
