import type {StudyItem,Example} from "./types.ts";
import type {VocabularyWord} from "./vocabulary-model.ts";
export type RecognisableEntry={group:string;key:string;lemma:string;en:string;ru:string;article?:"a"|"o";plural?:string;reuseId?:string;example:{pt:string;ru:string}};
export const recognisableEntries:readonly RecognisableEntry[]=[
  {
    "group": "cao",
    "key": "informacao",
    "lemma": "informação",
    "en": "information",
    "ru": "Информация",
    "article": "a",
    "plural": "informações",
    "example": {
      "pt": "Preciso de uma informação sobre o comboio.",
      "ru": "Мне нужна информация о поезде."
    },
    "reuseId": "study:ga1:noun:informacao:entry"
  },
  {
    "group": "cao",
    "key": "organizacao",
    "lemma": "organização",
    "en": "organization",
    "ru": "Организация",
    "article": "a",
    "plural": "organizações",
    "example": {
      "pt": "A organização da festa é boa.",
      "ru": "Организация праздника хорошая."
    }
  },
  {
    "group": "cao",
    "key": "situacao",
    "lemma": "situação",
    "en": "situation",
    "ru": "Ситуация",
    "article": "a",
    "plural": "situações",
    "example": {
      "pt": "A situação é diferente agora.",
      "ru": "Сейчас ситуация другая."
    },
    "reuseId": "study:reading:situacao"
  },
  {
    "group": "cao",
    "key": "comunicacao",
    "lemma": "comunicação",
    "en": "communication",
    "ru": "Общение",
    "article": "a",
    "plural": "comunicações",
    "example": {
      "pt": "A comunicação entre nós é importante.",
      "ru": "Общение между нами важно."
    }
  },
  {
    "group": "cao",
    "key": "acao",
    "lemma": "ação",
    "en": "action",
    "ru": "Действие",
    "article": "a",
    "plural": "ações",
    "example": {
      "pt": "Esta ação ajuda a escola.",
      "ru": "Это действие помогает школе."
    },
    "reuseId": "study:reading:acao"
  },
  {
    "group": "cao",
    "key": "estacao",
    "lemma": "estação",
    "en": "station",
    "ru": "Станция",
    "article": "a",
    "plural": "estações",
    "example": {
      "pt": "A estação fica no centro.",
      "ru": "Станция находится в центре."
    },
    "reuseId": "study:noun:estacao"
  },
  {
    "group": "ivo",
    "key": "ativo",
    "lemma": "ativo",
    "en": "active",
    "ru": "Активный",
    "example": {
      "pt": "A Rita é ativa.",
      "ru": "Рита активная."
    }
  },
  {
    "group": "ivo",
    "key": "positivo",
    "lemma": "positivo",
    "en": "positive",
    "ru": "Положительный",
    "example": {
      "pt": "O resultado é positivo.",
      "ru": "Результат положительный."
    }
  },
  {
    "group": "ivo",
    "key": "negativo",
    "lemma": "negativo",
    "en": "negative",
    "ru": "Отрицательный",
    "example": {
      "pt": "Este número é negativo.",
      "ru": "Это число отрицательное."
    }
  },
  {
    "group": "ivo",
    "key": "criativo",
    "lemma": "criativo",
    "en": "creative",
    "ru": "Творческий",
    "example": {
      "pt": "A Rita é criativa.",
      "ru": "Рита творческая."
    }
  },
  {
    "group": "ivo",
    "key": "produtivo",
    "lemma": "produtivo",
    "en": "productive",
    "ru": "Продуктивный",
    "example": {
      "pt": "A reunião foi produtiva.",
      "ru": "Встреча была продуктивной."
    }
  },
  {
    "group": "ivo",
    "key": "passivo",
    "lemma": "passivo",
    "en": "passive",
    "ru": "Пассивный",
    "example": {
      "pt": "O Rui tem um papel passivo na conversa.",
      "ru": "Руй занимает пассивную роль в разговоре."
    }
  },
  {
    "group": "idade",
    "key": "universidade",
    "lemma": "universidade",
    "en": "university",
    "ru": "Университет",
    "article": "a",
    "plural": "universidades",
    "example": {
      "pt": "A universidade fica perto de casa.",
      "ru": "Университет находится рядом с домом."
    }
  },
  {
    "group": "idade",
    "key": "cidade",
    "lemma": "cidade",
    "en": "city",
    "ru": "Город",
    "article": "a",
    "plural": "cidades",
    "example": {
      "pt": "A cidade tem um parque.",
      "ru": "В городе есть парк."
    },
    "reuseId": "study:ga1:noun:cidade:entry"
  },
  {
    "group": "idade",
    "key": "possibilidade",
    "lemma": "possibilidade",
    "en": "possibility",
    "ru": "Возможность",
    "article": "a",
    "plural": "possibilidades",
    "example": {
      "pt": "Há uma possibilidade de chuva.",
      "ru": "Есть вероятность дождя."
    }
  },
  {
    "group": "idade",
    "key": "atividade",
    "lemma": "atividade",
    "en": "activity",
    "ru": "Занятие",
    "article": "a",
    "plural": "atividades",
    "example": {
      "pt": "Esta atividade começa às nove.",
      "ru": "Это занятие начинается в девять."
    }
  },
  {
    "group": "al",
    "key": "natural",
    "lemma": "natural",
    "en": "natural",
    "ru": "Естественный",
    "example": {
      "pt": "A luz é natural.",
      "ru": "Свет естественный."
    }
  },
  {
    "group": "al",
    "key": "normal",
    "lemma": "normal",
    "en": "normal",
    "ru": "Нормальный",
    "example": {
      "pt": "A temperatura está normal.",
      "ru": "Температура нормальная."
    }
  },
  {
    "group": "al",
    "key": "central",
    "lemma": "central",
    "en": "central",
    "ru": "Центральный",
    "example": {
      "pt": "A estação fica numa zona central.",
      "ru": "Станция находится в центральном районе."
    }
  },
  {
    "group": "al",
    "key": "hospital",
    "lemma": "hospital",
    "en": "hospital",
    "ru": "Больница",
    "article": "o",
    "plural": "hospitais",
    "example": {
      "pt": "O hospital fica perto da estação.",
      "ru": "Больница находится рядом со станцией."
    }
  },
  {
    "group": "ico",
    "key": "basico",
    "lemma": "básico",
    "en": "basic",
    "ru": "Базовый",
    "example": {
      "pt": "Este curso é básico.",
      "ru": "Это базовый курс."
    }
  },
  {
    "group": "ico",
    "key": "publico",
    "lemma": "público",
    "en": "public",
    "ru": "Общественный",
    "example": {
      "pt": "Este parque é público.",
      "ru": "Это общественный парк."
    }
  },
  {
    "group": "ico",
    "key": "artistico",
    "lemma": "artístico",
    "en": "artistic",
    "ru": "Художественный",
    "example": {
      "pt": "O projeto é artístico.",
      "ru": "Это художественный проект."
    }
  },
  {
    "group": "ico",
    "key": "democratico",
    "lemma": "democrático",
    "en": "democratic",
    "ru": "Демократический",
    "example": {
      "pt": "Esta decisão é democrática.",
      "ru": "Это демократическое решение."
    }
  },
  {
    "group": "oso",
    "key": "famoso",
    "lemma": "famoso",
    "en": "famous",
    "ru": "Знаменитый",
    "example": {
      "pt": "A cantora é famosa.",
      "ru": "Певица знаменита."
    }
  },
  {
    "group": "oso",
    "key": "curioso",
    "lemma": "curioso",
    "en": "curious",
    "ru": "Любопытный",
    "example": {
      "pt": "O Rui é curioso.",
      "ru": "Руй любопытный."
    }
  },
  {
    "group": "oso",
    "key": "delicioso",
    "lemma": "delicioso",
    "en": "delicious",
    "ru": "Восхитительно вкусный",
    "example": {
      "pt": "A sopa é deliciosa.",
      "ru": "Суп восхитительно вкусный."
    }
  },
  {
    "group": "oso",
    "key": "perigoso",
    "reuseId": "study:action-change:perigoso",
    "lemma": "perigoso",
    "en": "dangerous — другая основа",
    "ru": "Опасный",
    "example": {
      "pt": "Esta estrada é perigosa.",
      "ru": "Эта дорога опасная."
    }
  },
  {
    "group": "ista",
    "key": "artista",
    "lemma": "artista",
    "en": "artist",
    "ru": "Художник",
    "article": "o",
    "plural": "artistas",
    "example": {
      "pt": "O artista trabalha aqui.",
      "ru": "Художник работает здесь."
    }
  },
  {
    "group": "ista",
    "key": "turista",
    "lemma": "turista",
    "en": "tourist",
    "ru": "Турист",
    "article": "o",
    "plural": "turistas",
    "example": {
      "pt": "O turista procura a estação.",
      "ru": "Турист ищет станцию."
    },
    "reuseId": "study:ga1:noun:turista:entry"
  },
  {
    "group": "ista",
    "key": "dentista",
    "lemma": "dentista",
    "en": "dentist",
    "ru": "Стоматолог",
    "article": "o",
    "plural": "dentistas",
    "example": {
      "pt": "O dentista trabalha no centro.",
      "ru": "Стоматолог работает в центре."
    }
  },
  {
    "group": "ista",
    "key": "jornalista",
    "lemma": "jornalista",
    "en": "journalist",
    "ru": "Журналист",
    "article": "o",
    "plural": "jornalistas",
    "example": {
      "pt": "A jornalista faz uma pergunta.",
      "ru": "Журналистка задаёт вопрос."
    }
  },
  {
    "group": "mento",
    "key": "movimento",
    "lemma": "movimento",
    "en": "movement",
    "ru": "Движение",
    "article": "o",
    "plural": "movimentos",
    "example": {
      "pt": "O movimento é lento.",
      "ru": "Движение медленное."
    },
    "reuseId": "study:reading:movimento"
  },
  {
    "group": "mento",
    "key": "documento",
    "lemma": "documento",
    "en": "document",
    "ru": "Документ",
    "article": "o",
    "plural": "documentos",
    "example": {
      "pt": "Preciso deste documento.",
      "ru": "Мне нужен этот документ."
    }
  },
  {
    "group": "mento",
    "key": "momento",
    "lemma": "momento",
    "en": "moment",
    "ru": "Момент",
    "article": "o",
    "plural": "momentos",
    "example": {
      "pt": "Este momento é importante.",
      "ru": "Этот момент важен."
    },
    "reuseId": "study:action-change:momento"
  },
  {
    "group": "mento",
    "key": "instrumento",
    "lemma": "instrumento",
    "en": "instrument",
    "ru": "Инструмент",
    "article": "o",
    "plural": "instrumentos",
    "example": {
      "pt": "Este instrumento é pequeno.",
      "ru": "Этот инструмент маленький."
    }
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const recognisableId=(row:RecognisableEntry)=>row.reuseId??`study:recognisable:${row.key}`;
const feminine=(lemma:string)=>lemma.endsWith("o")?lemma.slice(0,-1)+"a":lemma;
const pluralAdjective=(lemma:string)=>lemma.endsWith("al")?lemma.slice(0,-1)+"is":lemma+"s";
export function recognisableFront(row:RecognisableEntry){return row.article?`${row.article} ${row.lemma} — ${row.article==="a"?"as":"os"} ${row.plural}`:[...new Set([row.lemma,feminine(row.lemma)])].join(" / ")+" — "+[...new Set([pluralAdjective(row.lemma),pluralAdjective(feminine(row.lemma))])].join(" / ");}
export const recognisableRu:Record<string,string>={};
export const recognisableExamples:Example[]=recognisableEntries.map(row=>{const key=`recognisable.${row.key}.example.ru`;recognisableRu[key]=row.example.ru;return {...base,id:`example:recognisable:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey:key,targetIds:[recognisableId(row)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};});
function buildStudyItem(row:RecognisableEntry,revision:number):StudyItem{const key=`recognisable.${row.key}.ru`;recognisableRu[key]=row.ru;const common={...base,contentRevision:revision,id:recognisableId(row),kind:"study-item" as const,defaultExampleId:`example:recognisable:${row.key}`,cardEligible:true};return row.article?{...common,target:{type:"lexeme-sense",senseId:`sense:recognisable:${row.key}:entry`,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.article,plural:row.plural!,pluralDefiniteArticle:row.article==="a"?"as":"os",translationKey:key}}:{...common,target:{type:"lexeme-sense",senseId:`sense:recognisable:${row.key}:description`,partOfSpeech:"adjective"},display:{type:"word",text:recognisableFront(row),partOfSpeech:"adjective",translationKey:key}};}
export const recognisableStudyItems:StudyItem[]=recognisableEntries.filter(row=>!row.reuseId).map(row=>buildStudyItem(row,1));
export const recognisableEnrichedStudyItems:StudyItem[]=recognisableEntries.filter(row=>row.reuseId?.startsWith("study:reading:")).map(row=>buildStudyItem(row,2));
export const recognisableWords:readonly VocabularyWord[]=recognisableEntries.map(row=>({id:recognisableId(row),label:row.article?`${row.article} ${row.lemma}`:row.lemma,translation:row.ru,example:row.example,...(row.article?{noun:{lemma:row.lemma,article:row.article,plural:row.plural!,pluralArticle:row.article==="a"?"as" as const:"os" as const}}:{adjective:{lemma:row.lemma,feminine:feminine(row.lemma)}})}));
export const recognisableGroups=[["cao","Знакомые слова на -ção"],["ivo","Описания на -ivo/-iva"],["idade","Слова на -idade"],["al","Знакомые слова на -al"],["ico","Описания на -ico/-ica"],["oso","Описания на -oso/-osa"],["ista","Люди и профессии на -ista"],["mento","Слова на -mento"]] as const;
export const recognisableSets=recognisableGroups.map(([key,title])=>({id:`recognisable:${key}`,pt:title,title,cue:"Русская и необязательная английская опора",words:recognisableWords.filter((_,i)=>recognisableEntries[i].group===key),kind:"words" as const,audience:"all" as const,origin:"topics" as const,aliases:[`recognisable:${key}`]}));
