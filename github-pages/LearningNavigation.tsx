import {useEffect,useLayoutEffect,useRef,useState} from "react";
import type {LocalProfile} from "./profiles";
import {RelatedLearning} from "./RelatedLearning";
import PracticeScreen from "../features/practice/PracticeScreen";
import {GeneralPlan} from "../features/learning/plan/GeneralPlan";
import {LegacyLessonLink} from "../features/practice/LegacyLessonLink";
import {RelatedLearningNavigation} from "../features/practice/RelatedLearningNavigation";
import {WordLearningReturn} from "../features/practice/WordLearningEntry";
import {LearningReturnOrigin} from "../features/practice/LearningReturnOrigin";
import {LearningViewVisible,LearningViewHref} from "../features/practice/LearningViewVisibility";
import {LearningAreaLinks} from "../features/learning/components/LearningAreaLinks";
import {learningArea,learningViewOwner,learningHistoryHrefs,readLearningNavigation,safeLearningHref,type LearningFrame} from "../features/learning/navigation";
import {useQueryScope} from "../shared/query/SessionQueryBoundary";
import Flashcards from "../features/cards/components/Flashcards";
import {useProfileLearning} from "../features/practice/profile-learning";
import {LearningHeaderNavigation,LearningBackButton,LearningBackProvided} from "../features/learning/components/LearningChrome";

const route=()=>{const href=safeLearningHref(window.location.hash.slice(1));return !href||href==="/learning"||href==="/learning/grammar"?"/learning/plan":href;};
const frame=(href:string):LearningFrame=>({key:`nav:${crypto.randomUUID()}`,href});
const relatedKey=learningViewOwner;

/** Browser history owns navigation only. Lesson runners and all result stores retain ownership. */
export function LearningNavigation({profile}:{profile:LocalProfile}){
  const scope=useQueryScope();
  const learner=useProfileLearning();
  const [frames,setFrames]=useState(()=>readLearningNavigation(window.history.state,profile.id,route())??learningHistoryHrefs(route()).map(frame));
  const [mounted,setMounted]=useState(()=>new Set([frames.at(-1)!.key]));
  const current=frames.at(-1)!;
  const roots=useRef(new Map<string,HTMLDivElement>());
  const origins=useRef(new Map<string,HTMLElement>());
  const restoreFocus=useRef<HTMLElement|null>(null);
  const restoreLink=useRef<Pick<LearningFrame,"focusHref"|"focusStudyItemId">|null>(null);
  const latest=useRef(frames);
  const [initialTopic]=useState(()=>learner?.learning.lastTopicId??null);

  function activate(next:LearningFrame[],push:boolean){
    const old=latest.current,active=next.at(-1)!;
    const oldIndex=old.findIndex(row=>row.key===active.key);
    restoreFocus.current=oldIndex>=0&&oldIndex<old.length-1?origins.current.get(old[oldIndex+1].key)??null:null;
    restoreLink.current=oldIndex>=0&&oldIndex<old.length-1?old[oldIndex+1]:null;
    for(const key of origins.current.keys())if(!next.some(row=>row.key===key))origins.current.delete(key);
    latest.current=next;setFrames(next);setMounted(keys=>new Set(next.filter(row=>keys.has(row.key)||row.key===active.key).map(row=>row.key)));
    const state={...window.history.state,tempoNavigation:{version:1,profileId:profile.id,frames:next}};
    if(push)window.history.pushState(state,"",`#${active.href}`);
    else window.history.replaceState(state,"",`#${active.href}`);
    if(learningArea(active.href)==="cards")void scope.client.invalidateQueries({predicate:query=>query.queryKey[0]==="cards"});
  }
  useEffect(()=>{
    // Do not mount hidden history ancestors after reload: mounting a runner may write its own boundary.
    window.history.replaceState({...window.history.state,tempoNavigation:{version:1,profileId:profile.id,frames:latest.current}},"",window.location.href);
    const update=()=>{
      const href=route(),stored=readLearningNavigation(window.history.state,profile.id,href);
      if(stored&&JSON.stringify(stored)===JSON.stringify(latest.current))return;
      if(stored){activate(stored,false);return;}
      const old=latest.current,index=old.findIndex(row=>row.href===href);
      activate(index>=0?old.slice(0,index+1):learningHistoryHrefs(href).map(frame),false);
    };
    window.addEventListener("hashchange",update);window.addEventListener("popstate",update);
    return()=>{window.removeEventListener("hashchange",update);window.removeEventListener("popstate",update);};
  // Navigation listeners use refs; scope is stable for the lifetime of this profile.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[profile.id,scope.client]);
  useLayoutEffect(()=>{
    const root=roots.current.get(current.key),origin=restoreFocus.current;
    const wanted=restoreLink.current;
    function restoreAnchor(){
      if(!wanted?.focusHref)return false;
      const anchor=[...root?.querySelectorAll<HTMLAnchorElement>("a")??[]].find(node=>(node.getAttribute("href")===`#${wanted.focusHref}`||node.getAttribute("href")===wanted.focusHref)&&(!wanted.focusStudyItemId||node.closest<HTMLElement>("[data-study-item-id]")?.dataset.studyItemId===wanted.focusStudyItemId));
      if(!anchor)return false;
      for(let details=anchor.closest("details");details;details=details.parentElement?.closest("details")??null)details.open=true;
      anchor.focus({preventScroll:true});anchor.scrollIntoView?.({block:"center"});return true;
    }
    const block=current.block?root?.querySelector<HTMLElement>(`details[data-route-block="${current.block}"] > summary`):null;
    const live=origin?.isConnected&&(root?.contains(origin)||!origin.closest("[data-learning-frame]"));
    const target=live?origin:block??
      [...root?.querySelectorAll<HTMLElement>("h1,h2")??[]].find(node=>!node.closest("[hidden]"));
    if(target){target.focus({preventScroll:true});if(origin||block)target.scrollIntoView?.({block:origin?"center":"start"});else window.scrollTo(0,0);}
    let observer:MutationObserver|undefined;
    if(!live&&wanted?.focusHref&&!restoreAnchor()&&root){observer=new MutationObserver(()=>{if(restoreAnchor())observer?.disconnect();});observer.observe(root,{childList:true,subtree:true});}
    restoreFocus.current=null;restoreLink.current=null;
    return()=>observer?.disconnect();
  },[current.key,current.href,current.block]);

  function navigate(value:string,origin?:HTMLElement){
    const href=safeLearningHref(value)||(!value?"/learning/plan":undefined);if(!href)return;
    const old=latest.current,active=old.at(-1)!;
    if(href===active.href)return;
    const block=origin?.closest<HTMLElement>("[data-route-block]")?.dataset.routeBlock;
    const retained=block?old.map(row=>row.key===active.key?{...row,block}:row):old;
    // A card opens its source as a new visit, even when that lesson is an ancestor.
    // Reusing the ancestor would discard the Cards frame and its return focus.
    const fromCard=!!origin?.closest("[data-study-item-id]");
    const index=fromCard?-1:retained.findIndex(row=>row.href===href);
    if(index>=0){activate(retained.slice(0,index+1),true);return;}
    if(learningViewOwner(href)===learningViewOwner(active.href)){
      activate([...retained.slice(0,-1),{...active,href}],true);return;
    }
    const next=frame(href),source=origin??document.activeElement;
    if(source instanceof HTMLElement){origins.current.set(next.key,source);if(source instanceof HTMLAnchorElement){const value=source.getAttribute("href")??"";next.focusHref=safeLearningHref(value.startsWith("#")?value.slice(1):value);next.focusStudyItemId=source.closest<HTMLElement>("[data-study-item-id]")?.dataset.studyItemId;}}
    activate([...(retained.length<8?retained:[retained[0],...retained.slice(-6)]),next],true);
  }
  function back(){
    const old=latest.current;
    if(old.length>1)activate(old.slice(0,-1),true);
    else navigate("/learning/plan");
  }
  return <div className="github-pages-demo">
    <RelatedLearningNavigation value={navigate}>
      <LearningHeaderNavigation><LearningAreaLinks current={current.href==="/learning/topics"?"words":learningArea(current.href)}/></LearningHeaderNavigation>
      {frames.length>1&&!["/learning/plan","/learning/topics","/cards"].includes(current.href.split("?")[0])&&learningArea(current.href)!=="words"&&<div className="learning-navigation"><LearningBackButton onClick={back} label="Назад к источнику"/></div>}
      {(current.href==="/learning/plan"||current.href==="/learning/topics")&&<nav className="general-navigation" aria-label="Выбор материала"><LegacyLessonLink href={current.href==="/learning/plan"?"/learning/topics":"/learning/plan"}>{current.href==="/learning/plan"?"Выбрать тему →":"Продолжить по плану →"}</LegacyLessonLink></nav>}
      {frames.map((entry,index)=>{
        const visible=entry.key===current.key;
        if(!mounted.has(entry.key))return null;
        const parent=frames[index-1],catalog=parent?.href==="/learning/topics";
        return <LearningViewVisible key={entry.key} value={visible}><div ref={node=>{if(node)roots.current.set(entry.key,node);else roots.current.delete(entry.key);}} hidden={!visible} inert={!visible} data-learning-frame={entry.key} data-shell-back={!!parent}>
          <LearningViewHref value={entry.href}><LearningReturnOrigin value={catalog?"/learning/topics":null}><WordLearningReturn value={back}><LearningBackProvided value={!!parent}>
            {entry.href==="/learning/plan"?visible?<GeneralPlan initialBlock={entry.block}/>:null:entry.href==="/learning/topics"?<PracticeScreen initialChildMode={profile.child} initialSection="vocabulary" resumeTopicId={profile.child?initialTopic:null} onOpenGeneralPlan={()=>navigate("/learning/plan")} onOpenGeneralCards={()=>navigate("/cards")}/>:entry.href.split("?")[0]==="/cards"?<Flashcards view={new URLSearchParams(entry.href.split("?")[1]).get("view")??undefined} onViewChange={view=>navigate(`/cards?view=${view}`)}/>:<RelatedLearning key={relatedKey(entry.href)} href={entry.href} onBack={back}/>}
          </LearningBackProvided></WordLearningReturn></LearningReturnOrigin></LearningViewHref>
        </div></LearningViewVisible>;
      })}
    </RelatedLearningNavigation>
  </div>;
}
