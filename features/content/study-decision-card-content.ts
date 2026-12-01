import type {Chunk,Example,OtherWordClass,StudyItem} from "./types.ts";

type StudyDecisionMeaning={key:string;wordId:string;lemma:string;partOfSpeech:"noun"|"verb"|"chunk"|OtherWordClass;ru:string;example:{pt:string;ru:string};note:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"};forms?:string};
/** Bounded learning senses and exact source bridges. */
export const studyDecisionMeanings:readonly StudyDecisionMeaning[]=[
  {
    "key": "igual",
    "wordId": "general-vocabulary:adjective:igual",
    "lemma": "igual",
    "partOfSpeech": "adjective",
    "ru": "Одинаковый",
    "example": {
      "pt": "As duas respostas são iguais.",
      "ru": "Оба ответа одинаковые."
    },
    "note": "Igual имеет одну форму для обоих родов; igual a — такой же, как.",
    "forms": "igual — iguais"
  },
  {
    "key": "importante",
    "wordId": "general-vocabulary:adjective:importante",
    "lemma": "importante",
    "partOfSpeech": "adjective",
    "ru": "Важный",
    "example": {
      "pt": "Esta pergunta é importante.",
      "ru": "Этот вопрос важный."
    },
    "note": "Одна форма для обоих родов, plural importantes.",
    "forms": "importante — importantes"
  },
  {
    "key": "interessante",
    "wordId": "general-vocabulary:adjective:interessante",
    "lemma": "interessante",
    "partOfSpeech": "adjective",
    "ru": "Интересный",
    "example": {
      "pt": "O livro tem exemplos interessantes.",
      "ru": "В книге есть интересные примеры."
    },
    "note": "Одна форма для обоих родов, plural interessantes.",
    "forms": "interessante — interessantes"
  },
  {
    "key": "mesmo",
    "wordId": "general-vocabulary:adjective:mesmo",
    "lemma": "mesmo",
    "partOfSpeech": "determiner",
    "ru": "Тот же самый",
    "example": {
      "pt": "Temos a mesma opinião.",
      "ru": "У нас одно и то же мнение."
    },
    "note": "Здесь определительное слово со значением тождества, перед существительным с артиклем. Не усилительное mesmo — даже/действительно.",
    "forms": "o mesmo / a mesma — os mesmos / as mesmas"
  },
  {
    "key": "proprio",
    "wordId": "general-vocabulary:adjective:proprio",
    "lemma": "próprio",
    "partOfSpeech": "adjective",
    "ru": "Собственный",
    "example": {
      "pt": "Ela tem o seu próprio método de estudo.",
      "ru": "У неё есть собственный метод учёбы."
    },
    "note": "Здесь принадлежность: próprio усиливает possessivo seu. Формы согласуются с существительным.",
    "forms": "próprio / própria — próprios / próprias"
  },
  {
    "key": "apoio",
    "wordId": "general-vocabulary:noun:apoio",
    "lemma": "apoio",
    "partOfSpeech": "noun",
    "ru": "Поддержка",
    "example": {
      "pt": "Recebi apoio dos meus colegas.",
      "ru": "Я получил поддержку коллег."
    },
    "note": "Здесь помощь и поддержка; apoios — отдельные виды или источники поддержки, не физические опоры.",
    "noun": {
      "article": "o",
      "plural": "apoios",
      "pluralArticle": "os"
    }
  },
  {
    "key": "arte",
    "wordId": "general-vocabulary:noun:arte",
    "lemma": "arte",
    "partOfSpeech": "noun",
    "ru": "Искусство",
    "example": {
      "pt": "Estudo a história da arte.",
      "ru": "Я изучаю историю искусства."
    },
    "note": "Обычно единственное число для искусства в целом; artes — отдельные виды искусства.",
    "noun": {
      "article": "a",
      "plural": "artes",
      "pluralArticle": "as"
    }
  },
  {
    "key": "cultura",
    "wordId": "general-vocabulary:noun:cultura",
    "lemma": "cultura",
    "partOfSpeech": "noun",
    "ru": "Культура",
    "example": {
      "pt": "Quero conhecer melhor a cultura portuguesa.",
      "ru": "Я хочу лучше узнать португальскую культуру."
    },
    "note": "Культура общества; не выращивание растений или лабораторная культура.",
    "noun": {
      "article": "a",
      "plural": "culturas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "decisao",
    "wordId": "general-vocabulary:noun:decisao",
    "lemma": "decisão",
    "partOfSpeech": "noun",
    "ru": "Решение / выбор",
    "example": {
      "pt": "Tomei a decisão de continuar a estudar.",
      "ru": "Я принял решение продолжать учиться."
    },
    "note": "Tomar uma decisão — принять решение. Decisão — сделанный выбор, solução — способ решить проблему.",
    "noun": {
      "article": "a",
      "plural": "decisões",
      "pluralArticle": "as"
    }
  },
  {
    "key": "exemplo",
    "wordId": "general-vocabulary:noun:exemplo",
    "lemma": "exemplo",
    "partOfSpeech": "noun",
    "ru": "Пример",
    "example": {
      "pt": "O professor deu um exemplo claro.",
      "ru": "Учитель привёл понятный пример."
    },
    "note": "Существительное с артиклем и множественным числом.",
    "noun": {
      "article": "o",
      "plural": "exemplos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "licao",
    "wordId": "general-vocabulary:noun:licao",
    "lemma": "lição",
    "partOfSpeech": "noun",
    "ru": "Урок / учебная тема",
    "example": {
      "pt": "A lição de hoje é sobre os verbos.",
      "ru": "Сегодняшний урок посвящён глаголам."
    },
    "note": "Учебная тема или материал урока; не поучение и не физический класс.",
    "noun": {
      "article": "a",
      "plural": "lições",
      "pluralArticle": "as"
    }
  },
  {
    "key": "mensagem",
    "wordId": "general-vocabulary:noun:mensagem",
    "lemma": "mensagem",
    "partOfSpeech": "noun",
    "ru": "Сообщение",
    "example": {
      "pt": "Enviei uma mensagem à professora.",
      "ru": "Я отправил сообщение учительнице."
    },
    "note": "Здесь письменное сообщение; plural mensagens.",
    "noun": {
      "article": "a",
      "plural": "mensagens",
      "pluralArticle": "as"
    }
  },
  {
    "key": "mentira",
    "wordId": "general-vocabulary:noun:mentira",
    "lemma": "mentira",
    "partOfSpeech": "noun",
    "ru": "Ложь",
    "example": {
      "pt": "O que ele disse era uma mentira.",
      "ru": "То, что он сказал, было ложью."
    },
    "note": "Uma mentira — отдельное ложное утверждение; mentiras — ложные утверждения.",
    "noun": {
      "article": "a",
      "plural": "mentiras",
      "pluralArticle": "as"
    }
  },
  {
    "key": "motivo",
    "wordId": "general-vocabulary:noun:motivo",
    "lemma": "motivo",
    "partOfSpeech": "noun",
    "ru": "Причина / основание",
    "example": {
      "pt": "Qual é o motivo da tua escolha?",
      "ru": "В чём причина твоего выбора?"
    },
    "note": "Причина выбора или поступка; не музыкальный или декоративный мотив.",
    "noun": {
      "article": "o",
      "plural": "motivos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "opiniao",
    "wordId": "general-vocabulary:noun:opiniao",
    "lemma": "opinião",
    "partOfSpeech": "noun",
    "ru": "Мнение",
    "example": {
      "pt": "Na minha opinião, este exemplo é melhor.",
      "ru": "По моему мнению, этот пример лучше."
    },
    "note": "Na minha opinião — по моему мнению; plural opiniões.",
    "noun": {
      "article": "a",
      "plural": "opiniões",
      "pluralArticle": "as"
    }
  },
  {
    "key": "pergunta",
    "wordId": "general-vocabulary:noun:pergunta",
    "lemma": "pergunta",
    "partOfSpeech": "noun",
    "ru": "Вопрос",
    "example": {
      "pt": "Tenho uma pergunta sobre a lição.",
      "ru": "У меня есть вопрос по уроку."
    },
    "note": "Существительное с артиклем и множественным числом.",
    "noun": {
      "article": "a",
      "plural": "perguntas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "razao-reason",
    "wordId": "general-vocabulary:noun:razao",
    "lemma": "razão",
    "partOfSpeech": "noun",
    "ru": "Причина / довод",
    "example": {
      "pt": "Há uma razão para esta escolha.",
      "ru": "У этого выбора есть причина."
    },
    "note": "Здесь причина или основание, не правота в споре.",
    "noun": {
      "article": "a",
      "plural": "razões",
      "pluralArticle": "as"
    }
  },
  {
    "key": "razao-right",
    "wordId": "general-vocabulary:noun:razao",
    "lemma": "razão",
    "partOfSpeech": "noun",
    "ru": "Правота",
    "example": {
      "pt": "Tens razão: a resposta está certa.",
      "ru": "Ты прав: ответ правильный."
    },
    "note": "В значении правоты: ter razão — быть правым, без артикля. Razões — доводы или основания; это не счётная парадигма правоты.",
    "noun": {
      "article": "a",
      "plural": "razões",
      "pluralArticle": "as"
    }
  },
  {
    "key": "resposta",
    "wordId": "general-vocabulary:noun:resposta",
    "lemma": "resposta",
    "partOfSpeech": "noun",
    "ru": "Ответ",
    "example": {
      "pt": "A resposta à pergunta está no texto.",
      "ru": "Ответ на вопрос есть в тексте."
    },
    "note": "Resposta a uma pergunta — ответ на вопрос; à = a + a.",
    "noun": {
      "article": "a",
      "plural": "respostas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "sonho-ambition",
    "wordId": "general-vocabulary:noun:sonho",
    "lemma": "sonho",
    "partOfSpeech": "noun",
    "ru": "Мечта",
    "example": {
      "pt": "O meu sonho é estudar em Portugal.",
      "ru": "Моя мечта — учиться в Португалии."
    },
    "note": "Здесь желаемое будущее, не сновидение.",
    "noun": {
      "article": "o",
      "plural": "sonhos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "sonho-sleep",
    "wordId": "general-vocabulary:noun:sonho",
    "lemma": "sonho",
    "partOfSpeech": "noun",
    "ru": "Сновидение",
    "example": {
      "pt": "Esta noite tive um sonho estranho.",
      "ru": "Сегодня ночью мне приснился странный сон."
    },
    "note": "Здесь сновидение во время сна. Sono — сон как состояние или сонливость; это другое слово.",
    "noun": {
      "article": "o",
      "plural": "sonhos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "verdade",
    "wordId": "general-vocabulary:noun:verdade",
    "lemma": "verdade",
    "partOfSpeech": "noun",
    "ru": "Правда / истина",
    "example": {
      "pt": "Quero saber a verdade.",
      "ru": "Я хочу знать правду."
    },
    "note": "Правда или истинное положение дел; verdades — отдельные истины.",
    "noun": {
      "article": "a",
      "plural": "verdades",
      "pluralArticle": "as"
    }
  },
  {
    "key": "achar-think",
    "wordId": "general-vocabulary:verb:achar",
    "lemma": "achar",
    "partOfSpeech": "verb",
    "ru": "Считать / полагать",
    "example": {
      "pt": "Acho que esta solução funciona.",
      "ru": "Я считаю, что это решение работает."
    },
    "note": "Achar que + предложение — выражать мнение, не находить предмет."
  },
  {
    "key": "achar-find",
    "wordId": "general-vocabulary:verb:achar",
    "lemma": "achar",
    "partOfSpeech": "verb",
    "ru": "Находить",
    "example": {
      "pt": "Achei a chave debaixo do livro.",
      "ru": "Я нашёл ключ под книгой."
    },
    "note": "Achar algo — обнаружить предмет. Отдельно от выражения мнения."
  },
  {
    "key": "concordar",
    "wordId": "general-vocabulary:verb:concordar",
    "lemma": "concordar",
    "partOfSpeech": "verb",
    "ru": "Соглашаться",
    "example": {
      "pt": "Concordo com a tua opinião.",
      "ru": "Я согласен с твоим мнением."
    },
    "note": "Concordar com algo/alguém — соглашаться с чем-либо/кем-либо."
  },
  {
    "key": "discordar",
    "wordId": "general-vocabulary:verb:discordar",
    "lemma": "discordar",
    "partOfSpeech": "verb",
    "ru": "Не соглашаться",
    "example": {
      "pt": "Discordo dessa ideia.",
      "ru": "Я не согласен с этой идеей."
    },
    "note": "Discordar de algo/alguém; dessa = de + essa."
  },
  {
    "key": "duvidar",
    "wordId": "general-vocabulary:verb:duvidar",
    "lemma": "duvidar",
    "partOfSpeech": "verb",
    "ru": "Сомневаться",
    "example": {
      "pt": "Duvido dessa explicação.",
      "ru": "Я сомневаюсь в этом объяснении."
    },
    "note": "Duvidar de algo; dessa = de + essa."
  },
  {
    "key": "entender",
    "wordId": "general-vocabulary:verb:entender",
    "lemma": "entender",
    "partOfSpeech": "verb",
    "ru": "Понимать",
    "example": {
      "pt": "Agora entendo a pergunta.",
      "ru": "Теперь я понимаю вопрос."
    },
    "note": "Entender algo без предлога. Здесь понимание смысла, не намерение или притязание."
  },
  {
    "key": "explicar",
    "wordId": "general-vocabulary:verb:explicar",
    "lemma": "explicar",
    "partOfSpeech": "verb",
    "ru": "Объяснять",
    "example": {
      "pt": "A professora explicou a regra aos alunos.",
      "ru": "Учительница объяснила правило ученикам."
    },
    "note": "Explicar algo a alguém — объяснить что-либо кому-либо."
  },
  {
    "key": "imaginar",
    "wordId": "general-vocabulary:verb:imaginar",
    "lemma": "imaginar",
    "partOfSpeech": "verb",
    "ru": "Воображать / представлять",
    "example": {
      "pt": "Imagino uma escola com um jardim.",
      "ru": "Я представляю школу с садом."
    },
    "note": "Imaginar algo — мысленно представлять. Здесь не догадка о факте."
  },
  {
    "key": "precisar",
    "wordId": "general-vocabulary:verb:precisar",
    "lemma": "precisar",
    "partOfSpeech": "verb",
    "ru": "Нуждаться",
    "example": {
      "pt": "Preciso de ajuda com este exercício.",
      "ru": "Мне нужна помощь с этим упражнением."
    },
    "note": "Pt-PT precisar de algo — нуждаться в чём-либо; precisar de estudar — нужно учиться. Не precisar — уточнять."
  },
  {
    "key": "reconhecer-identify",
    "wordId": "general-vocabulary:verb:reconhecer",
    "lemma": "reconhecer",
    "partOfSpeech": "verb",
    "ru": "Узнавать знакомое",
    "example": {
      "pt": "Reconheci a voz da professora.",
      "ru": "Я узнал голос учительницы."
    },
    "note": "Узнать уже знакомый голос или человека; не получать новые сведения."
  },
  {
    "key": "reconhecer-admit",
    "wordId": "general-vocabulary:verb:reconhecer",
    "lemma": "reconhecer",
    "partOfSpeech": "verb",
    "ru": "Признавать факт",
    "example": {
      "pt": "Reconheço que cometi um erro.",
      "ru": "Я признаю, что допустил ошибку."
    },
    "note": "Reconhecer que + предложение — признать факт. Не узнавание знакомого."
  },
  {
    "key": "sonhar",
    "wordId": "general-vocabulary:verb:sonhar",
    "lemma": "sonhar",
    "partOfSpeech": "verb",
    "ru": "Мечтать",
    "example": {
      "pt": "Sonho estudar numa universidade em Portugal.",
      "ru": "Я мечтаю учиться в университете в Португалии."
    },
    "note": "Здесь желание будущего: sonhar + infinitivo. Sonhar com algo также может обозначать мечту; контекст отличает её от сновидения."
  },
  {
    "key": "tentar",
    "wordId": "general-vocabulary:verb:tentar",
    "lemma": "tentar",
    "partOfSpeech": "verb",
    "ru": "Пытаться",
    "example": {
      "pt": "Vou tentar resolver o exercício sozinho.",
      "ru": "Я попытаюсь решить упражнение самостоятельно."
    },
    "note": "Tentar + infinitivo — пытаться сделать; не искушать кого-либо."
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const studyDecisionCardId=(key:string)=>`study:study-decision:${key}`;
export const studyDecisionRu:Record<string,string>={};
export const studyDecisionExamples:Example[]=studyDecisionMeanings.map(row=>{
  const translationKey=`study-decision.${row.key}.example.ru`;studyDecisionRu[translationKey]=row.example.ru;
  return {...base,id:`example:study-decision:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[studyDecisionCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const studyDecisionStudyItems:StudyItem[]=studyDecisionMeanings.map((row):StudyItem=>{
  const translationKey=`study-decision.${row.key}.ru`;studyDecisionRu[translationKey]=row.ru;
  const common={...base,id:studyDecisionCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:study-decision:${row.key}`,cardEligible:true};
  const senseId=`sense:study-decision:${row.key}`;
  if(row.partOfSpeech==="chunk")return {...common,target:{type:"chunk",chunkId:`chunk:study-decision:${row.key}`},display:{type:"chunk",text:row.lemma,translationKey}};
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});

export const studyDecisionChunks:Chunk[]=studyDecisionMeanings.filter(row=>row.partOfSpeech==="chunk").map(row=>({...base,id:`chunk:study-decision:${row.key}`,kind:"chunk",text:row.lemma,normalizedText:row.lemma.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey:`study-decision.${row.key}.ru`,register:"neutral",exampleIds:[`example:study-decision:${row.key}`]}));
const choiceIds=new Set(["general-vocabulary:noun:razao", "general-vocabulary:noun:sonho", "general-vocabulary:verb:achar", "general-vocabulary:verb:reconhecer"]);
const targets=new Map(studyDecisionMeanings.filter(row=>!choiceIds.has(row.wordId)).map(row=>[row.wordId,studyDecisionCardId(row.key)]));
targets.set("general-vocabulary:noun:exame","study:noun-morphology:exame");
targets.set("general-vocabulary:noun:solucao","study:noun-morphology:solucao-solution");
export const studyDecisionCardTarget=(wordId:string)=>targets.get(wordId);
export const studyDecisionFront=(row:StudyDecisionMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;
