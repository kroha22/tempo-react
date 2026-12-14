"use client";
import {useContext,useId,useMemo,useRef,useState,useLayoutEffect} from "react";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import {phraseChainWordSets} from "../content/phrase-chain-word-sets";
import {changePhraseRun,mergePhraseChains,phraseCounts,startPhraseRun,type PhraseRun,type PhraseAction} from "./phrase-chain-progress";
import {useProfileLearning} from "./profile-learning";
import {EnsureQueryScope} from "../../shared/query/SessionQueryBoundary";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {SaveWordSet} from "./SaveWordSet";
import {CardSpeechButton} from "../cards/components/CardSpeechButton";
import {LearningViewVisible} from "./LearningViewVisibility";
import {PhraseChainDialogue} from "./PhraseChainDialogue";
import {PhraseChainStimulus} from "./PhraseChainStimulus";
import {PhraseChainRemediation} from "./PhraseChainRemediation";
import {WorkshopPathLinks} from "./WorkshopPathLinks";
import {phraseAvailability} from "./phrase-continuation";
import {PhraseAnswerOptions} from "./PhraseAnswerOptions";
import {CompactIcon} from "../../shared/ui/CompactIcon";
import {LearningResultHeading,LearningResultStats} from "../../shared/ui/LearningResult";
import {useSequenceCompletion} from "../learning/plan/SequenceCompletion";

export function PhraseChainPractice({chain,onBack,reviewRequested=false}:{chain:PhraseChainDefinition;onBack:()=>void;reviewRequested?:boolean}){return <EnsureQueryScope><Chain key={`${chain.id}:${reviewRequested}`} chain={chain} onBack={onBack} reviewRequested={reviewRequested}/></EnsureQueryScope>;}
function Chain({chain,onBack,reviewRequested}:{chain:PhraseChainDefinition;onBack:()=>void;reviewRequested:boolean}){
  const sequence=useSequenceCompletion();
  const learner=useProfileLearning(),visible=useContext(LearningViewVisible);
  const [demo,setDemo]=useState<PhraseRun>(),[pending,setPending]=useState<PhraseRun>();
  const [heard,setHeard]=useState(""),[clock,setClock]=useState(()=>Date.now());
  const [reviewBlocked,setReviewBlocked]=useState(false);
  const {ready:unlocked,at:unlockAt}=phraseAvailability(chain,learner?.learning.phraseChains,clock);
  const saved=learner?.learning.phraseChains?.find(row=>row.chainId===chain.id);
  const unsaved=pending&&JSON.stringify(saved?.current)!==JSON.stringify(pending)?pending:undefined;
  const run=unsaved??(learner?saved?.current:demo),baseBlocked=!!unsaved||!!learner?.savingError,blocked=baseBlocked||reviewBlocked;
  const input=useRef<HTMLInputElement>(null),heading=useRef<HTMLHeadingElement>(null),id=useId();
  const caret=useRef<number|null>(null);
  const vocabularySets=useMemo(()=>phraseChainWordSets(chain,learner?.profile.child??false),[learner?.profile.child,chain]);
  const step=run?chain.steps[run.index]:undefined,row=run?.rows[run.index];
  const unheard=step?.stimulus?.kind==="audio"&&!row?.done&&heard!==`${run?.id}:${run?.index}`&&!row?.help.length;
  useLayoutEffect(()=>{if(visible)(run?.phase==="practice"?input.current:heading.current)?.focus({preventScroll:true});},[run?.id,run?.index,run?.phase,visible]);
  useLayoutEffect(()=>{if(caret.current!==null){const position=caret.current;caret.current=null;input.current?.setSelectionRange(position,position);}},[run?.revision]);
  function save(next:PhraseRun){
    if(!learner){setDemo(next);return true;}
    const okay=learner.update(current=>{const updated={...current,phraseChains:mergePhraseChains(current.phraseChains,[{chainId:chain.id,version:1,current:next}])};const confirmed=updated.phraseChains.find(row=>row.chainId===chain.id)?.current;return next.phase==="summary"&&!reviewRequested&&confirmed?.id===next.id&&confirmed.revision===next.revision?(sequence?.stamp(updated,{kind:"chain",owner:chain.id})??updated):updated;});
    setPending(okay?undefined:next);return okay;
  }
  function act(action:PhraseAction){if(!run||blocked)return false;return save(changePhraseRun(run,action,Date.now(),chain));}
  function start(){if(!blocked&&unlocked)save(startPhraseRun(`phrase-run:${crypto.randomUUID()}`,Math.max(Date.now(),(run?.updatedAt??-1)+1),chain));}
  function leave(){if(run?.phase==="practice"&&!row?.done&&!act({type:"help",help:"source"}))return;onBack();}
  const vocabulary=<details><summary>Слова для цепочки · {chain.words.length}</summary><ul className="phrase-chain-words">{vocabularySets.map(({word,set})=><li key={word.id}><strong lang="pt-PT">{word.label}{word.noun&&` — ${word.noun.pluralArticle} ${word.noun.plural}`}</strong><span>{word.translation}</span><SaveWordSet set={{...set,words:[word]}} additionalSource={chain.source}/></li>)}</ul></details>;
  if(reviewRequested)return <section className="shared-word-practice phrase-chain" data-lesson-surface="chain" aria-label={chain.region}><h1 ref={heading} tabIndex={-1}><CompactIcon name="words"/>{chain.title} · повтор</h1><p>Здесь повторяются ошибки и открытая помощь из завершённой попытки. Полный проход сохраняется отдельно.</p><PhraseChainRemediation chain={chain} run={run?.phase==="summary"?run:saved?.best} autoOpen blocked={baseBlocked} onBlockedChange={setReviewBlocked}/><p><LegacyLessonLink href={chain.source.href} onFollow={()=>!blocked}>К полной цепочке →</LegacyLessonLink></p><button type="button" className="learning-source-back" disabled={blocked} onClick={onBack}>Вернуться к источнику</button></section>;
  return <section className="shared-word-practice phrase-chain" data-lesson-surface="chain" aria-label={chain.region}>
    <h1 ref={heading} tabIndex={-1}><CompactIcon name="words"/>{chain.title}</h1>
    {!run&&<><p>{chain.canDo}</p><details className="lesson-support"><summary><CompactIcon name="book"/>Примеры, слова и опоры</summary><p>{chain.prerequisites}</p><WorkshopPathLinks chain={chain} blocked={blocked}/>
      {chain.reference&&<details><summary>Разобранные формы и значения</summary><dl>{chain.reference.map(row=><div key={row.label}><dt>{row.label}</dt><dd lang="pt-PT">{row.value}</dd></div>)}</dl></details>}{vocabulary}<div className="phrase-chain-model">{chain.models.map(model=><p key={model.pt}><strong lang="pt-PT">{model.pt}</strong> — {model.ru}</p>)}<small>{chain.sequenceDescription??"Сначала два шага с моделью, затем четыре вариации и две новые ситуации."} Шаги с моделью не считаются ответами без опоры.</small></div></details>
      {chain.unlockAfter&&!unlocked&&<p role="status">{unlockAt?`Проверка после паузы доступна с ${new Date(unlockAt).toLocaleString("ru-RU")}.`:"Сначала заверши оба урока узнаваемых слов в этом локальном профиле."} <button type="button" onClick={()=>setClock(Date.now())}>Проверить доступность</button></p>}
      <button type="button" onClick={start} disabled={blocked||!unlocked}>Начать цепочку · {chain.steps.length} шагов</button>{chain.support.map(link=><p key={link.href}><LegacyLessonLink href={link.href}>{link.intro}</LegacyLessonLink></p>)}</>}
    {run?.phase==="practice"&&step&&row&&<>
      <p className="phrase-chain-stage">{run.index+1} / {chain.steps.length} · {step.mode==="guided"?"С опорой":step.task.options?"Выбор из вариантов":step.mode==="transfer"?"Новая ситуация":"Без опоры"} · {step.label}</p>
      <PhraseChainDialogue chain={chain} run={run} blocked={blocked} onSupport={()=>act({type:"help",help:"source"})}/>
      <PhraseChainStimulus step={step} row={row} blocked={blocked||!visible} onSupport={()=>act({type:"help",help:"source"})} onHeard={()=>setHeard(`${run.id}:${run.index}`)}/>
      <p id={`${id}-prompt`} className="phrase-chain-prompt">{step.task.prompt}</p>
      {step.mode==="guided"&&<p className="phrase-chain-model">Модель: <strong lang="pt-PT">{step.task.answers[0]}</strong></p>}
      <form onSubmit={event=>{event.preventDefault();if(!unheard)act({type:row.done?"next":"check"});}}>
        <PhraseAnswerOptions task={step.task} answer={row.answer} disabled={blocked||row.done} inputRef={input} onChange={answer=>act({type:"answer",answer})}/>
        <label htmlFor={`${id}-answer`}>{step.task.options?"Выбранный ответ":"Твоя фраза"}</label>
        {step.task.options?<output id={`${id}-answer`} lang="pt-PT" aria-describedby={`${id}-prompt ${id}-feedback`}>{row.answer||"Пока не выбран"}</output>:<input ref={input} id={`${id}-answer`} lang="pt-PT" value={row.answer} maxLength={300} onChange={event=>act({type:"answer",answer:event.target.value})} readOnly={row.done} disabled={blocked} aria-describedby={`${id}-prompt ${id}-feedback`} autoComplete="off" autoCapitalize="none" spellCheck={false}/>}
        <div className="phrase-chain-tools">{step.english&&!row.done&&<button type="button" disabled={blocked} onClick={()=>act({type:"help",help:"source"})}>Английская опора · с помощью</button>}{!step.task.options&&chain.accents.map(accent=><button key={accent} type="button" disabled={row.done||blocked} aria-label={`Вставить ${accent}`} onPointerDown={event=>event.preventDefault()} onClick={()=>{const field=input.current,start=field?.selectionStart??row.answer.length,end=field?.selectionEnd??start;caret.current=start+accent.length;if(!act({type:"answer",answer:row.answer.slice(0,start)+accent+row.answer.slice(end)}))caret.current=null;field?.focus();}}>{accent}</button>)}
          {!row.done&&<><button type="button" disabled={blocked} aria-pressed={row.help.includes("clue")} onClick={()=>{act({type:"help",help:"clue"});input.current?.focus();}}>Подсказка</button><button type="button" disabled={blocked} aria-pressed={row.help.includes("model")} onClick={()=>{act({type:"help",help:"model"});input.current?.focus();}}>Показать модель</button></>}</div>
        <div id={`${id}-feedback`} className="phrase-chain-feedback" role="status" aria-label="Проверка фразы">
          {step.english&&row.help.includes("source")&&!blocked&&<p>Английская опора: <span lang="en">{step.english}</span></p>}{unheard&&<p>Для самостоятельной попытки сначала прослушай задание. Текстовый режим учитывается отдельно как помощь.</p>}
          {row.checked&&!row.done&&<p>{step.task.explanation} {step.task.options?"Можно выбрать другой вариант.":"Поле остаётся доступным для исправления."}</p>}
          {row.help.includes("clue")&&!row.done&&<p>{step.hint}</p>}
          {(row.done||row.help.includes("model"))&&<div>{row.done?"Верно!":"Модель:"} <strong lang="pt-PT">{row.done?row.answer:step.task.answers[0]}</strong><CardSpeechButton text={row.done?row.answer:step.task.answers[0]} disabled={!visible}/></div>}
          {step.mode!=="guided"&&row.help.length>0&&<small>Этот шаг отмечен как выполненный с помощью, если ты его завершишь.</small>}
        </div>
        <button type="submit" disabled={blocked||!!unheard||!row.answer.trim()}>{row.done?run.index===chain.steps.length-1?"Завершить цепочку":"Следующая фраза":"Проверить фразу"}</button>
      </form>
      <small>Считается первая проверка без подсказок внутри этой цепочки. Правильный ответ после ошибки учитывается отдельно.</small>
      {chain.support.map(link=><p key={link.href}><LegacyLessonLink href={link.href} onFollow={()=>act({type:"help",help:"source"})}>{link.active}</LegacyLessonLink></p>)}
    </>}
    {run?.phase==="summary"&&<div data-learning-result aria-label="Результат цепочки" className="phrase-chain-summary"><LearningResultHeading>{chain.summaryTitle??"Цепочка завершена"}</LearningResultHeading><Counts run={run} chain={chain}/><details className="lesson-support"><summary>Подробности и материалы</summary><PhraseChainDialogue chain={chain} run={run}/>
      {saved?.best&&<details><summary>Лучший полный проход</summary><Counts run={saved.best} chain={chain}/></details>}
      {chain.shortRepeat&&<p>Цель занятия: {chain.canDo}</p>}<p>Это результат этой цепочки. Он не завершает другие уроки и не меняет повторение карточек.</p>{vocabulary}</details><WorkshopPathLinks chain={chain} summary blocked={blocked}/>
      {chain.shortRepeat&&<p><LegacyLessonLink href={chain.shortRepeat.href} onFollow={()=>!blocked}>{chain.shortRepeat.label} →</LegacyLessonLink></p>}
      <PhraseChainRemediation key={run.id} chain={chain} run={run} blocked={baseBlocked} onBlockedChange={setReviewBlocked}/><button type="button" disabled={blocked||!unlocked} onClick={start}>Повторить цепочку</button></div>}
    {unsaved&&<p role="alert">Попытка ещё не сохранена. Поле и шаг сохранены на экране. <button type="button" onClick={()=>save(unsaved)}>Сохранить попытку ещё раз</button></p>}
    {!learner&&<p>Пробная попытка: постоянное сохранение доступно в локальном профиле.</p>}
    <p><button className="learning-source-back" type="button" onClick={leave} disabled={blocked}>Вернуться к источнику</button></p>
    {(!run||run.phase==="summary")&&<p><LegacyLessonLink href={chain.returnLink.href} onFollow={()=>!blocked}>{chain.returnLink.label}</LegacyLessonLink></p>}
  </section>;
}
function Counts({run,chain}:{run:PhraseRun;chain:PhraseChainDefinition}){
  const counts=phraseCounts(run,chain),total=(mode:string)=>chain.steps.filter(step=>step.mode===mode&&!step.task.options).length;
  const choices=run.rows.filter((_,i)=>chain.steps[i].task.options&&chain.steps[i].mode!=="guided");
  return <LearningResultStats items={[
    ...(chain.steps.some(step=>step.mode==="guided")?[{label:"С опорой",value:`${counts.guided} / ${chain.steps.filter(step=>step.mode==="guided").length}`}]:[]),
    ...(choices.length?[{label:"Выбор с первой попытки без открытой помощи",value:`${choices.filter(row=>row.done&&!row.wrong&&!row.help.length).length} / ${choices.length}`}]:[]),
    ...(total("practice")?[{label:choices.length?"Письменные вариации с первой попытки без подсказок":"Вариации с первой попытки без подсказок",value:`${counts.practice} / ${total("practice")}`}]:[]),
    ...(total("transfer")?[{label:choices.length?"Письменный перенос с первой попытки без подсказок":"Перенос с первой попытки без подсказок",value:`${counts.transfer} / ${total("transfer")}`}]:[]),
    {label:"Шагов с открытой помощью",value:counts.helped},
    {label:"Шагов, исправленных после ошибки",value:counts.corrected},
  ]}/>;
}
