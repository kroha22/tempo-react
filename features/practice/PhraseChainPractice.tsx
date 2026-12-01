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

export function PhraseChainPractice({chain,onBack}:{chain:PhraseChainDefinition;onBack:()=>void}){return <EnsureQueryScope><Chain key={chain.id} chain={chain} onBack={onBack}/></EnsureQueryScope>;}
function Chain({chain,onBack}:{chain:PhraseChainDefinition;onBack:()=>void}){
  const learner=useProfileLearning(),visible=useContext(LearningViewVisible);
  const [demo,setDemo]=useState<PhraseRun>(),[pending,setPending]=useState<PhraseRun>();
  const [heard,setHeard]=useState(""),[clock,setClock]=useState(()=>Date.now());
  const prerequisites=chain.unlockAfter?.chainIds.map(id=>{const progress=learner?.learning.phraseChains?.find(row=>row.chainId===id);const completed=progress?.best??progress?.current;return completed?.phase==="summary"?completed.updatedAt:undefined;})??[];
  const unlockAt=chain.unlockAfter&&prerequisites.every(value=>value!==undefined)?Math.max(...prerequisites as number[])+chain.unlockAfter.delayMs:undefined;
  const unlocked=!chain.unlockAfter||unlockAt!==undefined&&clock>=unlockAt;
  const saved=learner?.learning.phraseChains?.find(row=>row.chainId===chain.id);
  const unsaved=pending&&JSON.stringify(saved?.current)!==JSON.stringify(pending)?pending:undefined;
  const run=unsaved??(learner?saved?.current:demo),blocked=!!unsaved||!!learner?.savingError;
  const input=useRef<HTMLInputElement>(null),heading=useRef<HTMLHeadingElement>(null),id=useId();
  const caret=useRef<number|null>(null);
  const vocabularySets=useMemo(()=>phraseChainWordSets(chain,learner?.profile.child??false),[learner?.profile.child,chain]);
  const step=run?chain.steps[run.index]:undefined,row=run?.rows[run.index];
  const unheard=step?.stimulus?.kind==="audio"&&!row?.done&&heard!==`${run?.id}:${run?.index}`&&!row?.help.length;
  useLayoutEffect(()=>{if(visible)(run?.phase==="practice"?input.current:heading.current)?.focus({preventScroll:true});},[run?.id,run?.index,run?.phase,visible]);
  useLayoutEffect(()=>{if(caret.current!==null){const position=caret.current;caret.current=null;input.current?.setSelectionRange(position,position);}},[run?.revision]);
  function save(next:PhraseRun){
    if(!learner){setDemo(next);return true;}
    const okay=learner.update(current=>({...current,phraseChains:mergePhraseChains(current.phraseChains,[{chainId:chain.id,version:1,current:next}])}));
    setPending(okay?undefined:next);return okay;
  }
  function act(action:PhraseAction){if(!run||blocked)return false;return save(changePhraseRun(run,action,Date.now(),chain));}
  function start(){if(!blocked&&unlocked)save(startPhraseRun(`phrase-run:${crypto.randomUUID()}`,Math.max(Date.now(),(run?.updatedAt??-1)+1),chain));}
  function leave(){if(run?.phase==="practice"&&!row?.done&&!act({type:"help",help:"source"}))return;onBack();}
  const vocabulary=<details><summary>Слова для цепочки · {chain.words.length}</summary><ul className="phrase-chain-words">{vocabularySets.map(({word,set})=><li key={word.id}><strong lang="pt-PT">{word.label}{word.noun&&` — ${word.noun.pluralArticle} ${word.noun.plural}`}</strong><span>{word.translation}</span><SaveWordSet set={{...set,words:[word]}} additionalSource={chain.source}/></li>)}</ul></details>;
  return <section className="shared-word-practice phrase-chain" aria-label={chain.region}>
    <h1 ref={heading} tabIndex={-1}>{chain.title}</h1>
    {!run&&<><p>{chain.canDo}</p><p>{chain.prerequisites}</p><WorkshopPathLinks chain={chain} blocked={blocked}/>
      {chain.reference&&<details><summary>Разобранные формы и значения</summary><dl>{chain.reference.map(row=><div key={row.label}><dt>{row.label}</dt><dd lang="pt-PT">{row.value}</dd></div>)}</dl></details>}{vocabulary}<div className="phrase-chain-model">{chain.models.map(model=><p key={model.pt}><strong lang="pt-PT">{model.pt}</strong> — {model.ru}</p>)}<small>{chain.sequenceDescription??"Сначала два шага с моделью, затем четыре вариации и две новые ситуации."} Шаги с моделью не считаются ответами без опоры.</small></div>
      {chain.unlockAfter&&!unlocked&&<p role="status">{unlockAt?`Проверка после паузы доступна с ${new Date(unlockAt).toLocaleString("ru-RU")}.`:"Сначала заверши оба урока узнаваемых слов в этом локальном профиле."} <button type="button" onClick={()=>setClock(Date.now())}>Проверить доступность</button></p>}
      <button type="button" onClick={start} disabled={blocked||!unlocked}>Начать цепочку · {chain.steps.length} шагов</button>{chain.support.map(link=><p key={link.href}><LegacyLessonLink href={link.href}>{link.intro}</LegacyLessonLink></p>)}</>}
    {run?.phase==="practice"&&step&&row&&<>
      <p className="phrase-chain-stage">{run.index+1} / {chain.steps.length} · {step.mode==="guided"?"С опорой":step.mode==="transfer"?"Новая ситуация":"Без опоры"} · {step.label}</p>
      <PhraseChainDialogue chain={chain} run={run} blocked={blocked} onSupport={()=>act({type:"help",help:"source"})}/>
      <PhraseChainStimulus step={step} row={row} blocked={blocked||!visible} onSupport={()=>act({type:"help",help:"source"})} onHeard={()=>setHeard(`${run.id}:${run.index}`)}/>
      <p id={`${id}-prompt`} className="phrase-chain-prompt">{step.task.prompt}</p>
      {step.mode==="guided"&&<p className="phrase-chain-model">Модель: <strong lang="pt-PT">{step.task.answers[0]}</strong></p>}
      <form onSubmit={event=>{event.preventDefault();if(!unheard)act({type:row.done?"next":"check"});}}>
        <label htmlFor={`${id}-answer`}>Твоя фраза</label>
        <input ref={input} id={`${id}-answer`} lang="pt-PT" value={row.answer} maxLength={300} onChange={event=>act({type:"answer",answer:event.target.value})} readOnly={row.done} disabled={blocked} aria-describedby={`${id}-prompt ${id}-feedback`} autoComplete="off" autoCapitalize="none" spellCheck={false}/>
        <div className="phrase-chain-tools">{step.english&&!row.done&&<button type="button" disabled={blocked} onClick={()=>act({type:"help",help:"source"})}>Английская опора · с помощью</button>}{chain.accents.map(accent=><button key={accent} type="button" disabled={row.done||blocked} aria-label={`Вставить ${accent}`} onPointerDown={event=>event.preventDefault()} onClick={()=>{const field=input.current,start=field?.selectionStart??row.answer.length,end=field?.selectionEnd??start;caret.current=start+accent.length;if(!act({type:"answer",answer:row.answer.slice(0,start)+accent+row.answer.slice(end)}))caret.current=null;field?.focus();}}>{accent}</button>)}
          {!row.done&&<><button type="button" disabled={blocked} aria-pressed={row.help.includes("clue")} onClick={()=>{act({type:"help",help:"clue"});input.current?.focus();}}>Подсказка</button><button type="button" disabled={blocked} aria-pressed={row.help.includes("model")} onClick={()=>{act({type:"help",help:"model"});input.current?.focus();}}>Показать модель</button></>}</div>
        <div id={`${id}-feedback`} className="phrase-chain-feedback" role="status" aria-label="Проверка фразы">
          {step.english&&row.help.includes("source")&&!blocked&&<p>Английская опора: <span lang="en">{step.english}</span></p>}{unheard&&<p>Для самостоятельной попытки сначала прослушай задание. Текстовый режим учитывается отдельно как помощь.</p>}
          {row.checked&&!row.done&&<p>{step.task.explanation} Поле остаётся доступным для исправления.</p>}
          {row.help.includes("clue")&&!row.done&&<p>{step.hint}</p>}
          {(row.done||row.help.includes("model"))&&<div>{row.done?"Верно!":"Модель:"} <strong lang="pt-PT">{step.task.answers[0]}</strong><CardSpeechButton text={step.task.answers[0]} disabled={!visible}/></div>}
          {step.mode!=="guided"&&row.help.length>0&&<small>Этот шаг отмечен как выполненный с помощью, если ты его завершишь.</small>}
        </div>
        <button type="submit" disabled={blocked||!!unheard||!row.answer.trim()}>{row.done?run.index===chain.steps.length-1?"Завершить цепочку":"Следующая фраза":"Проверить фразу"}</button>
      </form>
      <small>Считается первая проверка без подсказок внутри этой цепочки. Правильный ответ после ошибки учитывается отдельно.</small>
      {chain.support.map(link=><p key={link.href}><LegacyLessonLink href={link.href} onFollow={()=>act({type:"help",help:"source"})}>{link.active}</LegacyLessonLink></p>)}
    </>}
    {run?.phase==="summary"&&<div aria-label="Результат цепочки" className="phrase-chain-summary"><h2>{chain.summaryTitle??"Цепочка завершена"}</h2><Counts run={run} chain={chain}/><PhraseChainDialogue chain={chain} run={run}/>
      {saved?.best&&<details><summary>Лучший полный проход</summary><Counts run={saved.best} chain={chain}/></details>}
      <p>Это результат этой цепочки. Он не завершает другие уроки и не меняет повторение карточек.</p><WorkshopPathLinks chain={chain} summary blocked={blocked}/>{vocabulary}
      {chain.key==="workshop-saber"&&<PhraseChainRemediation key={run.id} chain={chain} run={run}/>}<button type="button" disabled={blocked||!unlocked} onClick={start}>Повторить цепочку</button></div>}
    {unsaved&&<p role="alert">Попытка ещё не сохранена. Поле и шаг сохранены на экране. <button type="button" onClick={()=>save(unsaved)}>Сохранить попытку ещё раз</button></p>}
    {!learner&&<p>Пробная попытка: постоянное сохранение доступно в локальном профиле.</p>}
    <p><button className="learning-source-back" type="button" onClick={leave} disabled={blocked}>Вернуться к источнику</button></p>
    {(!run||run.phase==="summary")&&<p><LegacyLessonLink href={chain.returnLink.href}>{chain.returnLink.label}</LegacyLessonLink></p>}
  </section>;
}
function Counts({run,chain}:{run:PhraseRun;chain:PhraseChainDefinition}){const counts=phraseCounts(run,chain),total=(mode:string)=>chain.steps.filter(step=>step.mode===mode).length;return <ul><li>С опорой: {counts.guided} / {total("guided")}</li><li>Вариации с первой попытки без подсказок: {counts.practice} / {total("practice")}</li><li>Перенос с первой попытки без подсказок: {counts.transfer} / {total("transfer")}</li><li>Шагов с открытой помощью: {counts.helped}</li><li>Шагов, исправленных после ошибки: {counts.corrected}</li></ul>;}
