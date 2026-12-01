"use client";

import {ActivityCompletion} from "./ActivityCompletion";
import {wordActivityId} from "./learning-rewards";
import { useId,useRef, useState } from "react";
import { checkVocabularyWritingAnswer, type VocabularyWord } from "../content/vocabulary-model";
import { CardSpeechButton } from "../cards/components/CardSpeechButton";
import { SpeechHelpButton } from "../cards/components/SpeechHelpButton";
import styles from "./VocabularyWriting.module.css";
import { usePracticePlan } from "./plan/PracticePlanContext";

export function VocabularyWriting({ words, active = true, title,onMistake,onComplete,completionLabel="Дальше",scoreLabel,trackHints=false,compact=false,standalone=false, phrases = false }: { words: readonly VocabularyWord[]; active?: boolean; title?:string;onMistake?:(id:string)=>void; phrases?:boolean;onComplete?:()=>void;completionLabel?:string;scoreLabel?:string;trackHints?:boolean;compact?:boolean;standalone?:boolean }) {
  const plan=usePracticePlan();
  const answerId=useId(),feedbackId=useId();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | "accent" | null>(null);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState(0);
  const [hadMistake,setHadMistake]=useState(false);
  const [finished, setFinished] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const word = words[index];
  const resolved = result === "correct";
  if (!word) return <p>В этом наборе пока нет слов.</p>;
  function next() {
    if (index === words.length - 1) { if(!standalone)plan?.completeWords(words.map(word=>word.id),score<words.length);setFinished(true); return; }
    setIndex(index + 1); setAnswer(""); setResult(null); setHint(false); setHadMistake(false); input.current?.focus();
  }
  function insertLetter(letter: string) {
    const field = input.current;
    if (!field || resolved) return;
    const start = field.selectionStart ?? answer.length;
    const end = field.selectionEnd ?? start;
    setAnswer(answer.slice(0, start) + letter + answer.slice(end));
    setResult(null);
    field.focus();
    requestAnimationFrame(() => field.setSelectionRange(start + letter.length, start + letter.length));
  }
  if (finished) return <ActivityCompletion id={wordActivityId("writing",words.map(word=>word.id))} title={title?`${title} · письмо`:`Напиши слова · ${words.length} слов`} group="Слова и игры" scoreLabel={scoreLabel} correct={score} total={words.length}><section className={`${styles.panel} ${compact?styles.compact:""}`}><h2>Набор пройден!</h2><p>Вспомнилось: {score} из {words.length}</p><button type="button" onClick={() => { setIndex(0); setAnswer(""); setResult(null); setHint(false); setScore(0); setHadMistake(false); setFinished(false); }}>Повторить набор</button>{onComplete&&<button type="button" onClick={onComplete}>{completionLabel}</button>}</section></ActivityCompletion>;
  return <section className={`${styles.panel} ${compact?styles.compact:""}`} aria-label={phrases ? "Напиши фразу" : "Напиши слово"}>
    <header><span>{index + 1} / {words.length}</span><SpeechHelpButton /></header>
    <p className={styles.prompt}>Как это по-португальски?</p>
    <h2>{word.translation}</h2>
    <form onSubmit={event => {
      event.preventDefault();
      if (resolved) { next(); return; }
      if (!answer.trim()) return;
      const outcome = checkVocabularyWritingAnswer(word, answer, words);
      if(outcome!=="correct"&&!hadMistake)onMistake?.(word.id);
      const correct = outcome === "correct";
      setResult(outcome);
      if (correct && !hint && !hadMistake) setScore(score + 1);
      if(!correct)setHadMistake(true);
    }}>
      <label htmlFor={answerId}>Твой ответ</label>
      <input id={answerId} ref={input} lang="pt-PT" value={answer} onChange={event => { setAnswer(event.target.value); if (!resolved) setResult(null); }} readOnly={resolved} autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder={phrases ? "Напиши фразу…" : "Напиши слово…"} aria-describedby={feedbackId} />
      <div className={styles.letters} role="group" aria-label="Португальские буквы">{["á", "à", "â", "ã", "é", "ê", "í", "ó", "ô", "õ", "ú", "ç"].map(letter => <button type="button" key={letter} lang="pt-PT" aria-label={`Вставить ${letter}`} disabled={resolved} onPointerDown={event => event.preventDefault()} onClick={() => insertLetter(letter)}>{letter}</button>)}</div>
      <small>{phrases ? "Напиши фразу целиком. В конце можно не ставить точку или вопросительный знак." : "Можно без артикля. Знаки ударения важны, если меняют значение слова."}</small>
      <div id={feedbackId} className={styles.feedback} role="status" aria-label="Результат проверки">
        {result === "wrong" && "Пока не так. Попробуй ещё раз или открой подсказку."}
        {result === "accent" && "Здесь знак ударения отличает одно слово от другого. Выбери нужную букву под полем или открой подсказку."}
        {(resolved || hint) && <><span>{resolved ? "Верно!" : "Подсказка:"} <strong lang="pt-PT">{word.label}</strong></span><CardSpeechButton text={word.label} disabled={!active} /></>}
      </div>
      <div className={styles.actions}><button type="submit" disabled={!resolved && !answer.trim()}>{resolved ? index === words.length - 1 ? "Завершить" : "Дальше" : "Проверить"}</button>{!resolved && <button type="button" aria-pressed={hint} onClick={() => { if(trackHints&&!hint&&!hadMistake){onMistake?.(word.id);setHadMistake(true);}setHint(true); input.current?.focus(); }}>Подсказка</button>}</div>
    </form>
  </section>;
}
