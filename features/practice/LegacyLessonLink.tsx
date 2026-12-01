"use client";
import { useContext, type ReactNode,type MouseEvent } from "react";
import { RelatedLearningNavigation } from "./RelatedLearningNavigation";
import {LearningReturnOrigin} from "./LearningReturnOrigin";
import {nativeLearningDestination} from "../learning/navigation";
export function LegacyLessonLink({ href, children, className,current=false,onFollow }: { href: string; children: ReactNode; className?: string;current?:boolean;onFollow?:()=>boolean|void }) {
  const navigate = useContext(RelatedLearningNavigation);
  const origin=useContext(LearningReturnOrigin);
  const returning=origin&&href==="/learning/plan"&&typeof children==="string"&&children.includes("К общему плану");
  const destination=returning?origin:href;
  const label=returning&&typeof children==="string"?children.replace("К общему плану","К каталогу тем"):children;
  const target = destination === "/learning" || destination === "/learning/grammar" ? "" : destination;
  function follow(event:MouseEvent<HTMLAnchorElement>){
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(onFollow?.()===false){event.preventDefault();return;}
    if(navigate){event.preventDefault();navigate(target,event.currentTarget);}
    else{
      const next=nativeLearningDestination(destination,window.location.pathname+window.location.search);
      if(next!==destination){event.preventDefault();window.location.assign(next);}
    }
  }
  return <a className={className} aria-current={current?"page":undefined} href={navigate?`#${target}`:destination} onClick={follow}>{label}</a>;
}
