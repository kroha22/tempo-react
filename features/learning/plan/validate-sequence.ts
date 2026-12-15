import {sequenceSteps,revisionTwoSteps,stepsFor} from "./sequence-model";
import {learningBlocks} from "./learning-blocks";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {wordLibraryFor} from "../../content/word-learning-library";
import {phraseChainFor} from "../../content/phrase-chains";
import {shortGrammarLessons} from "../../content/short-grammar-lessons";
import {preparationUnits} from "../../content/test-preparation";
import {learningThemes,laterThemes} from "./thematic-plan";
import {allGramaticaLessons} from "../../content/gramatica-ativa";
import {grammarSequenceSteps} from "./sequence-grammar-steps";
export function validateSequence(){
  const errors:string[]=[];
  if(new Set(sequenceSteps.map(step=>step.key)).size!==sequenceSteps.length)errors.push("Duplicate sequence navigation key");
  const mappedThemes=learningBlocks.flatMap(block=>[...block.themes]);
  for(const theme of [...learningThemes,...laterThemes])if(mappedThemes.filter(id=>id===theme.id).length!==1)errors.push(`Learning block placement must be unique: ${theme.id}`);
  for(const step of revisionTwoSteps)if(sequenceSteps.filter(row=>row.key===step.key).length!==1)errors.push(`Missing existing sequence step: ${step.key}`);
  for(const child of [false,true])for(const step of stepsFor(child)){
    if(![...learningThemes,...laterThemes].some(theme=>theme.id===step.theme))errors.push(`Unknown sequence theme: ${step.key}`);
    if(step.kind==="words"){
      const set=[...wordBrowseSets(child),...wordLibraryFor(child)].find(set=>set.id===step.owner||set.aliases.includes(step.owner));
      if(!set||set.words.length<2)errors.push(`Unavailable sequence words ${step.key}, child=${child}`);
    }else if(step.kind==="grammar"){
      const lesson=allGramaticaLessons.find(lesson=>lesson.id===step.owner);
      if(!lesson||step.href!==`/learning/gramatica-ativa/${lesson.slug}`||step.unit!==lesson.unit||!!lesson.checkpoint!==step.checkpoint)errors.push(`Invalid full grammar source ${step.key}`);
      const theme=[...learningThemes,...laterThemes].find(theme=>theme.id===step.theme);
      if(!step.checkpoint&&(!theme||!(step.advanced?theme.advancedUnits??[]:theme.units).includes(step.unit)))errors.push(`Full grammar theme mismatch ${step.key}`);
    }else if(step.kind==="chain"){
      if(!phraseChainFor(step.owner))errors.push(`Unknown sequence chain ${step.key}`);
    }else if(step.kind==="explanation"){
      if(!preparationUnits.some(unit=>unit.id===step.owner))errors.push(`Unknown sequence explanation ${step.key}`);
    }else if(!preparationUnits.some(unit=>`prep:${unit.id}`===step.owner)&&!shortGrammarLessons.some(lesson=>`practice:grammar:${lesson.id}`===step.owner))errors.push(`Unknown sequence activity ${step.key}`);
  }
  for(const lesson of allGramaticaLessons)if(grammarSequenceSteps.filter(step=>step.owner===lesson.id).length!==1)errors.push(`Full grammar placement must be unique: ${lesson.id}`);
  return errors;
}
