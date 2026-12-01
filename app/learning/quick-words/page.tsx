"use client";
import {lessonWordPracticeFor} from "@/features/content/lesson-word-practice";
import {AppShell} from "@/features/app-shell/AppShell";
import {QuickWords} from "@/features/practice/QuickWords";
import {useRouter} from "next/navigation";
import {useSearchParams} from "next/navigation";
import {Suspense} from "react";
import {safeLearningHref} from "@/features/learning/navigation";
import {navigationTopic} from "@/features/content/topic-navigation";
import {sharedWordPracticeFor} from "@/features/content/shared-word-practice";
import {SharedWordPracticeEntry} from "@/features/practice/SharedWordPracticeEntry";
import {PhraseChainPractice} from "@/features/practice/PhraseChainPractice";
import {phraseChainFor} from "@/features/content/phrase-chains";
function WordPage(){
  const router=useRouter();
  const params=useSearchParams();
  const lesson=lessonWordPracticeFor(params.get("lesson"));
  const practice=sharedWordPracticeFor(params.get("practice"));
  const chain=phraseChainFor(params.get("chain"));
  if(chain)return <AppShell current="words"><PhraseChainPractice chain={chain} reviewRequested={params.get("review")==="1"} onBack={()=>router.push(safeLearningHref(params.get("returnTo"))??chain.returnLink.href)}/></AppShell>;
  const source=safeLearningHref(params.get("returnTo"))??practice?.lessonHref??lesson?.source.href??navigationTopic(params.get("topic"))?.href??"/learning/plan";
  if(practice)return <AppShell current="words"><SharedWordPracticeEntry practice={practice} onBack={()=>router.push(source)}/></AppShell>;
  return <AppShell current="words"><QuickWords onBack={()=>router.push(source)} lessonPractice={lesson} sourceIds={lesson?[lesson.setId]:undefined} topicId={lesson?undefined:params.get("topic")??undefined} initialSetId={lesson?.setId??params.get("set")??undefined} resumeInitial={params.get("resume")==="1"}/></AppShell>;
}
export default function QuickWordsPage(){return <Suspense fallback={<p role="status">Открываем слова…</p>}><WordPage/></Suspense>;}
