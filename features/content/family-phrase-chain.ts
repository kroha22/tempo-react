import {verbs} from "../conjugation/data";
import {familyWordPractices} from "./shared-word-practice";
import {grammarAnswerCorrect} from "./gramatica-ativa";
import type {PhraseChainDefinition,PhraseChainStep} from "./phrase-chain-types";
export type {PhraseChainStep} from "./phrase-chain-types";
import {familyPhraseChainSource} from "./family-phrase-source";
import {familyFlowHref} from "./family-flow";

export const familyPhraseChainId="phrase-chain:family-ter:v1" as const;
export {familyPhraseChainHref,familyPhraseChainSource} from "./family-phrase-source";
const words=familyWordPractices.flatMap(set=>set.words);
const noun=(lemma:string)=>{const word=words.find(word=>word.noun?.lemma===lemma);if(!word?.noun)throw new Error(`Missing family noun: ${lemma}`);return word;};
export const familyPhraseWords=["irmão","irmã","filho","filha"].map(noun);
const brother=noun("irmão").noun!,sister=noun("irmã").noun!,son=noun("filho").noun!,daughter=noun("filha").noun!;
const tenho=verbs.ter.forms.present.eu,tem=verbs.ter.forms.present.ele;
const sentence=(text:string)=>text[0].toLocaleUpperCase("pt-PT")+text.slice(1)+".";
function step(id:string,mode:PhraseChainStep["mode"],label:string,prompt:string,target:string,forms:string[],hint:string,explanation:string):PhraseChainStep{
  return {id,mode,label,hint,task:{id:`phrase:family-ter:${id}`,stage:mode==="guided"?"guided":"exit",prompt,target,answers:forms.map(sentence),explanation}};
}
export const familyPhraseSteps:readonly PhraseChainStep[]=[
  step("my-brother","guided","Модель","С TER: «У меня есть брат». Напиши всю фразу.","grammar:ter:possession",[`${tenho} um ${brother.lemma}`,`Eu ${tenho} um ${brother.lemma}`],"Для «у меня есть» нужна форма tenho; irmão — мужского рода.","Проверь tenho и сочетание um irmão. Нужна целая фраза с TER."),
  step("my-sister","guided","Меняем слово","С TER: «У меня есть сестра».","grammar:noun:gender",[`${tenho} uma ${sister.lemma}`,`Eu ${tenho} uma ${sister.lemma}`],"В той же модели irmã требует uma.","Нужны tenho и uma irmã: род меняется вместе с именной группой."),
  step("her-sister","practice","Меняем лицо","Речь о Рите. С TER: «У неё есть сестра».","grammar:ter:third-person",[`Ela ${tem} uma ${sister.lemma}`,`${tem} uma ${sister.lemma}`,`A Rita ${tem} uma ${sister.lemma}`],"Для ela форма TER — tem.","Проверь tem, а не tenho или têm; сестра — uma irmã."),
  step("her-sisters","practice","Меняем число","Речь о Рите. С TER: «У неё есть сёстры».","grammar:noun:plural",[`Ela ${tem} ${sister.plural}`,`${tem} ${sister.plural}`,`A Rita ${tem} ${sister.plural}`],"Неопределённое множественное число: irmãs без uma.","Нужны tem и множественное число irmãs. Нельзя оставить uma перед irmãs."),
  step("no-sisters","practice","Отрицаем","Речь о Рите. С TER: «У неё нет сестёр».","grammar:negation",[`Ela não ${tem} ${sister.plural}`,`Não ${tem} ${sister.plural}`,`A Rita não ${tem} ${sister.plural}`],"Отрицание não ставится перед tem.","Проверь não tem и множественное число irmãs."),
  step("return-brother","practice","Возвращаем знакомое","Вернись к рассказу о себе. С TER: «У меня есть брат».","grammar:ter:possession",[`${tenho} um ${brother.lemma}`,`Eu ${tenho} um ${brother.lemma}`],"Теперь снова говоришь о себе: tenho.","Здесь речь о себе: tenho um irmão, а не tem."),
  step("rita-daughter","transfer","Новая ситуация","Ты — Рита. В твоей вымышленной семье есть дочь. Сообщи об этом одной фразой с TER.","grammar:ter:possession",[`${tenho} uma ${daughter.lemma}`,`Eu ${tenho} uma ${daughter.lemma}`],"Говоришь от лица Риты: tenho. Дочь — filha.","Ответь от первого лица: tenho uma filha. Сестра и дочь — разные слова."),
  step("miguel-no-sons","transfer","Новая ситуация","В вымышленной семье Мигела нет сыновей. Скажи об этом одной фразой с TER.","grammar:negation",[`Ele não ${tem} ${son.plural}`,`O Miguel não ${tem} ${son.plural}`,`Não ${tem} ${son.plural}`],"Речь о Мигеле: não tem. Сыновья — filhos.","Нужны третье лицо, отрицание и множественное число: não tem filhos."),
];
export const checkFamilyPhrase=(index:number,answer:string)=>!!familyPhraseSteps[index]&&grammarAnswerCorrect(familyPhraseSteps[index].task,answer);
export const familyPhraseChain:PhraseChainDefinition={
  id:familyPhraseChainId,key:"family-ter",title:"Строим фразы · семья",region:"Семья: строим фразы",
  canDo:"Могу сказать, какие близкие есть у меня и у другого человека.",
  prerequisites:"Перед началом: формы TER tenho/tem и единственное/множественное число. Все четыре слова уже есть в семейных наборах.",
  words:familyPhraseWords,steps:familyPhraseSteps,source:familyPhraseChainSource,accents:["ã"],
  models:[{pt:familyPhraseSteps[0].task.answers[0],ru:"У меня есть брат."},{pt:familyPhraseSteps[1].task.answers[0],ru:"У меня есть сестра."}],
  support:[{href:"/learning/practice?verb=ter",intro:"Разобрать TER →",active:"Открыть объяснение TER · с помощью →"}],
  returnLink:{href:familyFlowHref("close","practice"),label:"К семейному уроку →"},
};
