"use client";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import type {AdultRouteBlockKey} from "../content/adult-route";
import {workshopPathFor,workshopBlockHref,workshopLinksForBlock} from "../content/workshop-paths";
import {workshopChainHref,workshopTitles,workshopId} from "../content/workshop-sources";
import {phraseChainWordSets} from "../content/phrase-chain-word-sets";
import {wordSetHref} from "../content/word-card-source";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {useProfileLearning} from "./profile-learning";

export function WorkshopBlockLinks({block}:{block:AdultRouteBlockKey}){
  const learner=useProfileLearning();
  return <nav className="workshop-path-links" aria-label={`Применение ${block}`}><h3>Применить в ситуации</h3><ul>{workshopLinksForBlock(block).map(link=>{const run=learner?.learning.phraseChains?.find(row=>row.chainId===workshopId(link.key));return <li key={link.key}><LegacyLessonLink href={link.href}>{link.label} →</LegacyLessonLink>{run&&<small>{run.current.phase==="practice"?" · есть незавершённая попытка":" · полный проход сохранён"}</small>}</li>;})}</ul><small>Дополнительная практика; базовые занятия отмечаются отдельно.</small></nav>;
}
export function WorkshopTopicLinks({block}:{block:AdultRouteBlockKey}){return <details className="workshop-topic-links"><summary>Применить изученное в ситуации</summary><WorkshopBlockLinks block={block}/></details>;}
export function WorkshopPathLinks({chain,summary=false,blocked=false}:{chain:PhraseChainDefinition;summary?:boolean;blocked?:boolean}){
  const learner=useProfileLearning(),path=workshopPathFor(chain.key);if(!path||blocked)return null;
  const sets=[...new Map(phraseChainWordSets(chain,learner?.profile.child??false).map(({set})=>[set.id,set])).values()];
  return <nav className="workshop-path-links" aria-label="Путь занятия">
    {summary&&path.next&&<p><LegacyLessonLink href={workshopChainHref(path.next)}>Дальше: {workshopTitles[path.next]} →</LegacyLessonLink>{path.next==="cognates-recall"&&<small>Проверка откроется через24 часа после завершения обоих уроков. Пока можно повторить слова.</small>}</p>}
    <details><summary>{summary?"Повторить опоры и слова":"Перед практикой: опоры и слова"}</summary><p><LegacyLessonLink href={path.preparation.href}>{path.preparation.label} →</LegacyLessonLink></p><ul>{sets.map(set=><li key={set.id}><LegacyLessonLink href={wordSetHref(set.id)}>Слова: {set.title} →</LegacyLessonLink></li>)}</ul><p>Слова можно сохранить отдельно в повторение. Просмотр и сохранение не завершают задание.</p></details>
    <p><LegacyLessonLink href={workshopBlockHref(path.block)}>К блоку {path.block} →</LegacyLessonLink></p>
  </nav>;
}
