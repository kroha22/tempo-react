"use client";
import {learningAreas,type LearningArea} from "../navigation";
import {LegacyLessonLink} from "../../practice/LegacyLessonLink";
export function LearningAreaLinks({current,onFollow}:{current:LearningArea;onFollow?:(href:string)=>void}){
  return <nav className="learning-area-links" aria-label="Разделы Tempo">{learningAreas.map(area=><LegacyLessonLink key={area.id} href={area.href} current={(current==="words"?"lessons":current)===area.id} onFollow={()=>onFollow?.(area.href)}>{area.label}</LegacyLessonLink>)}</nav>;
}
