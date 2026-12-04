"use client";
import {useContext,useEffect,useMemo,useRef,useState,useSyncExternalStore} from "react";
import type {CSSProperties} from "react";
import {catchTopics,fallingWordRound,fallingWordResult,type FallingWord,type CatchResult} from "./falling-word-round";
import type {WordLearningSet} from "../content/word-learning-library";
import styles from "./FallingWords.module.css";
import {GameRoundContext} from "./use-game-round";
import {useProfileLearning} from "./profile-learning";
import {mergeGameContexts} from "./word-game-context";

const INTERVAL=1600,FLIGHT=6500;
const motionSnapshot=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??false;
const motionSubscribe=(listener:()=>void)=>{
  const query=window.matchMedia?.("(prefers-reduced-motion: reduce)");
  query?.addEventListener?.("change",listener);return ()=>query?.removeEventListener?.("change",listener);
};
export function FallingWords({sets,onMistake,allTopics=false}:{sets:readonly WordLearningSet[];allTopics?:boolean;onMistake?:(item:FallingWord)=>void}){
  const topics=useMemo(()=>catchTopics(sets,allTopics),[sets,allTopics]);
  const context=useContext(GameRoundContext),learner=useProfileLearning();
  const [topicId,setTopicId]=useState(()=>{const target=learner?.learning.wordGames?.find(row=>row.game===context?.game)?.target;return topics.find(topic=>topic.id===target)?.id??topics[0]?.id??"";}),[attempt,setAttempt]=useState(1);
  function chooseTopic(target:string){setTopicId(target);setPlaying(false);if(context)learner?.update(current=>{const old=current.wordGames?.find(row=>row.game===context.game);return {...current,wordGames:mergeGameContexts(current.wordGames,[{...context,round:old?.round??0,pool:old?.pool??"",target,updatedAt:Date.now()}])};});}
  const [playing,setPlaying]=useState(false),[paused,setPaused]=useState(false),[quietOverride,setQuiet]=useState<boolean|null>(null);
  const reducedMotion=useSyncExternalStore(motionSubscribe,motionSnapshot,()=>false),quiet=quietOverride??reducedMotion;
  const [elapsed,setElapsed]=useState(0),[results,setResults]=useState<Record<string,CatchResult>>({});
  const [feedback,setFeedback]=useState("");
  const settled=useRef<Record<string,CatchResult>>({}),elapsedRef=useRef(0);
  const summaryRef=useRef<HTMLHeadingElement>(null);
  const mistakeRef=useRef(onMistake);useEffect(()=>{mistakeRef.current=onMistake;},[onMistake]);
  const round=useMemo(()=>fallingWordRound(topics,topicId,attempt),[topics,topicId,attempt]);
  const topic=topics.find(item=>item.id===topicId),done=playing&&round.length>0&&Object.keys(results).length===round.length;
  useEffect(()=>{if(done)summaryRef.current?.focus();},[done]);
  useEffect(()=>{
    if(!playing||paused||quiet||done)return;
    const start=performance.now(),base=elapsedRef.current;
    const timer=window.setInterval(()=>{const next=base+performance.now()-start;elapsedRef.current=next;setElapsed(next);},100);
    return ()=>window.clearInterval(timer);
  },[playing,paused,quiet,done]);
  useEffect(()=>{
    const hide=()=>{if(document.hidden)setPaused(true);};
    document.addEventListener("visibilitychange",hide);return ()=>document.removeEventListener("visibilitychange",hide);
  },[]);
  useEffect(()=>{
    if(!playing||paused||quiet||done)return;
    const expired=round.filter((item,index)=>!settled.current[item.id]&&elapsed>=index*INTERVAL+FLIGHT);
    if(!expired.length)return;
    for(const item of expired){
      settled.current[item.id]=fallingWordResult(item,false);
      if(item.target)mistakeRef.current?.(item);
    }
    setResults({...settled.current});
    const missed=expired.find(item=>item.target);
    if(missed)setFeedback(`Пропущено: ${missed.word.label} — ${missed.word.translation}`);
  },[elapsed,playing,paused,quiet,done,round]);
  function answer(item:FallingWord,caught:boolean){
    if(paused||settled.current[item.id])return;
    const result=fallingWordResult(item,caught);settled.current[item.id]=result;setResults({...settled.current});
    if(result==="wrong"||result==="missed")mistakeRef.current?.(item);
    setFeedback(result==="correct"?`✓ ${item.word.label}`:result==="wrong"?`Не эта тема: ${item.word.label} — ${item.word.translation}`:result==="missed"?`Пропущено: ${item.word.label} — ${item.word.translation}`:"Верно, пропускаем");
  }
  function start(){settled.current={};elapsedRef.current=0;setElapsed(0);setResults({});setFeedback("");setPaused(false);setAttempt(value=>value+1);setPlaying(true);}
  const counts=(result:CatchResult)=>Object.values(results).filter(value=>value===result).length;
  const next=round.find(item=>!results[item.id]);
  const active=quiet?(next?[next]:[]):round.filter((item,index)=>!results[item.id]&&elapsed>=index*INTERVAL&&elapsed<index*INTERVAL+FLIGHT);
  const errors=round.filter(item=>results[item.id]==="wrong"||results[item.id]==="missed");
  if(topics.length<2||!topic)return <p>Для игры нужны разные слова хотя бы из двух тем. Посмотри или добавь ещё карточки либо измени выбранные темы.</p>;
  return <section className={styles.game} aria-label="Лови слова">
    {!playing||done?<>
      <div className={styles.preview} aria-hidden="true">{round.slice(0,3).map(item=><span key={item.id}>{item.word.label}</span>)}<b>⌄</b></div>
      {done?<><h2 ref={summaryRef} tabIndex={-1}>Раунд завершён</h2><div className={styles.summary}><span>✓ Поймано <b>{counts("correct")}</b> / {round.filter(item=>item.target).length}</span><span>× Ошибок <b>{counts("wrong")}</b></span><span>Пропущено <b>{counts("missed")}</b></span></div>
        {!!errors.length&&<details><summary>Повторить слова · {errors.length}</summary><ul>{errors.map(item=><li key={item.id}><span lang="pt-PT">{item.word.label}</span> — {item.word.translation}</li>)}</ul></details>}</>:<><h2>Лови свою тему</h2><p>Нажимай на подходящие слова. Остальные пропускай.</p></>}
      <div className={styles.topics} role="group" aria-label="Тема раунда">{topics.length>6?<label className={styles.targetSelect}>Что ловим<select aria-label="Тема раунда" value={topicId} onChange={event=>{chooseTopic(event.target.value);}}>{topics.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select></label>:topics.map(item=><button type="button" key={item.id} aria-pressed={topicId===item.id} onClick={()=>{chooseTopic(item.id);}}>{item.title}</button>)}</div>
      <label className={styles.quiet}><input type="checkbox" checked={quiet} onChange={event=>setQuiet(event.target.checked)}/> Без движения</label>
      {!round.length&&<p role="status">Темы пересекаются: для этой темы нет отличающихся слов. Выбери другую тему раунда или добавь ещё темы.</p>}
      <button type="button" className={styles.primary} disabled={!round.length} onClick={start}>{done?"Ещё раунд":`Начать · ${round.length} ${round.length===2||round.length===4?"слова":"слов"}`}</button>
    </>:<>
      <div className={styles.toolbar}><span aria-label="Поймано правильно">✓ <b>{counts("correct")}</b></span><span aria-label="Поймано ошибочно">× <b>{counts("wrong")}</b></span><small>{Object.keys(results).length} / {round.length}</small><button type="button" aria-label={paused?"Продолжить игру":"Пауза"} onClick={()=>setPaused(value=>!value)}>{paused?"▶":"Ⅱ"}</button></div>
      <div className={`${styles.board} ${quiet?styles.still:""}`} aria-label="Падающие слова" data-paused={paused}>
        {active.map(item=><Word key={item.id} item={item} position={round.indexOf(item)} lag={Math.max(0,elapsed-round.indexOf(item)*INTERVAL)} quiet={quiet} paused={paused} onCatch={()=>answer(item,true)}/>)}
        {paused&&<div className={styles.pause}><strong>Пауза</strong><button type="button" onClick={()=>setPaused(false)}>Продолжить игру</button></div>}
        {quiet&&!paused&&next&&<button className={styles.skip} type="button" onClick={()=>answer(next,false)}>Пропустить →</button>}
      </div>
      <div className={styles.basket}><span aria-hidden="true">⌑</span><div><small>Ловим только</small><strong lang="pt-PT">{topic.pt}</strong><span>{topic.title}</span></div></div>
      <p className={styles.feedback} role="status">{feedback||"Нажимай на слова своей темы"}</p>
    </>}
  </section>;
}
function Word({item,position,lag,quiet,paused,onCatch}:{item:FallingWord;position:number;lag:number;quiet:boolean;paused:boolean;onCatch:()=>void}){
  const [initialLag]=useState(lag);
  return <button type="button" className={styles.word} data-lane={position%2} style={{"--mobile-x":`${[25,75,27,73][position%4]}%`,"--desktop-x":`${[16,50,84,30,70,48,18,82,45,72,25,54][position%12]}%`,"--tilt":`${[-7,5,-4,8,-5,3,-8,6][position%8]}deg`,animationDuration:`${FLIGHT}ms`,animationDelay:`-${initialLag}ms`,animationPlayState:paused?"paused":"running",...(quiet?{animation:"none"}:{})} as CSSProperties} disabled={paused} onClick={onCatch} aria-label={`Поймать: ${item.word.label}`} lang="pt-PT">{item.word.label}</button>;
}
