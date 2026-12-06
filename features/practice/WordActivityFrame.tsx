"use client";
import {useId,useState,type ReactNode} from "react";
import {publicAssetUrl} from "../../shared/public-asset";
import styles from "./WordActivityFrame.module.css";
import {CompactIcon} from "../../shared/ui/CompactIcon";

/** Presentation only: children retain their existing progress and review owners. */
export function WordActivityFrame({kind,children}:{kind:"cards"|"pairs";children:ReactNode}){
  const [open,setOpen]=useState(false),id=useId();
  return <section data-word-activity-frame className={`${styles.preview} ${kind==="pairs"?styles.lavender:styles.warm}`} aria-label={kind==="cards"?"Карточки слов":"Соедини пары"}>
    <div className={styles.stage} onClickCapture={()=>setOpen(false)}><div className={styles.activityLabel}><CompactIcon name="words"/>{kind==="cards"?"Карточки слов":"Соедини пары"}</div>{children}</div>
    <div className={styles.helpArea}>
      <button type="button" className={styles.helpToggle} aria-label={open?"Скрыть помощника":"Показать подсказку"} aria-expanded={open} aria-controls={id} onClick={()=>setOpen(value=>!value)}>{open?"×":"?"}</button>
      {open&&<aside id={id} className={styles.helper} aria-label="Подсказка помощника">
        {/* eslint-disable-next-line @next/next/no-img-element -- Static Pages asset uses the shared base-path helper. */}
        <img className={styles.portrait} src={publicAssetUrl("/images/design-lab/lavender-helper-cutout.png")} width="384" height="256" alt="" aria-hidden="true"/>
        <div className={styles.bubble}><strong>{kind==="cards"?"Давай знакомиться со словами":"Найдём пары вместе"}</strong><p>{kind==="cards"?"Нажми на карточку, чтобы увидеть перевод. Слушай и отмечай, что уже знаешь.":"Выбери слово и его перевод или картинку. Можно в любом порядке."}</p></div>
      </aside>}
    </div>
  </section>;
}
