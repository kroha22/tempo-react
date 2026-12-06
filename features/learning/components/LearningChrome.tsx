"use client";
import {createContext,useContext,useLayoutEffect,useRef,useState,type ReactNode,type Dispatch,type SetStateAction} from "react";
import {createPortal} from "react-dom";
import {LearningViewVisible} from "../../practice/LearningViewVisibility";

/** A single header follows the active word dialog; profile and storage owners remain above it. */
const LearningChromeContext=createContext<Dispatch<SetStateAction<HTMLDivElement|null>>|null>(null);
const HeaderNavigationContext=createContext<{host:HTMLDivElement|null;setHost:Dispatch<SetStateAction<HTMLDivElement|null>>}|null>(null);
export function LearningChromeProvider({header,children}:{header:ReactNode;children:ReactNode}){
  const [host,setHost]=useState<HTMLDivElement|null>(null);
  const [navigationHost,setNavigationHost]=useState<HTMLDivElement|null>(null);
  return <LearningChromeContext value={setHost}><HeaderNavigationContext value={{host:navigationHost,setHost:setNavigationHost}}>{host?createPortal(header,host):header}{children}</HeaderNavigationContext></LearningChromeContext>;
}
export function LearningHeaderNavigationSlot(){const context=useContext(HeaderNavigationContext);return <div className="tempo-header-navigation" ref={context?.setHost}/>;}
/** Portal retains the navigation owner's history and return context. */
export function LearningHeaderNavigation({children}:{children:ReactNode}){const context=useContext(HeaderNavigationContext);return context?.host?createPortal(children,context.host):null;}
export function useHeaderNavigation(){return !!useContext(HeaderNavigationContext)?.host;}
export const LearningBackProvided=createContext(false);
export function LearningChrome(){
  const setHost=useContext(LearningChromeContext),visible=useContext(LearningViewVisible),ref=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{const host=ref.current;if(!setHost||!visible||!host)return;setHost(host);return()=>setHost(current=>current===host?null:current);},[setHost,visible]);
  return setHost?<div ref={ref}/>:null;
}
export function LearningBackButton({onClick,label="Назад",disabled=false,className=""}:{onClick:()=>void;label?:string;disabled?:boolean;className?:string}){
  return <button type="button" className={`learning-back ${className}`} aria-label={label} title={label} disabled={disabled} onClick={onClick}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7M7 12h14"/></svg></button>;
}
