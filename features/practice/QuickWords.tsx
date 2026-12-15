"use client";
import {DeckCardSequence} from "../cards/components/DeckStudyCard";
import {WordSortingCards} from "./WordSortingCards";
import {CompactIcon} from "../../shared/ui/CompactIcon";
import {PhraseContinuationLinks} from "./PhraseContinuationLinks";
import { useContext, useLayoutEffect, useMemo, useRef, useState } from "react";
import {LearningViewVisible,LearningViewHref} from "./LearningViewVisibility";
import {LearningAreaLinks} from "../learning/components/LearningAreaLinks";
import {LearningChrome,LearningBackButton,useHeaderNavigation} from "../learning/components/LearningChrome";
import {wordSetLessonLinks} from "../content/word-set-links";
import {directionsPhraseChainHref} from "../content/directions-phrase-source";
import {explainDirectionsChainHref} from "../content/explain-directions-source";
import {routeDialogueHref} from "../content/route-dialogue-source";
import {wordLibraryFor,type WordLearningSet} from "../content/word-learning-library";
import {wordBrowseSets,legacyWordBrowseSet} from "../content/word-browse-sets";
import {displayWordPosition} from "../content/word-display-projection";
import {wordCollections} from "../content/word-collections";
import {navigationTopic,topicForWordSet} from "../content/topic-navigation";
import {WordTopicSections} from "./WordTopicSections";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {WordMemory} from "./WordMemory";
import {canPlayWordMemory} from "./word-memory";
import {FoodSorting} from "./FoodSorting";
import {MemoryWordSources,PairsWordSources,BuilderWordSources,ListeningWordSources,LetterWordSources} from "./MemoryWordSources";
import {ExtraWordSources} from "./ExtraWordSources";
import {extraGameTitles,isExtraWordGame,type ExtraWordGame} from "./extra-word-games";
import {CatchWordSources} from "./CatchWordSources";
import {mergeGameContexts} from "./word-game-context";
import {WordActivityFrame} from "./WordActivityFrame";
import {canSortFood,foodSortingWords} from "../content/food-sorting";
import {WordBuilder,orderedCalendarWords} from "./WordBuilder";
import {WordMiniGame,letterGameWords,listeningGameWords} from "./WordMiniGame";
import {VocabularyIllustration} from "./VocabularyIllustration";
import {LearningCoverArt,learningCoverSource} from "./LearningCoverArt";
import { VocabularyCards } from "./VocabularyCards";
import { WordPairs } from "./WordPairs";
import { VocabularyWriting } from "./VocabularyWriting";
import { WordSearch } from "./WordSearch";
import { useProfileLearning } from "./profile-learning";
import styles from "./QuickWords.module.css";
import type {QuickSetKind} from "../content/quick-word-expansion";
import {QuickVerbDetails} from "./QuickVerbDetails";
import {searchWords} from "./word-search";
import {wordSetMatchesSearch} from "../content/word-set-search";
import {WordReviewEntry} from "./UnifiedWordReview";
import {PersonalWordReview,TopicWordRating,usePersonalWords,personalWordSeed} from "./PersonalWordReview";
import {existingPersonalWordSeed} from "./personal-word-identity";
import {wordRoundRanges,wordSessionTimestamp,mergeWordSessions,type WordLearningSession} from "./word-learning-session";
import {spatialCapability} from "../content/spatial-capabilities";
import {SpatialPlacement,GraphicDictation} from "./SpatialActivities";
import {WordRoundCompletion} from "./WordRoundCompletion";
import {SaveWordSet} from "./SaveWordSet";
import {StudyReview} from "../cards/study-review/StudyReview";
import {wordCardMeaningChoices} from "../content/reviewed-word-card-meanings";
import type {LessonWordPractice} from "../content/lesson-word-practice";
import {sharedPracticesForWords,sharedWordPracticeHref} from "../content/shared-word-practice";
import {PaperAccordion} from "./PaperAccordion";
import {SequenceWordBar,useSequenceCompletion} from "../learning/plan/SequenceCompletion";

const sourceGameTitles={catch:"Лови слова",memory:"Мемори",pairs:"Пары",builder:"Собери слово",listening:"Послушай и выбери",letters:"Вставь букву",...extraGameTitles};
type Mode = "memory" | "sorting" | "builder" | "sequence" | "pairs" | "writing" | "search" | "letters" | "listening" | "placement" | "dictation";
const modeTitles:Record<Mode,string>={memory:"Мемори",sorting:"Сортировка еды",builder:"Собери слово",sequence:"По порядку",pairs:"Пары",letters:"Вставь букву",listening:"Послушай и выбери",writing:"Написать",search:"Поиск слов",placement:"Расставить",dictation:"Рисовать"};
const modeIcons:Record<Mode,string>={memory:"▦",sorting:"▤",builder:"▧",sequence:"①",pairs:"↔",letters:"А_",listening:"♫",writing:"✎",search:"⌕",placement:"▦",dictation:"⌁"};
const packSymbols:Record<string,string>={hello:"👋",polite:"🤝","adult-everyday":"🏡","adult-small-talk":"💬","adult-shopping":"🛍️","adult-plans":"🗓️",backpack:"🎒",instructions:"📖",requests:"🙋","child-classroom":"🙋","child-friends":"🤝","child-games":"🎲","browse:essentials":"⭐"};
export function QuickWords({ child = false, onBack,sourceIds,initialSetId,topicId,resumeInitial=false,lessonPractice,cardsOnly=false,deckTitle,returnToSource=false }: {returnToSource?:boolean;cardsOnly?:boolean;deckTitle?:string;lessonPractice?:LessonWordPractice; child?: boolean; onBack: () => void;sourceIds?:readonly string[];initialSetId?:string;topicId?:string;resumeInitial?:boolean }) {
  const screen = useRef<HTMLDialogElement>(null);
  const visible=useContext(LearningViewVisible);
  const parentHref=useContext(LearningViewHref);
  useLayoutEffect(() => {
    const dialog = screen.current;
    // Cancel at the native target before the browser closes its top-layer surface.
    // React's handler below still performs the same one-level Back transition.
    const keepOpen=(event:Event)=>event.preventDefault();
    dialog?.addEventListener("cancel",keepOpen);
    if (visible && dialog && !dialog.open) {
      if (dialog.showModal) dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    return () => { dialog?.removeEventListener("cancel",keepOpen);if(dialog?.open && dialog.close) dialog.close(); };
  }, [visible]);
  const learner = useProfileLearning();
  const sequence=useSequenceCompletion();
  const personal=usePersonalWords();
  function mistake(id:string){const word=pack?.words.find(word=>word.id===id);if(word&&pack){personal.add(word,pack,true);const ids=[...new Set([...mistakeIds,id])];setMistakeIds(ids);remember({mistakeIds:ids});}}
  const isChild = learner?.profile.child ?? child;
  const headerNavigation=useHeaderNavigation();
  const library=useMemo(()=>wordLibraryFor(isChild),[isChild]);
  const selectedTopic=isChild?undefined:navigationTopic(topicId);
  const sets=useMemo(()=>{const available=sourceIds?library.filter(set=>sourceIds.some(id=>set.id===id||set.aliases.includes(id))):wordBrowseSets(isChild);return selectedTopic?available.filter(set=>topicForWordSet(set)?.id===selectedTopic.id):available;},[library,sourceIds,isChild,selectedTopic]);
  const initialSource=library.find(set=>set.id===initialSetId)??legacyWordBrowseSet(initialSetId??"",isChild);
  const savedSessions=mergeWordSessions(learner?.learning.wordSessions,learner?.learning.wordSession?[learner.learning.wordSession]:[]);
  const deckSaved=cardsOnly?savedSessions.find(session=>sets.some(set=>set.id===session.setId||set.aliases.includes(session.setId))):undefined;
  const initialPack=sets.find(set=>set.id===initialSetId)??initialSource??(cardsOnly?(sets.find(set=>set.id===deckSaved?.setId||set.aliases.includes(deckSaved?.setId??""))??sets[0]):undefined);
  const initialSaved=initialPack?savedSessions.find(session=>session.setId===initialPack.id||initialPack.aliases.includes(session.setId)):undefined;
  void resumeInitial;
  const initialPosition=initialSaved&&initialPack?displayWordPosition(initialPack,initialSaved,initialSaved.displayVersion===2?initialPack:initialSource):{index:0,viewed:[] as string[]};
  const initialIndex=initialPosition.index;
  const [selected, setSelected] = useState<string | null>(initialSetId??(cardsOnly?initialPack?.id??null:sourceIds&&sets.length===1?sets[0].id:null));
  const [filter,setFilter]=useState<"all"|QuickSetKind>("all");
  const [search,setSearch]=useState("");
  const [searchOpen,setSearchOpen]=useState(false);
  const [collection,setCollection]=useState<{id:string;title:string}|null>(null);
  const catalogPositions=useRef<Record<string,number>>({});
  const restoreCatalog=useRef<{top:number;setId?:string;groupId?:string}|null>(null);
  function saveCatalogPosition(){catalogPositions.current[collection?.id??"root"]=screen.current?.scrollTop??0;}
  function openCollection(group:{id:string;title:string}){saveCatalogPosition();setCollection(group);}
  const [review,setReview]=useState(false);
  const [catchGame,setCatchGame]=useState(false);
  const [wordGame,setWordGame]=useState<"catch"|"memory"|"pairs"|"builder"|"listening"|"letters"|ExtraWordGame>(()=>{const saved=[...(learner?.learning.wordGames??[])].sort((a,b)=>b.updatedAt-a.updatedAt)[0]?.game;return saved&&Object.hasOwn(sourceGameTitles,saved)?saved as keyof typeof sourceGameTitles:"catch";});
  const [paperOpen,setPaperOpen]=useState(false);
  const [cardSession,setCardSession]=useState(initialPosition);
  const [run,setRun]=useState(0);
  const [round,setRound]=useState(Math.max(0,wordRoundRanges(initialPack?.words.length??0).findIndex(range=>initialIndex<range.end)));
  const [stage,setStage]=useState<WordLearningSession["stage"]>(initialSaved?.stage??(sequence?"training":"choice"));
  const [mistakeIds,setMistakeIds]=useState<string[]>(initialSaved?.mistakeIds??[]);
  const [practiceIds,setPracticeIds]=useState<string[]|undefined>(initialSaved?.practiceIds);
  const [completedKind,setCompletedKind]=useState<"cards"|"training">(initialSaved?.completedKind??"cards");
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const saved=!selected&&!review&&!catchGame?restoreCatalog.current:null;
    const target=saved?.setId?[...screen.current?.querySelectorAll<HTMLButtonElement>("[data-word-set-id]")??[]].find(button=>button.dataset.wordSetId===saved.setId):saved?.groupId?[...screen.current?.querySelectorAll<HTMLButtonElement>("[data-collection-id]")??[]].find(button=>button.dataset.collectionId===saved.groupId):null;
    (target??heading.current)?.focus({preventScroll:true});
    screen.current?.scrollTo?.(0,saved?.top??0);
    restoreCatalog.current=null;
  }, [selected,stage,review,collection?.id,catchGame,paperOpen,wordGame]);
  const [mode, setMode] = useState<Mode>(initialSaved?.mode??"pairs");
  const [moreGames,setMoreGames]=useState(!!initialSaved&&["letters","listening","builder","sequence","sorting","memory"].includes(initialSaved.mode));
  const pack = sets.find(item => item.id === selected)??library.find(item=>item.id===selected);
  const range=wordRoundRanges(pack?.words.length??0)[round]??{start:0,end:0};
  const roundStart=range.start,roundEnd=range.end;
  const practiceWords=practiceIds?pack?.words.filter(word=>practiceIds.includes(word.id)):undefined;
  const roundWords=(practiceWords?.length?practiceWords:pack?.words.slice(roundStart,roundEnd))??[];
  // One continuous presentation, with the original per-round result IDs and totals.
  const pairBlocks=pack?(practiceWords?.length?[{index:round,words:roundWords}]:wordRoundRanges(pack.words.length).slice(round).map((range,index)=>({index:round+index,words:pack.words.slice(range.start,range.end)}))).map(item=>({id:pack.words.length>6?`${pack.pairId??`quick:${pack.id}`}:round:${item.index}`:pack.pairId??`quick:${pack.id}`,title:pack.title,words:item.words.map(word=>word.id)})):[];
  const hasNextRound=!!pack&&roundEnd<pack.words.length;
  const canSearch=!!pack&&pack.kind!=="phrases"&&searchWords(roundWords).length>=4;
  const lessonWriting=!!lessonPractice&&pack?.id===lessonPractice.setId;
  const focusedWriting=lessonWriting||(!isChild&&!!pack?.id.startsWith("recognisable:"));
  const sharedPractices=pack?sharedPracticesForWords(pack.words):[];
  const enrollable=pack?.words.filter(word=>wordCardMeaningChoices(word.id).length===0)??[];
  const packEnrolled=!!pack&&enrollable.length>0&&enrollable.every(word=>{const seed=existingPersonalWordSeed(personal.rows,personalWordSeed(word,pack));return personal.rows.some(row=>row.id===`${seed.owner}:${seed.targetId}`&&row.sources.includes(pack.id));});
  const visibleMode = !isChild&&((!focusedWriting&&mode==="writing")||mode==="search")?"pairs":mode;
  const canLetters=letterGameWords(roundWords).length>=2;
  const canListen=listeningGameWords(roundWords).length>=2;
  const spatial=spatialCapability(pack);
  const modes=[...(spatial?[spatial]:[]),"pairs",...(pack&&canPlayWordMemory(pack,roundWords)?["memory" as const]:[]),...(pack&&canSortFood(pack.words)&&foodSortingWords(roundWords).length?["sorting" as const]:[]),...(canLetters?["builder" as const]:[]),...(orderedCalendarWords(roundWords).length>=2?["sequence" as const]:[]),...(canLetters?["letters" as const]:[]),...(canListen?["listening" as const]:[]),...(isChild||focusedWriting?["writing" as const]:[]),...(isChild&&canSearch?["search" as const]:[])] as Mode[];
  function remember(next:Partial<WordLearningSession>,setId=pack?.id,finished=false){
    if(!setId)return;
    const value={setId,stage,index:cardSession.index,viewed:cardSession.viewed,mode,mistakeIds,practiceIds,completedKind,updatedAt:wordSessionTimestamp(),...next,...(setId==="browse:deck:basic"?{displayVersion:2 as const}:{})};
    return learner?.update(current=>{const updated={...current,wordSession:value,viewedWordIds:[...new Set([...(current.viewedWordIds??[]),...value.viewed])],wordSessions:mergeWordSessions(current.wordSessions,current.wordSession?[current.wordSession]:[],[value])};return finished?(sequence?.stamp(updated,{kind:"words",owner:setId})??updated):updated;})??true;
  }
  function choose(item:WordLearningSet,resume?:WordLearningSession){
    saveCatalogPosition();
    if(!collection&&!search&&filter==="all"&&!sourceIds&&!selectedTopic){
      const group=wordCollections(sets,isChild).find(group=>group.sets.some(set=>set.id===item.id));
      if(group&&group.sets.length>1)setCollection({id:group.id,title:group.title});
    }
    const candidate=resume??savedSessions.find(session=>session.setId===item.id||item.aliases.includes(session.setId));
    const restored=candidate&&(candidate.setId===item.id||item.aliases.includes(candidate.setId))?candidate:undefined;
    setMistakeIds(restored?.mistakeIds??[]);setPracticeIds(restored?.practiceIds);setCompletedKind(restored?.completedKind??"cards");
    setMoreGames(!!restored&&["letters","listening","builder","sequence","sorting","memory"].includes(restored.mode));setSelected(item.id);setStage(restored?.stage??"choice");setMode(restored?.mode??"pairs");
    const previous=restored&&(restored.displayVersion===2?item:library.find(set=>set.id===restored.setId)??legacyWordBrowseSet(restored.setId,isChild));
    const next=restored?displayWordPosition(item,restored,previous):{index:0,viewed:[] as string[]};
    setCardSession(next);setRun(current=>current+1);remember({...next,stage:restored?.stage??"choice",mode:restored?.mode??"pairs",mistakeIds:restored?.mistakeIds??[],practiceIds:restored?.practiceIds,completedKind:restored?.completedKind??"cards"},item.id);
    setRound(Math.max(0,wordRoundRanges(item.words.length).findIndex(range=>next.index<range.end)));
  }
  function phase(next:typeof stage){setStage(next);remember({stage:next});}
  function finish(){const kind=stage==="cards"?"cards":"training";setCompletedKind(kind);setStage("summary");remember({stage:"summary",completedKind:kind},pack?.id,kind==="training"&&!practiceIds?.length&&(visibleMode==="pairs"||!hasNextRound));}
  function repeat(ids?:string[]){setPracticeIds(ids);setMistakeIds([]);setCardSession({index:roundStart,viewed:[]});setRun(value=>value+1);setStage("cards");remember({stage:"cards",index:roundStart,viewed:[],mistakeIds:[],practiceIds:ids});}
  function nextRound(){const index=roundEnd;setPracticeIds(undefined);setMistakeIds([]);setRound(value=>value+1);setCardSession({index,viewed:[]});setRun(value=>value+1);setStage("choice");remember({stage:"choice",index,viewed:[],mistakeIds:[],practiceIds:undefined});}
  const difficult=roundWords.filter(word=>mistakeIds.includes(word.id)||personal.rows.some(row=>row.wordId===word.id&&row.needsPractice));
  const summary=<section data-learning-result className={styles.roundSummary} aria-label="Итог занятия"><h2 className="learning-result-heading" tabIndex={-1}><span aria-hidden="true"><CompactIcon name="award"/></span>{completedKind==="cards"?"Карточки просмотрены":"Раунд завершён"}</h2><p>{roundWords.length} слов · {difficult.length?`Трудных: ${difficult.length}`:"Можно двигаться дальше"}</p>{difficult.length>0&&<button type="button" onClick={()=>repeat(difficult.map(word=>word.id))}>Повторить трудные · {difficult.length}</button>}{hasNextRound&&<button type="button" onClick={nextRound}>Следующие слова →</button>}<button type="button" onClick={()=>phase("choice")}>Выбрать активность</button><button type="button" onClick={()=>repeat()}>Повторить карточки</button><button type="button" onClick={()=>{saveCatalogPosition();setReview(true);}}>Моя колода</button></section>;
  function back() {
    if(review){restoreCatalog.current={top:catalogPositions.current[collection?.id??"root"]??0};setReview(false);}
    else if(pack&&stage!=="choice")phase("choice");
    else if(pack&&(returnToSource||(sourceIds&&sets.length===1)))onBack();
    else if(pack){restoreCatalog.current={top:catalogPositions.current[collection?.id??"root"]??0,setId:pack.id};setSelected(null);}
    else if(collection){saveCatalogPosition();restoreCatalog.current={top:catalogPositions.current.root??0,groupId:collection.id};setCollection(null);}
    else onBack();
  }
  const resume=learner?.learning.wordSession;
  const resumeCandidate=resume?(sets.find(set=>set.id===resume.setId||set.aliases.includes(resume.setId))??library.find(set=>set.id===resume.setId)):undefined;
  const resumeSet=selectedTopic&&resumeCandidate&&topicForWordSet(resumeCandidate)?.id!==selectedTopic.id?undefined:resumeCandidate;
  const visibleSets=sets.filter(item=>(filter==="all"||item.kind===filter)&&wordSetMatchesSearch(item,search));
  const renderPack=(item:WordLearningSet,index:number)=><button type="button" className={styles.pack} data-tone={index % 5} data-word-set-id={item.id} aria-label={`${item.pt} ${item.title} ${item.words.length} карточек`} key={item.id} onClick={() => choose(item)}><strong lang="pt-PT">{item.pt}</strong>{item.title!==item.pt&&<span>{item.title}</span>}<small>{item.words.length} карточек</small><span className={styles.packArt} aria-hidden="true">{learningCoverSource(item.id,item.aliases)?<LearningCoverArt id={item.id} aliases={item.aliases}/>:item.words.find(word=>word.illustration)?.illustration?<VocabularyIllustration illustration={item.words.find(word=>word.illustration)!.illustration!}/>:<span>{packSymbols[item.id]??(item.kind==="verbs"?"⚡":item.kind==="phrases"?"💬":"📚")}</span>}</span></button>;
  if(cardsOnly){
    // One visible deck; the original source sets still own identities and continuation.
    const entries=sets.flatMap(set=>set.words.map((word,index)=>({word,set,index})));
    const offset=entries.findIndex(entry=>entry.set.id===initialPack?.id&&entry.index===initialPosition.index);
    const viewed=[...new Set([...initialPosition.viewed,...savedSessions.filter(session=>sets.some(set=>set.id===session.setId||set.aliases.includes(session.setId))).flatMap(session=>session.viewed)])];
    return <dialog ref={screen} className={styles.screen} data-focused-words="true" aria-label="Колода карточек" onCancel={event=>{event.preventDefault();onBack();}}><section className={styles.root} data-card-deck>
      <header className={styles.header}><LearningBackButton label="К выбору колоды" onClick={onBack}/><h1 ref={heading} tabIndex={-1}>{deckTitle??"Карточки"}</h1></header>
      {learner?.savingError&&<p role="alert">Не удалось сохранить продолжение. Оставь колоду открытой.</p>}
      {entries.length?<DeckCardSequence words={entries.map(entry=>entry.word)} initialSession={{index:Math.max(0,offset),viewed}} onSessionChange={(index,viewed)=>{const entry=entries[index],prior=savedSessions.find(session=>session.setId===entry.set.id);setSelected(entry.set.id);setCardSession({index:entry.index,viewed:viewed.filter(id=>entry.set.words.some(word=>word.id===id))});remember({stage:"cards",index:entry.index,viewed:viewed.filter(id=>entry.set.words.some(word=>word.id===id)),mode:prior?.mode??"pairs",mistakeIds:prior?.mistakeIds??[],practiceIds:prior?.practiceIds,completedKind:prior?.completedKind??"cards"},entry.set.id);}} renderRating={word=><TopicWordRating fourGrades word={word} set={entries.find(entry=>entry.word.id===word.id)!.set}/>} renderDetails={word=>wordCardMeaningChoices(word.id).length>0?<SaveWordSet set={{...entries.find(entry=>entry.word.id===word.id)!.set,words:[word]}}/>:null}/>:<p role="status">Карточки этой колоды недоступны для выбранного профиля.</p>}
    </section></dialog>;
  }
  if(paperOpen&&!isChild){
    const close=()=>{restoreCatalog.current={top:catalogPositions.current[collection?.id??"root"]??0};setPaperOpen(false);};
    const paperSets=pack&&!sets.some(set=>set.id===pack.id)?[pack,...sets]:sets;
    return <dialog ref={screen} className={styles.screen} data-child={false} aria-label="Учить слова" onCancel={event=>{event.preventDefault();close();}}><section className={styles.root}><LearningChrome/>
      <header className={styles.header}><LearningBackButton className={styles.back} label={pack?"К активностям":"К подборкам слов"} onClick={close}/><h1 ref={heading} tabIndex={-1}>Бумажная гармошка</h1></header>
      <PaperAccordion key={learner?.profile.id??"local"} sets={paperSets} initialSetId={pack?.id} initialPart={pack?round:0}/>
    </section></dialog>;
  }
  if(catchGame){
    const activeGame=(!isChild&&(wordGame==="writing"||wordGame==="search"))||(isChild&&wordGame==="paper")?"catch":wordGame;
    const close=()=>{restoreCatalog.current={top:catalogPositions.current[collection?.id??"root"]??0};setCatchGame(false);};
    return <dialog ref={screen} className={styles.screen} data-child={isChild} aria-label="Учить слова" onCancel={event=>{event.preventDefault();close();}}><section className={styles.root}><LearningChrome/>
      <header className={styles.header}><LearningBackButton className={styles.back} label="Все подборки" onClick={close}/><h1 ref={heading} tabIndex={-1}>{sourceGameTitles[activeGame]}</h1></header>
      <label className={styles.gamePicker}>Игра<select aria-label="Игра со словами" value={activeGame} onChange={event=>{const game=event.target.value as typeof wordGame;setWordGame(game);learner?.update(current=>{const previous=current.wordGames?.find(row=>row.game===game);return {...current,wordGames:mergeGameContexts(current.wordGames,[{...previous,game,source:previous?.source??"viewed",selected:previous?.selected??[],round:previous?.round??0,pool:previous?.pool??"",updatedAt:Date.now()}])};});}}>{Object.entries(sourceGameTitles).filter(([id])=>isChild?id!=="paper":id!=="writing"&&id!=="search").map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></label>
      {learner?.savingError&&<p role="alert">Не удалось сохранить слова для повторения.</p>}
      {isExtraWordGame(activeGame)?<ExtraWordSources game={activeGame} sets={wordBrowseSets(isChild)} child={isChild} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>:activeGame==="letters"?<LetterWordSources sets={wordBrowseSets(isChild)} child={isChild} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>:activeGame==="listening"?<ListeningWordSources sets={wordBrowseSets(isChild)} child={isChild} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>:activeGame==="builder"?<BuilderWordSources sets={wordBrowseSets(isChild)} child={isChild} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>:activeGame==="pairs"?<PairsWordSources sets={wordBrowseSets(isChild)} child={isChild} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>:activeGame==="memory"?<MemoryWordSources sets={wordBrowseSets(isChild)} child={isChild} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>:<CatchWordSources sets={wordBrowseSets(isChild)} onMistake={(item,seed)=>personal.add(item.word,item.source,true,seed)}/>}
    </section></dialog>;
  }
  return <dialog ref={screen} className={styles.screen} data-child={isChild} data-focused-words={!!(pack||review||collection||selectedTopic)} aria-label="Учить слова" onCancel={event => {event.preventDefault();back();}}><section className={styles.root}><LearningChrome/>
    <header className={styles.header}><LearningBackButton className={styles.back} label={review?"Назад":pack ? stage==="training"?"Назад":(stage==="cards"||stage==="summary")?"К активностям":returnToSource?"К теме":"Все наборы" : collection?"Все сборники":"Назад к источнику"} onClick={back}/><h1 ref={heading} tabIndex={-1}>{review?"Повторение":pack ? pack.title : collection?.title??selectedTopic?.title??"Учить слова"}</h1>{!pack&&!review&&!sourceIds&&<div className={styles.headerTools} role="toolbar" aria-label="Инструменты словаря"><button type="button" className={styles.iconButton} aria-label="Поиск подборок" title="Поиск" aria-expanded={searchOpen||!!search} onClick={()=>setSearchOpen(value=>!value)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg></button>{!selectedTopic&&!collection&&<button type="button" className={styles.iconButton} aria-label="Игры со словами" title="Игры со словами" onClick={()=>{saveCatalogPosition();setCatchGame(true);}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10c3 0 5 10 3 11-2 1-4-3-5-3H9c-1 0-3 4-5 3C2 17 4 7 7 7Z"/><path d="M8 9v5m-2.5-2.5h5M16 10h.01M18 13h.01"/></svg></button>}</div>}</header>
    {!headerNavigation&&!pack&&!review&&!collection&&!selectedTopic&&<LearningAreaLinks current="words" onFollow={href=>{if(parentHref==="/cards"&&href==="/cards")onBack();}}/>}
    {!pack&&!review&&<PhraseContinuationLinks/>}
    <SequenceWordBar/>
    {learner?.savingError&&<p role="alert">Продолжение не сохранено. <button type="button" onClick={()=>remember({})}>Повторить сохранение</button></p>}
    {!review&&!pack&&resumeSet&&<details className={styles.moreLinks}><summary>Как работает продолжение</summary><p className={styles.cue}>«Продолжить» открывает сохранённую подборку и активность. В профиле сохраняется позиция просмотра карточек. Незавершённый раунд упражнения начинается заново; сохранённые результаты и личная колода остаются.</p></details>}
    {!review&&pack&&stage==="training"&&<p className={styles.cue}>{learner?"В профиле сохраняются подборка и выбранная активность. После выхода незавершённый раунд начинается заново; введённые ответы и игровое поле не восстанавливаются. Сохранённые результаты и личная колода остаются.":"Без профиля это пробная тренировка. После выхода незавершённый раунд начинается заново."}</p>}
    {!pack&&!review&&<details className={styles.moreLinks}><summary>Уроки и другие форматы</summary><div className={styles.homeActions}><LegacyLessonLink href="/learning/workshop">Строим фразы →</LegacyLessonLink>{!isChild&&<><button type="button" onClick={()=>{saveCatalogPosition();setPaperOpen(true);}}>Бумажная гармошка</button>{learner&&<><LegacyLessonLink href="/learning/gramatica-ativa/saved">Мои карточки из уроков →</LegacyLessonLink><LegacyLessonLink href="/learning/gramatica-ativa/review">Повторить сохранённые →</LegacyLessonLink></>}</>}</div></details>}
    {review?lessonPractice?<div className={styles.lessonReview}><StudyReview studyItemIds={lessonPractice.studyItemIds} embedded/></div>:<WordActivityFrame kind="cards"><PersonalWordReview/></WordActivityFrame>:!pack ? <>{learner&&!collection&&<div className={styles.homeActions}>{resumeSet&&<button type="button" onClick={()=>choose(resumeSet,resume)}>Продолжить · {resumeSet.title}</button>}<WordReviewEntry onOpen={()=>{saveCatalogPosition();setReview(true);}}/></div>}{!sourceIds&&(searchOpen||!!search)&&<div className={styles.libraryTools}><div className={styles.searchRow}><input autoFocus type="search" aria-label="Найти подборку" placeholder="Найти…" value={search} onChange={event=>setSearch(event.target.value)}/>{search&&<button type="button" className={styles.clearSearch} aria-label="Очистить поиск" onClick={()=>setSearch("")}>×</button>}</div></div>}<div className={styles.modes} role="group" aria-label="Вид подборок">{(["all","words","verbs","phrases"] as const).map(value=><button type="button" key={value} aria-pressed={filter===value} onClick={()=>setFilter(value)}>{({all:"Все",words:"Слова",verbs:"Глаголы",phrases:"Фразы"})[value]}</button>)}</div>{sourceIds?<div className={styles.grid}>{visibleSets.map(renderPack)}</div>:<WordTopicSections key={search} child={isChild} sets={visibleSets} expanded={!!search||filter!=="all"} activeGroup={collection?.id} onOpenGroup={openCollection} scoped={!!selectedTopic} renderItem={renderPack}/>}</> : <>
      {stage==="training"&&<>{!isChild&&<button type="button" className={styles.moreGames} aria-expanded={moreGames} onClick={()=>setMoreGames(value=>!value)}>Другие игры</button>}{(isChild||moreGames)&&<div className={styles.gameModes} role="group" aria-label="Тренировка">{modes.map(value=><button type="button" key={value} aria-pressed={visibleMode===value} onClick={()=>{if(value==="memory"&&visibleMode!==value)setRun(current=>current+1);setMode(value);remember({mode:value});}}>{`${modeIcons[value]} ${value==="letters"?"Буква":value==="listening"?"На слух":value==="search"?"Поиск":modeTitles[value]}`}</button>)}</div>}</>}
      {pack.words.length>6&&!(stage==="training"&&(visibleMode==="placement"||visibleMode==="dictation"))&&<p className={styles.cue}>{roundStart+1}–{stage==="training"&&visibleMode==="pairs"&&!practiceWords?.length?pack.words.length:roundEnd} / {pack.words.length}</p>}
      {stage==="choice"&&<>{sharedPractices.length>0&&<nav className={styles.lessonActions} aria-label="Практика учебных наборов">{sharedPractices.map(practice=><LegacyLessonLink key={practice.id} href={sharedWordPracticeHref(practice)}>Практика урока: {practice.title} · {practice.words.length} слов →</LegacyLessonLink>)}</nav>}<button type="button" className={styles.nextWords} onClick={()=>{if(window.confirm("Начать эту подборку сначала? Оценки и колода сохранятся.")){setRound(0);setPracticeIds(undefined);setMistakeIds([]);setCardSession({index:0,viewed:[]});setRun(value=>value+1);remember({stage:"choice",index:0,viewed:[],mistakeIds:[],practiceIds:undefined});}}}>Начать сначала</button><div className={styles.activityCards} role="group" aria-label="Выбери активность"><button type="button" data-tone="repeat" onClick={()=>{setRun(value=>value+1);setStage("cards");remember({stage:"cards"});}}><span aria-hidden="true">▱</span><strong>Карточки слов</strong>{cardSession.viewed.length>0&&<small>Продолжить</small>}</button>{!isChild&&<button type="button" data-tone="paper" onClick={()=>setPaperOpen(true)}><span aria-hidden="true">▤</span><strong>Бумажная гармошка</strong></button>}{modes.map((value,index)=><button type="button" data-tone={index%5} key={value} onClick={()=>{if(value==="memory")setRun(current=>current+1);setMode(value);setMoreGames(!(focusedWriting&&value==="writing"&&!isChild));setStage("training");remember({stage:"training",mode:value});}}><span aria-hidden="true">{modeIcons[value]}</span><strong>{modeTitles[value]}</strong></button>)}</div>{hasNextRound&&<button type="button" className={styles.nextWords} onClick={nextRound}>Следующие слова →</button>}</>}
      {stage==="summary"&&summary}
      {stage==="cards"&&(pack.id==="requests"||pack.id==="child-classroom"||pack.id==="child-friends"||pack.id==="adult-everyday"||pack.id==="adult-small-talk")&&<p className={styles.cue}>{pack.cue}</p>}
      <WordRoundCompletion value={{finish,summary}}><div key={`${pack.id}:${round}`} className={styles.exercise}>
        {stage==="cards"&&!lessonPractice&&<WordSortingCards key={`${pack.id}:${round}:${run}`} words={roundWords} set={pack} initialViewed={cardSession.viewed} onComplete={finish} onClassified={(id,grade)=>{const viewed=[...new Set([...cardSession.viewed,id])],next=roundWords.find(word=>!viewed.includes(word.id)),index=next?pack.words.findIndex(word=>word.id===next.id):Math.max(roundStart,roundEnd-1),ids=grade===0?[...new Set([...mistakeIds,id])]:mistakeIds;if(!remember({index,viewed,mistakeIds:ids}))return false;setCardSession({index,viewed});setMistakeIds(ids);return true;}}/>}
        {stage==="cards"&&lessonPractice&&<WordActivityFrame kind="cards" key={`${pack.id}:${round}:cards`}><VocabularyCards key={`${pack.id}:${run}`} words={roundWords} initialSession={{...cardSession,index:cardSession.index-roundStart}} onSessionChange={(localIndex,viewed)=>{const index=localIndex+roundStart;setCardSession({index,viewed});remember({index,viewed});}} onComplete={finish} textOnly={!roundWords.some(word=>word.illustration)} renderRating={lessonPractice?undefined:word=><TopicWordRating word={word} set={pack} onRated={grade=>{if(grade===0){const ids=[...new Set([...mistakeIds,word.id])];setMistakeIds(ids);remember({mistakeIds:ids});}}}/>} renderDetails={word=><><SaveWordSet key={`save:${word.id}`} set={{...pack,words:[word]}} additionalSource={lessonPractice?.source}/>{pack.kind==="verbs"&&<QuickVerbDetails key={`details:${word.id}`} wordId={word.id} active/>}</>}/></WordActivityFrame> }
        {stage==="training"&&visibleMode === "pairs" && <WordActivityFrame kind="pairs" key={`${pack.id}:${round}:pairs`}><WordPairs key={`${pack.id}:${round}`} words={pack.words} blocks={pairBlocks} continuous onMistake={mistake} embedded minimal maxVisible={6} onComplete={sequence?finish:()=>phase("choice")}/></WordActivityFrame>}
        {stage==="training"&&(isChild||focusedWriting) && visibleMode === "writing" && <VocabularyWriting onMistake={mistake} words={roundWords} title={pack.title} phrases={pack.kind==="phrases"} standalone={focusedWriting} trackHints={focusedWriting} compact={focusedWriting} onComplete={focusedWriting?()=>phase("choice"):undefined} completionLabel="К активностям"/>}
        {stage==="training"&&isChild && visibleMode === "search" && canSearch && <WordSearch words={roundWords} title={pack.title} embedded/>}
        {stage==="training"&&visibleMode==="memory"&&<WordMemory key={`${pack.id}:${round}:memory:${run}`} words={roundWords} attempt={run} child={isChild} onMistake={mistake} onComplete={()=>phase("choice")}/>}
        {stage==="training"&&visibleMode==="sorting"&&<FoodSorting key={`${pack.id}:${round}:sorting`} words={roundWords} child={isChild} onMistake={mistake} onComplete={()=>phase("choice")}/>}
        {stage==="training"&&(visibleMode==="builder"||visibleMode==="sequence")&&<WordBuilder key={`${pack.id}:${round}:${visibleMode}`} words={roundWords} mode={visibleMode} child={isChild} onMistake={mistake} onComplete={()=>phase("choice")}/>}
        {stage==="training"&&((visibleMode==="letters"&&canLetters)||(visibleMode==="listening"&&canListen))&&<WordMiniGame onMistake={mistake} key={`${pack.id}:${round}:${visibleMode}`} words={roundWords} mode={visibleMode as "letters"|"listening"} child={isChild} onComplete={()=>phase("choice")}/>}
        {stage==="training"&&visibleMode==="placement"&&spatial==="placement"&&<SpatialPlacement onMistake={mistake} child={isChild} onComplete={()=>phase("choice")}/>}
        {stage==="training"&&visibleMode==="dictation"&&spatial==="dictation"&&<GraphicDictation onMistake={mistake} child={isChild} onComplete={()=>phase("choice")}/>}
        {learner&&!lessonPractice&&<><button type="button" className={styles.nextWords} disabled={packEnrolled||learner.savingError} onClick={()=>personal.addSet(pack)}>{packEnrolled?"Слова набора в моей колоде ✓":pack.words.some(word=>wordCardMeaningChoices(word.id).length)?"Добавить однозначные слова набора":"Добавить весь набор в мою колоду"}</button>{pack.words.some(word=>wordCardMeaningChoices(word.id).length>0)&&<p>У слов с несколькими значениями выбери нужные карточки отдельно.</p>}</>}
      </div></WordRoundCompletion>
    </>}
    <footer className={styles.relatedFooter}>
    {(topicId==="topic:city"||pack?.aliases.some(id=>["collection:pairs-city","collection:space-directions"].includes(id)))&&<p><LegacyLessonLink href={routeDialogueHref}>Диалог о дороге · спросить и объяснить →</LegacyLessonLink></p>}
    {(topicId==="topic:city"||pack?.aliases.includes("collection:pairs-city"))&&<p><LegacyLessonLink href={directionsPhraseChainHref}>Спросить дорогу · строим фразы →</LegacyLessonLink></p>}
    {(topicId==="topic:city"||pack?.aliases.some(id=>["collection:pairs-city","collection:space-directions"].includes(id)))&&<p><LegacyLessonLink href={explainDirectionsChainHref}>Объяснить дорогу · строим фразы →</LegacyLessonLink></p>}
    {pack&&stage==="choice"&&wordSetLessonLinks(pack).length>0&&<nav className={styles.lessonActions} aria-label="Связанные уроки">{wordSetLessonLinks(pack).map(link=><LegacyLessonLink key={link.href} href={link.href}>{link.label}</LegacyLessonLink>)}</nav>}
    {lessonPractice&&<nav className={styles.lessonActions} aria-label="Связь с уроком"><button type="button" onClick={onBack}>Вернуться в урок</button>{!review&&<button type="button" onClick={()=>setReview(true)}>Повторить карточки урока</button>}</nav>}
    </footer>
  </section></dialog>;
}
