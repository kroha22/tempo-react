import type {Example} from "./types.ts";
import {presentFormDefinitions,presentFormPersons} from "./present-form-card-content.ts";
import {vocabularyExamples,vocabularyRu} from "./gramatica-vocabulary-pack.ts";
import {relationsExamples,relationsRu} from "./relations-card-content.ts";
type Target={studyItemId:string;label?:string};
type Usage={studyItemId:string;exampleId:string;example:{pt:string;ru:string}};
// Infinitive/sense identity is shared across tenses. Only this finite past whitelist is added.
export const pastFormDefinitions=presentFormDefinitions.map(row=>({...row,choices:row.choices.map(choice=>({...choice,...(choice.studyItemId==="study:verb:estar:state"?{label:"Быть — состояние"}:{})}))}));
const definitions=new Map<string,readonly Target[]>(pastFormDefinitions.flatMap(row=>presentFormPersons.map(person=>[`tempo:form:${row.lemma}:past:${person}`,row.choices] as const)));
export const pastFormWordIds=[...definitions.keys()];
export const pastFormCardTarget=(wordId:string)=>{const choices=definitions.get(wordId);return choices?.length===1?choices[0].studyItemId:undefined;};
export const pastFormMeaningResolutions=[...definitions].filter(([,choices])=>choices.length>1).map(([wordId,choices])=>({wordId,choices:choices.map(choice=>({studyItemId:choice.studyItemId,label:choice.label!})),reason:"Форма прошедшего времени не определяет значение. Первое явное значение продолжит прежнее расписание этой формы; другие не наследуют оценку."}));
export const pastFormAuthoredUsages:readonly {studyItemId:string;key:string;example:{pt:string;ru:string}}[]=[
  {studyItemId:"study:ga1:verb:saber:know-fact",key:"saber-know-fact",example:{pt:"Ontem soube que a escola estava fechada.",ru:"Вчера я узнал, что школа была закрыта."}},
  {studyItemId:"study:ga1:verb:saber:know-how",key:"saber-know-how",example:{pt:"A Ana soube responder à pergunta.",ru:"Ана сумела ответить на вопрос."}},
  {
    "studyItemId": "study:ga1:verb:abrir:entry",
    "key": "ga1:verb:abrir:entry",
    "example": {
      "pt": "Ontem abri a janela.",
      "ru": "Вчера я открыл окно."
    }
  },
  {
    "studyItemId": "study:ga1:verb:acordar:entry",
    "key": "ga1:verb:acordar:entry",
    "example": {
      "pt": "Ontem acordei às sete.",
      "ru": "Вчера я проснулся в семь."
    }
  },
  {
    "studyItemId": "study:ga1:verb:aprender:entry",
    "key": "ga1:verb:aprender:entry",
    "example": {
      "pt": "Aprendi uma palavra nova.",
      "ru": "Я выучил новое слово."
    }
  },
  {
    "studyItemId": "study:present-form:assistir-watch",
    "key": "present-form:assistir-watch",
    "example": {
      "pt": "Assisti a um documentário ontem.",
      "ru": "Вчера я посмотрел документальный фильм."
    }
  },
  {
    "studyItemId": "study:ga1:verb:beber:entry",
    "key": "ga1:verb:beber:entry",
    "example": {
      "pt": "Bebi um copo de água.",
      "ru": "Я выпил стакан воды."
    }
  },
  {
    "studyItemId": "study:ga1:verb:comer:entry",
    "key": "ga1:verb:comer:entry",
    "example": {
      "pt": "Comi uma sopa ao almoço.",
      "ru": "На обед я съел суп."
    }
  },
  {
    "studyItemId": "study:ga1:verb:compreender:entry",
    "key": "ga1:verb:compreender:entry",
    "example": {
      "pt": "Compreendi a pergunta.",
      "ru": "Я понял вопрос."
    }
  },
  {
    "studyItemId": "study:present-form:crescer-grow",
    "key": "present-form:crescer-grow",
    "example": {
      "pt": "A árvore cresceu muito no último ano.",
      "ru": "За последний год дерево сильно выросло."
    }
  },
  {
    "studyItemId": "study:time-day:v0522",
    "key": "time-day:v0522",
    "example": {
      "pt": "Descansei depois do trabalho.",
      "ru": "Я отдохнул после работы."
    }
  },
  {
    "studyItemId": "study:ga1:verb:dizer:entry",
    "key": "ga1:verb:dizer:entry",
    "example": {
      "pt": "Disse a verdade.",
      "ru": "Я сказал правду."
    }
  },
  {
    "studyItemId": "study:verb:estar:state",
    "key": "verb:estar:state",
    "example": {
      "pt": "Ontem estive cansado depois da viagem.",
      "ru": "Вчера после поездки я был уставшим."
    }
  },
  {
    "studyItemId": "study:present-form:estar-location",
    "key": "present-form:estar-location",
    "example": {
      "pt": "Estive na biblioteca ontem.",
      "ru": "Вчера я был в библиотеке."
    }
  },
  {
    "studyItemId": "study:ga1:verb:estudar:entry",
    "key": "ga1:verb:estudar:entry",
    "example": {
      "pt": "Estudei português ontem à noite.",
      "ru": "Вчера вечером я занимался португальским."
    }
  },
  {
    "studyItemId": "study:ga1:verb:falar:entry",
    "key": "ga1:verb:falar:entry",
    "example": {
      "pt": "Falei com a professora ontem.",
      "ru": "Вчера я поговорил с учительницей."
    }
  },
  {
    "studyItemId": "study:ga1:verb:fazer:entry",
    "key": "ga1:verb:fazer:entry",
    "example": {
      "pt": "Fiz o jantar ontem.",
      "ru": "Вчера я приготовил ужин."
    }
  },
  {
    "studyItemId": "study:ga1:verb:ficar:entry",
    "key": "ga1:verb:ficar:entry",
    "example": {
      "pt": "Fiquei em casa ontem.",
      "ru": "Вчера я остался дома."
    }
  },
  {
    "studyItemId": "study:verb:ficar:location",
    "key": "verb:ficar:location",
    "example": {
      "pt": "Depois das obras, o café ficou entre a escola e o parque.",
      "ru": "После перестройки кафе оказалось между школой и парком."
    }
  },
  {
    "studyItemId": "study:ga1:verb:ir:entry",
    "key": "ga1:verb:ir:entry",
    "example": {
      "pt": "Fui à escola ontem.",
      "ru": "Вчера я ходил в школу."
    }
  },
  {
    "studyItemId": "study:present-form:montar-assemble",
    "key": "present-form:montar-assemble",
    "example": {
      "pt": "Montei um puzzle com a minha irmã.",
      "ru": "Я собрал пазл с сестрой."
    }
  },
  {
    "studyItemId": "study:ga1:verb:partir:entry",
    "key": "ga1:verb:partir:entry",
    "example": {
      "pt": "O comboio partiu às oito.",
      "ru": "Поезд отправился в восемь."
    }
  },
  {
    "studyItemId": "study:home-tech:reparar-repair",
    "key": "home-tech:reparar-repair",
    "example": {
      "pt": "O técnico reparou a máquina.",
      "ru": "Мастер починил машину."
    }
  },
  {
    "studyItemId": "study:verb:ser:identity",
    "key": "verb:ser:identity",
    "example": {
      "pt": "A Rita foi professora durante dez anos.",
      "ru": "Рита была учительницей десять лет."
    }
  },
  {
    "studyItemId": "study:ga1:verb:tomar:take-medicine",
    "key": "ga1:verb:tomar:take-medicine",
    "example": {
      "pt": "Tomei um medicamento ontem.",
      "ru": "Вчера я принял лекарство."
    }
  },
  {
    "studyItemId": "study:ga1:verb:tomar:take-decision",
    "key": "ga1:verb:tomar:take-decision",
    "example": {
      "pt": "Tomámos uma decisão em conjunto.",
      "ru": "Мы вместе приняли решение."
    }
  },
  {
    "studyItemId": "study:present-form:tomar-drink",
    "key": "present-form:tomar-drink",
    "example": {
      "pt": "Tomei um café depois do almoço.",
      "ru": "Я выпил кофе после обеда."
    }
  },
  {
    "studyItemId": "study:ga1:verb:trabalhar:entry",
    "key": "ga1:verb:trabalhar:entry",
    "example": {
      "pt": "Trabalhei em casa ontem.",
      "ru": "Вчера я работал дома."
    }
  },
  {
    "studyItemId": "study:present-form:transmitir-message",
    "key": "present-form:transmitir-message",
    "example": {
      "pt": "Transmiti a mensagem aos meus colegas.",
      "ru": "Я передал сообщение коллегам."
    }
  },
  {
    "studyItemId": "study:ga1:verb:trazer:entry",
    "key": "ga1:verb:trazer:entry",
    "example": {
      "pt": "Trouxe o livro para a aula.",
      "ru": "Я принёс книгу на урок."
    }
  },
  {
    "studyItemId": "study:ga1:verb:viver:entry",
    "key": "ga1:verb:viver:entry",
    "example": {
      "pt": "Vivi em Lisboa durante dois anos.",
      "ru": "Я прожил в Лиссабоне два года."
    }
  },
  {
    "studyItemId": "study:ga1:verb:voltar:entry",
    "key": "ga1:verb:voltar:entry",
    "example": {
      "pt": "Voltei para casa ontem.",
      "ru": "Вчера я вернулся домой."
    }
  }
];
export const pastFormReusedExamples:readonly {studyItemId:string;exampleId:string}[]=[
  {
    "studyItemId": "study:relations:criar-create",
    "exampleId": "example:relations:criar-create"
  },
  {
    "studyItemId": "study:ga1:verb:decidir:entry",
    "exampleId": "example:vocabulary:ga1:verb:decidir:entry:0"
  },
  {
    "studyItemId": "study:ga1:verb:descobrir:entry",
    "exampleId": "example:vocabulary:ga1:verb:descobrir:entry:0"
  },
  {
    "studyItemId": "study:ga1:verb:ter:entry",
    "exampleId": "example:vocabulary:ga1:verb:ter:entry:0"
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const pastFormRu:Record<string,string>={};
export const pastFormExamples:Example[]=pastFormAuthoredUsages.map(row=>{
 const translationKey=`past-form.${row.key}.example.ru`;pastFormRu[translationKey]=row.example.ru;
 return {...base,id:`example:past-form:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[row.studyItemId],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
const reusedPool=[...vocabularyExamples,...relationsExamples],reusedRu={...vocabularyRu,...relationsRu};
export const pastFormUsages:readonly Usage[]=[...pastFormAuthoredUsages.map(row=>({studyItemId:row.studyItemId,exampleId:`example:past-form:${row.key}`,example:row.example})),...pastFormReusedExamples.map(row=>{
 const example=reusedPool.find(example=>example.id===row.exampleId&&example.targetIds.includes(row.studyItemId));
 if(!example||!reusedRu[example.translationKey])throw new Error(`Missing canonical past example ${row.exampleId}`);
 return {...row,example:{pt:example.text,ru:reusedRu[example.translationKey]}};
})];
const usages=new Map(pastFormUsages.map(row=>[row.studyItemId,row.example]));
export const pastFormExample=(wordId:string,studyItemId:string)=>definitions.get(wordId)?.some(choice=>choice.studyItemId===studyItemId)?usages.get(studyItemId):undefined;
