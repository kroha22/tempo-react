"use client";
import {useId,useLayoutEffect,useRef,type ReactNode} from "react";
import styles from "./compact-dialog.module.css";

/** A transient surface. Its children keep ownership of forms and persistence. */
export function CompactDialog({title,onClose,busy=false,children}:{title:string;onClose:()=>void;busy?:boolean;children:ReactNode}){
  const ref=useRef<HTMLDialogElement>(null),titleId=useId();
  useLayoutEffect(()=>{
    const dialog=ref.current,origin=document.activeElement;
    dialog?.showModal();
    return()=>{dialog?.close();if(origin instanceof HTMLElement&&origin.isConnected)origin.focus({preventScroll:true});};
  },[]);
  return <dialog ref={ref} className={styles.dialog} aria-labelledby={titleId} onCancel={event=>{event.preventDefault();if(!busy)onClose();}} onClick={event=>{if(event.target===event.currentTarget&&!busy)onClose();}}>
    <header className={styles.header}><h2 id={titleId}>{title}</h2><button type="button" aria-label={`Закрыть: ${title}`} disabled={busy} onClick={onClose}>×</button></header>
    <div className={styles.body}>{children}</div>
  </dialog>;
}
