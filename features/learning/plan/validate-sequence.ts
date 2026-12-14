import {sequenceSteps,stepsFor} from "./sequence-model";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {wordLibraryFor} from "../../content/word-learning-library";
import {phraseChainFor} from "../../content/phrase-chains";
import {shortGrammarLessons} from "../../content/short-grammar-lessons";
import {preparationUnits} from "../../content/test-preparation";
import {learningThemes,laterThemes} from "./thematic-plan";
export function validateSequence(){
  const errors:string[]=[];
  if(new Set(sequenceSteps.map(step=>step.key)).size!==sequenceSteps.length)errors.push("Duplicate sequence navigation key");
  for(const child of [false,true])for(const step of stepsFor(child)){
    if(![...learningThemes,...laterThemes].some(theme=>theme.id===step.theme))errors.push(`Unknown sequence theme: ${step.key}`);
    if(step.kind==="words"){
      const set=[...wordBrowseSets(child),...wordLibraryFor(child)].find(set=>set.id===step.owner||set.aliases.includes(step.owner));
      if(!set||set.words.length<2)errors.push(`Unavailable sequence words ${step.key}, child=${child}`);
    }else if(step.kind==="chain"){
      if(!phraseChainFor(step.owner))errors.push(`Unknown sequence chain ${step.key}`);
    }else if(step.kind==="explanation"){
      if(!preparationUnits.some(unit=>unit.id===step.owner))errors.push(`Unknown sequence explanation ${step.key}`);
    }else if(!preparationUnits.some(unit=>`prep:${unit.id}`===step.owner)&&!shortGrammarLessons.some(lesson=>`practice:grammar:${lesson.id}`===step.owner))errors.push(`Unknown sequence activity ${step.key}`);
  }
  return errors;
}
