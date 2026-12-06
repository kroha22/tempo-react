"use client";

import {ActivityCompletion} from "./ActivityCompletion";
import {CompactIcon} from "../../shared/ui/CompactIcon";
import {wordActivityId} from "./learning-rewards";
import { useEffect, useId, useRef, useState } from "react";
import { checkVocabularyAnswer, type VocabularyWord, type VocabularySet } from "../content/vocabulary-model";
import { generateOddTasks, type GeneratedOddTask as OddTask } from "./odd-one-out";

function OddWord({ word, selected, showInfo, hint, onSelect, onHint }: { word: VocabularyWord; id: string; selected: boolean; showInfo: boolean; hint: boolean; onSelect: () => void; onHint: () => void }) {
  const hintId = useId();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const held = useRef(false);
  const origin = useRef({ x: 0, y: 0 });
  function cancel() { if (timer.current) clearTimeout(timer.current); timer.current = null; }
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return <div className={`house-word-entry house-odd-word ${showInfo ? "has-info" : ""} ${selected ? "is-crossed" : ""}`}>
    <button type="button" className="house-word" aria-pressed={selected} aria-describedby={hint ? hintId : undefined}
      onPointerDown={event => { if (!event.isPrimary || event.button !== 0) return; cancel(); held.current = false; origin.current = { x: event.clientX, y: event.clientY }; timer.current = setTimeout(() => { held.current = true; onHint(); }, 550); }}
      onPointerMove={event => { if (Math.hypot(event.clientX - origin.current.x, event.clientY - origin.current.y) > 10) { cancel(); held.current = true; } }}
      onPointerUp={cancel} onPointerCancel={() => { cancel(); held.current = true; }} onPointerLeave={cancel} onBlur={cancel}
      onContextMenu={event => event.preventDefault()} onClick={event => { if (held.current && event.detail !== 0) { held.current = false; return; } onSelect(); }}>
      <span lang="pt-PT">{word.label}</span>{selected && <span aria-label="Выбрано лишним">×</span>}
    </button>
    {showInfo && <button type="button" className="house-info" aria-label={`Перевод: ${word.label}`} aria-expanded={hint} onClick={onHint}>ⓘ</button>}
    {hint && <div className="house-hint" id={hintId} role="status">{word.translation}</div>}
  </div>;
}

type RoundProps = {words: readonly VocabularyWord[]; task: OddTask; number: number; total: number; alwaysHints: boolean; setAlwaysHints: (value: boolean) => void; onNext: (helped: boolean) => void};

function OddChoiceRound({task,number,total,alwaysHints,setAlwaysHints,onNext,words}: RoundProps) {
  const [odd,setOdd]=useState<string|null>(null);
  const [checked,setChecked]=useState(false);
  const [hint,setHint]=useState<string|null>(null);
  const [helped,setHelped]=useState(false);
  const [revealed,setRevealed]=useState(false);
  const word=(id:string)=>words.find(item=>item.id===id)!;
  const correct=odd===task.odd;
  const done=checked&&correct;
  function translate(id:string){setHint(hint===id?null:id);setHelped(true);}
  return <div onClick={event=>{if(!(event.target as HTMLElement).closest('.house-odd-word'))setHint(null);}} onKeyDown={event=>{if(event.key==='Escape')setHint(null);}}>
    <div className="house-heading"><h1><CompactIcon name="words"/>Найди лишнее</h1><span>{number} из {total}</span></div>
    <p className="house-odd-criterion"><strong>{task.criterion}</strong></p>
    <p className="house-odd-instruction">Выбери одно слово, которое не подходит. Удерживай слово, чтобы увидеть перевод.</p>
    <div className="house-odd-words">{task.words.map(id=><OddWord key={id} id={id} word={word(id)} selected={odd===id} showInfo={alwaysHints} hint={hint===id} onSelect={()=>{if(done||revealed)return;setOdd(odd===id?null:id);setChecked(false);setHint(null);}} onHint={()=>translate(id)}/>)}</div>
    <label className="house-toggle"><input type="checkbox" role="switch" checked={alwaysHints} onChange={event=>{setAlwaysHints(event.target.checked);setHint(null);}}/>Всегда показывать кнопки перевода ⓘ</label>
    {!done&&!revealed&&<div className="house-tools"><button type="button" className="house-primary" disabled={!odd} onClick={()=>{setChecked(true);setHint(null);if(!correct)setHelped(true);}}>Проверить</button><button type="button" onClick={()=>{setOdd(task.odd);setChecked(false);setRevealed(true);setHelped(true);setHint(null);}}>Показать ответ</button></div>}
    {(checked||revealed)&&<div className="house-feedback" role="status">{done||revealed?<><strong>{done?'✓ Верно!':'Лишнее слово:'} <span lang="pt-PT">{word(task.odd).label}</span> — {word(task.odd).translation.toLowerCase()}.</strong><p>{task.explanation}</p></>:<p>× Это слово подходит к условию. Выбери другое.</p>}</div>}
    {(done||revealed)&&<button type="button" className="house-primary" onClick={()=>onNext(helped||revealed)}>{number===total?'Завершить':'Следующее задание →'}</button>}
  </div>;
}

function CommonRound({ task, number, total, alwaysHints, setAlwaysHints, onNext, words, places }: RoundProps & {places: readonly string[]}) {
  const inputId = useId();
  const practiceWord = (id: string) => { const word = words.find(word => word.id === id); if (!word) throw new Error(`Unknown vocabulary word: ${id}`); return word; };
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [help, setHelp] = useState(false);
  const [helped, setHelped] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [russianFeedback, setRussianFeedback] = useState("");
  const [russianCorrect, setRussianCorrect] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const place = practiceWord(task.place);
  const result = checkVocabularyAnswer(place, answer);
  const done = checked && result === "pt";
  const knownPlace = revealed || russianCorrect || (checked && result === "ru");
  function translate(id: string) { setHint(hint === id ? null : id); setHelped(true); }
  return <div onClick={event => { if (!(event.target as HTMLElement).closest(".house-odd-word")) setHint(null); }} onKeyDown={event => { if (event.key === "Escape") { setHint(null); setHelp(false); } }}>
    <div className="house-heading"><h1><CompactIcon name="words"/>Что общего?</h1><span>{number} из {total}</span></div>
    <p className="house-odd-instruction">Что объединяет эти слова? Нажми на слово, чтобы увидеть перевод.</p>
    <div className="house-odd-words">{task.words.filter(id => id !== task.odd).map(id => <OddWord key={id} id={id} word={practiceWord(id)} selected={false} showInfo={alwaysHints} hint={hint === id} onSelect={() => translate(id)} onHint={() => translate(id)} />)}</div>
    <label className="house-toggle"><input type="checkbox" role="switch" checked={alwaysHints} onChange={event => { setAlwaysHints(event.target.checked); setHint(null); }} />Всегда показывать кнопки перевода ⓘ</label>
    <form onSubmit={event => { event.preventDefault(); setChecked(true); setHint(null); if (result !== "pt") setHelped(true); }}>
      <label className="house-answer-label" htmlFor={inputId}>Что объединяет слова?</label>
      <input ref={input} id={inputId} className="house-room-input" value={answer} maxLength={120} onChange={event => { setAnswer(event.target.value); setChecked(false); }} placeholder="Ответ по-португальски или по-русски" autoComplete="off" autoCapitalize="none" spellCheck={false} />
      <div className="house-tools"><button type="submit" className="house-primary">Проверить</button><button type="button" aria-expanded={help} onClick={() => { setHelp(!help); setHelped(true); }}>Нужна подсказка?</button></div>
    </form>
    {help && <div className="house-feedback"><p>Какая группа подходит? Можно выбрать по-русски.</p><div className="house-place-options">{places.map(option => <button type="button" key={option} onClick={() => { const correct = option === task.place; setRussianCorrect(correct); setRussianFeedback(correct ? `✓ Да! ${place.translation} — ${place.label}. Теперь попробуй написать по-португальски.` : "Пока не подходит. Подумай, что объединяет оставшиеся предметы."); }}>{practiceWord(option).translation}</button>)}</div><p role="status">{russianFeedback}</p><button type="button" onClick={() => setRevealed(true)}>Показать ответ с объяснением</button></div>}
    {knownPlace && <div className="house-feedback"><strong>{place.translation} — <span lang="pt-PT">{place.label}</span></strong><p>Запомни название и введи его по-португальски.</p><button type="button" onClick={() => { setRussianCorrect(false); setRevealed(false); setRussianFeedback(""); setHelp(false); setChecked(false); setAnswer(""); input.current?.focus(); }}>Скрыть образец и попробовать</button></div>}
    {checked && <div className="house-feedback" role="status"><p>{result === "pt" ? `✓ Группа названа верно: ${place.label} — ${place.translation.toLowerCase()}.` : result === "ru" ? `✓ По смыслу верно! По-португальски: ${place.label}. Попробуй написать это название.` : result === "empty" ? "Напиши название группы или открой подсказку." : "× Название группы пока не подходит. Можно ответить по-русски или открыть подсказку."}</p>{done && <p>Эти слова относятся к группе «{place.translation.toLowerCase()}».</p>}</div>}
    {revealed && <div className="house-feedback"><p>Эти слова относятся к группе «{place.translation.toLowerCase()}».</p></div>}
    {(done || revealed) && <button type="button" className="house-primary" onClick={() => onNext(helped || revealed)}>{number === total ? "Завершить" : "Следующее задание →"}</button>}
  </div>;
}

export function OddWordExercise({ words, sets, mode = "odd" }: { words: readonly VocabularyWord[]; sets: readonly VocabularySet[]; mode?: "odd" | "common" }) {
  const [rounds, setRounds] = useState<readonly OddTask[]>([]);
  const [index, setIndex] = useState(0);
  const [helpedIds, setHelpedIds] = useState<string[]>([]);
  const [alwaysHints, setAlwaysHints] = useState(false);
  const top = useRef<HTMLElement>(null);
  const eligible = sets.filter(set => set.oddOneOut);
  const roundSets = mode === "common" ? eligible.map(set=>({...set,oddOneOut:{...set.oddOneOut!,members:set.words}})) : eligible;
  const places = [...new Set(eligible.map(set => set.oddOneOut!.answerWordId))];
  const finished = rounds.length > 0 && index === rounds.length;
  return <section className="house-activity house-odd" ref={top}>
    {!rounds.length ? <><div className="house-heading"><h1><CompactIcon name="words"/>{mode === "odd" ? "Найди лишнее" : "Что общего?"}</h1></div><p>{mode === "odd" ? "Четыре слова подходят к указанному условию, одно — нет. Выбери лишнее слово и нажми «Проверить». Писать ответ не нужно." : "Посмотри на четыре слова и назови, что их объединяет. Можно отвечать по-русски."} Переводы доступны по удержанию слова или кнопке ⓘ.</p><button type="button" className="house-primary" onClick={() => setRounds(generateOddTasks(roundSets, Math.random))}>Начать · {eligible.length}</button></>
    : finished ? <ActivityCompletion id={wordActivityId(mode,eligible.map(set=>set.id))} title={mode==="odd"?"Найди лишнее":"Что общего?"} group="Слова и игры" correct={rounds.length-helpedIds.length} total={rounds.length}><div className="house-feedback"><h1>Готово! Muito bem!</h1><p>Можно повторить с подсказками или попробовать новые сочетания.</p>{helpedIds.length > 0 && <button type="button" className="house-primary" onClick={() => { setRounds(rounds.filter(task => helpedIds.includes(task.id))); setIndex(0); setHelpedIds([]); }}>Повторить то, где нужна была помощь</button>}<button type="button" onClick={() => { setRounds(generateOddTasks(roundSets, Math.random)); setIndex(0); setHelpedIds([]); }}>Новые задания</button></div></ActivityCompletion>
    : mode === "odd" ? <OddChoiceRound key={rounds[index].id} task={rounds[index]} words={words} number={index + 1} total={rounds.length} alwaysHints={alwaysHints} setAlwaysHints={setAlwaysHints} onNext={helped => { if (helped) setHelpedIds(previous => [...previous, rounds[index].id]); setIndex(index + 1); top.current?.scrollIntoView({ block: "start" }); }} />
    : <CommonRound key={rounds[index].id} task={rounds[index]} words={words} places={places} number={index + 1} total={rounds.length} alwaysHints={alwaysHints} setAlwaysHints={setAlwaysHints} onNext={helped => { if (helped) setHelpedIds(previous => [...previous, rounds[index].id]); setIndex(index + 1); top.current?.scrollIntoView({ block: "start" }); }} />}
  </section>;
}
