import type {Example,StudyItem} from "./types.ts";
type Meaning={key:string;lemma:string;ru:string;example:{pt:string;ru:string};note:string};
type Target={studyItemId:string;label?:string};
/** Only explicitly reviewed lemmas/persons below are supported. Past and unknown IDs are excluded. */
export const presentFormPersons=["eu","tu","ele","nos","voces","eles"] as const;
export const presentFormDefinitions:readonly {lemma:string;choices:readonly Target[]}[]=[
  {lemma:"saber",choices:[
    {studyItemId:"study:ga1:verb:saber:know-fact",label:"Знать факт"},
    {studyItemId:"study:ga1:verb:saber:know-how",label:"Уметь · saber + infinitivo"},
  ]},
  {
    "lemma": "abrir",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:abrir:entry"
      }
    ]
  },
  {
    "lemma": "acordar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:acordar:entry"
      }
    ]
  },
  {
    "lemma": "aprender",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:aprender:entry"
      }
    ]
  },
  {
    "lemma": "assistir",
    "choices": [
      {
        "studyItemId": "study:present-form:assistir-watch"
      }
    ]
  },
  {
    "lemma": "beber",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:beber:entry"
      }
    ]
  },
  {
    "lemma": "comer",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:comer:entry"
      }
    ]
  },
  {
    "lemma": "compreender",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:compreender:entry"
      }
    ]
  },
  {
    "lemma": "crescer",
    "choices": [
      {
        "studyItemId": "study:present-form:crescer-grow"
      }
    ]
  },
  {
    "lemma": "criar",
    "choices": [
      {
        "studyItemId": "study:relations:criar-create"
      }
    ]
  },
  {
    "lemma": "decidir",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:decidir:entry"
      }
    ]
  },
  {
    "lemma": "descansar",
    "choices": [
      {
        "studyItemId": "study:time-day:v0522"
      }
    ]
  },
  {
    "lemma": "descobrir",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:descobrir:entry"
      }
    ]
  },
  {
    "lemma": "dizer",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:dizer:entry"
      }
    ]
  },
  {
    "lemma": "estar",
    "choices": [
      {
        "studyItemId": "study:verb:estar:state",
        "label": "Быть — состояние сейчас"
      },
      {
        "studyItemId": "study:present-form:estar-location",
        "label": "Находиться — местонахождение"
      }
    ]
  },
  {
    "lemma": "estudar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:estudar:entry"
      }
    ]
  },
  {
    "lemma": "falar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:falar:entry"
      }
    ]
  },
  {
    "lemma": "fazer",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:fazer:entry"
      }
    ]
  },
  {
    "lemma": "ficar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:ficar:entry",
        "label": "Оставаться"
      },
      {
        "studyItemId": "study:verb:ficar:location",
        "label": "Находиться, быть расположенным"
      }
    ]
  },
  {
    "lemma": "ir",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:ir:entry"
      }
    ]
  },
  {
    "lemma": "montar",
    "choices": [
      {
        "studyItemId": "study:present-form:montar-assemble"
      }
    ]
  },
  {
    "lemma": "partir",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:partir:entry"
      }
    ]
  },
  {
    "lemma": "reparar",
    "choices": [
      {
        "studyItemId": "study:home-tech:reparar-repair"
      }
    ]
  },
  {
    "lemma": "ser",
    "choices": [
      {
        "studyItemId": "study:verb:ser:identity"
      }
    ]
  },
  {
    "lemma": "ter",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:ter:entry"
      }
    ]
  },
  {
    "lemma": "tomar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:tomar:take-medicine",
        "label": "Принимать лекарство"
      },
      {
        "studyItemId": "study:ga1:verb:tomar:take-decision",
        "label": "Принимать решение"
      },
      {
        "studyItemId": "study:present-form:tomar-drink",
        "label": "Пить напиток"
      }
    ]
  },
  {
    "lemma": "trabalhar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:trabalhar:entry"
      }
    ]
  },
  {
    "lemma": "transmitir",
    "choices": [
      {
        "studyItemId": "study:present-form:transmitir-message"
      }
    ]
  },
  {
    "lemma": "trazer",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:trazer:entry"
      }
    ]
  },
  {
    "lemma": "viver",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:viver:entry"
      }
    ]
  },
  {
    "lemma": "voltar",
    "choices": [
      {
        "studyItemId": "study:ga1:verb:voltar:entry"
      }
    ]
  }
];
export const presentFormMeanings:readonly Meaning[]=[
  {
    "key": "assistir-watch",
    "lemma": "assistir",
    "ru": "Смотреть представление / передачу",
    "example": {
      "pt": "Assisto a um documentário à noite.",
      "ru": "Вечером я смотрю документальный фильм."
    },
    "note": "Здесь assistir a — смотреть, быть зрителем; не помогать человеку. Перед объектом используется a: assistir a um filme, assistir ao espetáculo."
  },
  {
    "key": "crescer-grow",
    "lemma": "crescer",
    "ru": "Расти",
    "example": {
      "pt": "As plantas crescem com luz e água.",
      "ru": "Растения растут при наличии света и воды."
    },
    "note": "Здесь увеличиваться в размере, расти. Не путать с criar — создавать или воспитывать. В первом лице presente: eu cresço."
  },
  {
    "key": "montar-assemble",
    "lemma": "montar",
    "ru": "Собирать из деталей",
    "example": {
      "pt": "Monto um puzzle com a minha irmã.",
      "ru": "Я собираю пазл с сестрой."
    },
    "note": "Montar algo — собирать из частей, например пазл или мебель. Не собирать людей вместе и не montar a cavalo — ездить верхом."
  },
  {
    "key": "transmitir-message",
    "lemma": "transmitir",
    "ru": "Передавать сообщение / информацию",
    "example": {
      "pt": "Transmito a mensagem aos meus colegas.",
      "ru": "Я передаю сообщение коллегам."
    },
    "note": "Transmitir algo a alguém — передавать сообщение кому-либо. Здесь сообщение, не болезнь, право собственности или передача предмета из рук в руки."
  },
  {
    "key": "estar-location",
    "lemma": "estar",
    "ru": "Находиться — местонахождение",
    "example": {
      "pt": "Estou na biblioteca.",
      "ru": "Я нахожусь в библиотеке."
    },
    "note": "Местонахождение человека или предмета в данном контексте: estar em. Отдельно от состояния и от цели ficar о расположении места. Различие ser/estar не сводится к постоянному/временному."
  },
  {
    "key": "tomar-drink",
    "lemma": "tomar",
    "ru": "Пить / выпить напиток",
    "example": {
      "pt": "Tomo um café depois do almoço.",
      "ru": "Я пью кофе после обеда."
    },
    "note": "Tomar um café — выпить кофе. Это значение напитка, отдельно от tomar um medicamento и tomar uma decisão."
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const presentFormCardId=(key:string)=>`study:present-form:${key}`;
export const presentFormRu:Record<string,string>={};
export const presentFormExamples:Example[]=presentFormMeanings.map(row=>{
 const translationKey=`present-form.${row.key}.example.ru`;presentFormRu[translationKey]=row.example.ru;
 return {...base,id:`example:present-form:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[presentFormCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const presentFormStudyItems:StudyItem[]=presentFormMeanings.map(row=>{
 const translationKey=`present-form.${row.key}.ru`;presentFormRu[translationKey]=row.ru;
 return {...base,id:presentFormCardId(row.key),kind:"study-item",target:{type:"lexeme-sense",senseId:`sense:present-form:${row.key}`,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey},defaultExampleId:`example:present-form:${row.key}`,cardEligible:true};
});
const definitions=new Map<string,readonly Target[]>(presentFormDefinitions.flatMap(row=>presentFormPersons.map(person=>[`tempo:form:${row.lemma}:present:${person}`,row.choices] as const)));
export const presentFormWordIds=[...definitions.keys()];
export const presentFormCardTarget=(wordId:string)=>{const choices=definitions.get(wordId);return choices?.length===1?choices[0].studyItemId:undefined;};
export const presentFormMeaningResolutions=[...definitions].filter(([,choices])=>choices.length>1).map(([wordId,choices])=>({wordId,choices:choices.map(choice=>({studyItemId:choice.studyItemId,label:choice.label!})),reason:"Одна личная форма допускает разные значения глагола; первое явное значение продолжит прежнее расписание этой формы."}));
