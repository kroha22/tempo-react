import {z} from "zod";

/** Navigation keys only. Original hrefs and result owners are unchanged. */
export const sequenceSteps=[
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
export type SequenceStep=typeof sequenceSteps[number];
const keys=sequenceSteps.map(step=>step.key) as [SequenceStep["key"],...SequenceStep["key"][]];
export const sequenceSchema=z.strictObject({version:z.literal(1),runId:z.string().uuid(),stepKey:z.enum(keys),phase:z.enum(["running","completed","done"]),child:z.boolean(),updatedAt:z.int().nonnegative()});
export type LearningSequence=z.infer<typeof sequenceSchema>;
export function stepsFor(child:boolean){return sequenceSteps.filter(step=>!("adultOnly" in step&&step.adultOnly&&child));}
export function mergeSequence(a?:LearningSequence,b?:LearningSequence){
  if(!a)return b;if(!b)return a;
  return b.updatedAt>a.updatedAt||b.updatedAt===a.updatedAt&&JSON.stringify(b)>JSON.stringify(a)?b:a;
}
