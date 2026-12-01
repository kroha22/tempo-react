"use client";
import {useRouter} from "next/navigation";
import {AppShell} from "@/features/app-shell/AppShell";
import PracticeScreen from "@/features/practice/PracticeScreen";
export default function TopicsPage(){
  const router=useRouter();
  return <AppShell current="learning"><PracticeScreen initialSection="vocabulary" onOpenGeneralPlan={()=>router.push("/learning/plan")} onOpenGeneralCards={()=>router.push("/cards")}/></AppShell>;
}
