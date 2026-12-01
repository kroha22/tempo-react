import type {Chunk,Example,OtherWordClass,StudyItem} from "./types.ts";

type ActionChangeMeaning={key:string;wordId:string;lemma:string;partOfSpeech:"noun"|"verb"|"chunk"|OtherWordClass;ru:string;example:{pt:string;ru:string};note:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"};forms?:string};
/** Reviewed bounded actions and constructions; exact source IDs. */
export const actionChangeMeanings:readonly ActionChangeMeaning[]=[
  {
    "key": "perigoso",
    "wordId": "general-vocabulary:adjective:perigoso",
    "lemma": "perigoso",
    "partOfSpeech": "adjective",
    "ru": "Опасный",
    "example": {
      "pt": "É perigoso atravessar a rua aqui.",
      "ru": "Здесь опасно переходить улицу."
    },
    "note": "Характеристика риска или опасности; формы согласуются с существительным.",
    "forms": "perigoso / perigosa — perigosos / perigosas"
  },
  {
    "key": "seguro-safe",
    "wordId": "general-vocabulary:adjective:seguro",
    "lemma": "seguro",
    "partOfSpeech": "adjective",
    "ru": "Безопасный",
    "example": {
      "pt": "Este caminho é seguro.",
      "ru": "Этот путь безопасный."
    },
    "note": "Здесь отсутствие опасности; отдельно от уверенности человека.",
    "forms": "seguro / segura — seguros / seguras"
  },
  {
    "key": "seguro-confident",
    "wordId": "general-vocabulary:adjective:seguro",
    "lemma": "seguro",
    "partOfSpeech": "adjective",
    "ru": "Уверенный",
    "example": {
      "pt": "Ela está segura da sua decisão.",
      "ru": "Она уверена в своём решении."
    },
    "note": "Seguro de algo — уверенный в чём-либо; da = de + a. Не существительное o seguro — страховка.",
    "forms": "seguro / segura — seguros / seguras"
  },
  {
    "key": "ainda-still",
    "wordId": "general-vocabulary:adverb-or-other:ainda",
    "lemma": "ainda",
    "partOfSpeech": "adverb",
    "ru": "Всё ещё",
    "example": {
      "pt": "Ainda estou a trabalhar.",
      "ru": "Я всё ещё работаю."
    },
    "note": "Продолжение состояния или действия; ainda не изменяется."
  },
  {
    "key": "ainda-addition",
    "wordId": "general-vocabulary:adverb-or-other:ainda",
    "lemma": "ainda",
    "partOfSpeech": "adverb",
    "ru": "Ещё / кроме того",
    "example": {
      "pt": "Além do livro, trouxe ainda um caderno.",
      "ru": "Кроме книги, я принёс ещё и тетрадь."
    },
    "note": "Добавление к уже названному; отдельно от продолжения во времени."
  },
  {
    "key": "devagar",
    "wordId": "general-vocabulary:adverb-or-other:devagar",
    "lemma": "devagar",
    "partOfSpeech": "adverb",
    "ru": "Медленно",
    "example": {
      "pt": "Ele fala devagar.",
      "ru": "Он говорит медленно."
    },
    "note": "Наречие образа действия; не изменяется по роду и числу."
  },
  {
    "key": "outra-vez",
    "wordId": "general-vocabulary:adverb-or-other:outra-vez",
    "lemma": "outra vez",
    "partOfSpeech": "chunk",
    "ru": "Снова / ещё раз",
    "example": {
      "pt": "Vou tentar outra vez.",
      "ru": "Я попробую ещё раз."
    },
    "note": "Целое выражение повторного действия, не отдельное существительное vez."
  },
  {
    "key": "rapidamente",
    "wordId": "general-vocabulary:adverb-or-other:rapidamente",
    "lemma": "rapidamente",
    "partOfSpeech": "adverb",
    "ru": "Быстро",
    "example": {
      "pt": "Ela encontrou rapidamente uma solução.",
      "ru": "Она быстро нашла решение."
    },
    "note": "Неизменяемое наречие, описывает скорость действия."
  },
  {
    "key": "talvez",
    "wordId": "general-vocabulary:adverb-or-other:talvez",
    "lemma": "talvez",
    "partOfSpeech": "adverb",
    "ru": "Возможно",
    "example": {
      "pt": "Talvez mais tarde.",
      "ru": "Возможно, позже."
    },
    "note": "Выражает неуверенную возможность. Здесь короткий ответ; не обещание и не уверенное утверждение."
  },
  {
    "key": "tambem",
    "wordId": "general-vocabulary:adverb-or-other:tambem",
    "lemma": "também",
    "partOfSpeech": "adverb",
    "ru": "Тоже / также",
    "example": {
      "pt": "Eu também quero participar.",
      "ru": "Я тоже хочу участвовать."
    },
    "note": "Добавление ещё одного участника или действия; сохраняем ударение в também."
  },
  {
    "key": "azar",
    "wordId": "general-vocabulary:noun:azar",
    "lemma": "azar",
    "partOfSpeech": "noun",
    "ru": "Невезение",
    "example": {
      "pt": "Tive azar: perdi o autocarro.",
      "ru": "Мне не повезло: я опоздал на автобус."
    },
    "note": "В выбранном значении обычно единственное число. Azares — отдельные неудачи или несчастья.",
    "noun": {
      "article": "o",
      "plural": "azares",
      "pluralArticle": "os"
    }
  },
  {
    "key": "governo",
    "wordId": "general-vocabulary:noun:governo",
    "lemma": "governo",
    "partOfSpeech": "noun",
    "ru": "Правительство",
    "example": {
      "pt": "O governo apresentou uma proposta.",
      "ru": "Правительство представило предложение."
    },
    "note": "Здесь орган власти, не управление устройством.",
    "noun": {
      "article": "o",
      "plural": "governos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "guerra",
    "wordId": "general-vocabulary:noun:guerra",
    "lemma": "guerra",
    "partOfSpeech": "noun",
    "ru": "Война",
    "example": {
      "pt": "Todos querem que a guerra termine.",
      "ru": "Все хотят, чтобы война закончилась."
    },
    "note": "Здесь вооружённый конфликт; plural guerras.",
    "noun": {
      "article": "a",
      "plural": "guerras",
      "pluralArticle": "as"
    }
  },
  {
    "key": "lei",
    "wordId": "general-vocabulary:noun:lei",
    "lemma": "lei",
    "partOfSpeech": "noun",
    "ru": "Закон",
    "example": {
      "pt": "Esta lei aplica-se a todos.",
      "ru": "Этот закон распространяется на всех."
    },
    "note": "Закон как правовая норма; plural leis.",
    "noun": {
      "article": "a",
      "plural": "leis",
      "pluralArticle": "as"
    }
  },
  {
    "key": "momento",
    "wordId": "general-vocabulary:noun:momento",
    "lemma": "momento",
    "partOfSpeech": "noun",
    "ru": "Момент",
    "example": {
      "pt": "Este é um bom momento para começar.",
      "ru": "Сейчас подходящий момент, чтобы начать."
    },
    "note": "Существительное с артиклем и множественным числом.",
    "noun": {
      "article": "o",
      "plural": "momentos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "paz",
    "wordId": "general-vocabulary:noun:paz",
    "lemma": "paz",
    "partOfSpeech": "noun",
    "ru": "Мир / отсутствие войны",
    "example": {
      "pt": "A paz é importante para todos.",
      "ru": "Мир важен для всех."
    },
    "note": "Мир как отсутствие войны, не mundo — окружающий мир. Обычно единственное число; pazes часто употребляется в fazer as pazes — помириться, не как счётные единицы мира.",
    "noun": {
      "article": "a",
      "plural": "pazes",
      "pluralArticle": "as"
    }
  },
  {
    "key": "sociedade",
    "wordId": "general-vocabulary:noun:sociedade",
    "lemma": "sociedade",
    "partOfSpeech": "noun",
    "ru": "Общество",
    "example": {
      "pt": "A educação é importante para a sociedade.",
      "ru": "Образование важно для общества."
    },
    "note": "Здесь общество людей, не коммерческая компания.",
    "noun": {
      "article": "a",
      "plural": "sociedades",
      "pluralArticle": "as"
    }
  },
  {
    "key": "sorte",
    "wordId": "general-vocabulary:noun:sorte",
    "lemma": "sorte",
    "partOfSpeech": "noun",
    "ru": "Удача",
    "example": {
      "pt": "Tive sorte: encontrei a chave.",
      "ru": "Мне повезло: я нашёл ключ."
    },
    "note": "В значении удачи обычно единственное число; sortes имеет особые значения участи, жребия или видов, не обычные порции удачи.",
    "noun": {
      "article": "a",
      "plural": "sortes",
      "pluralArticle": "as"
    }
  },
  {
    "key": "acostumar-se",
    "wordId": "general-vocabulary:verb:acostumar-se",
    "lemma": "acostumar-se",
    "partOfSpeech": "verb",
    "ru": "Привыкать",
    "example": {
      "pt": "Acostumei-me ao novo horário.",
      "ru": "Я привык к новому расписанию."
    },
    "note": "Acostumar-se a algo; ao = a + o. Сохраняем возвратную форму."
  },
  {
    "key": "arriscar",
    "wordId": "general-vocabulary:verb:arriscar",
    "lemma": "arriscar",
    "partOfSpeech": "verb",
    "ru": "Рисковать",
    "example": {
      "pt": "Não quero arriscar perder o ficheiro.",
      "ru": "Я не хочу рисковать потерей файла."
    },
    "note": "Arriscar + infinitivo — рисковать возможным результатом; здесь потерей файла."
  },
  {
    "key": "aumentar",
    "wordId": "general-vocabulary:verb:aumentar",
    "lemma": "aumentar",
    "partOfSpeech": "verb",
    "ru": "Увеличивать",
    "example": {
      "pt": "Aumentei o tamanho das letras.",
      "ru": "Я увеличил размер букв."
    },
    "note": "Здесь переходное aumentar algo; увеличение размера."
  },
  {
    "key": "comecar-a",
    "wordId": "general-vocabulary:verb:comecar-a",
    "lemma": "começar a",
    "partOfSpeech": "chunk",
    "ru": "Начинать делать",
    "example": {
      "pt": "Comecei a estudar português.",
      "ru": "Я начал учить португальский."
    },
    "note": "Конструкция começar a + infinitivo; после a требуется действие. Ç сохраняется. Это не самостоятельный инфинитив começar a."
  },
  {
    "key": "continuar",
    "wordId": "general-vocabulary:verb:continuar",
    "lemma": "continuar",
    "partOfSpeech": "verb",
    "ru": "Продолжать",
    "example": {
      "pt": "Continuo a estudar português.",
      "ru": "Я продолжаю учить португальский."
    },
    "note": "Pt-PT continuar a + infinitivo; здесь продолжение действия."
  },
  {
    "key": "deixar-leave",
    "wordId": "general-vocabulary:verb:deixar",
    "lemma": "deixar",
    "partOfSpeech": "verb",
    "ru": "Оставлять",
    "example": {
      "pt": "Deixei o livro na mesa.",
      "ru": "Я оставил книгу на столе."
    },
    "note": "Deixar algo num lugar — оставить предмет где-либо."
  },
  {
    "key": "deixar-allow",
    "wordId": "general-vocabulary:verb:deixar",
    "lemma": "deixar",
    "partOfSpeech": "verb",
    "ru": "Позволять",
    "example": {
      "pt": "A professora deixou os alunos trabalhar em pares.",
      "ru": "Учительница разрешила ученикам работать в парах."
    },
    "note": "Deixar alguém + infinitivo — позволить кому-либо действие. Не прекращение deixar de."
  },
  {
    "key": "deixar-de",
    "wordId": "general-vocabulary:verb:deixar-de",
    "lemma": "deixar de",
    "partOfSpeech": "chunk",
    "ru": "Перестать делать",
    "example": {
      "pt": "Deixei de usar este caderno.",
      "ru": "Я перестал пользоваться этой тетрадью."
    },
    "note": "Конструкция deixar de + infinitivo — прекращение действия. После de требуется действие; отдельно от оставлять и позволять."
  },
  {
    "key": "diminuir",
    "wordId": "general-vocabulary:verb:diminuir",
    "lemma": "diminuir",
    "partOfSpeech": "verb",
    "ru": "Уменьшать",
    "example": {
      "pt": "Diminuí o volume da música.",
      "ru": "Я уменьшил громкость музыки."
    },
    "note": "Здесь переходное diminuir algo; уменьшается величина."
  },
  {
    "key": "evitar",
    "wordId": "general-vocabulary:verb:evitar",
    "lemma": "evitar",
    "partOfSpeech": "verb",
    "ru": "Избегать",
    "example": {
      "pt": "Evito fazer barulho à noite.",
      "ru": "Я избегаю шуметь ночью."
    },
    "note": "Evitar + infinitivo без предлога; здесь избегать действия."
  },
  {
    "key": "habituar-se",
    "wordId": "general-vocabulary:verb:habituar-se",
    "lemma": "habituar-se",
    "partOfSpeech": "verb",
    "ru": "Привыкать",
    "example": {
      "pt": "Habituei-me a estudar de manhã.",
      "ru": "Я привык заниматься по утрам."
    },
    "note": "Habituar-se a + infinitivo. Близко к acostumar-se, но это другой глагол."
  },
  {
    "key": "impedir",
    "wordId": "general-vocabulary:verb:impedir",
    "lemma": "impedir",
    "partOfSpeech": "verb",
    "ru": "Препятствовать / мешать",
    "example": {
      "pt": "O barulho impede-me de estudar.",
      "ru": "Шум мешает мне учиться."
    },
    "note": "Impedir alguém de + infinitivo; здесь impede-me — мешает мне."
  },
  {
    "key": "iniciar",
    "wordId": "general-vocabulary:verb:iniciar",
    "lemma": "iniciar",
    "partOfSpeech": "verb",
    "ru": "Начинать",
    "example": {
      "pt": "Iniciámos a reunião a horas.",
      "ru": "Мы начали встречу вовремя."
    },
    "note": "Переходное iniciar algo; iniciámos — pt-PT прошедшее время."
  },
  {
    "key": "lutar",
    "wordId": "general-vocabulary:verb:lutar",
    "lemma": "lutar",
    "partOfSpeech": "verb",
    "ru": "Бороться",
    "example": {
      "pt": "Lutamos por uma solução justa.",
      "ru": "Мы боремся за справедливое решение."
    },
    "note": "Lutar por algo — бороться за что-либо; здесь усилия ради результата."
  },
  {
    "key": "melhorar",
    "wordId": "general-vocabulary:verb:melhorar",
    "lemma": "melhorar",
    "partOfSpeech": "verb",
    "ru": "Улучшать",
    "example": {
      "pt": "Melhorei a minha explicação.",
      "ru": "Я улучшил своё объяснение."
    },
    "note": "Здесь переходное melhorar algo — сделать лучше."
  },
  {
    "key": "permitir",
    "wordId": "general-vocabulary:verb:permitir",
    "lemma": "permitir",
    "partOfSpeech": "verb",
    "ru": "Разрешать",
    "example": {
      "pt": "A professora permitiu aos alunos usar o dicionário.",
      "ru": "Учительница разрешила ученикам пользоваться словарём."
    },
    "note": "Permitir algo a alguém; здесь разрешённое действие. Отдельный глагол от deixar."
  },
  {
    "key": "piorar",
    "wordId": "general-vocabulary:verb:piorar",
    "lemma": "piorar",
    "partOfSpeech": "verb",
    "ru": "Ухудшать",
    "example": {
      "pt": "O atraso piorou a situação.",
      "ru": "Задержка ухудшила ситуацию."
    },
    "note": "Здесь переходное piorar algo — сделать хуже."
  },
  {
    "key": "proibir",
    "wordId": "general-vocabulary:verb:proibir",
    "lemma": "proibir",
    "partOfSpeech": "verb",
    "ru": "Запрещать",
    "example": {
      "pt": "A escola proíbe usar o telemóvel durante o teste.",
      "ru": "Школа запрещает пользоваться телефоном во время теста."
    },
    "note": "Proibir + infinitivo — запрещать действие; учебная ситуация о правиле школы."
  },
  {
    "key": "reduzir",
    "wordId": "general-vocabulary:verb:reduzir",
    "lemma": "reduzir",
    "partOfSpeech": "verb",
    "ru": "Сокращать / уменьшать",
    "example": {
      "pt": "Reduzimos o tempo da reunião.",
      "ru": "Мы сокращаем время встречи."
    },
    "note": "Здесь настоящее время: reduzir algo — сократить количество или длительность."
  },
  {
    "key": "tornar-se",
    "wordId": "general-vocabulary:verb:tornar-se",
    "lemma": "tornar-se",
    "partOfSpeech": "verb",
    "ru": "Становиться",
    "example": {
      "pt": "Ele tornou-se mais paciente.",
      "ru": "Он стал терпеливее."
    },
    "note": "Tornar-se + характеристика результата; сохраняем возвратное -se."
  },
  {
    "key": "transformar",
    "wordId": "general-vocabulary:verb:transformar",
    "lemma": "transformar",
    "partOfSpeech": "verb",
    "ru": "Превращать / преобразовывать",
    "example": {
      "pt": "Transformámos a sala numa biblioteca.",
      "ru": "Мы превратили комнату в библиотеку."
    },
    "note": "Transformar algo em algo; numa = em + uma. Переходное действие, не transformar-se."
  },
  {
    "key": "vencer",
    "wordId": "general-vocabulary:verb:vencer",
    "lemma": "vencer",
    "partOfSpeech": "verb",
    "ru": "Побеждать",
    "example": {
      "pt": "A nossa equipa venceu o jogo.",
      "ru": "Наша команда выиграла игру."
    },
    "note": "Здесь победа в игре; не истечение срока или погашение долга."
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const actionChangeCardId=(key:string)=>`study:action-change:${key}`;
export const actionChangeRu:Record<string,string>={};
export const actionChangeExamples:Example[]=actionChangeMeanings.map(row=>{
  const translationKey=`action-change.${row.key}.example.ru`;actionChangeRu[translationKey]=row.example.ru;
  return {...base,id:`example:action-change:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[actionChangeCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const actionChangeStudyItems:StudyItem[]=actionChangeMeanings.map((row):StudyItem=>{
  const translationKey=`action-change.${row.key}.ru`;actionChangeRu[translationKey]=row.ru;
  const common={...base,id:actionChangeCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:action-change:${row.key}`,cardEligible:true};
  const senseId=`sense:action-change:${row.key}`;
  if(row.partOfSpeech==="chunk")return {...common,target:{type:"chunk",chunkId:`chunk:action-change:${row.key}`},display:{type:"chunk",text:row.lemma,translationKey}};
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});

export const actionChangeChunks:Chunk[]=actionChangeMeanings.filter(row=>row.partOfSpeech==="chunk").map(row=>({...base,id:`chunk:action-change:${row.key}`,kind:"chunk",text:row.lemma,normalizedText:row.lemma.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey:`action-change.${row.key}.ru`,register:"neutral",exampleIds:[`example:action-change:${row.key}`]}));
const choiceIds=new Set(["general-vocabulary:adjective:seguro", "general-vocabulary:adverb-or-other:ainda", "general-vocabulary:verb:deixar"]);
const targets=new Map(actionChangeMeanings.filter(row=>!choiceIds.has(row.wordId)).map(row=>[row.wordId,actionChangeCardId(row.key)]));
targets.set("quick:phrase:again",actionChangeCardId("outra-vez"));
export const actionChangeCardTarget=(wordId:string)=>targets.get(wordId);
export const actionChangeFront=(row:ActionChangeMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;
