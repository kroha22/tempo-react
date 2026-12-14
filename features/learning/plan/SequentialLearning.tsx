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
import {SequenceCompletion,type SequenceEvidence} from "./SequenceCompletion";
import {ThemeRowIcon} from "./ThemeRowIcon";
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
  const steps=stepsFor(learner.profile.child),cursor=learner.learning.sequence;
  const step=steps.find(step=>step.key===cursor?.stepKey),index=step?steps.indexOf(step):0;
  const profile=useRef(learner.profile.id);profile.current=learner.profile.id;
  const compatible=!!cursor&&cursor.child===learner.profile.child&&!!step;
  useEffect(()=>{if(visible){heading.current?.focus({preventScroll:true});window.scrollTo(0,0);}},[open,cursor?.stepKey,cursor?.phase,visible]);
  const blocked=learner.savingError||error||!!practice?.error;
  function write(next:LearningSequence,expected?:LearningSequence){
    let matched=true;
    const okay=learner.update(current=>{if(expected&&(current.sequence?.runId!==expected.runId||current.sequence.stepKey!==expected.stepKey||current.sequence.phase!==expected.phase)){matched=false;return current;}return {...current,sequence:{...next,updatedAt:Math.max(Date.now(),(current.sequence?.updatedAt??0)+1)}};});
    setError(!okay||!matched);return okay&&matched;
  }
  function start(){if(blocked)return;if(write({version:1,runId:crypto.randomUUID(),stepKey:steps[0].key,phase:"running",child:learner.profile.child,updatedAt:Date.now()}))setOpen(true);}
  function advance(){
    if(!compatible||!cursor||blocked)return;
    const next=steps[index+1];
    if(write({...cursor,stepKey:next?.key??cursor.stepKey,phase:next?"running":"done"},cursor))setOpen(!!next);
  }
  function stamp(next:typeof learner.learning,evidence:SequenceEvidence){
    const current=next.sequence;
    if(!visible||!open||profile.current!==learner.profile.id||!compatible||!step||!cursor||!current||current.runId!==cursor.runId||current.stepKey!==step.key||current.phase!=="running"||current.child!==learner.profile.child||step.kind!==evidence.kind)return next;
    const sets=[...wordBrowseSets(learner.profile.child),...wordLibraryFor(learner.profile.child)];
    const owner=step.kind==="words"?sets.find(set=>set.id===step.owner||set.aliases.includes(step.owner))?.id:step.kind==="chain"?phraseChainFor(step.owner)?.id:step.owner;
    if(owner!==evidence.owner)return next;
    return {...next,sequence:{...current,phase:"completed" as const,updatedAt:Math.max(Date.now(),current.updatedAt+1)}};
  }
  const sets=[...wordBrowseSets(learner.profile.child),...wordLibraryFor(learner.profile.child)];
  const wordSet=step?.kind==="words"?sets.find(set=>set.id===step.owner||set.aliases.includes(step.owner)):undefined;
  const available=!step||step.kind!=="words"||!!wordSet;
  const href=wordSet?`/learning/quick-words?set=${encodeURIComponent(wordSet.id)}`:step?.href;
  const exit=()=>{if(!blocked)setOpen(false);};
  return <section className={styles.root} data-playing={open} data-lesson-surface={open?"sequence":undefined} aria-label="Последовательная подборка">
    <header><span><ThemeRowIcon kind="compass"/> Шаг за шагом</span><h1 ref={heading} tabIndex={-1}>{open&&step?step.title:"Первая подборка"}</h1><p>{compatible&&cursor?.phase!=="done"?`${index+1} / ${steps.length} · ${step?.title}`:"От первых слов к повседневным и школьным делам"}</p>{open&&<nav><button disabled={blocked} onClick={exit}>К подборке</button>{step?.kind==="explanation"&&cursor?.phase==="running"&&<button disabled={blocked} onClick={advance}>Продолжить →</button>}</nav>}</header>
    {blocked&&<p role="alert">Продолжение ещё не сохранено. Оставь экран открытым и повтори сохранение в сообщении выше.<button type="button" onClick={()=>{if(!learner.savingError)setError(false);}}>Проверить сохранение</button></p>}
    {cursor&&!compatible&&<p role="status">Подача подборки изменилась. Можно начать подходящую подборку; результаты занятий останутся.</p>}
    {compatible&&cursor?.phase==="done"?<><h2>Подборка завершена</h2><p>Результаты остались в своих уроках. Можно повторить подборку или выбрать другую тему.</p><button disabled={blocked} onClick={start}>Повторить подборку</button></>:
      !open?<><p>Материалы идут друг за другом. После задания — следующий шаг; из подборки можно выйти и вернуться позже.</p>{compatible?<button disabled={blocked} onClick={()=>setOpen(true)}>Продолжить подборку</button>:<button disabled={blocked} onClick={start}>Начать подборку · {steps.length} шагов</button>}<ol>{steps.map((row,i)=><li key={row.key} aria-current={compatible&&i===index?"step":undefined}><span>{i+1}</span>{row.title}</li>)}</ol></>:
      compatible&&step&&cursor?<>
        {cursor.phase==="completed"?<div role="status"><h2>Шаг завершён</h2><p>Результат сохранён. {steps[index+1]?`Дальше: ${steps[index+1].title}`:"Это последний шаг подборки."}</p><button disabled={blocked} onClick={advance}>{steps[index+1]?"Следующий шаг →":"Завершить подборку"}</button></div>:
          !available?<p role="alert">Этот набор недоступен для текущего профиля. Вернись к подборке.</p>:
          <SequenceCompletion value={{stamp,exit,label:`${index+1} / ${steps.length} · ${step.title}`}}><div key={`${cursor.runId}:${step.key}`} className={styles.player}>{step.kind==="explanation"||step.owner.startsWith("prep:")?<TestPreparation initialUnitId={step.kind==="explanation"?step.owner:step.owner.slice(5)} onUnitChange={()=>{}} onBack={exit} onOpen={()=>{}} flowPage={step.kind==="explanation"?"theory":"practice"} separateWords/>:render(href!,exit)}</div></SequenceCompletion>}
      </>:null}
    <footer><LegacyLessonLink href="/learning/plan">К общему плану →</LegacyLessonLink>{step&&<LegacyLessonLink href={`/learning/plan?block=theme:${step.theme}`}>К теме →</LegacyLessonLink>}</footer>
  </section>;
}
