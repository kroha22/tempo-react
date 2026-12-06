"use client";
import {DeckStudyCard} from "../cards/components/DeckStudyCard";
import {PersonalCardSources} from "../cards/saved-items/PersonalCardSources";
import {useRef,useState,type ReactNode} from "react";
import {useQuery} from "@tanstack/react-query";
import {EnsureQueryScope,useQueryScope} from "../../shared/query/SessionQueryBoundary";
import {useProfileLearning} from "./profile-learning";
import {enrollPersonalWord,type PersonalWord,type PersonalWordSeed} from "./personal-word-deck";
import {existingPersonalWordSeed,personalWordIdentity,projectPersonalWords,ratePersonalWordIdentity} from "./personal-word-identity";
import type {WordLearningSet} from "../content/word-learning-library";
import type {VocabularyWord} from "../content/vocabulary-model";
import {wordSetSaveTargets} from "./SaveWordSet";
import {verbCards} from "../cards/data/verb-cards";
import {studyReviewCardById} from "../cards/study-review/catalog";
import {loadStudyReviews,gradeStudyReview} from "../cards/study-review/api";
import {saveStudyItem} from "../learning/progress/api";
import {loadCardProgress} from "../cards/api/progress";
import {useLocalCardProgress} from "../cards/query/LocalCardProgress";
import {cardsKeys,useCardProgressQuery,useSaveReviewMutation} from "../cards/query/queries";
import {currentReviewTimestamp,scheduleReview,scheduleReviewProgress,intervalLabel,type ReviewGrade,type ReviewProgress} from "../cards/scheduler";
import {CardSpeechButton} from "../cards/components/CardSpeechButton";
import {UnifiedWordReview} from "./UnifiedWordReview";
import styles from "./QuickWords.module.css";
import {HttpError} from "../../shared/http/request-json";
import {wordCardMeaningChoices} from "../content/reviewed-word-card-meanings";
import {wordLibraryFor} from "../content/word-learning-library";
import {normalizeVocabularyAnswer} from "../content/vocabulary-model";
import {wordPracticeSource,wordSetSourceContext} from "../content/word-card-source";
import {CatalogThumbnail} from "./CatalogThumbnail";
import {VocabularyIllustration} from "./VocabularyIllustration";
import {CompactIcon} from "../../shared/ui/CompactIcon";

export function personalWordSeed(word:VocabularyWord,set?:WordLearningSet):PersonalWordSeed{
  const verb=verbCards.find(card=>card.id===word.id);
  const bridge=set?wordSetSaveTargets({...set,words:[word]})[0]?.studyItemId:undefined;
  const study=bridge??(studyReviewCardById.has(word.id)?word.id:undefined);
  return {wordId:word.id,owner:verb?"legacy":study?"study":"word",targetId:verb?.id??study??word.id,front:word.label,back:word.translation};
}
/** Membership and errors live with the profile; existing review owners keep their schedules. */
export function usePersonalWords(){
  const learner=useProfileLearning();
  return {rows:learner?.learning.wordDeck??[],enabled:!!learner,addSet:(set:WordLearningSet)=>{
    const now=currentReviewTimestamp(),eventId=crypto.randomUUID();return learner?.update(current=>({...current,wordDeck:set.words.filter(word=>wordCardMeaningChoices(word.id).length===0).reduce((rows,word)=>enrollPersonalWord(rows,existingPersonalWordSeed(rows,personalWordSeed(word,set)),set.id,eventId,now),current.wordDeck??[])}))??false;
  },add:(word:VocabularyWord,set:WordLearningSet,mistake=false,seed?:PersonalWordSeed)=>{
    // Keep an explicit game meaning; unresolved broad errors remain broad until the user chooses.
    const now=Date.now(),eventId=crypto.randomUUID();
    return learner?.update(current=>({...current,wordDeck:enrollPersonalWord(current.wordDeck??[],existingPersonalWordSeed(current.wordDeck??[],seed??personalWordSeed(word,set)),set.id,eventId,now,mistake)}))??false;
  }};
}
export function PersonalWordReview({minimal=false}:{minimal?:boolean}={}){return <EnsureQueryScope><Review minimal={minimal}/></EnsureQueryScope>;}
export function TopicWordRating({word,set,onRated,fourGrades=false}:{word:VocabularyWord;set:WordLearningSet;onRated?:(grade:ReviewGrade)=>void;fourGrades?:boolean}){return wordCardMeaningChoices(word.id).length?<p>Выбери значение ниже, чтобы добавить карточку. Оценить его можно в своей колоде.</p>:<EnsureQueryScope><TopicRating key={word.id} word={word} set={set} onRated={onRated} fourGrades={fourGrades}/></EnsureQueryScope>;}
type SortControls={choose:(grade:ReviewGrade)=>void;disabled:boolean;feedback:ReactNode};
export function WordSortRating({word,set,onRated,children}:{word:VocabularyWord;set:WordLearningSet;onRated:(grade:ReviewGrade)=>void;children:(controls:SortControls)=>ReactNode}){return <EnsureQueryScope><TopicRating key={word.id} word={word} set={set} onRated={onRated} sorting={children}/></EnsureQueryScope>;}
function TopicRating({word,set,onRated,fourGrades=false,sorting}:{word:VocabularyWord;set:WordLearningSet;onRated?:(grade:ReviewGrade)=>void;fourGrades?:boolean;sorting?:(controls:SortControls)=>ReactNode}){
  const learner=useProfileLearning(),scope=useQueryScope(),local=useLocalCardProgress(),saveLegacy=useSaveReviewMutation();
  const [status,setStatus]=useState<"ready"|"saving"|"saved"|"error"|"conflict">("ready");
  const lock=useRef(false),job=useRef<(()=>Promise<void>)|null>(null);
  async function execute(){if(lock.current||!job.current)return;lock.current=true;setStatus("saving");try{await job.current();if(scope.isActive())setStatus("saved");}catch(error){if(scope.isActive())setStatus(error instanceof HttpError&&error.status===409?"conflict":"error");}finally{lock.current=false;}}
  function choose(grade:ReviewGrade){
    if(lock.current||!learner||status!=="ready")return;
    const seed=existingPersonalWordSeed(learner.learning.wordDeck??[],personalWordSeed(word,set)),at=currentReviewTimestamp(),eventId=crypto.randomUUID(),saveId=`card:${crypto.randomUUID()}`,reviewId=`review:${crypto.randomUUID()}`;
    const source=wordSetSaveTargets({...set,words:[word]}).find(target=>target.studyItemId===seed.targetId)??{studyItemId:seed.targetId,sourceType:"topic" as const,sourceId:wordPracticeSource.id,sourceContextId:wordSetSourceContext(set.id)};
    let prepared:ReviewProgress|undefined,command:Parameters<typeof gradeStudyReview>[0]|undefined;
    job.current=async()=>{
      if(!scope.isActive())throw new Error("Inactive profile");
      if(!learner.update(current=>({...current,wordDeck:enrollPersonalWord(current.wordDeck??[],seed,set.id,eventId,at)})))throw new Error("Save failed");
      if(seed.owner==="legacy"){
        const card=verbCards.find(card=>card.id===seed.targetId)!;
        prepared??=scheduleReview(card,(await loadCardProgress(scope.controller.signal,local)).find(row=>row.cardId===card.id),grade,at);
        await saveLegacy.mutateAsync(prepared);
      }else if(seed.owner==="study"){
        await saveStudyItem({...source,clientEventId:saveId},scope.controller.signal);
        if(!scope.isActive())return;
        await scope.client.invalidateQueries({queryKey:cardsKeys.savedItems(scope.scopeKey)});
        if(!command){const fresh=await loadStudyReviews(scope.controller.signal),row=fresh.cards.find(row=>row.studyItemId===seed.targetId);if(!row)throw new Error("Missing review");command={studyItemId:seed.targetId,grade,expectedVersion:row.version,clientEventId:reviewId};}
        await gradeStudyReview(command,scope.controller.signal);
        await scope.client.invalidateQueries({queryKey:["cards",scope.scopeKey,"study-reviews"]});
      }else prepared??=scheduleReviewProgress(`word:${seed.targetId}`,learner.learning.wordDeck?.find(row=>row.id===`word:${seed.targetId}`)?.progress??undefined,grade,at);
      if(!scope.isActive()||!learner.update(current=>({...current,wordDeck:ratePersonalWordIdentity(current.wordDeck??[],`${seed.owner}:${seed.targetId}`,grade,at,prepared,reviewId)})))throw new Error("Save failed");
      onRated?.(grade);
    };void execute();
  }
  if(!learner)return null;
  if(sorting)return sorting({choose,disabled:status!=="ready"||scope.blocked,feedback:status==="saving"?<p role="status">Сохраняем…</p>:status==="error"?<p role="alert">Не удалось сохранить. <button type="button" onClick={()=>void execute()}>Повторить сохранение</button></p>:status==="conflict"?<p role="alert">Карточка изменилась. <button type="button" onClick={()=>setStatus("ready")}>Обновить и повторить</button></p>:scope.blocked?<p role="alert">Сохранение недоступно. <button type="button" onClick={scope.retryAccess}>Повторить доступ</button></p>:null});
  return <div className={styles.cardRating} data-four-grades={fourGrades||undefined} aria-label="Знаешь слово?">{status==="saved"?<span role="status">✓ В моей колоде</span>:status==="conflict"?<button type="button" onClick={()=>setStatus("ready")}>Карточка изменилась. Оценить ещё раз</button>:status==="error"?<button type="button" onClick={()=>void execute()}>Повторить сохранение</button>:<>{(fourGrades?["Не знаю","Сложно","Помню","Легко"]:["Не знаю","Знаю"]).map((label,index)=>{const grade=(fourGrades?index:index===0?0:2) as ReviewGrade;return <button type="button" key={grade} data-grade={grade} disabled={status==="saving"||scope.blocked} onClick={()=>choose(grade)}>{label}</button>;})}</>}</div>;
}
function Review({minimal=false}:{minimal?:boolean}){
  const learner=useProfileLearning(),scope=useQueryScope(),local=useLocalCardProgress(),legacy=useCardProgressQuery(),saveLegacy=useSaveReviewMutation();
  const study=useQuery({queryKey:["cards",scope.scopeKey,"study-reviews"],queryFn:({signal})=>loadStudyReviews(signal),enabled:!scope.blocked});
  const [filter,setFilter]=useState<"due"|"errors"|"all">("due"),[flipped,setFlipped]=useState(false),[pinned,setPinned]=useState<PersonalWord|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(false),[now,setNow]=useState(()=>Date.now());
  const retry=useRef<(()=>Promise<void>)|null>(null),lock=useRef(false);
  const [conflict,setConflict]=useState(false);
  const stored=learner?.learning.wordDeck??[];
  const [visibleCount,setVisibleCount]=useState(60);
  const [search,setSearch]=useState(""),[sourceFilter,setSourceFilter]=useState(""),[showPaused,setShowPaused]=useState(false);
  const library=wordLibraryFor(learner?.profile.child??false);
  const illustrations=new Map(library.flatMap(set=>set.words.filter(word=>word.illustration).map(word=>[word.id,word.illustration!] as const)));
  const art=(row:PersonalWord)=><span className={styles.wordArt} aria-hidden="true">{illustrations.has(row.wordId)?<VocabularyIllustration illustration={illustrations.get(row.wordId)!}/>:<CompactIcon name={row.owner==="legacy"?"book":"words"}/>}</span>;
  let rows=[...stored];
  const addExisting=(seed:PersonalWordSeed)=>{const id=`${seed.owner}:${seed.targetId}`;if(!rows.some(row=>row.id===id))rows.push(enrollPersonalWord([],seed,"existing","existing",0)[0]);};
  for(const progress of minimal?[]:legacy.data??[]){const card=verbCards.find(card=>card.id===progress.cardId);if(card)addExisting({wordId:card.id,owner:"legacy",targetId:card.id,front:card.pt,back:card.ru});}
  for(const row of study.data?.cards??[]){const card=studyReviewCardById.get(row.studyItemId);if(card)addExisting({wordId:row.studyItemId,owner:"study",targetId:row.studyItemId,front:card.front,back:card.back});}
  rows=projectPersonalWords(rows).map(row=>{
    const identity=personalWordIdentity(row),card=identity.startsWith("study:")?studyReviewCardById.get(identity.slice("study:".length)):undefined;
    return card?{...row,front:card.front,back:card.back}:row;
  });
  function progress(row:PersonalWord){return row.owner==="word"?row.progress:row.owner==="legacy"?legacy.data?.find(item=>item.cardId===row.targetId):study.data?.cards.find(item=>item.studyItemId===row.targetId)?.progress;}
  function predicted(row:PersonalWord,grade:ReviewGrade){const previous=progress(row)??undefined,verb=row.owner==="legacy"?verbCards.find(card=>card.id===row.targetId):undefined;return verb?scheduleReview(verb,previous,grade,now):scheduleReviewProgress(row.id,previous,grade,now,row.owner==="study"&&(studyReviewCardById.get(row.targetId)?.lowerPriority??false));}
  const sources=[...new Map(rows.flatMap(row=>row.sources.flatMap(source=>{const set=library.find(set=>set.id===source||set.aliases.includes(source));return set?[[set.id,set.title] as const]:[];}))).entries()];
  const matches=(row:PersonalWord)=>(!search||normalizeVocabularyAnswer(`${row.front} ${row.back}`).includes(normalizeVocabularyAnswer(search)))&&(!sourceFilter||sourceFilter.startsWith("owner:")?(!sourceFilter||(sourceFilter==="owner:study"?personalWordIdentity(row).startsWith("study:"):row.owner===sourceFilter.slice(6))):row.sources.some(source=>{const set=library.find(set=>set.id===sourceFilter);return source===sourceFilter||set?.aliases.includes(source);}));
  const filtered=rows.filter(matches);
  const due=filtered.filter(row=>!row.suspended&&(row.needsPractice||!progress(row)||progress(row)!.due<=now)).sort((a,b)=>(a.needsPractice?-1:0)-(b.needsPractice?-1:0)||(progress(a)?.due??0)-(progress(b)?.due??0));
  const queue=filter==="errors"?due.filter(row=>row.needsPractice):due;
  const active=pinned??queue[0];
  function pause(row:PersonalWord){if(!learner)return;const identity=personalWordIdentity(row);if(!learner.update(current=>{const stored=current.wordDeck??[],all=stored.some(item=>item.id===row.id)?stored:enrollPersonalWord(stored,row,"existing",crypto.randomUUID(),now);return {...current,wordDeck:all.map(item=>personalWordIdentity(item)===identity?{...item,suspended:!row.suspended,updatedAt:Date.now()}:item)};}))setError(true);else{setPinned(null);setFlipped(false);}}
  const [reviewed,setReviewed]=useState(0);
  function changeFilter(value:typeof filter){setFilter(value);setPinned(null);setFlipped(false);}
  async function execute(job:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setError(false);retry.current=job;try{await job();if(!scope.isActive())return;retry.current=null;setPinned(null);setFlipped(false);setReviewed(value=>value+1);setNow(currentReviewTimestamp());}catch(error){if(scope.isActive()){setError(true);if(error instanceof HttpError&&error.status===409){retry.current=null;setConflict(true);}}}finally{lock.current=false;if(scope.isActive())setBusy(false);}}
  function rate(grade:ReviewGrade){
    if(!active||!learner)return;
    const row=active,at=currentReviewTimestamp();let prepared:ReviewProgress|undefined;
    let command:Parameters<typeof gradeStudyReview>[0]|undefined;
    const saveId=`card:${crypto.randomUUID()}`,reviewId=`review:${crypto.randomUUID()}`;
    void execute(async()=>{
      if(!scope.isActive())throw new Error("Inactive profile");
      if(row.owner==="legacy"){
        const card=verbCards.find(card=>card.id===row.targetId);if(!card)throw new Error("Unknown verb");
        prepared??=scheduleReview(card,(await loadCardProgress(scope.controller.signal,local)).find(item=>item.cardId===card.id),grade,at);
        await saveLegacy.mutateAsync(prepared);
      }else if(row.owner==="study"){
        await saveStudyItem({studyItemId:row.targetId,sourceType:"topic",sourceId:"topic:word-practice",clientEventId:saveId},scope.controller.signal);
        if(!command){const fresh=await loadStudyReviews(scope.controller.signal),version=fresh.cards.find(item=>item.studyItemId===row.targetId)?.version;if(version===undefined)throw new Error("Missing review");command={studyItemId:row.targetId,expectedVersion:version,grade,clientEventId:reviewId};}
        await gradeStudyReview(command,scope.controller.signal);
        await study.refetch();
      }else prepared??=scheduleReviewProgress(row.id,row.progress??undefined,grade,at);
      if(!scope.isActive()||!learner.update(current=>({...current,wordDeck:ratePersonalWordIdentity(current.wordDeck?.some(item=>item.id===row.id)?current.wordDeck:enrollPersonalWord(current.wordDeck??[],row,"existing",reviewId,at),row.id,grade,at,prepared,reviewId)})))throw new Error("Save failed");
    });
  }
  if(!learner)return <UnifiedWordReview/>;
  const loading=legacy.isPending||study.isPending,loadError=legacy.isError||study.isError||scope.blocked;
  return <section className={styles.review} aria-label="Моя колода">
    {!minimal&&<div className={styles.libraryTools}><input type="search" aria-label="Поиск в моей колоде" placeholder="Найти слово…" value={search} disabled={busy} onChange={event=>{setSearch(event.target.value);setVisibleCount(60);setPinned(null);setFlipped(false);}}/><select aria-label="Тема или источник карточек" value={sourceFilter} disabled={busy} onChange={event=>{setSourceFilter(event.target.value);setVisibleCount(60);setPinned(null);setFlipped(false);}}><option value="">Все темы и источники</option><option value="owner:study">Сохранённые значения</option><option value="owner:legacy">Колода глаголов</option><option value="owner:word">Слова из подборок</option>{sources.map(([id,title])=><option key={id} value={id}>{title}</option>)}</select>{filter==="all"&&<label><input type="checkbox" checked={showPaused} onChange={event=>setShowPaused(event.target.checked)}/>Показывать отложенные</label>}</div>}
    {!minimal&&<div className={styles.modes} role="group" aria-label="Карточки для повторения"><button type="button" disabled={busy} aria-pressed={filter==="due"} onClick={()=>changeFilter("due")}>Пора повторить · {loading||loadError?"…":due.length}</button><button type="button" disabled={busy} aria-pressed={filter==="errors"} onClick={()=>changeFilter("errors")}>С ошибками · {filtered.filter(row=>!row.suspended&&row.needsPractice).length}</button><button type="button" disabled={busy} aria-pressed={filter==="all"} onClick={()=>changeFilter("all")}>Все · {filtered.filter(row=>showPaused||!row.suspended).length}</button></div>}
    {loading&&<p role="status">Загружаем…</p>}
    {(loadError||error)&&<p role="alert">Не удалось сохранить или загрузить карточки. <button type="button" disabled={busy} onClick={()=>{if(retry.current)void execute(retry.current);else{setError(false);setConflict(false);setPinned(null);setFlipped(false);scope.retryAccess();void legacy.refetch();void study.refetch();}}}>{conflict?"Карточка изменилась. Обновить":"Повторить"}</button></p>}
    {!loading&&!loadError&&(filter==="all"?<div className={styles.grid}>{filtered.filter(row=>showPaused||!row.suspended).slice(0,visibleCount).map(row=><div className={styles.deckEntry} key={row.id}><button type="button" onClick={()=>{setPinned(row);setFlipped(false);setFilter("due");}}>{art(row)}<strong lang="pt-PT">{row.front}</strong><span>{row.back}</span><small>{row.errors?`Ошибок: ${row.errors} · `:""}{row.suspended?"Отложена":row.needsPractice||!progress(row)||progress(row)!.due<=now?"Повторить":`Через ${intervalLabel((progress(row)!.due-now)/86400000)}`}</small></button><button type="button" onClick={()=>pause(row)}>{row.suspended?"Вернуть в повторение":"Отложить"}</button></div>)}{filtered.filter(row=>showPaused||!row.suspended).length>visibleCount&&<button type="button" onClick={()=>setVisibleCount(value=>value+60)}>Показать ещё</button>}{!filtered.some(row=>showPaused||!row.suspended)&&<p role="status">Карточек по выбранным условиям нет.</p>}</div>:active?<>
      {minimal?<DeckStudyCard front={active.front} back={active.back} flipped={flipped} disabled={busy||error} onFlip={()=>{setPinned(active);setFlipped(value=>!value);}} image={art(active)}/>:<><button type="button" className={styles.reviewCard} aria-label="Показать ответ" aria-expanded={flipped} disabled={busy||error} onClick={()=>{setPinned(active);setFlipped(true);}}>{flipped&&art(active)}<strong lang="pt-PT">{active.front}</strong>{flipped&&<span>{active.back}</span>}</button><CardSpeechButton text={active.front}/></>}
      {flipped&&<div className={styles.grades} aria-label="Как вспомнилось?">{["Не знаю","Сложно","Помню","Легко"].map((label,index)=><button type="button" key={label} data-grade={index} disabled={busy||error} onClick={()=>rate(index as ReviewGrade)}>{label}<small>{intervalLabel(predicted(active,index as ReviewGrade).interval)}</small></button>)}</div>}
      {!minimal&&<><PersonalCardSources word={active}/><button type="button" className={styles.reviewPause} disabled={busy||error} onClick={()=>pause(active)}>Отложить карточку</button></>}
      {busy&&<p role="status">Сохраняем…</p>}
    </>:<div className={styles.emptyDeck}><CatalogThumbnail id="browse:essentials"/><p role="status">{filter==="errors"?(search||sourceFilter?"Нет трудных слов по выбранным условиям":"Трудные слова разобраны"):rows.length?(search||sourceFilter?"По выбранным условиям повторять пока нечего":"На сегодня всё"):minimal?"Сохраняй слова из занятий — они появятся здесь":"Добавляй слова из тем или игр"}</p></div>)}
    {!loading&&!loadError&&!active&&filter!=="all"&&reviewed>0&&<p>Повторено карточек: {reviewed}</p>}
  </section>;
}
