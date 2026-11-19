"use client";
import {useState} from "react";
import type {VocabularyWord} from "../content/vocabulary-model";
import {VocabularyCards} from "./VocabularyCards";
import {WordPairs} from "./WordPairs";
import {ProfileLearningContext} from "./profile-learning";
import {publicAssetUrl} from "../../shared/public-asset";
import styles from "./WordDesignPreview.module.css";

/** Isolated, interactive visual comparison. The learning and review owners remain unchanged. */
export function WordDesignPreview({words}:{words:readonly VocabularyWord[]}){
  const [view,setView]=useState<"cards"|"pairs">("cards"),[pose,setPose]=useState<"hello"|"think"|"happy">("hello"),[run,setRun]=useState(0);
  const sample=words.slice(0,6);
  const [helperOpen,setHelperOpen]=useState(true);
  function change(next:typeof view){setView(next);setPose("hello");setHelperOpen(true);}
  if(!sample.length)return <p>Нет слов для примера.</p>;
  return <ProfileLearningContext value={null}><section className={`${styles.preview} ${view==="cards"?styles.warm:styles.lavender}`} aria-label="Варианты оформления">
    <div className={styles.tabs} role="group" aria-label="Вариант оформления">
      <button type="button" aria-pressed={view==="cards"} onClick={()=>change("cards")}>Карточки</button>
      <button type="button" aria-pressed={view==="pairs"} onClick={()=>change("pairs")}>Пары</button>
    </div>
    <p className={styles.note}>Пробные экраны · результаты не записываются</p>
    <div className={styles.stage} onClickCapture={()=>setHelperOpen(false)}>
      {view==="cards"?<><h2>Карточки слов</h2><VocabularyCards words={sample} onReveal={()=>setPose("happy")}/></>:<WordPairs key={run} words={sample} blocks={[{id:"design-preview:fruit",title:"Фрукты и ягоды",words:sample.map(word=>word.id)}]} embedded minimal maxVisible={3} completionLabel="Ещё раз" onMistake={()=>setPose("think")} onComplete={()=>{setRun(value=>value+1);setPose("hello");}}/>}
    </div>
    <div className={styles.helpArea}>
    <button type="button" className={styles.helpToggle} aria-label={helperOpen?"Скрыть помощника":"Показать подсказку"} aria-expanded={helperOpen} aria-controls="word-design-helper" onClick={()=>setHelperOpen(value=>!value)}>{helperOpen?"×":"?"}</button>
    {helperOpen&&<aside id="word-design-helper" className={styles.helper} data-kind={view} data-pose={pose} aria-label="Подсказка помощника">
      {/* eslint-disable-next-line @next/next/no-img-element -- Static Pages asset uses the shared base-path helper. */}
      <img className={styles.portrait} src={publicAssetUrl("/images/design-lab/lavender-helper-cutout.png")} width="256" height="256" alt="" aria-hidden="true"/>
      <div className={styles.bubble}><strong>{view==="cards"?"Давай знакомиться со словами":"Найдём пары вместе"}</strong><p>{view==="cards"?(pose==="happy"?"Переворачивай, слушай и двигайся дальше.":"Нажми на карточку, чтобы увидеть перевод."):(pose==="think"?"Попробуй ещё раз — ошибка здесь не страшна.":"Выбери слово и его перевод. Можно в любом порядке.")}</p></div>
    </aside>}
    </div>
  </section></ProfileLearningContext>;
}
