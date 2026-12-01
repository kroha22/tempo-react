import {catalogWords} from "./learning-catalog-view";
import {politenessCardWords} from "./politeness-card-content";
import {everydayRequestCardWords} from "./everyday-request-card-content";
import {verbs} from "../conjugation/data";
import type {VocabularyWord} from "./vocabulary-model";
import {firstVerticalSliceContentPack} from "./manifest";
import type {PhraseChainDefinition,PhraseChainStep} from "./phrase-chain-types";
import {directionsPhraseChainId,directionsPhraseChainSource} from "./directions-phrase-source";
export {directionsPhraseChainId,directionsPhraseChainHref,directionsPhraseChainSource} from "./directions-phrase-source";

// Exact existing identities, including complete politeness chunks. No new StudyItems.
// Read source data, without building any adult/child presentation library on import.
const words:VocabularyWord[]=[...catalogWords,...[...politenessCardWords,...everydayRequestCardWords].map(row=>({id:row.wordId,label:row.pt,translation:row.ru,example:row.example}))];
const word=(id:string)=>{
  const found=words.find(word=>word.id===id);if(!found)throw new Error(`Missing directions word: ${id}`);
  const display=firstVerticalSliceContentPack.studyItems.find(item=>item.id===id)?.display;
  return display?.type==="noun"?{...found,noun:{lemma:display.lemma,article:display.definiteArticle,plural:display.plural,pluralArticle:display.pluralDefiniteArticle}}:found;
};
export const directionsPhraseWords=["study:noun:estacao","study:noun:hotel","study:noun:farmacia","study:noun:centro","study:chunk:onde-fica","study:verb:ficar:location","quick:com-licenca","school:request:repeat"].map(word);
const place=(id:string)=>{const noun=word(`study:noun:${id}`).noun;if(!noun)throw new Error(`Missing place morphology: ${id}`);return `${noun.article} ${noun.lemma}`;};
const station=place("estacao"),hotel=place("hotel"),pharmacy=place("farmacia");
const inCentre=`n${word("study:noun:centro").noun!.article} ${word("study:noun:centro").noun!.lemma}`;
const fica=verbs.ficar.forms.present.ele,attention=word("quick:com-licenca").label.replace(/[.!?]+$/,"");
const ask=(place:string)=>`Onde ${fica} ${place}?`;
const polite=(place:string)=>[`${attention}, onde ${fica} ${place}?`,`${attention}. Onde ${fica} ${place}?`,`${attention} onde ${fica} ${place}?`];
function step(id:string,mode:PhraseChainStep["mode"],label:string,prompt:string,target:string,answers:string[],hint:string,explanation:string):PhraseChainStep{
  return {id,mode,label,hint,task:{id:`phrase:city-directions:${id}`,stage:mode==="guided"?"guided":"exit",prompt,target,answers,explanation}};
}
export const directionsPhraseSteps:readonly PhraseChainStep[]=[
  step("ask-station","guided","Спрашиваем место","На улице ты ищешь станцию. Спроси, где она находится, с Onde fica…?", "grammar:ficar:location-entry",[ask(station)],"Сохрани вопрос Onde fica и добавь a estação.","Вопрос о расположении: Onde fica a estação? Нужны артикль a и написание estação."),
  step("ask-hotel","guided","Меняем место","Теперь ищешь отель. Спроси о нём с Onde fica…?","grammar:noun:gender",[ask(hotel)],"У hotel мужской артикль o.","Меняется именная группа: o hotel. Сохрани Onde fica."),
  step("polite-pharmacy","practice","Начинаем разговор","Тебе нужна аптека. Обратись к прохожему: начни с Com licença и спроси с Onde fica…?","grammar:politeness:request",polite(pharmacy),"Начало Com licença, затем вопрос о a farmácia.","Нужны вежливое начало Com licença и вопрос Onde fica a farmácia? Farmácia пишется с á."),
  step("ask-repeat","practice","Переспрашиваем","Прохожий ответил, но ты не понял ответ. Используй знакомую формулу с Pode repetir и por favor — попроси повторить.","chunk:politeness:repeat",[word("school:request:repeat").label,"Pode repetir por favor?","Por favor, pode repetir?"],"Готовая вежливая формула: Pode repetir… Добавь por favor.","Попроси повторить: Pode repetir, por favor? Это просьба, а не вопрос о другом месте."),
  step("confirm-pharmacy","practice","Уточняем ответ",`Прохожий повторяет: «A farmácia fica ${inCentre}.» — «Аптека находится в центре». Уточни вопросом: «Аптека находится в центре?» Назови аптеку и используй FICAR.`,"grammar:location:contraction",[`A farmácia fica ${inCentre}?`],"Повтори расположение как вопрос: a farmácia + fica + no centro.","Сохрани a farmácia и fica no centro. No = em + o; не na centro."),
  step("return-station","practice","Возвращаем знакомое","В другой день тебе снова нужна станция. Без вежливого вступления спроси, где она находится, с Onde fica…?","grammar:ficar:location-entry",[ask(station)],"Вернись к первой конструкции с a estação.","Нужно спросить о станции, а не об аптеке: Onde fica a estação?"),
  step("transfer-hotel","transfer","Новая ситуация","В незнакомом городе ты ищешь отель. Начни разговор с Com licença и задай вопрос о его расположении с Onde fica…?","grammar:politeness:request",polite(hotel),"Знакомое вежливое начало; теперь цель — o hotel.","Соедини уже знакомые части: Com licença, onde fica o hotel? У hotel артикль o."),
  step("transfer-confirm","transfer","Уточняем в новой ситуации",`Тебе отвечают: «O hotel fica ${inCentre}.» — «Отель находится в центре». Уточни вопросом, действительно ли отель в центре. Назови отель и используй FICAR.`,"grammar:location:contraction",[`O hotel fica ${inCentre}?`],"Уточняющий вопрос сохраняет o hotel и fica no centro.","Подтверди ответ о том же месте: O hotel fica no centro? Здесь не вопрос Onde fica…?"),
];
export const directionsPhraseChain:PhraseChainDefinition={
  id:directionsPhraseChainId,key:"city-directions",title:"Спросить дорогу · строим фразы",region:"Спросить дорогу: строим фразы",
  canDo:"Могу вежливо спросить, где находится место, попросить повторить и уточнить ответ.",
  prerequisites:"Перед началом: знакомые места в городе, вопрос Onde fica…?, форма fica и сочетание no centro. Com licença и Pode repetir, por favor? повторяем как готовые формулы.",
  words:directionsPhraseWords,steps:directionsPhraseSteps,source:directionsPhraseChainSource,accents:["ã","á","ç","ê"],
  models:[{pt:ask(station),ru:"Где находится станция?"},{pt:ask(hotel),ru:"Где находится отель?"}],
  support:[{href:"/learning/lessons/lesson%3Aa1-1%3Aask-place-location",intro:"Разобрать вопрос о месте →",active:"Открыть вопрос о месте · с помощью →"},{href:"/learning/gramatica-ativa/polite-requests",intro:"Вежливые просьбы · U20 →",active:"Открыть вежливые просьбы · с помощью →"}],
  returnLink:{href:"/learning/city",label:"К теме «Город и дорога» →"},
};
