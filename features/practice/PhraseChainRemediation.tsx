"use client";
import {useState,useId,useRef,useLayoutEffect,useContext} from "react";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import type {PhraseRun,PhraseAction} from "./phrase-chain-progress";
import {startPhraseReview,changePhraseReview,mergePhraseReviews,weakPhraseIndices,phraseReviewCounts,type PhraseReview} from "./phrase-review-progress";
import {useProfileLearning} from "./profile-learning";
import {LearningViewVisible} from "./LearningViewVisibility";
import {PhraseChainStimulus} from "./PhraseChainStimulus";
import {PhraseAnswerOptions} from "./PhraseAnswerOptions";
import {CompactIcon} from "../../shared/ui/CompactIcon";
import {LearningResultHeading,LearningResultStats} from "../../shared/ui/LearningResult";

/** A separate saved practice. Original current/best and card schedules are read-only. */
export function PhraseChainRemediation({chain,run:source,autoOpen=false,blocked:outerBlocked=false,onBlockedChange}:{chain:PhraseChainDefinition;run?:PhraseRun;autoOpen?:boolean;blocked?:boolean;onBlockedChange?:(blocked:boolean)=>void}){
 const learner=useProfileLearning(),visible=useContext(LearningViewVisible),stored=learner?.learning.phraseReviews?.find(row=>row.chainId===chain.id);
 const [opened,setOpened]=useState(autoOpen&&!!stored),[demo,setDemo]=useState<PhraseReview>(),[pending,setPending]=useState<PhraseReview>(),[heard,setHeard]=useState("");
 const unsaved=pending&&JSON.stringify(stored)!==JSON.stringify(pending)?pending:undefined;
 const hasUnsaved=!!unsaved;
 const run=unsaved??(learner?stored:demo),blocked=!!unsaved||outerBlocked||!!learner?.savingError;
 const input=useRef<HTMLInputElement>(null),caret=useRef<number|null>(null),id=useId();
 useLayoutEffect(()=>{onBlockedChange?.(hasUnsaved);return ()=>onBlockedChange?.(false);},[hasUnsaved,onBlockedChange]);
 useLayoutEffect(()=>{if(opened&&visible)input.current?.focus({preventScroll:true});},[opened,run?.id,run?.index,visible]);
 useLayoutEffect(()=>{if(caret.current!==null){const at=caret.current;caret.current=null;input.current?.setSelectionRange(at,at);}},[run?.revision]);
 const indices=source?.phase==="summary"?weakPhraseIndices(source):[];
 function save(next:PhraseReview){if(!learner){setDemo(next);return true;}const okay=learner.update(current=>({...current,phraseReviews:mergePhraseReviews(current.phraseReviews,[next])}));setPending(okay?undefined:next);return okay;}
 function start(){if(blocked||!source)return;const next=startPhraseReview(chain,source,`phrase-review:${crypto.randomUUID()}`,Math.max(Date.now(),(run?.updatedAt??-1)+1));if(next){setOpened(true);save(next);}}
 function act(action:PhraseAction){if(!run||blocked)return false;return save(changePhraseReview(run,action,Date.now()));}
 if(!indices.length&&!run)return null;
 if(!opened)return <button type="button" disabled={blocked} onClick={()=>{if(run?.phase==="practice"||!indices.length)setOpened(true);else start();}}>{run?.phase==="practice"?`Продолжить повтор слабых мест · ${run.index+1}/${run.indices.length}`:indices.length?`Повторить слабые места · ${indices.length}`:"Посмотреть итог повтора"}</button>;
 if(!run)return null;
 const row=run.rows[run.index],step=chain.steps[run.indices[run.index]],unheard=step.stimulus?.kind==="audio"&&!row.done&&heard!==`${run.id}:${run.index}`&&!row.help.length,counts=phraseReviewCounts(run);
 return <section className="workshop-stimulus phrase-review" aria-label="Повтор слабых мест">
  <details className="review-note"><summary>О сохранении повтора</summary><p>Отдельный повтор: полный проход и карточки не меняются. {learner?"Ввод, помощь и шаг сохраняются в этом профиле.":"Пробный повтор без постоянного сохранения."}</p></details>
  {run.phase==="summary"?<div data-learning-result><LearningResultHeading>Слабые места повторены.</LearningResultHeading><LearningResultStats items={[{label:"С первой попытки без открытой помощи",value:`${counts.independent} / ${counts.total}`},{label:"С открытой помощью",value:counts.helped},{label:"Исправлено после ошибки",value:counts.corrected}]}/>{!!indices.length&&<button type="button" disabled={blocked} onClick={start}>Начать новый повтор слабых мест</button>}</div>:<>
   <p className="phrase-chain-stage"><CompactIcon name="words"/>{run.index+1} / {run.indices.length} · задание {run.indices[run.index]+1} исходной цепочки</p>
   {step.dialogue&&<div aria-label="Контекст диалога для повтора"><p>{chain.dialogue?.scenes.find(scene=>scene.id===step.dialogue?.sceneId)?.context}</p><p>Твоя роль: {step.dialogue.speaker}</p>{step.dialogue.before?.map((line,i)=><p key={i}><strong>{line.speaker}: </strong><span lang="pt-PT">{line.pt}</span></p>)}</div>}
   <PhraseChainStimulus step={step} row={row} blocked={blocked||!visible} onSupport={()=>act({type:"help",help:"source"})} onHeard={()=>setHeard(`${run.id}:${run.index}`)}/>
   <p className="phrase-chain-prompt" id={`${id}-prompt`}>{step.task.prompt}</p>
   <form onSubmit={event=>{event.preventDefault();if(!unheard)act({type:row.done?"next":"check"});}}>
    <PhraseAnswerOptions task={step.task} answer={row.answer} disabled={blocked||row.done} inputRef={input} onChange={answer=>act({type:"answer",answer})}/>
    <label htmlFor={id}>Ответ для повтора</label>{step.task.options?<output id={id} lang="pt-PT" aria-describedby={`${id}-prompt ${id}-feedback`}>{row.answer||"Пока не выбран"}</output>:<input ref={input} id={id} lang="pt-PT" value={row.answer} maxLength={300} disabled={blocked} readOnly={row.done} aria-describedby={`${id}-prompt ${id}-feedback`} onChange={event=>act({type:"answer",answer:event.target.value})} autoComplete="off" autoCapitalize="none" spellCheck={false}/>}
    <div className="phrase-chain-tools">{!step.task.options&&chain.accents.map(accent=><button type="button" key={accent} disabled={blocked||row.done} aria-label={`Вставить ${accent} в повтор`} onPointerDown={event=>event.preventDefault()} onClick={()=>{const start=input.current?.selectionStart??row.answer.length,end=input.current?.selectionEnd??start;caret.current=start+accent.length;if(!act({type:"answer",answer:row.answer.slice(0,start)+accent+row.answer.slice(end)}))caret.current=null;input.current?.focus();}}>{accent}</button>)}{!row.done&&<><button type="button" disabled={blocked} onClick={()=>act({type:"help",help:"clue"})} aria-label="Подсказка для повтора">Подсказка</button><button type="button" disabled={blocked} onClick={()=>act({type:"help",help:"model"})} aria-label="Посмотреть ответ для повтора">Показать ответ</button>{step.english&&<button type="button" disabled={blocked} onClick={()=>act({type:"help",help:"source"})}>Английская опора для повтора</button>}</>}</div>
    <div id={`${id}-feedback`} role="status" aria-label="Проверка повтора">{!blocked&&<>{row.checked&&<p>{row.done?"Верно!":step.task.explanation}</p>}{row.help.includes("clue")&&!row.done&&<p>{step.hint}</p>}{row.help.includes("model")&&!row.done&&<p lang="pt-PT">{step.task.answers[0]}</p>}{row.help.includes("source")&&step.english&&<p lang="en">{step.english}</p>}{row.help.length>0&&<small>Открытая помощь учтена отдельно в этом повторе.</small>}</>}</div>
    {unheard&&<p>Сначала прослушай задание либо явно открой помощь.</p>}
    <button type="submit" disabled={blocked||!!unheard||!row.answer.trim()}><CompactIcon name="check"/>{row.done?"Дальше в повторе":"Проверить повтор"}</button>
   </form>
  </>}
  {unsaved&&<p role="alert">Повтор ещё не сохранён. <button type="button" onClick={()=>save(unsaved)}>Сохранить повтор ещё раз</button></p>}
  {!autoOpen&&<button type="button" disabled={blocked} onClick={()=>setOpened(false)}>К результату цепочки</button>}
 </section>;
}
