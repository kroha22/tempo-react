"use client";
import {useState,useId} from "react";
import type {PhraseChainDefinition} from "../content/phrase-chain-types";
import {checkPhrase} from "../content/phrase-chains";
import type {PhraseRun} from "./phrase-chain-progress";
/** Local warm-up derived from saved evidence. Never rewrites a completed run or SRS. */
export function PhraseChainRemediation({chain,run}:{chain:PhraseChainDefinition;run:PhraseRun}){
 const indices=run.rows.flatMap((row,i)=>row.wrong||row.help.length?[i]:[]);
 const [opened,setOpened]=useState(false),[at,setAt]=useState(0),[answer,setAnswer]=useState(""),[checked,setChecked]=useState(false),[model,setModel]=useState(false),id=useId();
 if(!indices.length)return null;
 if(!opened)return <button type="button" onClick={()=>setOpened(true)}>Повторить слабые места · {indices.length}</button>;
 const index=indices[at];if(index===undefined)return <p role="status">Слабые места повторены. Это разминка; новый полный проход сохраняется отдельно.</p>;
 const okay=checked&&checkPhrase(chain,index,answer),step=chain.steps[index];
 return <section className="workshop-stimulus" aria-label="Повтор слабых мест"><p>{at+1} / {indices.length} · разминка не меняет сохранённый результат. После перезагрузки список доступен снова, без сохранения шага разминки.</p><p>{step.task.prompt}</p><form onSubmit={event=>{event.preventDefault();if(okay){setAt(at+1);setAnswer("");setChecked(false);setModel(false);}else setChecked(true);}}><label htmlFor={id}>Ответ для повтора</label><input id={id} value={answer} maxLength={300} onChange={event=>{setAnswer(event.target.value);setChecked(false);}}/><button type="submit" disabled={!answer.trim()}>{okay?"Дальше в повторе":"Проверить повтор"}</button></form>{checked&&<p role="status">{okay?"Верно!":step.task.explanation}</p>}<button type="button" onClick={()=>setModel(true)}>Посмотреть ответ для повтора</button>{model&&<p lang="pt-PT">{step.task.answers[0]}</p>}</section>;
}
