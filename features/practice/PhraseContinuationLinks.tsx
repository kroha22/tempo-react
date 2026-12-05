"use client";
import {useState} from "react";
import {phraseChains} from "../content/phrase-chains";
import {phraseContinuations,phraseAvailability} from "./phrase-continuation";
import {useProfileLearning} from "./profile-learning";
import {LegacyLessonLink} from "./LegacyLessonLink";
export function PhraseContinuationLinks(){
 const learner=useProfileLearning(),[now,setNow]=useState(()=>Date.now());if(!learner||learner.savingError)return null;
 const entries=phraseContinuations(learner.learning.phraseChains,learner.learning.phraseReviews,now),waiting=phraseChains.filter(chain=>chain.unlockAfter&&!learner.learning.phraseChains?.some(row=>row.chainId===chain.id)).map(chain=>({chain,...phraseAvailability(chain,learner.learning.phraseChains,now)})).filter(row=>!row.ready&&row.at!==undefined);
 if(!entries.length&&!waiting.length)return null;
 const labels={run:"Продолжить",review:"Продолжить повтор",weak:"Повторить слабые места",due:"Проверить после паузы"};
 const item=(entry:typeof entries[number])=><li key={`${entry.chainId}:${entry.kind}`}><LegacyLessonLink href={entry.href}>{labels[entry.kind]}: {entry.title} →</LegacyLessonLink></li>;
 return <section className="workshop-path-links" aria-label="Продолжение практики"><h2>Продолжить практику</h2><ul>{entries.slice(0,3).map(item)}</ul>{entries.length>3&&<details><summary>Другие попытки · {entries.length-3}</summary><ul>{entries.slice(3).map(item)}</ul></details>}{waiting.map(row=><p key={row.chain.id}>{row.chain.title}: доступно с {new Date(row.at!).toLocaleString("ru-RU")}.</p>)}{(waiting.length>0||entries.some(row=>row.kind==="due"))&&<button type="button" onClick={()=>setNow(Date.now())}>Обновить доступность практики</button>}<small>Цепочка фраз и её повтор возвращаются к сохранённому шагу. Их результаты хранятся отдельно от базовых занятий и повторения карточек.</small></section>;
}
