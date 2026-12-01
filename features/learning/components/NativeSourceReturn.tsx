"use client";
import {useSearchParams} from "next/navigation";
import {safeLearningHref} from "../navigation";
import {LegacyLessonLink} from "../../practice/LegacyLessonLink";
export function NativeSourceReturn(){
  const params=useSearchParams(),href=safeLearningHref(params?.get("returnTo"));
  return href?<LegacyLessonLink className="learning-source-back" href={href}>← Вернуться к источнику</LegacyLessonLink>:null;
}
