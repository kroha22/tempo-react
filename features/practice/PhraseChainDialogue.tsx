"use client";
import {useId,useState} from "react";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import type {PhraseRun} from "./phrase-chain-progress";
import {dialogueView,type DialogueMessage} from "./phrase-chain-dialogue";

export function PhraseChainDialogue({chain,run,blocked=false,onSupport}:{chain:PhraseChainDefinition;run:PhraseRun;blocked?:boolean;onSupport?:()=>boolean}){
  const [opened,setOpened]=useState<string>(),id=useId(),view=dialogueView(chain,run);
  if(!view||!chain.dialogue)return null;
  if(run.phase==="summary")return <section className="phrase-dialogue" aria-label="Диалог целиком">{chain.dialogue.scenes.map(scene=><details key={scene.id}><summary>{scene.title}</summary><Messages rows={dialogueView(chain,run,scene.id)?.messages??[]}/></details>)}</section>;
  const key=`${run.id}:${run.index}`,open=opened===key,row=run.rows[run.index];
  return <section className="phrase-dialogue" aria-label="Контекст диалога"><strong>{view.scene.title}</strong><p>{view.scene.context}</p><p><strong>Твоя роль: {view.speaker}</strong></p>
    {view.partner&&<blockquote><span>Собеседник · {view.partner.speaker}</span><p lang="pt-PT">{view.partner.pt}</p></blockquote>}
    {view.messages.length>1&&<><button type="button" disabled={blocked} aria-expanded={open} aria-controls={id} onClick={()=>{if(blocked)return;if(!open&&!row.done&&onSupport?.()!==true)return;setOpened(open?undefined:key);}}>{row.done?"История диалога":"История диалога · с помощью"}</button><div id={id} hidden={!open}><Messages rows={view.messages}/></div></>}
  </section>;
}
function Messages({rows}:{rows:readonly DialogueMessage[]}){return <ol>{rows.map((line,i)=><li key={i}><strong>{line.speaker}</strong>{line.kind==="scripted"&&<small> · сценарная реплика</small>}<p lang="pt-PT">{line.pt}</p></li>)}</ol>;}
