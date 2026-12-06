import {generalPlanUnits} from "./model";
import {schoolLessonHref} from "./school-plan";
import {workshopChainHref,type WorkshopKey} from "../../content/workshop-sources";

export type ThemeResource={title:string;href?:string;wordSource?:string;schoolId?:string;adultOnly?:boolean};
export type LearningTheme={id:string;title:string;cue:string;art:string;units:number[];reviewUnits?:number[];resources:ThemeResource[]};
const topic=(title:string,href:string):ThemeResource=>({title,href});
const words=(title:string,wordSource:string):ThemeResource=>({title,wordSource});
const school=(title:string,schoolId:string):ThemeResource=>({title,schoolId,href:schoolLessonHref(schoolId)});
const workshop=(title:string,key:WorkshopKey):ThemeResource=>({title,href:workshopChainHref(key),adultOnly:true});

/** Placement only. Keys below are display anchors, never lesson or progress IDs. */
export const learningThemes:readonly LearningTheme[]=[
  {id:"first-words",title:"Буквы и приветствия",cue:"Звуки, чтение и первые разговоры",art:"foundation:hello",units:[],resources:[
    topic("Алфавит и особенности произношения","/learning/reading"),topic("Поздороваться и представиться","/learning/introduction"),words("Приветствия","hello"),words("Вежливые слова","polite"),
  ]},
  {id:"people",title:"SER / ESTAR · о себе",cue:"Кто я, какой я и как себя чувствую",art:"foundation:identity",units:[1,2,3],resources:[
    topic("SER и ESTAR: смысл и формы","/learning/practice?lesson=ser-estar"),topic("Моя семья и близкие","/learning/family?topic=close&phase=explanation"),words("Чувства и состояния","topic:people"),
  ]},
  {id:"space",title:"Где я и что вокруг",cue:"Дом, предметы, положение и направления",art:"topic:vocabulary-house",units:[],reviewUnits:[2,3],resources:[
    topic("Дом: комнаты и предметы","/learning/home?topic=rooms&phase=explanation"),topic("Наличие и расположение","/learning/home?topic=location&phase=explanation"),words("Положение предметов","collection:space-positions"),words("Направления движения","collection:space-directions"),workshop("Описываем другую комнату","new-room"),
  ]},
  {id:"weather",title:"Погода и одежда",cue:"Что вокруг и что надеть по погоде",art:"topic:vocabulary-clothing",units:[],reviewUnits:[2,3],resources:[
    topic("Одежда и цвета","/learning/clothing"),words("Вещи по погоде","application:weather-items"),words("Погода","collection:scene-set-weather"),workshop("Выбираем вещи по погоде","weather-kit"),
  ]},
  {id:"everyday",title:"Действия и мой день",cue:"Сейчас и обычно · глаголы и распорядок",art:"topic:vocabulary-my-day",units:[4,5,6,7,8,9,10],resources:[
    topic("Мой день и время","/learning/time-day?topic=routine&phase=explanation"),words("Повседневные действия","topic:vocabulary-my-day"),school("Часы","hours"),workshop("Обычно и прямо сейчас","routine-now"),
  ]},
  {id:"needs",title:"Хочу, могу, мне нужно",cue:"Вещи, возраст, просьбы · кафе и магазин",art:"topic:food",units:[11],reviewUnits:[7,9],resources:[
    topic("Еда и предпочтения","/learning/food?topic=fruit&phase=explanation"),words("Кафе и покупки","collection:pairs-verbs-food-shopping"),words("Бытовые просьбы","adult-everyday"),words("Покупки","adult-shopping"),workshop("Делаем заказ в кафе","cafe-order"),
  ]},
  {id:"classroom",title:"Мой класс",cue:"Предметы, числа и цвета",art:"topic:school",units:[],reviewUnits:[1,2,3,11],resources:[
    words("Предметы для занятия","application:class-materials"),words("В рюкзаке","backpack"),words("Цвета","colors-basic"),school("Первые порядковые числительные","ordinals-first"),school("Последние и предпоследние","ordinals-last"),
  ]},
  {id:"class-actions",title:"Что делаем на уроке",cue:"Действия, инструкции, просьбы и игры",art:"topic:work",units:[],resources:[
    words("Действия на уроке","collection:pairs-school-instructions"),words("Команды учителя","instructions"),words("Просьбы в классе","requests"),words("Игры с друзьями","child-games"),workshop("Готовимся к занятию","prepare-class"),
  ]},
  {id:"together",title:"С одноклассниками",cue:"Общаемся, слушаем и договариваемся",art:"topic:vocabulary-cooperation",units:[],resources:[
    school("Сотрудничество и общение","cooperation"),words("Слова для общения","topic:vocabulary-cooperation"),workshop("Договариваемся учиться вместе","study-together"),
  ]},
];
export const laterThemes:readonly LearningTheme[]=[
  {id:"past",title:"Что было раньше",cue:"Прошлое, привычки и порядок событий",art:"topic:vocabulary-calendar",units:[12,13,14,15,16,17,18,19],resources:[school("Линия времени","timeline"),school("Месяцы","months"),workshop("Что я и мы сделали вчера","yesterday-routine")]},
  {id:"linked-actions",title:"Связанные действия и планы",cue:"Уже, недавно, собираюсь · завтра и вежливые просьбы",art:"topic:city",units:[20,21,22,23,24,25],resources:[topic("Город и дорога","/learning/city"),workshop("Завтрашняя поездка","tomorrow-trip"),workshop("Вежливо попросить подождать","polite-wait")]},
  {id:"instructions",title:"Инструкции и намерения",cue:"Исполнители, постепенность и наличие",art:"topic:everyday",units:[26,27,28,29,30],resources:[workshop("Кто выполнит действие","book-purpose"),workshop("Наличие сейчас и в прошлом","haver-background"),workshop("HAVER и EXISTIR","haver-existir")]},
  {id:"body-health",title:"Тело и самочувствие",cue:"Части тела, забота о себе и полезные привычки",art:"topic:vocabulary-body",units:[],resources:[topic("Тело и здоровье","/learning/body?topic=face&phase=explanation"),school("Кости и мышцы","bones"),school("Органы и функции","organs"),school("Профилактика и лечение","prevention"),school("Полезные привычки","wellbeing")]},
  {id:"next-book",title:"Дальше по книге",cue:"U31–U54 · словарь доступен, полные уроки готовятся",art:"topic:vocabulary-lessons",units:generalPlanUnits.filter(unit=>unit.unit>=31).map(unit=>unit.unit),resources:[]},
];
