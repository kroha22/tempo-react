"use client";
import {VocabularyStudy} from "./VocabularyStudy";
import {LegacyLessonLink} from "./LegacyLessonLink";
import {WorkshopTopicLinks} from "./WorkshopPathLinks";
import {navigationTopic,topicWordsHref} from "../content/topic-navigation";
import {homeFlowHref} from "../content/home-flow";
import {directionsPhraseChainHref} from "../content/directions-phrase-source";
import {explainDirectionsChainHref} from "../content/explain-directions-source";
import {routeDialogueHref} from "../content/route-dialogue-source";
/** Existing city sets and scene owners, with the separate phrase-chain entry. */
export function CityTopic({onBack}:{onBack:()=>void}){
  const topic=navigationTopic("topic:city")!;
  return <section aria-label={topic.title}><p className="tempo-kicker">{topic.title}</p><p><LegacyLessonLink href={routeDialogueHref}>Диалог о дороге · спросить и объяснить →</LegacyLessonLink></p><p><LegacyLessonLink href={directionsPhraseChainHref}>Спросить дорогу · строим фразы →</LegacyLessonLink></p><p><LegacyLessonLink href={explainDirectionsChainHref}>Объяснить дорогу · строим фразы →</LegacyLessonLink></p><nav aria-label={`Материалы: ${topic.title}`}><LegacyLessonLink href={topicWordsHref(topic.id)}>Учить слова: {topic.title} →</LegacyLessonLink><p><LegacyLessonLink href={homeFlowHref("location")}>Дом и расположение · отдельная тема →</LegacyLessonLink></p></nav><WorkshopTopicLinks block="B06"/><VocabularyStudy initialTopicId={topic.id} onBackToOrigin={onBack}/></section>;
}
