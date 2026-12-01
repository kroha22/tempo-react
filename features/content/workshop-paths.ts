import type {AdultRouteBlockKey} from "./adult-route";
import {workshopChainHref,workshopTitles,type WorkshopKey} from "./workshop-sources";

type Link={href:string;label:string};
type WorkshopPath={key:WorkshopKey;block:AdultRouteBlockKey;preparation:Link;next?:WorkshopKey;setIds?:readonly string[]};
/** Navigation only: these links neither complete core lessons nor create results. */
export const workshopPaths:readonly WorkshopPath[]=[
  {key:"cognates-cao",block:"B01",preparation:{href:"/learning/reading",label:"Буквы и чтение"},next:"cognates-ivo",setIds:["recognisable:cao"]},
  {key:"cognates-ivo",block:"B01",preparation:{href:"/learning/practice?lesson=ser",label:"SER: описываем человека"},next:"cognates-recall",setIds:["recognisable:ivo"]},
  {key:"cognates-recall",block:"B01",preparation:{href:workshopChainHref("cognates-cao"),label:"Вернуться к знакомым словам"},setIds:["recognisable:cao","recognisable:ivo"]},
  {key:"saber",block:"B08",preparation:{href:"/learning/practice?verb=saber",label:"Формы SABER"},next:"study-together"},
  {key:"family-story",block:"B02",preparation:{href:"/learning/family?topic=close&phase=explanation",label:"Моя семья и близкие"},next:"text-recall"},
  {key:"new-room",block:"B03",preparation:{href:"/learning/home?topic=location&phase=explanation",label:"Дом: наличие и расположение"},next:"room-scene"},
  {key:"new-day",block:"B04",preparation:{href:"/learning/time-day?topic=routine&phase=explanation",label:"Мой день и время"},next:"tomorrow-plans"},
  {key:"cafe-order",block:"B05",preparation:{href:"/learning/food?topic=meals&phase=explanation",label:"Еда и приёмы пищи"}},
  {key:"ask-help",block:"B07",preparation:{href:"/learning/body?topic=face&phase=explanation",label:"Тело и самочувствие"}},
  {key:"study-together",block:"B08",preparation:{href:"/learning/work-study",label:"Работа и учёба"},next:"tomorrow-plans"},
  {key:"tomorrow-plans",block:"B09",preparation:{href:"/learning/future",label:"IR + infinitivo: планы"},next:"short-story"},
  {key:"short-story",block:"B10",preparation:{href:"/learning/past-suns",label:"Прошедшее время"}},
  {key:"text-recall",block:"B08",preparation:{href:"/learning/work-study",label:"Работа и учёба"}},
  {key:"room-scene",block:"B03",preparation:{href:"/learning/home?topic=location&phase=explanation",label:"Расположение предметов"},next:"new-room"},
  {key:"listen-directions",block:"B06",preparation:{href:"/learning/quick-words?chain=city-route-dialogue",label:"Диалог о дороге"}},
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
export function workshopWordSetLinks(setId:string,aliases:readonly string[]=[]){const ids=new Set([setId,...aliases]);return workshopPaths.filter(path=>path.key!=="cognates-recall"&&(path.setIds?.includes(setId)||blockWordAliases[path.block]?.some(alias=>ids.has(alias)))).map(path=>({href:workshopChainHref(path.key),label:`Применить слова: ${workshopTitles[path.key]} →`}));}
