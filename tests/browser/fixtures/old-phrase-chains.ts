import type {PhraseProgress} from "../../../features/practice/phrase-chain-progress";

/** Literal pre-explanation banks: no generation or grading through the new registry. */
const oldAnswers=[
  ["Tenho um irmão.","Tenho uma irmã.","Ela tem uma irmã.","Ela tem irmãs.","Ela não tem irmãs.","Tenho um irmão.","Tenho uma filha.","Ele não tem filhos."],
  ["Onde fica a estação?","Onde fica o hotel?","Com licença, onde fica a farmácia?","Pode repetir, por favor?","A farmácia fica no centro?","Onde fica a estação?","Com licença, onde fica o hotel?","O hotel fica no centro?"],
];
export function oldPhraseChains():PhraseProgress[]{return ["phrase-chain:family-ter:v1","phrase-chain:city-directions:v1"].map((chainId,i)=>({chainId,version:1,current:{id:`phrase-run:old-draft-${i}`,startedAt:11,updatedAt:20,revision:7,phase:"practice",index:2,rows:oldAnswers[i].map((answer,index)=>index<2?{answer,help:[],wrong:0,checked:true,done:true}:index===2?{answer:i===0?"Ela t":"Com licença, onde",help:["clue"],wrong:1,checked:false,done:false}:{answer:"",help:[],wrong:0,checked:false,done:false})},best:{id:`phrase-run:old-best-${i}`,startedAt:1,updatedAt:10,revision:24,phase:"summary",index:7,rows:oldAnswers[i].map((answer,index)=>({answer,help:index===3?["model"]:[],wrong:0,checked:true,done:true}))}}));}
