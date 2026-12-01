import type {PhraseChainDefinition,DialogueLine} from "../content/phrase-chain-types";
import type {PhraseRun} from "./phrase-chain-progress";
export type DialogueMessage=DialogueLine&{kind:"answer"|"scripted"};
/** Only reached script and checked user turns; never future models or unchecked drafts. */
export function dialogueView(chain:PhraseChainDefinition,run:PhraseRun,sceneId=chain.steps[run.index]?.dialogue?.sceneId){
  const scene=chain.dialogue?.scenes.find(scene=>scene.id===sceneId);if(!scene)return;
  const messages:DialogueMessage[]=[];
  chain.steps.forEach((step,i)=>{
    const dialogue=step.dialogue;if(i>run.index||!dialogue||dialogue.sceneId!==sceneId)return;
    messages.push(...(dialogue.before??[]).map(line=>({...line,kind:"scripted" as const})));
    if(run.rows[i]?.done){messages.push({speaker:dialogue.speaker,pt:run.rows[i].answer,kind:"answer"});messages.push(...(dialogue.after??[]).map(line=>({...line,kind:"scripted" as const})));}
  });
  const speaker=chain.steps[run.index]?.dialogue?.speaker;
  return {scene,speaker,messages,partner:[...messages].reverse().find(line=>line.speaker!==speaker)};
}
