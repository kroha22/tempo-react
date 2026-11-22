"use client";
import {createContext,useEffect,useRef,type ReactNode} from "react";
export const WordRoundCompletion=createContext<null|{finish:()=>void;summary:ReactNode}>(null);
export function WordRoundResult({finish,children}:{finish:()=>void;children:ReactNode}){
  const done=useRef(false);
  useEffect(()=>{if(!done.current){done.current=true;finish();}},[finish]);
  return children;
}
