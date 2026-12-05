import type {AdultRouteBlockKey} from "./adult-route";
import {workshopChainHref,workshopTitles,type WorkshopKey} from "./workshop-sources";

type Link={href:string;label:string};
type WorkshopPath={key:WorkshopKey;block:AdultRouteBlockKey;preparation:Link;next?:WorkshopKey;setIds?:readonly string[]};
/** Navigation only: these links neither complete core lessons nor create results. */
export const workshopPaths:readonly WorkshopPath[]=[
  {key:"cognates-cao",block:"B01",preparation:{href:"/learning/reading",label:"Буквы и чтение"},next:"cognates-ivo",setIds:["recognisable:cao"]},
  {key:"cognates-ivo",block:"B01",preparation:{href:"/learning/practice?lesson=ser",label:"SER: описываем человека"},next:"cognates-recall",setIds:["recognisable:ivo"]},
  {key:"cognates-recall",block:"B01",preparation:{href:workshopChainHref("cognates-cao"),label:"Вернуться к знакомым словам"},next:"cognates-city",setIds:["recognisable:cao","recognisable:ivo"]},
  {key:"saber",block:"B08",preparation:{href:"/learning/practice?verb=saber",label:"Формы SABER"},next:"study-together"},
  {key:"family-story",block:"B02",preparation:{href:"/learning/family?topic=close&phase=explanation",label:"Моя семья и близкие"},next:"text-recall"},
  {key:"new-room",block:"B03",preparation:{href:"/learning/home?topic=location&phase=explanation",label:"Дом: наличие и расположение"},next:"room-scene"},
  {key:"new-day",block:"B04",preparation:{href:"/learning/time-day?topic=routine&phase=explanation",label:"Мой день и время"},next:"routine-now"},
  {key:"cafe-order",block:"B05",preparation:{href:"/learning/food?topic=meals&phase=explanation",label:"Еда и приёмы пищи"}},
  {key:"ask-help",block:"B07",preparation:{href:"/learning/body?topic=face&phase=explanation",label:"Тело и самочувствие"}},
  {key:"study-together",block:"B08",preparation:{href:"/learning/work-study",label:"Работа и учёба"},next:"tomorrow-plans"},
  {key:"tomorrow-plans",block:"B09",preparation:{href:"/learning/future",label:"IR + infinitivo: планы"},next:"short-story"},
  {key:"short-story",block:"B10",preparation:{href:"/learning/past-suns",label:"Прошедшее время"}},
  {key:"text-recall",block:"B08",preparation:{href:"/learning/work-study",label:"Работа и учёба"}},
  {key:"room-scene",block:"B03",preparation:{href:"/learning/home?topic=location&phase=explanation",label:"Расположение предметов"},next:"new-room"},
  {key:"listen-directions",block:"B06",preparation:{href:"/learning/quick-words?chain=city-route-dialogue",label:"Диалог о дороге"}},
  {key:"cognates-city",block:"B01",preparation:{href:"/learning/quick-words?set=recognisable%3Aidade",label:"Слова на -idade и -al"},next:"cognates-describe",setIds:["recognisable:idade","recognisable:al"]},
  {key:"cognates-describe",block:"B01",preparation:{href:"/learning/quick-words?set=recognisable%3Aico",label:"Описания на -ico и -oso"},next:"cognates-people",setIds:["recognisable:ico","recognisable:oso"]},
  {key:"cognates-people",block:"B01",preparation:{href:"/learning/quick-words?set=recognisable%3Aista",label:"Слова на -ista и -mento"},next:"routine-now",setIds:["recognisable:ista","recognisable:mento"]},
  {key:"routine-now",block:"B04",preparation:{href:"/learning/practice?lesson=reflexive",label:"Возвратные действия и распорядок"},next:"yesterday-routine"},
  {key:"invite-reason",block:"B09",preparation:{href:"/learning/future",label:"Планы и знакомые формы"},next:"past-context"},
  {key:"past-context",block:"B10",preparation:{href:"/learning/practice?lesson=past",label:"Событие и фон"},next:"prepare-class"},
  {key:"prepare-class",block:"B08",preparation:{href:"/learning/quick-words?set=application%3Aclass-materials",label:"Предметы и просьбы для занятия"},next:"weather-kit",setIds:["application:class-materials","backpack","requests"]},
  {key:"weather-kit",block:"B05",preparation:{href:"/learning/quick-words?set=application%3Aweather-items",label:"Одежда и вещи по погоде"},setIds:["application:weather-items","clothes-basic","library:collection:scene-set-weather:0","library:collection:scene-set-rain:0"]},
  {key:"routine-return",block:"B04",preparation:{href:workshopChainHref("routine-now"),label:"Обычно и прямо сейчас"},next:"yesterday-routine"},
  {key:"invite-return",block:"B09",preparation:{href:workshopChainHref("invite-reason"),label:"Приглашение и отказ"}},
  {key:"past-return",block:"B10",preparation:{href:workshopChainHref("past-context"),label:"История: событие и фон"}},
  {key:"class-return",block:"B08",preparation:{href:workshopChainHref("prepare-class"),label:"Подготовка к занятию"},setIds:["application:class-materials","backpack","requests"]},
  {key:"weather-return",block:"B05",preparation:{href:workshopChainHref("weather-kit"),label:"Вещи по погоде"},setIds:["application:weather-items","clothes-basic"]},
  {key:"yesterday-routine",block:"B04",preparation:{href:workshopChainHref("routine-now"),label:"Обычно и сейчас: вспомнить распорядок"},next:"invite-reason",setIds:["book:15"]},
  {key:"yesterday-routine-return",block:"B04",preparation:{href:workshopChainHref("yesterday-routine"),label:"Что я и мы сделали вчера"},setIds:["book:15"]},
  {key:"action-stages",block:"B09",preparation:{href:"/learning/gramatica-ativa/action-states/explanation",label:"U23: намерение, процесс и недавнее завершение"},setIds:["book:23"]},
  {key:"action-stages-return",block:"B09",preparation:{href:workshopChainHref("action-stages"),label:"Собираюсь, делаю, только что закончил"},setIds:["book:23"]},
  {key:"past-views",block:"B10",preparation:{href:"/learning/gramatica-ativa/earlier-past/explanation",label:"U21: до другого момента в прошлом"},setIds:["book:21","book:22"]},
  {key:"past-views-return",block:"B10",preparation:{href:workshopChainHref("past-views"),label:"Уже к тому моменту и в последнее время"},setIds:["book:21","book:22"]},
  {key:"tomorrow-trip",block:"B09",preparation:{href:"/learning/gramatica-ativa/future-predictions/explanation",label:"U24: Futuro simples"},setIds:["book:24"]},
  {key:"tomorrow-trip-return",block:"B09",preparation:{href:workshopChainHref("tomorrow-trip"),label:"Завтрашняя поездка"},setIds:["book:24"]},
  {key:"polite-wait",block:"B09",preparation:{href:"/learning/gramatica-ativa/conditional-wishes/explanation",label:"U25: Condicional и вежливая просьба"},setIds:["book:25"]},
  {key:"polite-wait-return",block:"B09",preparation:{href:workshopChainHref("polite-wait"),label:"Вежливо попросить подождать"},setIds:["book:25"]},
  {key:"return-intention",block:"B09",preparation:{href:"/learning/gramatica-ativa/haver-existence-intention/explanation",label:"U30: HAVER DE и намерение"},setIds:["book:30"]},
  {key:"return-intention-return",block:"B09",preparation:{href:workshopChainHref("return-intention"),label:"Мы ещё вернёмся"},setIds:["book:30"]},
  {key:"present-guess",block:"B09",preparation:{href:"/learning/gramatica-ativa/future-predictions/explanation",label:"U24: предположение о настоящем"},setIds:["book:24"]},
  {key:"present-guess-return",block:"B09",preparation:{href:workshopChainHref("present-guess"),label:"Где он и они сейчас?"},setIds:["book:24"]},
  {key:"study-advice",block:"B09",preparation:{href:"/learning/gramatica-ativa/conditional-wishes/explanation",label:"U25: Condicional и мягкая рекомендация"},setIds:["book:25"]},
  {key:"study-advice-return",block:"B09",preparation:{href:workshopChainHref("study-advice"),label:"Стоило бы почитать и позаниматься"},setIds:["book:25"]},
  {key:"gradual-study",block:"B10",preparation:{href:"/learning/gramatica-ativa/gerund-gradual-actions/explanation",label:"U29: IR + gerúndio"},setIds:["book:29"]},
  {key:"gradual-study-return",block:"B10",preparation:{href:workshopChainHref("gradual-study"),label:"Читаем и пишем понемногу"},setIds:["book:29"]},
  {key:"study-wishes",block:"B09",preparation:{href:"/learning/gramatica-ativa/conditional-wishes/explanation",label:"U25: Condicional и желание"},setIds:["book:25"]},
  {key:"study-wishes-return",block:"B09",preparation:{href:workshopChainHref("study-wishes"),label:"Хотелось бы почитать и позаниматься"},setIds:["book:25"]},
  {key:"window-instructions",block:"B08",preparation:{href:"/learning/gramatica-ativa/affirmative-instructions/explanation",label:"U26: утвердительная просьба"},setIds:["book:26","book:27"]},
  {key:"window-instructions-return",block:"B08",preparation:{href:workshopChainHref("window-instructions"),label:"Открой окно — не открывай окно"},setIds:["book:26","book:27"]},
];
export const workshopPathFor=(chainKey:string)=>workshopPaths.find(path=>`workshop-${path.key}`===chainKey);
export const workshopBlockHref=(block:AdultRouteBlockKey)=>`/learning/plan?block=${block}`;
export const workshopLinksForBlock=(block:AdultRouteBlockKey)=>workshopPaths.filter(path=>path.block===block).map(path=>({key:path.key,href:workshopChainHref(path.key),label:workshopTitles[path.key]}));
const blockWordAliases:Partial<Record<AdultRouteBlockKey,readonly string[]>>={
  B02:["topic:vocabulary-family","collection:expansion-family-close","collection:expansion-family-relatives"],
  B03:["topic:vocabulary-house","topic:vocabulary-space","collection:pairs-familiar-objects","collection:pairs-location"],
  B04:["topic:vocabulary-my-day","topic:vocabulary-calendar","school:words:time"],
  B05:["topic:food","food","fruit","adult-shopping"],
  B06:["topic:city","collection:pairs-city","collection:space-directions"],
  B07:["topic:vocabulary-body","topic:health","school:words:body","school:words:health"],
  B08:["topic:work","collection:pairs-verbs-study-work","topic:vocabulary-cooperation"],
  B09:["adult-plans"],B10:["book:12","book:13","book:14","book:16","book:17","book:18","book:19","book:21","book:22","book:29"],
};
export function workshopWordSetLinks(setId:string,aliases:readonly string[]=[]){const ids=new Set([setId,...aliases]);return workshopPaths.filter(path=>path.key!=="cognates-recall"&&(path.setIds?path.setIds.some(id=>ids.has(id)):blockWordAliases[path.block]?.some(alias=>ids.has(alias)))).map(path=>({href:workshopChainHref(path.key),label:`Применить слова: ${workshopTitles[path.key]} →`}));}
