import {z} from "zod";
import {grammarSequenceSteps} from "./sequence-grammar-steps";
import {learningBlocks} from "./learning-blocks";

/** Navigation keys only. Original hrefs and result owners are unchanged. */
export const legacySequenceSteps=[
  {key:"alphabet",theme:"first-words",title:"Буквы и звуки",href:"/learning/plan/school?unit=letters",kind:"explanation",owner:"letters"},
  {key:"greetings",theme:"first-words",title:"Приветствия",href:"/learning/quick-words?set=hello",kind:"words",owner:"hello"},
  {key:"being",theme:"people",title:"SER и ESTAR",href:"/learning/practice?lesson=ser-estar",kind:"activity",owner:"practice:grammar:ser-estar"},
  {key:"positions",theme:"space",title:"Положение предметов",href:"/learning/quick-words?set=collection%3Aspace-positions",kind:"words",owner:"collection:space-positions"},
  {key:"room",theme:"space",title:"Описываем другую комнату",href:"/learning/quick-words?chain=workshop-new-room",kind:"chain",owner:"workshop-new-room",adultOnly:true},
  {key:"weather",theme:"weather",title:"Вещи по погоде",href:"/learning/quick-words?set=application%3Aweather-items",kind:"words",owner:"application:weather-items"},
  {key:"day",theme:"everyday",title:"Повседневные действия",href:"/learning/quick-words?set=topic%3Avocabulary-my-day",kind:"words",owner:"topic:vocabulary-my-day"},
  {key:"routine",theme:"everyday",title:"Обычно и прямо сейчас",href:"/learning/quick-words?chain=workshop-routine-now",kind:"chain",owner:"workshop-routine-now",adultOnly:true},
  {key:"requests",theme:"needs",title:"Кафе и покупки",href:"/learning/quick-words?set=collection%3Apairs-verbs-food-shopping",kind:"words",owner:"collection:pairs-verbs-food-shopping"},
  {key:"cafe",theme:"needs",title:"Делаем заказ в кафе",href:"/learning/quick-words?chain=workshop-cafe-order",kind:"chain",owner:"workshop-cafe-order",adultOnly:true},
  {key:"class-materials",theme:"classroom",title:"Предметы для занятия",href:"/learning/quick-words?set=application%3Aclass-materials",kind:"words",owner:"application:class-materials"},
  {key:"class-actions",theme:"class-actions",title:"Действия на уроке",href:"/learning/quick-words?set=collection%3Apairs-school-instructions",kind:"words",owner:"collection:pairs-school-instructions"},
  {key:"cooperation",theme:"together",title:"Сотрудничество и общение",href:"/learning/plan/school?unit=cooperation",kind:"activity",owner:"prep:cooperation"},
] as const;
const themeOrder=["first-words","people","space","weather","everyday","needs","classroom","class-actions","together"];
export const revisionTwoSteps=[...themeOrder.flatMap(theme=>[
  ...legacySequenceSteps.filter(step=>step.theme===theme),
  ...grammarSequenceSteps.filter(step=>step.theme===theme&&step.unit<=11&&!step.checkpoint),
]),...grammarSequenceSteps.filter(step=>step.checkpoint),...grammarSequenceSteps.filter(step=>step.unit>=12).sort((a,b)=>a.unit-b.unit)];
export const sequenceSteps=learningBlocks.flatMap(block=>block.steps.map(key=>{
  const step=revisionTwoSteps.find(step=>step.key===key);
  if(!step)throw new Error(`Unknown learning map step: ${key}`);
  return step;
}));
export type SequenceStep=typeof legacySequenceSteps[number]|typeof grammarSequenceSteps[number];
const keys=sequenceSteps.map(step=>step.key) as [SequenceStep["key"],...SequenceStep["key"][]];
export const sequenceSchema=z.strictObject({
  version:z.literal(1),routeRevision:z.union([z.literal(2),z.literal(3)]).optional(),runId:z.string().uuid(),stepKey:z.enum(keys),
  phase:z.enum(["running","completed","done"]),child:z.boolean(),updatedAt:z.int().nonnegative(),
  grammarSessionId:z.string().regex(/^session:[a-f0-9-]{36}$/).optional(),
  grammarCompletionAt:z.int().nonnegative().optional(),grammarResult:z.enum(["demonstrated","partial","not_yet"]).optional(),
}).superRefine((row,ctx)=>{
  const step=sequenceSteps.find(step=>step.key===row.stepKey);
  const hasGrammar=row.grammarSessionId||row.grammarCompletionAt!==undefined||row.grammarResult;
  if(hasGrammar&&(!row.routeRevision||step?.kind!=="grammar"))ctx.addIssue({code:"custom",message:"Grammar cursor on another step"});
  if(row.grammarCompletionAt!==undefined&&!row.grammarSessionId||row.grammarResult&&row.grammarCompletionAt===undefined)ctx.addIssue({code:"custom",message:"Incomplete grammar receipt"});
  if(step?.kind==="grammar"&&row.phase==="completed"&&!row.grammarResult||row.grammarResult&&row.phase!=="completed")ctx.addIssue({code:"custom",message:"Grammar completion needs attempt result"});
  if(!row.routeRevision&&!legacySequenceSteps.some(step=>step.key===row.stepKey))ctx.addIssue({code:"custom",message:"Unknown legacy step"});
});
export type LearningSequence=z.infer<typeof sequenceSchema>;
export function stepsFor(child:boolean,revision:1|2|3=3):SequenceStep[]{return (revision===1?legacySequenceSteps:revision===2?revisionTwoSteps:sequenceSteps).filter(step=>!("adultOnly" in step&&step.adultOnly&&child));}
export function mergeSequence(a?:LearningSequence,b?:LearningSequence){
  if(!a)return b;if(!b)return a;
  return b.updatedAt>a.updatedAt||b.updatedAt===a.updatedAt&&JSON.stringify(b)>JSON.stringify(a)?b:a;
}
