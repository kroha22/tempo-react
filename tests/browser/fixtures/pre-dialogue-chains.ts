import type {PhraseProgress} from "../../../features/practice/phrase-chain-progress";
import {oldPhraseChains} from "./old-phrase-chains";
/** Literal pre-dialogue explanation evidence, independent of the current content registry. */
export function preDialogueChains():PhraseProgress[]{
  const answers=["Vire para a direita.","Vá para a frente.","Vire para a esquerda.","Vire para a esquerda, por favor.","Vá para a frente. Depois, vire para a direita.","Vire para a direita.","Vá para a frente. Depois, vire para a esquerda.","Vire para a direita. Depois, vá para a frente."];
  return [...oldPhraseChains(),{chainId:"phrase-chain:city-explain-directions:v1",version:1,current:{id:"phrase-run:old-explain-draft",startedAt:11,updatedAt:20,revision:7,phase:"practice",index:2,rows:answers.map((answer,i)=>i<2?{answer,help:[],wrong:0,checked:true,done:true}:i===2?{answer:"Vire para",help:["source"],wrong:1,checked:false,done:false}:{answer:"",help:[],wrong:0,checked:false,done:false})},best:{id:"phrase-run:old-explain-best",startedAt:1,updatedAt:10,revision:24,phase:"summary",index:7,rows:answers.map((answer,i)=>({answer,help:i===6?["model"]:[],wrong:0,checked:true,done:true}))}}];
}
