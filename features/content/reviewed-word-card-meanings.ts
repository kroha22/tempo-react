import {pastFormMeaningResolutions} from "./past-form-card-content.ts";
import {presentFormMeaningResolutions} from "./present-form-card-content.ts";
/** Resolution of the 16 deferred IDs and three ambiguous IDs from M-02.2. */
type Choice={studyItemId:string;label:string};
type Resolution={wordId:string;choices:readonly Choice[];reason:string};
const added=(key:string,label:string):Choice=>({studyItemId:`study:word-meaning:${key}`,label});
export const reviewedWordMeaningResolutions:readonly Resolution[]=[
  ...pastFormMeaningResolutions,
  ...presentFormMeaningResolutions,
  {"wordId": "phonics-word:cravo", "choices": [{"studyItemId": "study:reading-contrast:cravo-flower", "label": "Гвоздика — цветок"}, {"studyItemId": "study:reading-contrast:cravo-spice", "label": "Гвоздика — пряность"}], "reason": "Значение выбирается отдельно от задания на написание; первое явное значение сохраняет прежнее расписание."},
  {"wordId": "phonics-word:terra", "choices": [{"studyItemId": "study:reading-contrast:terra-soil", "label": "Земля / почва"}, {"studyItemId": "study:reading-contrast:terra-planet", "label": "Земля — планета"}], "reason": "Значение выбирается отдельно от задания на написание; первое явное значение сохраняет прежнее расписание."},

  {"wordId": "general-vocabulary:noun:conta", "choices": [{"studyItemId": "study:shopping-service:conta-bill", "label": "Счёт к оплате"}, {"studyItemId": "study:shopping-service:conta-bank", "label": "Банковский счёт"}], "reason": "Контексты исходного перевода разделены; прежнее расписание связывается с первым явно выбранным значением."},
  {"wordId": "general-vocabulary:verb:aproveitar", "choices": [{"studyItemId": "study:shopping-service:aproveitar-use", "label": "Пользоваться возможностью"}, {"studyItemId": "study:shopping-service:aproveitar-enjoy", "label": "Наслаждаться"}], "reason": "Контексты исходного перевода разделены; прежнее расписание связывается с первым явно выбранным значением."},

  {"wordId": "general-vocabulary:adjective:seguro", "choices": [{"studyItemId": "study:action-change:seguro-safe", "label": "Безопасный"}, {"studyItemId": "study:action-change:seguro-confident", "label": "Уверенный"}], "reason": "Два контекстных значения выбираются явно; прежнее расписание связывается с первым выбранным смыслом."},
  {"wordId": "general-vocabulary:adverb-or-other:ainda", "choices": [{"studyItemId": "study:action-change:ainda-still", "label": "Всё ещё"}, {"studyItemId": "study:action-change:ainda-addition", "label": "Ещё / кроме того"}], "reason": "Два контекстных значения выбираются явно; прежнее расписание связывается с первым выбранным смыслом."},
  {"wordId": "general-vocabulary:verb:deixar", "choices": [{"studyItemId": "study:action-change:deixar-leave", "label": "Оставлять"}, {"studyItemId": "study:action-change:deixar-allow", "label": "Позволять"}], "reason": "Два контекстных значения выбираются явно; прежнее расписание связывается с первым выбранным смыслом."},

  {"wordId": "general-vocabulary:noun:razao", "choices": [{"studyItemId": "study:study-decision:razao-reason", "label": "Причина / довод"}, {"studyItemId": "study:study-decision:razao-right", "label": "Правота"}], "reason": "Значения исходного перевода выбираются явно; прежнее расписание сохраняется только у первого выбранного значения."},
  {"wordId": "general-vocabulary:noun:sonho", "choices": [{"studyItemId": "study:study-decision:sonho-ambition", "label": "Мечта"}, {"studyItemId": "study:study-decision:sonho-sleep", "label": "Сновидение"}], "reason": "Значения исходного перевода выбираются явно; прежнее расписание сохраняется только у первого выбранного значения."},
  {"wordId": "general-vocabulary:verb:achar", "choices": [{"studyItemId": "study:study-decision:achar-think", "label": "Считать / полагать"}, {"studyItemId": "study:study-decision:achar-find", "label": "Находить"}], "reason": "Значения исходного перевода выбираются явно; прежнее расписание сохраняется только у первого выбранного значения."},
  {"wordId": "general-vocabulary:verb:reconhecer", "choices": [{"studyItemId": "study:study-decision:reconhecer-identify", "label": "Узнавать знакомое"}, {"studyItemId": "study:study-decision:reconhecer-admit", "label": "Признавать факт"}], "reason": "Значения исходного перевода выбираются явно; прежнее расписание сохраняется только у первого выбранного значения."},

  {"wordId": "general-vocabulary:adjective:chato", "choices": [{"studyItemId": "study:relations:chato-boring", "label": "Скучный"}, {"studyItemId": "study:relations:chato-annoying", "label": "Надоедливый"}], "reason": "Исходный перевод объединяет два значения; прежнее расписание связывается только после явного выбора."},
  {"wordId": "general-vocabulary:verb:aceitar", "choices": [{"studyItemId": "study:relations:aceitar-receive", "label": "Принимать предложенное"}, {"studyItemId": "study:relations:aceitar-agree", "label": "Соглашаться сделать"}], "reason": "Исходный перевод объединяет два значения; прежнее расписание связывается только после явного выбора."},
  {"wordId": "general-vocabulary:verb:admitir", "choices": [{"studyItemId": "study:relations:admitir-allow", "label": "Допускать возможность"}, {"studyItemId": "study:relations:admitir-acknowledge", "label": "Признавать факт"}], "reason": "Исходный перевод объединяет два значения; прежнее расписание связывается только после явного выбора."},
  {"wordId": "general-vocabulary:verb:criar", "choices": [{"studyItemId": "study:relations:criar-create", "label": "Создавать"}, {"studyItemId": "study:relations:criar-raise", "label": "Растить / воспитывать"}], "reason": "Исходный перевод объединяет два значения; прежнее расписание связывается только после явного выбора."},

  {"wordId":"general-vocabulary:verb:demorar","choices":[{"studyItemId":"study:movement-travel:demorar-time","label":"Занимать время"},{"studyItemId":"study:movement-travel:demorar-delay","label":"Задерживаться / медлить"}],"reason":"Контексты и управление разделены; broad расписание связывается только после явного выбора."},
  {"wordId":"general-vocabulary:verb:lancar","choices":[{"studyItemId":"study:movement-travel:lancar-throw","label":"Бросать предмет"},{"studyItemId":"study:movement-travel:lancar-launch","label":"Запускать аппарат"}],"reason":"Контексты и управление разделены; broad расписание связывается только после явного выбора."},
  {"wordId":"general-vocabulary:verb:mudar","choices":[{"studyItemId":"study:movement-travel:mudar-change","label":"Менять что-либо"},{"studyItemId":"study:movement-travel:mudar-become","label":"Меняться"}],"reason":"Контексты и управление разделены; broad расписание связывается только после явного выбора."},
  {"wordId":"general-vocabulary:verb:apagar","choices":[{"studyItemId":"study:home-tech:apagar-extinguish","label":"Гасить огонь или свет"},{"studyItemId":"study:home-tech:apagar-erase","label":"Стирать запись"}],"reason":"Разные предметные значения выбираются явно; первое связывает прежнее broad расписание, второе остаётся независимым."},
  {"wordId":"general-vocabulary:verb:carregar","choices":[{"studyItemId":"study:home-tech:carregar-charge","label":"Заряжать устройство"},{"studyItemId":"study:home-tech:carregar-carry","label":"Нести груз"}],"reason":"Разные предметные значения выбираются явно; первое связывает прежнее broad расписание, второе остаётся независимым."},
  {"wordId":"general-vocabulary:verb:descarregar","choices":[{"studyItemId":"study:home-tech:descarregar-battery","label":"Разряжать батарею"},{"studyItemId":"study:home-tech:descarregar-unload","label":"Разгружать / выгружать"}],"reason":"Разные предметные значения выбираются явно; первое связывает прежнее broad расписание, второе остаётся независимым."},
  {"wordId":"general-vocabulary:verb:reparar","choices":[{"studyItemId":"study:home-tech:reparar-repair","label":"Чинить"},{"studyItemId":"study:home-tech:reparar-notice","label":"Замечать"}],"reason":"Разные предметные значения выбираются явно; первое связывает прежнее broad расписание, второе остаётся независимым."},
  {wordId:"general-vocabulary:verb:magoar-se",choices:[{studyItemId:"study:health-body:magoar-se-injury",label:"Ушибиться / пораниться"},{studyItemId:"study:health-body:magoar-se-feelings",label:"Обидеться / почувствовать себя задетым"}],reason:"Физическое повреждение и эмоциональная реакция — два явных значения возвратного глагола."},
  {wordId:"general-vocabulary:verb:tratar",choices:[{studyItemId:"study:health-body:tratar-conduct",label:"Обращаться с кем-либо"},{studyItemId:"study:health-body:tratar-treatment",label:"Лечить / оказывать лечение"}],reason:"Отношение к человеку и лечение выбираются отдельно; старый broad owner привязывается только после выбора."},
  {wordId:"general-vocabulary:verb:cheirar",choices:[{studyItemId:"study:food-expansion:cheirar-smell",label:"Пахнуть"},{studyItemId:"study:food-expansion:cheirar-sniff",label:"Нюхать"}],reason:"Два значения и разные конструкции: cheirar a algo / cheirar algo. Старое широкое расписание привязывается только после явного выбора."},
  {wordId:"general-vocabulary:noun:escritorio",choices:[added("escritorio-office","Офис")],reason:"Рабочий офис отделён от домашнего кабинета."},
  {wordId:"general-vocabulary:verb:haver",choices:[added("haver-existence","Иметься, существовать")],reason:"Инфинитив безличного глагола, а не карточка конструкции há."},
  {wordId:"general-vocabulary:verb:dever",choices:[added("dever-obligation","Быть обязанным")],reason:"Обязанность отделена от совета с deveria."},
  {wordId:"general-vocabulary:verb:tocar",choices:[added("tocar-touch","Трогать, касаться"),added("tocar-instrument","Играть на инструменте")],reason:"Два значения выбираются отдельно; звон телефона не подходит."},
  {wordId:"general-vocabulary:verb:apresentar",choices:[added("apresentar-introduce","Представлять кого-либо")],reason:"Полноценный глагол с управлением и примером."},
  {wordId:"general-vocabulary:noun:jantar",choices:[added("jantar-meal","Ужин")],reason:"Существительное отделено от глагола ужинать."},
  {wordId:"general-vocabulary:noun:doente",choices:[added("doente-patient","Больной, пациент")],reason:"Существительное отделено от прилагательного."},
  {wordId:"general-vocabulary:noun:pessoa",choices:[added("pessoa-person","Человек")],reason:"Именная парадигма вместо карточки чтения."},
  {wordId:"general-vocabulary:noun:conselho",choices:[added("conselho-advice","Совет, рекомендация")],reason:"Именная парадигма и конкретное значение."},
  {wordId:"general-vocabulary:adjective:diferente",choices:[added("diferente-different","Другой, отличающийся")],reason:"Прилагательное с формами и управлением."},
  {wordId:"general-vocabulary:adverb-or-other:pouco",choices:[added("pouco-adverb","Мало — о действии"),{studyItemId:"study:ga1:determiner:pouco:entry",label:"Мало — количество предметов или времени"}],reason:"Наречие и определитель выбираются по контексту."},
  {wordId:"general-vocabulary:adverb-or-other:bem",choices:[added("bem-basic-manner","Хорошо")],reason:"Основная степень отделена от сравнения bem/melhor."},
  {wordId:"general-vocabulary:adverb-or-other:mal",choices:[added("mal-basic-manner","Плохо")],reason:"Основная степень отделена от сравнения mal/pior."},
  {wordId:"phonics-word:pessoa",choices:[added("pessoa-person","Человек")],reason:"Одна именная карточка для обоих источников pessoa."},
  {wordId:"phonics-word:cinema",choices:[{studyItemId:"study:ga1:noun:cinema:entry",label:"Кинотеатр"}],reason:"Существующий пример Vamos ao cinema уже обозначает посещение кинотеатра; дубль не нужен."},
  {wordId:"prep-keyword:nasal:0",choices:[added("campo-field","Поле")],reason:"Поле отделено от сельской местности."},
  {wordId:"general-vocabulary:verb:ter",choices:[{studyItemId:"study:ga1:verb:ter:entry",label:"Иметь"}],reason:"В том же повседневном наборе уже есть GA1 карточка ter с переводом иметь; используем её. Прежняя Route-цель владения не меняется."},
  {wordId:"general-vocabulary:verb:ficar",choices:[{studyItemId:"study:ga1:verb:ficar:entry",label:"Оставаться"},{studyItemId:"study:verb:ficar:location",label:"Находиться, быть расположенным"}],reason:"Оба существующих значения сохраняются и выбираются отдельно."},
  {wordId:"general-vocabulary:adverb-or-other:muito",choices:[{studyItemId:"study:ga1:adverb:muito:degree",label:"Очень"},{studyItemId:"study:ga1:determiner:muito:quantity",label:"Много"}],reason:"Степень признака и количество выбираются отдельно."},
];
const resolutions=new Map(reviewedWordMeaningResolutions.map(row=>[row.wordId,row]));
export function wordCardMeaningChoices(wordId:string):readonly Choice[]{const choices=resolutions.get(wordId)?.choices;return choices&&choices.length>1?choices:[];}
export function resolvedSingleWordMeaning(wordId:string):string|undefined{const choices=resolutions.get(wordId)?.choices;return choices?.length===1?choices[0].studyItemId:undefined;}
const marker=(id:string)=>`card-meaning:${id}`;
/** Whitelisted, deterministic after JSON source union; never infer from arbitrary profile text. */
export function boundWordCardMeaning(wordId:string,sources:readonly string[]=[]):string|undefined{return wordCardMeaningChoices(wordId).find(choice=>sources.includes(marker(choice.studyItemId)))?.studyItemId;}
export function wordCardMeaningMarker(wordId:string,studyItemId:string):string{
  if(!wordCardMeaningChoices(wordId).some(choice=>choice.studyItemId===studyItemId))throw new Error("Invalid word meaning");
  return marker(studyItemId);
}
