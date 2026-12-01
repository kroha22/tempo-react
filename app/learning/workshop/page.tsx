"use client";
import {useRouter} from "next/navigation";
import {AppShell} from "@/features/app-shell/AppShell";
import {LearningWorkshop} from "@/features/practice/LearningWorkshop";
export default function WorkshopPage(){const router=useRouter();return <AppShell current="learning"><LearningWorkshop onBack={()=>router.push("/learning/plan")}/></AppShell>;}
