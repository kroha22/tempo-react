"use client";
import {lessonWordPracticeFor} from "@/features/content/lesson-word-practice";
import {AppShell} from "@/features/app-shell/AppShell";
import {QuickWords} from "@/features/practice/QuickWords";
import {useRouter} from "next/navigation";
import {useSearchParams} from "next/navigation";
import {Suspense} from "react";
function WordPage(){
  const router=useRouter();
  const params=useSearchParams();
  const lesson=lessonWordPracticeFor(params.get("lesson"));
  return <AppShell current="learning"><QuickWords onBack={()=>router.push("/learning/plan")} lessonPractice={lesson} sourceIds={lesson?[lesson.setId]:undefined} topicId={lesson?undefined:params.get("topic")??undefined} initialSetId={lesson?.setId??params.get("set")??undefined} resumeInitial={params.get("resume")==="1"}/></AppShell>;
}
export default function QuickWordsPage(){return <Suspense fallback={<p role="status">Открываем слова…</p>}><WordPage/></Suspense>;}
