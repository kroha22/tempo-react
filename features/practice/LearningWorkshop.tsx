"use client";
import {PhraseContinuationLinks} from "./PhraseContinuationLinks";
import {workshopChains} from "../content/workshop-chains";
import {recognisableSets,recognisableEntries} from "../content/recognisable-words";
import {useProfileLearning} from "./profile-learning";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {SaveWordSet} from "./SaveWordSet";
import {EnsureQueryScope} from "../../shared/query/SessionQueryBoundary";
export function LearningWorkshop({onBack}:{onBack:()=>void}){return <EnsureQueryScope><Workshop onBack={onBack}/></EnsureQueryScope>;}
function Workshop({onBack}:{onBack:()=>void}){
 const learner=useProfileLearning();
 return <section className="shared-word-practice phrase-chain" aria-label="Практические уроки"><h1>Понимаем слова и строим фразы</h1><p>Общие слова, короткие уроки и применение в ситуации. Результаты этих занятий хранятся отдельно и не завершают основной маршрут автоматически.</p>
 <PhraseContinuationLinks/>
 <h2>Знакомые слова</h2><p>Русская опора доступна всем. Английская помогает по желанию; похожее окончание не переводит слово автоматически.</p><ol aria-label="Путь узнаваемых слов">{workshopChains.filter(chain=>chain.key.includes("cognates")).map(chain=><li key={chain.id}><LegacyLessonLink href={chain.source.href}>{chain.title} →</LegacyLessonLink></li>)}</ol><p>Начни с первого урока, затем перейди к описаниям. Проверка после паузы откроется через24 часа после завершения обоих уроков. Слова и карточки доступны между занятиями.</p>
 <details><summary>Наборы слов · 8 семейств</summary>{recognisableSets.map(set=><section key={set.id}><h3>{set.title} · {set.words.length} слов</h3><LegacyLessonLink href={`/learning/quick-words?set=${encodeURIComponent(set.id)}`}>Слова, пары и письмо →</LegacyLessonLink><SaveWordSet set={set}/><details><summary>Английские соответствия</summary><ul>{set.words.map(word=><li key={word.id}><span lang="en">{recognisableEntries.find(row=>(row.reuseId??`study:recognisable:${row.key}`)===word.id)?.en}</span> → <span lang="pt-PT">{word.label}</span> — {word.translation}</li>)}</ul></details></section>)}</details>
 <p>Похоже — проверь значение: <span lang="en">actually</span> означает <span lang="pt-PT">na verdade</span> («на самом деле»); <span lang="pt-PT">atualmente</span> — «сейчас». Сравни значение в контексте.</p>
 <h2>Формы и применение</h2><ul className="workshop-lessons">{workshopChains.filter(chain=>!chain.key.includes("cognates")).map(chain=>{const progress=learner?.learning.phraseChains?.find(row=>row.chainId===chain.id),done=progress?.current.phase==="summary"||!!progress?.best;return <li key={chain.id}><LegacyLessonLink href={chain.source.href}>{chain.title} →</LegacyLessonLink><small>{chain.steps.length} шагов{done?" · полный проход сохранён":progress?" · есть незавершённая попытка":""}</small></li>;})}</ul>
 <h2>Ранее изученные цепочки</h2><p><LegacyLessonLink href="/learning/quick-words?chain=family-ter">Семья →</LegacyLessonLink> · <LegacyLessonLink href="/learning/quick-words?chain=city-route-dialogue">Диалог о дороге →</LegacyLessonLink></p>
 <p><button type="button" className="learning-source-back" onClick={onBack}>Вернуться к источнику</button></p></section>;
}
