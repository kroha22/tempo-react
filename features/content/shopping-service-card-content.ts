import type {Chunk,Example,OtherWordClass,StudyItem} from "./types.ts";

type ShoppingServiceMeaning={key:string;wordId:string;lemma:string;partOfSpeech:"noun"|"verb"|"chunk"|OtherWordClass;ru:string;example:{pt:string;ru:string};note:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"};forms?:string};
/** Bounded shopping/service senses and explicit source bridges. */
export const shoppingServiceMeanings:readonly ShoppingServiceMeaning[]=[
  {
    "key": "barato",
    "wordId": "general-vocabulary:adjective:barato",
    "lemma": "barato",
    "partOfSpeech": "adjective",
    "ru": "Дешёвый / недорогой",
    "example": {
      "pt": "Esta loja vende livros baratos.",
      "ru": "Этот магазин продаёт недорогие книги."
    },
    "note": "Здесь невысокая цена, не оценка качества. Формы согласуются с существительным.",
    "forms": "barato / barata — baratos / baratas"
  },
  {
    "key": "cliente",
    "wordId": "general-vocabulary:noun:cliente",
    "lemma": "cliente",
    "partOfSpeech": "noun",
    "ru": "Клиент / клиентка",
    "example": {
      "pt": "O cliente pediu a conta; a cliente pagou.",
      "ru": "Клиент попросил счёт; клиентка заплатила."
    },
    "note": "Общее для двух родов: o cliente — os clientes; a cliente — as clientes. Само слово не меняется по роду; род обозначается артиклем.",
    "noun": {
      "article": "o",
      "plural": "clientes",
      "pluralArticle": "os"
    }
  },
  {
    "key": "conta-bill",
    "wordId": "general-vocabulary:noun:conta",
    "lemma": "conta",
    "partOfSpeech": "noun",
    "ru": "Счёт к оплате",
    "example": {
      "pt": "Pedi a conta ao empregado.",
      "ru": "Я попросил счёт у официанта."
    },
    "note": "Здесь счёт за еду или услугу; отдельно от банковского счёта.",
    "noun": {
      "article": "a",
      "plural": "contas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "conta-bank",
    "wordId": "general-vocabulary:noun:conta",
    "lemma": "conta",
    "partOfSpeech": "noun",
    "ru": "Банковский счёт",
    "example": {
      "pt": "Abri uma conta no banco.",
      "ru": "Я открыл счёт в банке."
    },
    "note": "Здесь банковский счёт; отдельно от счёта к оплате. Не вычисление и не учётная запись.",
    "noun": {
      "article": "a",
      "plural": "contas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "desconto",
    "wordId": "general-vocabulary:noun:desconto",
    "lemma": "desconto",
    "partOfSpeech": "noun",
    "ru": "Скидка",
    "example": {
      "pt": "A loja fez um desconto no livro.",
      "ru": "Магазин сделал скидку на книгу."
    },
    "note": "Снижение цены; fazer um desconto — сделать скидку.",
    "noun": {
      "article": "o",
      "plural": "descontos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "economia",
    "wordId": "general-vocabulary:noun:economia",
    "lemma": "economia",
    "partOfSpeech": "noun",
    "ru": "Экономика",
    "example": {
      "pt": "A economia da região mudou.",
      "ru": "Экономика региона изменилась."
    },
    "note": "Здесь хозяйство страны или региона. Economias — экономики разных стран/регионов; в другом контексте это слово также обозначает сбережения.",
    "noun": {
      "article": "a",
      "plural": "economias",
      "pluralArticle": "as"
    }
  },
  {
    "key": "preco",
    "wordId": "general-vocabulary:noun:preco",
    "lemma": "preço",
    "partOfSpeech": "noun",
    "ru": "Цена",
    "example": {
      "pt": "O preço inclui a entrega.",
      "ru": "Цена включает доставку."
    },
    "note": "Сохраняем ç; plural preços. Цена покупки, а не ценность вещи для человека.",
    "noun": {
      "article": "o",
      "plural": "preços",
      "pluralArticle": "os"
    }
  },
  {
    "key": "alugar",
    "wordId": "general-vocabulary:verb:alugar",
    "lemma": "alugar",
    "partOfSpeech": "verb",
    "ru": "Арендовать",
    "example": {
      "pt": "Aluguei um carro por dois dias.",
      "ru": "Я арендовал машину на два дня."
    },
    "note": "Здесь взять вещь в аренду. Alugar также бывает сдавать в аренду; в этом примере говорящий — арендатор."
  },
  {
    "key": "aproveitar-use",
    "wordId": "general-vocabulary:verb:aproveitar",
    "lemma": "aproveitar",
    "partOfSpeech": "verb",
    "ru": "Пользоваться возможностью",
    "example": {
      "pt": "Aproveitei o desconto para comprar o livro.",
      "ru": "Я воспользовался скидкой, чтобы купить книгу."
    },
    "note": "Aproveitar algo — использовать возможность или пользу; прямое дополнение, без предлога de."
  },
  {
    "key": "aproveitar-enjoy",
    "wordId": "general-vocabulary:verb:aproveitar",
    "lemma": "aproveitar",
    "partOfSpeech": "verb",
    "ru": "Наслаждаться",
    "example": {
      "pt": "Aproveitámos o dia na praia.",
      "ru": "Мы насладились днём на пляже."
    },
    "note": "Здесь приятно провести время, получить удовольствие. Aproveitámos — pt-PT прошедшее время; не aproveitar-se de alguém — использовать человека."
  },
  {
    "key": "custar",
    "wordId": "general-vocabulary:verb:custar",
    "lemma": "custar",
    "partOfSpeech": "verb",
    "ru": "Стоить / иметь цену",
    "example": {
      "pt": "O bilhete custa cinco euros.",
      "ru": "Билет стоит пять евро."
    },
    "note": "Здесь денежная цена. Custa — единственное число, custam — множественное. Custar сообщает цену, valer — ценность."
  },
  {
    "key": "devolver",
    "wordId": "general-vocabulary:verb:devolver",
    "lemma": "devolver",
    "partOfSpeech": "verb",
    "ru": "Возвращать вещь",
    "example": {
      "pt": "Devolvi o livro à biblioteca.",
      "ru": "Я вернул книгу в библиотеку."
    },
    "note": "Devolver algo a alguém/a algum lugar — вернуть вещь получателю или туда, откуда её взяли; не voltar — возвращаться самому."
  },
  {
    "key": "entregar",
    "wordId": "general-vocabulary:verb:entregar",
    "lemma": "entregar",
    "partOfSpeech": "verb",
    "ru": "Доставлять / вручать",
    "example": {
      "pt": "O carteiro entregou a carta à cliente.",
      "ru": "Почтальон вручил письмо клиентке."
    },
    "note": "Entregar algo a alguém — передать вещь получателю. Доставка и вручение здесь описывают передачу вещи адресату."
  },
  {
    "key": "gastar",
    "wordId": "general-vocabulary:verb:gastar",
    "lemma": "gastar",
    "partOfSpeech": "verb",
    "ru": "Тратить",
    "example": {
      "pt": "Gastei dez euros no almoço.",
      "ru": "Я потратил десять евро на обед."
    },
    "note": "Gastar dinheiro em algo — тратить деньги на что-либо; no = em + o."
  },
  {
    "key": "investir",
    "wordId": "general-vocabulary:verb:investir",
    "lemma": "investir",
    "partOfSpeech": "verb",
    "ru": "Инвестировать / вкладывать",
    "example": {
      "pt": "A empresa investiu dinheiro numa nova loja.",
      "ru": "Компания вложила деньги в новый магазин."
    },
    "note": "Investir dinheiro em algo — вкладывать деньги во что-либо; numa = em + uma."
  },
  {
    "key": "marcar",
    "wordId": "general-vocabulary:verb:marcar",
    "lemma": "marcar",
    "partOfSpeech": "verb",
    "ru": "Назначать встречу",
    "example": {
      "pt": "Marquei uma reunião para sexta-feira.",
      "ru": "Я назначил встречу на пятницу."
    },
    "note": "Marcar uma reunião para + время — назначить встречу. Здесь не отмечать предмет и не забивать гол."
  },
  {
    "key": "poupar",
    "wordId": "general-vocabulary:verb:poupar",
    "lemma": "poupar",
    "partOfSpeech": "verb",
    "ru": "Экономить / сберегать",
    "example": {
      "pt": "Estou a poupar dinheiro para uma viagem.",
      "ru": "Я коплю деньги на поездку."
    },
    "note": "Poupar dinheiro para algo — сберегать деньги для цели; не избавлять кого-либо от чего-либо."
  },
  {
    "key": "reservar",
    "wordId": "general-vocabulary:verb:reservar",
    "lemma": "reservar",
    "partOfSpeech": "verb",
    "ru": "Бронировать",
    "example": {
      "pt": "Reservei uma mesa para duas pessoas.",
      "ru": "Я забронировал столик на двоих."
    },
    "note": "Reservar algo para alguém/uma hora — забронировать; здесь столик в ресторане."
  },
  {
    "key": "valer",
    "wordId": "general-vocabulary:verb:valer",
    "lemma": "valer",
    "partOfSpeech": "verb",
    "ru": "Иметь ценность",
    "example": {
      "pt": "Este livro vale muito para mim.",
      "ru": "Эта книга очень ценна для меня."
    },
    "note": "Здесь ценность вещи для человека, не цена покупки custar. Vale — форма третьего лица настоящего времени."
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const shoppingServiceCardId=(key:string)=>`study:shopping-service:${key}`;
export const shoppingServiceRu:Record<string,string>={};
export const shoppingServiceExamples:Example[]=shoppingServiceMeanings.map(row=>{
  const translationKey=`shopping-service.${row.key}.example.ru`;shoppingServiceRu[translationKey]=row.example.ru;
  return {...base,id:`example:shopping-service:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[shoppingServiceCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const shoppingServiceStudyItems:StudyItem[]=shoppingServiceMeanings.map((row):StudyItem=>{
  const translationKey=`shopping-service.${row.key}.ru`;shoppingServiceRu[translationKey]=row.ru;
  const common={...base,id:shoppingServiceCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:shopping-service:${row.key}`,cardEligible:true};
  const senseId=`sense:shopping-service:${row.key}`;
  if(row.partOfSpeech==="chunk")return {...common,target:{type:"chunk",chunkId:`chunk:shopping-service:${row.key}`},display:{type:"chunk",text:row.lemma,translationKey}};
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});

export const shoppingServiceChunks:Chunk[]=shoppingServiceMeanings.filter(row=>row.partOfSpeech==="chunk").map(row=>({...base,id:`chunk:shopping-service:${row.key}`,kind:"chunk",text:row.lemma,normalizedText:row.lemma.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey:`shopping-service.${row.key}.ru`,register:"neutral",exampleIds:[`example:shopping-service:${row.key}`]}));
const choiceIds=new Set(["general-vocabulary:noun:conta", "general-vocabulary:verb:aproveitar"]);
const targets=new Map(shoppingServiceMeanings.filter(row=>!choiceIds.has(row.wordId)).map(row=>[row.wordId,shoppingServiceCardId(row.key)]));
targets.set("general-vocabulary:noun:loja","study:noun-morphology:loja");
export const shoppingServiceCardTarget=(wordId:string)=>targets.get(wordId);
export const shoppingServiceFront=(row:ShoppingServiceMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;
