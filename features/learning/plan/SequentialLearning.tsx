"use client";
import {useContext,useEffect,useRef,useState,type ReactNode} from "react";
import {useProfileLearning} from "../../practice/profile-learning";
import {usePracticePlan} from "../../practice/plan/PracticePlanContext";
import {TestPreparation} from "../../practice/TestPreparation";
import {LearningViewVisible} from "../../practice/LearningViewVisibility";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {wordLibraryFor} from "../../content/word-learning-library";
import {phraseChainFor} from "../../content/phrase-chains";
import {LegacyLessonLink} from "../../practice/LegacyLessonLink";
import {stepsFor,type LearningSequence} from "./sequence-model";
import {SequenceCompletion,type SequenceEvidence,type GrammarSequenceBridge} from "./SequenceCompletion";
import {grammarSequenceSteps} from "./sequence-grammar-steps";
import {ThemeRowIcon,unitIcon} from "./ThemeRowIcon";
import {learningBlocks,learningBlockForStep} from "./learning-blocks";
import {learningTitle} from "./learning-labels";
import styles from "./SequentialLearning.module.css";

export function SequentialLearning({render}:{render:(href:string,onBack:()=>void)=>ReactNode}){
  const learner=useProfileLearning();
  return learner?<Sequence key={learner.profile.id} render={render}/>:<section className={styles.root}><h1>Шаг за шагом</h1><p>Выбери профиль в меню, чтобы сохранять место в подборке.</p><LegacyLessonLink href="/learning/plan">К общему плану →</LegacyLessonLink></section>;
}
function Sequence({render}:{render:(href:string,onBack:()=>void)=>ReactNode}){
  const learner=useProfileLearning()!,visible=useContext(LearningViewVisible);
  const practice=usePracticePlan();
  const [open,setOpen]=useState(false),[error,setError]=useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const cursor=learner.learning.sequence;
  const steps=stepsFor(learner.profile.child,cursor?.child===learner.profile.child?cursor.routeRevision??1:3);
  const step=steps.find(step=>step.key===cursor?.stepKey),index=step?steps.indexOf(step):0;
  const profile=useRef(learner.profile.id);profile.current=learner.profile.id;
  const compatible=!!cursor&&cursor.child===learner.profile.child&&!!step;
  useEffect(()=>{if(visible){heading.current?.focus({preventScroll:true});window.scrollTo(0,0);}},[open,cursor?.stepKey,cursor?.phase,visible]);
  // A retry can commit the pending cursor through the profile's shared banner.
  // Clear the local write failure when that acknowledged state reaches this view.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- synchronize the external profile persistence acknowledgement
  useEffect(()=>{if(!learner.savingError)setError(false);},[cursor?.updatedAt,learner.savingError]);
  const blocked=learner.savingError||error||!!practice?.error;
  function write(next:LearningSequence,expected?:LearningSequence){
    let matched=true;
    const okay=learner.update(current=>{if(expected&&(current.sequence?.runId!==expected.runId||current.sequence.stepKey!==expected.stepKey||current.sequence.phase!==expected.phase)){matched=false;return current;}return {...current,sequence:{...next,updatedAt:Math.max(Date.now(),(current.sequence?.updatedAt??0)+1)}};});
    setError(!okay||!matched);return okay&&matched;
  }
  function start(){if(blocked)return;if(write({version:1,routeRevision:3,runId:crypto.randomUUID(),stepKey:stepsFor(learner.profile.child)[0].key,phase:"running",child:learner.profile.child,updatedAt:Date.now()}))setOpen(true);}
  function advance(){
    if(!compatible||!cursor||blocked)return;
    const next=steps[index+1];
    if(write({...cursor,stepKey:next?.key??cursor.stepKey,phase:next?"running":"done",grammarSessionId:undefined,grammarCompletionAt:undefined,grammarResult:undefined},cursor))setOpen(!!next);
  }
  function stamp(next:typeof learner.learning,evidence:SequenceEvidence){
    const current=next.sequence;
    if(!visible||!open||profile.current!==learner.profile.id||!compatible||!step||!cursor||!current||current.runId!==cursor.runId||current.stepKey!==step.key||current.phase!=="running"||current.child!==learner.profile.child||step.kind!==evidence.kind)return next;
    const sets=[...wordBrowseSets(learner.profile.child),...wordLibraryFor(learner.profile.child)];
    const owner=step.kind==="words"?sets.find(set=>set.id===step.owner||set.aliases.includes(step.owner))?.id:step.kind==="chain"?phraseChainFor(step.owner)?.id:step.owner;
    if(owner!==evidence.owner)return next;
    return {...next,sequence:{...current,phase:"completed" as const,updatedAt:Math.max(Date.now(),current.updatedAt+1)}};
  }
  function updateGrammar(change:(saved:LearningSequence)=>LearningSequence|undefined){
    if(!visible||!open||!cursor||!step||step.kind!=="grammar")return false;
    let accepted=false;
    const okay=learner.update(current=>{
      const saved=current.sequence;
      if(!saved||saved.runId!==cursor.runId||saved.stepKey!==step.key||saved.child!==learner.profile.child||!saved.routeRevision||saved.phase==="done")return current;
      const next=change(saved);if(!next)return current;accepted=true;
      return next===saved?current:{...current,sequence:{...next,updatedAt:Math.max(Date.now(),saved.updatedAt+1)}};
    });
    return okay&&accepted;
  }
  const grammar:GrammarSequenceBridge|undefined=step?.kind==="grammar"?{
    lessonId:step.owner,
    ...(cursor?.grammarSessionId&&cursor.grammarCompletionAt!==undefined?{pending:{sessionId:cursor.grammarSessionId,completedAt:cursor.grammarCompletionAt}}:{}),
    bind:sessionId=>updateGrammar(saved=>saved.phase!=="running"||saved.grammarCompletionAt!==undefined?undefined:saved.grammarSessionId===sessionId?saved:{...saved,grammarSessionId:sessionId}),
    prepare:(sessionId,completedAt)=>{
      let prepared:number|undefined;
      const okay=updateGrammar(saved=>{if(saved.grammarSessionId!==sessionId)return;prepared=saved.grammarCompletionAt??completedAt;return saved.grammarCompletionAt!==undefined?saved:{...saved,grammarCompletionAt:prepared};});
      return okay?prepared:undefined;
    },
    acknowledge:(sessionId,completedAt,result)=>updateGrammar(saved=>saved.grammarSessionId!==sessionId||saved.grammarCompletionAt!==completedAt?undefined:saved.phase==="completed"?saved.grammarResult===result?saved:undefined:{...saved,phase:"completed",grammarResult:result}),
  }:undefined;
  const sets=[...wordBrowseSets(learner.profile.child),...wordLibraryFor(learner.profile.child)];
  const wordSet=step?.kind==="words"?sets.find(set=>set.id===step.owner||set.aliases.includes(step.owner)):undefined;
  const available=!step||step.kind!=="words"||!!wordSet;
  const href=wordSet?`/learning/quick-words?set=${encodeURIComponent(wordSet.id)}`:step?.href;
  const exit=()=>{if(!blocked)setOpen(false);};
  const grammarPlaying=open&&step?.kind==="grammar"&&cursor?.phase==="running";
  const overviewList=(rows:typeof steps)=><ol>{rows.map(row=><li key={row.key} aria-current={compatible&&row.key===step?.key?"step":undefined}><span>{steps.indexOf(row)+1}</span>{learningTitle(row.title)}</li>)}</ol>;
  const overviewRows=(rows:typeof steps)=>cursor?.routeRevision===3||!cursor?learningBlocks.map(block=>{const selected=rows.filter(row=>learningBlockForStep(row.key)?.id===block.id);return selected.length?<section className={styles.blockOverview} key={block.id}><h2>{block.title}</h2>{overviewList(selected)}</section>:null;}):overviewList(rows);
  return <section className={styles.root} data-playing={open} data-lesson-surface={open?"sequence":undefined} aria-label="Последовательная подборка">
    <header><span><ThemeRowIcon kind="compass"/> Шаг за шагом</span><h1 ref={heading} tabIndex={-1}>{grammarPlaying?"Полный урок":open&&step?learningTitle(step.title):"Первая подборка"}</h1><p>{compatible&&cursor?.phase!=="done"?`${index+1} / ${steps.length}${grammarPlaying?"":` · ${learningTitle(step?.title??"")}`}`:"От первых слов к повседневным и школьным делам"}</p>{open&&<nav><button disabled={blocked} onClick={exit}>К подборке</button>{step?.kind==="explanation"&&cursor?.phase==="running"&&<button disabled={blocked} onClick={advance}>Продолжить →</button>}</nav>}</header>
    {cursor?.routeRevision===3&&step&&<p>{learningBlockForStep(step.key)?.title}</p>}
    {blocked&&<p role="alert">Продолжение ещё не сохранено. Оставь экран открытым и повтори сохранение в сообщении выше.<button type="button" onClick={()=>{if(!learner.savingError)setError(false);}}>Проверить сохранение</button></p>}
    {cursor&&!compatible&&<p role="status">Подача подборки изменилась. Можно начать подходящую подборку; результаты занятий останутся.</p>}
    {compatible&&cursor?.phase==="done"?<><h2>Подборка завершена</h2><p>Результаты остались в своих уроках. Можно повторить подборку или выбрать другую тему.</p><button disabled={blocked} onClick={start}>{cursor.routeRevision?"Повторить подборку":"Начать обновлённую подборку"}</button></>:
      !open?<><p>Материалы идут друг за другом. После задания — следующий шаг; из подборки можно выйти и вернуться позже.</p>{compatible?<button disabled={blocked} onClick={()=>setOpen(true)}>Продолжить подборку</button>:<button disabled={blocked} onClick={start}>Начать подборку · {steps.length}</button>}{steps.length>15?<>{overviewRows(steps.slice(index,index+3))}<details><summary>Все шаги · {steps.length}</summary>{overviewRows(steps)}</details></>:overviewRows(steps)}</>:
      compatible&&step&&cursor?<>
        {cursor.phase==="completed"?<div role="status"><h2>{cursor.grammarResult&&cursor.grammarResult!=="demonstrated"?"Урок завершён · стоит повторить":"Шаг завершён"}</h2><p>Результат сохранён.{cursor.grammarResult==="demonstrated"?" Получилось в этой проверке; это не отметка устойчивого освоения.":cursor.grammarResult?" Эта попытка требует повторения; прежний лучший результат урока сохраняется.":""} {steps[index+1]?`Дальше: ${learningTitle(steps[index+1].title)}`:"Это последний шаг подборки."}</p><button disabled={blocked} onClick={advance}>{steps[index+1]?"Следующий шаг →":"Завершить подборку"}</button></div>:
          !available?<p role="alert">Этот набор недоступен для текущего профиля. Вернись к подборке.</p>:
          <SequenceCompletion value={{stamp,exit,grammar,blocked,label:`${index+1} / ${steps.length} · ${learningTitle(step.title)}`}}><div key={`${cursor.runId}:${step.key}`} className={styles.player}>{step.kind==="explanation"?<TestPreparation initialUnitId={step.owner} onUnitChange={()=>{}} onBack={exit} onOpen={()=>{}} flowPage="theory" separateWords/>:render(href!,exit)}</div></SequenceCompletion>}
      </>:null}
    {!open&&cursor&&cursor.routeRevision!==3&&<aside><p>Текущее место и прежний порядок сохранены. Можно продолжить их или начать новый запуск по шести тематическим блокам.</p><button disabled={blocked} onClick={()=>{if(window.confirm("Начать обновлённую подборку сначала? Текущее место в подборке будет заменено. Результаты всех уроков, слова и карточки сохранятся."))start();}}>Начать обновлённую подборку</button><details><summary>Грамматические уроки · {grammarSequenceSteps.length}</summary><ul>{grammarSequenceSteps.map(row=><li key={row.key}><LegacyLessonLink href={row.href}><ThemeRowIcon kind={row.checkpoint?"practice":unitIcon(row.unit)}/>{learningTitle(row.title)} →</LegacyLessonLink></li>)}</ul></details></aside>}
    <footer><LegacyLessonLink href="/learning/plan">К общему плану →</LegacyLessonLink>{step&&<LegacyLessonLink href={`/learning/plan?block=theme:${step.theme}`}>К теме →</LegacyLessonLink>}</footer>
  </section>;
}
