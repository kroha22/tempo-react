"use client";

import {ActivityCompletion} from "./ActivityCompletion";
import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { removePair, refillPairs, shufflePairWords, type PairBoard, type PairWord, type PairBlock } from "./word-pairs";
import {WordRoundCompletion} from "./WordRoundCompletion";
import {LearningViewVisible} from "./LearningViewVisibility";
import { VocabularyIllustration } from "./VocabularyIllustration";
import styles from "./WordPairs.module.css";

export function WordPairs({ words, blocks, catalog = false, onComplete,onMistake, completionLabel = "Готово", footer, embedded=false, maxVisible=6, minimal=false,continuous=false }: { words: readonly PairWord[]; blocks: readonly PairBlock[]; catalog?: boolean; onComplete?: () => void;onMistake?:(id:string)=>void; completionLabel?: string; footer?: ReactNode; embedded?:boolean; maxVisible?:number; minimal?:boolean;continuous?:boolean }) {
  const packs = continuous?[blocks.flatMap(block=>block.words)]:blocks.map(block => block.words);
  const wordMap = new Map(words.map(word => [word.id, word]));
  function practiceWord(id: string) { const word = wordMap.get(id); if (!word) throw new Error(`Unknown pair word: ${id}`); return word; }
  const visible=useContext(LearningViewVisible);
  function compatible(id:string,ids:readonly string[]){
    const word=practiceWord(id),key=(value:string)=>value.normalize("NFC").trim().toLocaleLowerCase("pt-PT");
    const art=(value:PairWord)=>value.illustration?JSON.stringify(value.illustration):undefined;
    return ids.every(other=>{const value=practiceWord(other);return key(value.label)!==key(word.label)&&key(value.translation)!==key(word.translation)&&(!art(word)||art(value)!==art(word));});
  }
  function newBoard(ids:readonly string[]):PairBoard{
    const size=Math.min(ids.length,Math.max(1,Math.min(6,Math.floor(maxVisible)))),first:string[]=[],queue:string[]=[];
    for(const id of new Set(ids)){if(first.length<size&&compatible(id,first))first.push(id);else queue.push(id);}
    // Deterministic initial render also supports the native SSR entry; randomness is event-only.
    const offset=Math.ceil(first.length/2),empty=Array(size-first.length).fill(null);
    return {left:[...first,...empty],right:[...first.slice(offset),...first.slice(0,offset),...empty],queue,completed:0};
  }
  const [missed,setMissed]=useState<Record<string,boolean>>({});
  const [choosing, setChoosing] = useState(catalog);
  const [pack, setPack] = useState(0);
  const [board, setBoard] = useState(() => newBoard(packs[0]));
  const [savedBoards, setSavedBoards] = useState<Record<number, PairBoard>>({});
  const [left, setLeft] = useState<string | null>(null);
  const [right, setRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<string | null>(null);
  const [wrong, setWrong] = useState<{ side: "left" | "right"; id: string } | null>(null);
  const [message, setMessage] = useState("Нажми на слово и его перевод — в любом порядке.");
  const [announcement, setAnnouncement] = useState("");
  const [resetPrompt, setResetPrompt] = useState(false);
  const [rightMode,setRightMode]=useState<"text"|"image">("text");
  const canUsePictures=packs[pack].every(id=>!!practiceWord(id).illustration);
  const pictureMode=canUsePictures&&rightMode==="image";
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const busy = useRef(false);
  const refillTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const root = useRef<HTMLElement>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(()=>{
    if(!visible||choosing||!board.queue.length||!board.left.some(id=>id===null))return;
    const vacancies=board.left.filter(id=>id===null).length;
    refillTimer.current=setTimeout(()=>{
      setBoard(previous=>refillPairs(previous,compatible));
      requestAnimationFrame(()=>{if(document.activeElement===root.current)root.current?.querySelector<HTMLButtonElement>("[data-side]")?.focus({preventScroll:true});});
    },vacancies>1?400:1000);
    return()=>{if(refillTimer.current)clearTimeout(refillTimer.current);};
  // Compatibility is derived from the immutable words of this mounted game.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[board,visible,choosing]);

  function select(side: "left" | "right", id: string, keyboard: boolean) {
    if (busy.current) return;
    const nextLeft = side === "left" ? left === id ? null : id : left;
    const nextRight = side === "right" ? right === id ? null : id : right;
    setLeft(nextLeft); setRight(nextRight);
    if (!nextLeft || !nextRight) return;
    busy.current = true;
    if (nextLeft !== nextRight) {
      for(const wordId of [nextLeft,nextRight])if(!missed[`${pack}:${wordId}`])onMistake?.(wordId);
      setMissed(previous=>({...previous,[`${pack}:${nextLeft}`]:true,[`${pack}:${nextRight}`]:true}));
      setWrong({ side, id });
      setAnnouncement("Не пара. Выбери слова ещё раз.");
      timer.current = setTimeout(() => {
        setLeft(null); setRight(null); setWrong(null); setAnnouncement(""); busy.current = false;
      }, 500);
      return;
    }
    setMatched(id);
    const word = practiceWord(id);
    setMessage(`✓ ${word.label} — ${word.translation.toLowerCase()}`);
    setAnnouncement(`Верно: ${word.label} — ${word.translation.toLowerCase()}`);
    const slot = board[side].indexOf(id);
    timer.current = setTimeout(() => {
      setBoard(previous => removePair(previous, id));
      setLeft(null); setRight(null); setMatched(null); busy.current = false;
      if (keyboard) requestAnimationFrame(() => {
        const target = root.current?.querySelector<HTMLButtonElement>(`[data-side="${side}"][data-slot="${slot}"]`)
          ?? root.current?.querySelector<HTMLButtonElement>(".house-pair, .house-primary");
        if(document.activeElement===document.body||root.current?.contains(document.activeElement)) (target??root.current)?.focus({preventScroll:true});
      });
    }, 180);
  }
  const finished = board.completed === packs[pack].length;
  const nextPack = packs.findIndex((words, index) => (index === pack ? board : savedBoards[index])?.completed !== words.length);
  const allDone = finished && nextPack === -1;
  function startPack(index: number, restart = false) {
    if (index === pack && !restart) return;
    if(restart)setMissed(previous=>Object.fromEntries(Object.entries(previous).filter(([key])=>!key.startsWith(`${index}:`))));
    if (timer.current) clearTimeout(timer.current);
    if (refillTimer.current) clearTimeout(refillTimer.current);
    busy.current = false;
    const settled = matched ? removePair(board, matched) : board;
    const next = restart ? newBoard(shufflePairWords(packs[index])) : savedBoards[index] ?? newBoard(shufflePairWords(packs[index]));
    setSavedBoards(previous => ({ ...previous, [pack]: settled, [index]: next }));
    setPack(index); setBoard(next);
    setLeft(null); setRight(null); setMatched(null); setWrong(null); setAnnouncement("");
    setResetPrompt(false); setMessage("Нажми на слово и его перевод — в любом порядке.");
  }
  if (choosing) return <section className="house-activity pair-catalog" ref={root}>
    <div className="house-heading"><div><span className="tempo-kicker">Слова и выражения по темам</span><h1>Пары слов</h1></div></div>
    <p>Выбери тему и соединяй слова с переводами. До шести пар на экране.</p>
    {[...new Set(blocks.map(block => block.group ?? "Темы"))].map(group => <section key={group} className="pair-catalog-group"><h2>{group}</h2><div className="pair-catalog-grid">{blocks.map((block, index) => {
      if ((block.group ?? "Темы") !== group) return null;
      const count = (index === pack ? board : savedBoards[index])?.completed ?? 0;
      return <button type="button" key={block.id} className="pair-topic" onClick={() => { startPack(index); setChoosing(false); root.current?.scrollIntoView({ block: "start" }); }}><strong>{block.title}</strong><span>Слов и выражений: {block.words.length}</span><small>{count === block.words.length ? "✓ Все пары найдены" : count ? `Найдено: ${count} / ${block.words.length}` : block.sourceLabel}</small></button>;
    })}</div></section>)}
    {footer}
  </section>;
  return <section className={`house-activity house-pairs ${styles.root}`} ref={root} tabIndex={-1} aria-label="Пары слов">
    {continuous&&<WordRoundCompletion value={null}>{blocks.filter(block=>block.words.every(id=>!board.left.includes(id)&&!board.queue.includes(id))).map(block=><ActivityCompletion key={block.id} child={false} id={`pairs:${block.id}`} title={`Пары · ${block.title}`} group="Слова и игры" correct={block.words.filter(id=>!missed[`0:${id}`]).length} total={block.words.length}/>)}</WordRoundCompletion>}
    {catalog && <button type="button" className="pair-back" onClick={() => setChoosing(true)}>← Все темы</button>}
    {!continuous&&!catalog && blocks.length>1 && <div className="house-topic-nav" aria-label="Блоки слов">{blocks.map((block, index) => <button type="button" key={block.id} aria-pressed={pack === index} onClick={() => startPack(index)}>{block.title}<small>Слов: {block.words.length}</small></button>)}</div>}
    {!continuous&&!catalog && blocks.length>1 && <label className="house-topic-select">Тема<select aria-label="Блок слов" value={pack} onChange={event => startPack(Number(event.target.value))}>{blocks.map((block, index) => <option key={block.id} value={index}>{block.title} · {block.words.length}</option>)}</select></label>}
    <div className="house-heading">{!minimal&&<div>{!embedded&&<span className="tempo-kicker">{blocks[pack].title}</span>}{embedded?<h4>{pictureMode?"Соедини слово с картинкой":"Найди перевод"}</h4>:<h1>{pictureMode?"Соедини слово с картинкой":"Найди перевод"}</h1>}</div>}<span>{board.completed} / {packs[pack].length}</span></div>
    {canUsePictures&&<div className={styles.toggle} role="group" aria-label="Вид пар">{(["text","image"] as const).map(value=><button type="button" key={value} aria-pressed={rightMode===value} onClick={()=>{setRightMode(value);setLeft(null);setRight(null);}}>{value==="text"?"Texto · Перевод":"Imagem · Картинка"}</button>)}</div>}
    <p className={minimal?"house-sr-only":"house-pair-message"}>{pictureMode&& !board.completed?"Нажми на португальское слово и его картинку — в любом порядке.":message}</p>
    <span className="house-sr-only" role="status">{announcement}</span>
    {!finished ? <div className="house-pair-board">
      {(["left", "right"] as const).map(side => <div key={side} className="house-pair-column" aria-label={side === "left" ? "Португальские слова" : pictureMode?"Картинки":"Русские переводы"}>
        {board[side].map((id, index) => id ? <button key={id} type="button" data-word-id={id} data-side={side} data-slot={index} className={`house-pair ${pictureMode&&side==="right"?styles.picturePair:""} ${matched === id ? "is-match" : ""} ${wrong?.side === side && wrong.id === id ? "is-wrong" : ""}`} aria-label={pictureMode&&side==="right"?`Картинка: ${practiceWord(id).translation}`:undefined} aria-pressed={(side === "left" ? left : right) === id} aria-disabled={!!matched || !!wrong} onClick={event => select(side, id, event.detail === 0)} lang={side === "left" ? "pt-PT" : "ru"}>{matched === id && <span aria-hidden="true">✓ </span>}{wrong?.side === side && wrong.id === id && <span aria-hidden="true">× </span>}{side === "left" ? practiceWord(id).label : pictureMode?<span className={styles.pairIllustration}><VocabularyIllustration illustration={practiceWord(id).illustration!}/></span>:practiceWord(id).translation}</button> : <div key={`empty-${index}`} className="house-pair-empty" aria-hidden="true" />)}
      </div>)}
    </div> : continuous?<div className="house-feedback"><h2>Все пары найдены!</h2><button type="button" className="house-primary" onClick={onComplete}>{completionLabel}</button></div>:<ActivityCompletion child={minimal?false:undefined} id={`pairs:${blocks[pack].id}`} title={`Пары · ${blocks[pack].title}`} group="Слова и игры" correct={packs[pack].filter(id=>!missed[`${pack}:${id}`]).length} total={packs[pack].length}>{minimal?<button type="button" className="house-primary" onClick={onComplete??(()=>setChoosing(true))}>{completionLabel}</button>:<div className="house-feedback"><h2>{allDone ? "Все блоки пройдены!" : "Блок пройден!"}</h2><p>{allDone ? "Все пары найдены. Можно повторить любую тему." : "Все пары закончились. Можно отдохнуть или продолжить."}</p>{allDone ? <button type="button" className="house-primary house-pack-next" onClick={onComplete ?? (() => setChoosing(true))}>{completionLabel}</button> : <button type="button" className="house-primary house-pack-next" onClick={() => startPack(nextPack)}>Дальше: {blocks[nextPack].title} →</button>}</div>}</ActivityCompletion>}
    {!minimal&&<div className="house-tools"><button type="button" onClick={() => setResetPrompt(true)}>Повторить блок</button>{footer}</div>}
    {catalog && blocks[pack].sourceHref && <p className="pair-source"><a href={blocks[pack].sourceHref!}>{blocks[pack].sourceLabel ?? "К источнику слов"} →</a></p>}
    {resetPrompt && <div className="house-reset"><span>Начать этот блок заново?</span><button type="button" onClick={() => startPack(pack, true)}>Да, начать</button><button type="button" onClick={() => setResetPrompt(false)}>Отмена</button></div>}
  </section>;
}
