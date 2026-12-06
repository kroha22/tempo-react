"use client";
import {useState,type ReactNode} from "react";
import {PersonalWordReview} from "../../practice/PersonalWordReview";
import {SavedStudyItemLibrary} from "../saved-items/SavedStudyItemLibrary";
import {LegacyLessonLink} from "../../practice/LegacyLessonLink";
import {CompactIcon} from "../../../shared/ui/CompactIcon";

/** Three presentations of the existing owners, without enrolling or migrating cards. */
export function CardsHome({renderDecks,view:requestedView,onViewChange}:{renderDecks:()=>ReactNode;view?:string;onViewChange?:(view:string)=>void}){
  const [localView,setView]=useState<"review"|"sources"|"decks">(requestedView==="sources"||requestedView==="decks"?requestedView:"review");
  const view=onViewChange?(requestedView==="sources"||requestedView==="decks"?requestedView:"review"):localView;
  function choose(id:typeof localView){setView(id);if(onViewChange)onViewChange(id);else if(window.location.pathname==="/cards"){const url=new URL(window.location.href);url.searchParams.set("view",id);window.history.replaceState(window.history.state,"",url);}}
  return <section className="cards-home" aria-label="Личные карточки"><h1 tabIndex={-1} className="tempo-visually-hidden">Карточки</h1>
    <div className="card-filters" role="group" aria-label="Раздел карточек">{([['review','Моя колода'],['sources','Источники'],['decks','Готовые колоды']] as const).map(([id,label])=><button type="button" key={id} aria-label={label} aria-pressed={view===id} onClick={()=>choose(id)}><CompactIcon name={id==="sources"?"book":"words"}/>{id==="decks"?"Колоды":label}</button>)}</div>
    {view==="review"?<PersonalWordReview/>:view==="sources"?<SavedStudyItemLibrary/>:renderDecks()}
    <p><LegacyLessonLink href="/learning/quick-words">Выбрать слова для карточек →</LegacyLessonLink></p>
  </section>;
}
