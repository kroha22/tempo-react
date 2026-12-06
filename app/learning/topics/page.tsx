"use client";
import {AppShell} from "@/features/app-shell/AppShell";
import {GeneralPlan} from "@/features/learning/plan/GeneralPlan";
export default function TopicsPage(){
  return <AppShell current="learning"><GeneralPlan/></AppShell>;
}
