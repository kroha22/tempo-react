import {schoolLessonHref} from "./school-plan";
import {workshopChainHref,type WorkshopKey} from "../../content/workshop-sources";

export type ResourceSection="work"|"advanced";
export type ThemeResource={title:string;href?:string;wordSource?:string;schoolId?:string;adultOnly?:boolean;practiceId?:string;section?:ResourceSection};
export type LearningTheme={id:string;title:string;cue:string;art:string;units:number[];advancedUnits?:number[];furtherUnits?:number[];reviewUnits?:number[];resources:ThemeResource[]};
const topic=(title:string,href:string):ThemeResource=>({title,href});
const words=(title:string,wordSource:string):ThemeResource=>({title,wordSource});
const school=(title:string,schoolId:string):ThemeResource=>({title,schoolId,href:schoolLessonHref(schoolId)});
const workshop=(title:string,key:WorkshopKey):ThemeResource=>({title,href:workshopChainHref(key),adultOnly:true});

/** Placement only. Keys below are display anchors, never lesson or progress IDs. */
export const learningThemes:readonly LearningTheme[]=[
  {id:"first-words",title:"Буквы и приветствия",cue:"Звуки, чтение и первые разговоры",art:"foundation:hello",units:[],furtherUnits:[40],resources:[
    topic("Алфавит и особенности произношения","/learning/reading"),topic("Поздороваться и представиться","/learning/introduction"),words("Приветствия","hello"),words("Вежливые слова","polite"),
  ]},
  {id:"people",title:"SER / ESTAR · о себе",cue:"Кто я, какой я и как себя чувствую",art:"foundation:identity",units:[1,2,3],furtherUnits:[39,45],resources:[
    topic("SER и ESTAR: смысл и формы","/learning/practice?lesson=ser-estar"),topic("Моя семья и близкие","/learning/family?topic=close&phase=explanation"),words("Чувства и состояния","topic:people"),
  ]},
  {id:"space",title:"Где я и что вокруг",cue:"Дом, предметы, положение и направления",art:"topic:vocabulary-house",units:[],advancedUnits:[30],furtherUnits:[33,37,38,46],reviewUnits:[2,3],resources:[
    topic("Дом: комнаты и предметы","/learning/home?topic=rooms&phase=explanation"),topic("Наличие и расположение","/learning/home?topic=location&phase=explanation"),words("Положение предметов","collection:space-positions"),words("Направления движения","collection:space-directions"),workshop("Описываем другую комнату","new-room"),
    {...workshop("Наличие сейчас и в прошлом","haver-background"),section:"advanced"},{...workshop("HAVER и EXISTIR","haver-existir"),section:"advanced"},
  ]},
  {id:"weather",title:"Погода и одежда",cue:"Что вокруг и что надеть по погоде",art:"topic:vocabulary-clothing",units:[],furtherUnits:[51,52,53],reviewUnits:[2,3],resources:[
    topic("Одежда и цвета","/learning/clothing"),words("Вещи по погоде","application:weather-items"),words("Погода","collection:scene-set-weather"),workshop("Выбираем вещи по погоде","weather-kit"),
  ]},
  {id:"everyday",title:"Действия и мой день",cue:"Сейчас и обычно · глаголы и распорядок",art:"topic:vocabulary-my-day",units:[4,5,6,7,8,9,10],advancedUnits:[15,17,29],furtherUnits:[32,48],resources:[
    topic("Мой день и время","/learning/time-day?topic=routine&phase=explanation"),words("Повседневные действия","topic:vocabulary-my-day"),school("Часы","hours"),workshop("Обычно и прямо сейчас","routine-now"),
  ]},
  {id:"needs",title:"Хочу, могу, мне нужно",cue:"Вещи, возраст, просьбы · кафе и магазин",art:"topic:food",units:[11],advancedUnits:[20,25],furtherUnits:[31,41,43,49],reviewUnits:[7,9],resources:[
    topic("Еда и предпочтения","/learning/food?topic=fruit&phase=explanation"),words("Кафе и покупки","collection:pairs-verbs-food-shopping"),words("Бытовые просьбы","adult-everyday"),words("Покупки","adult-shopping"),workshop("Делаем заказ в кафе","cafe-order"),
    {...workshop("Вежливо попросить подождать","polite-wait"),section:"advanced"},
  ]},
  {id:"classroom",title:"Мой класс",cue:"Предметы, числа и цвета",art:"topic:school",units:[],furtherUnits:[36],reviewUnits:[1,2,3,11],resources:[
    words("Предметы для занятия","application:class-materials"),words("В рюкзаке","backpack"),words("Цвета","colors-basic"),school("Первые порядковые числительные","ordinals-first"),school("Последние и предпоследние","ordinals-last"),
  ]},
  {id:"class-actions",title:"Что делаем на уроке",cue:"Действия, инструкции, просьбы и игры",art:"topic:work",units:[],furtherUnits:[44],resources:[
    words("Действия на уроке","collection:pairs-school-instructions"),words("Команды учителя","instructions"),words("Просьбы в классе","requests"),words("Игры с друзьями","child-games"),workshop("Готовимся к занятию","prepare-class"),
  ]},
  {id:"together",title:"С одноклассниками",cue:"Общаемся, слушаем и договариваемся",art:"topic:vocabulary-cooperation",units:[],furtherUnits:[35],resources:[
    school("Сотрудничество и общение","cooperation"),words("Слова для общения","topic:vocabulary-cooperation"),workshop("Договариваемся учиться вместе","study-together"),
  ]},
];
export const laterThemes:readonly LearningTheme[]=[
  {id:"city",title:"Город и дорога",cue:"Места, прогулки, транспорт и путь",art:"topic:city",units:[],furtherUnits:[34,47],resources:[topic("Спросить и объяснить дорогу","/learning/city")]},
  {id:"past",title:"Что было раньше",cue:"Прошлое, привычки и порядок событий",art:"topic:vocabulary-calendar",units:[12,13,14,16,18,19],advancedUnits:[21,22],furtherUnits:[42,54],reviewUnits:[17],resources:[school("Линия времени","timeline"),school("Месяцы","months"),workshop("Что я и мы сделали вчера","yesterday-routine")]},
  {id:"linked-actions",title:"Связанные действия и планы",cue:"Собираюсь, делаю, закончил · планы и предположения",art:"topic:vocabulary-calendar",units:[23,24],reviewUnits:[20,25],resources:[workshop("Завтрашняя поездка","tomorrow-trip")]},
  {id:"instructions",title:"Инструкции и исполнители",cue:"Просьбы, запреты и кто выполняет действие",art:"topic:everyday",units:[26,27,28],resources:[workshop("Кто выполнит действие","book-purpose")]},
  {id:"body-health",title:"Тело и самочувствие",cue:"Части тела, забота о себе и полезные привычки",art:"topic:vocabulary-body",units:[],furtherUnits:[50],resources:[topic("Тело и здоровье","/learning/body?topic=face&phase=explanation"),school("Кости и мышцы","bones"),school("Органы и функции","organs"),school("Профилактика и лечение","prevention"),school("Полезные привычки","wellbeing")]},
  {id:"nature",title:"Природа и животные",cue:"Животные, растения и мир вокруг",art:"topic:nature",units:[],resources:[]},
];

/** Old B links remain valid, but open a thematic collection instead of a second course. */
export const legacyBlockTheme:Readonly<Record<string,string>>={B01:"first-words",B02:"people",B03:"space",B04:"everyday",B05:"needs",B06:"city",B07:"body-health",B08:"class-actions",B09:"linked-actions",B10:"past"};
