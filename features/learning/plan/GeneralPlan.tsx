"use client";
import {EnsureQueryScope} from "@/shared/query/SessionQueryBoundary";
import {ThematicPlan} from "./ThematicPlan";
/** One collection catalogue; old course URLs remain aliases into its themes. */
export function GeneralPlan({practiceOnly=false,initialBlock}:{practiceOnly?:boolean;initialBlock?:string}){
  return <EnsureQueryScope><ThematicPlan practiceOnly={practiceOnly} initialBlock={initialBlock}/></EnsureQueryScope>;
}
