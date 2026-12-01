"use client";
import {familyExplanation,familyGlossary} from "../content/family-flow";
import {familyPossessives,familyExamples,familyPossessiveExamples} from "../content/family-lesson";
import {familyCardWords,familyCardSources,type FamilyCardTopic} from "../content/family-cards";
import {LessonText,LessonTextContext} from "./LessonText";
import {useTextHelp} from "./LessonHelp";
import {FamilyCardHint} from "../cards/saved-items/FamilyCardHint";
import {LegacyLessonLink} from "./LegacyLessonLink";

export function FamilyExplanation({topic}:{topic:FamilyCardTopic}){
  const source=familyCardSources.find(source=>source.id===`lesson:family:${topic}`)!;
  const rows=familyExplanation[topic];
  const {help,controls,popup}=useTextHelp({},familyGlossary,{simple:true,translationLabel:"Показать по-русски",portugueseLabel:"Вернуться к португальскому",wordAction:pt=><FamilyCardHint pt={pt} source={source}/>});
  const examples=topic==="close"?[...familyExamples,...familyPossessiveExamples].map(row=>({pt:row.pt,ru:row.ru})):familyCardWords.filter(word=>word.topic==="relatives").map(word=>word.example);
  return <LessonTextContext value={help}><section aria-label={`Объяснение семьи: ${topic==="close"?"близкие":"родственники"}`}>
    {controls}<h3><LessonText text={rows[0][0]} translation={rows[0][1]} plain/></h3>
    {rows.slice(1).map(([pt,ru])=><p key={pt}><LessonText text={pt} translation={ru}/></p>)}
    {topic==="close"&&<div className="usage-examples">{familyPossessives.map(row=><article key={row.form}><strong><LessonText text={row.example} translation={row.translation} keepPortuguese/></strong><p>{help.translated?row.meaning:row.form}</p></article>)}</div>}
    <h3>{help.translated?"Готовые примеры":"Exemplos"}</h3>
    <div className="usage-examples">{examples.map(row=><article key={row.pt}><p><LessonText text={row.pt} translation={row.ru}/></p></article>)}</div>
    <p><LegacyLessonLink href="/learning/practice?lesson=ser-estar">SER / ESTAR: объяснение и формы →</LegacyLessonLink></p>
    <p><LegacyLessonLink href="/learning/lessons/lesson%3Aa1-1%3Apossession-and-presence">TER / HÁ: у меня есть / здесь есть →</LegacyLessonLink></p>
    {popup}
  </section></LessonTextContext>;
}
