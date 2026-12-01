import type {Chunk,Example,OtherWordClass,StudyItem} from "./types.ts";

type ReadingContrastMeaning={key:string;wordId:string;lemma:string;partOfSpeech:"noun"|"verb"|"chunk"|OtherWordClass;ru:string;example:{pt:string;ru:string};note:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"};forms?:string};
/** Explicit lexical senses; phonics answers and source IDs remain unchanged. */
export const readingContrastMeanings:readonly ReadingContrastMeaning[]=[
  {
    "key": "banho",
    "wordId": "phonics-word:banho",
    "lemma": "banho",
    "partOfSpeech": "noun",
    "ru": "Купание / принятие ванны",
    "example": {
      "pt": "Tomo banho de manhã.",
      "ru": "Я принимаю душ по утрам."
    },
    "note": "Tomar banho — мыться, принимать душ или ванну; в этой конструкции banho без артикля. Это не casa de banho — туалет/ванная комната.",
    "noun": {
      "article": "o",
      "plural": "banhos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "barata-insect",
    "wordId": "phonics-word:barata",
    "lemma": "barata",
    "partOfSpeech": "noun",
    "ru": "Таракан",
    "example": {
      "pt": "Vi uma barata na cozinha.",
      "ru": "Я увидел таракана на кухне."
    },
    "note": "Существительное женского рода: таракан. Отдельно от barata — женской формы прилагательного barato, недорогой.",
    "noun": {
      "article": "a",
      "plural": "baratas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "barraca",
    "wordId": "phonics-word:barraca",
    "lemma": "barraca",
    "partOfSpeech": "noun",
    "ru": "Палатка",
    "example": {
      "pt": "Montámos a barraca perto do rio.",
      "ru": "Мы поставили палатку у реки."
    },
    "note": "Здесь палатка для ночёвки; сохраняем rr и pt-PT montámos.",
    "noun": {
      "article": "a",
      "plural": "barracas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "bloco",
    "wordId": "phonics-word:bloco",
    "lemma": "bloco",
    "partOfSpeech": "noun",
    "ru": "Блок",
    "example": {
      "pt": "A criança construiu uma torre com blocos de madeira.",
      "ru": "Ребёнок построил башню из деревянных блоков."
    },
    "note": "Здесь твёрдый блок или деталь, например из дерева. Не записная книжка bloco de notas.",
    "noun": {
      "article": "o",
      "plural": "blocos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "cachorro",
    "wordId": "phonics-word:cachorro",
    "lemma": "cachorro",
    "partOfSpeech": "noun",
    "ru": "Щенок",
    "example": {
      "pt": "O cachorro dorme ao lado da mãe.",
      "ru": "Щенок спит рядом с матерью."
    },
    "note": "Здесь pt-PT: молодой пёс, щенок. Не общее бразильское употребление cachorro для собаки любого возраста.",
    "noun": {
      "article": "o",
      "plural": "cachorros",
      "pluralArticle": "os"
    }
  },
  {
    "key": "claro",
    "wordId": "phonics-word:claro",
    "lemma": "claro",
    "partOfSpeech": "adjective",
    "ru": "Светлый",
    "example": {
      "pt": "A parede é clara e o chão é claro.",
      "ru": "Стена светлая, и пол светлый."
    },
    "note": "Здесь светлый цвет. Не понятный и не ответ Claro! — конечно.",
    "forms": "claro / clara — claros / claras"
  },
  {
    "key": "cravo-flower",
    "wordId": "phonics-word:cravo",
    "lemma": "cravo",
    "partOfSpeech": "noun",
    "ru": "Гвоздика — цветок",
    "example": {
      "pt": "O cravo vermelho está no vaso.",
      "ru": "Красная гвоздика стоит в вазе."
    },
    "note": "Здесь цветок гвоздики, не пряность.",
    "noun": {
      "article": "o",
      "plural": "cravos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "cravo-spice",
    "wordId": "phonics-word:cravo",
    "lemma": "cravo",
    "partOfSpeech": "noun",
    "ru": "Гвоздика — пряность",
    "example": {
      "pt": "Acrescentei um cravo à compota.",
      "ru": "Я добавил одну гвоздичку в варенье."
    },
    "note": "Здесь ароматная пряность, также cravo-da-índia или cravinho в pt-PT. Не цветок в вазе.",
    "noun": {
      "article": "o",
      "plural": "cravos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "dez",
    "wordId": "phonics-word:dez",
    "lemma": "dez",
    "partOfSpeech": "determiner",
    "ru": "Десять",
    "example": {
      "pt": "A caixa tem dez lápis.",
      "ru": "В коробке десять карандашей."
    },
    "note": "Числительное обозначает количество десять при существительном; не изменяется по роду."
  },
  {
    "key": "dragao",
    "wordId": "phonics-word:dragão",
    "lemma": "dragão",
    "partOfSpeech": "noun",
    "ru": "Дракон",
    "example": {
      "pt": "O dragão aparece no livro.",
      "ru": "Дракон появляется в книге."
    },
    "note": "Вымышленное существо; сохраняем ão и plural dragões.",
    "noun": {
      "article": "o",
      "plural": "dragões",
      "pluralArticle": "os"
    }
  },
  {
    "key": "fixo",
    "wordId": "phonics-word:fixo",
    "lemma": "fixo",
    "partOfSpeech": "adjective",
    "ru": "Неподвижный / закреплённый",
    "example": {
      "pt": "O suporte fica fixo na parede.",
      "ru": "Крепление неподвижно закреплено на стене."
    },
    "note": "Здесь закреплённый, не движущийся предмет; не отдельное значение постоянного расписания.",
    "forms": "fixo / fixa — fixos / fixas"
  },
  {
    "key": "fruta",
    "wordId": "phonics-word:fruta",
    "lemma": "fruta",
    "partOfSpeech": "noun",
    "ru": "Фрукт / фрукты",
    "example": {
      "pt": "Comemos fruta depois do almoço.",
      "ru": "После обеда мы едим фрукты."
    },
    "note": "Fruta часто обозначает фрукты собирательно и согласуется в единственном числе. Frutas — отдельные виды или плоды.",
    "noun": {
      "article": "a",
      "plural": "frutas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "garrafa",
    "wordId": "phonics-word:garrafa",
    "lemma": "garrafa",
    "partOfSpeech": "noun",
    "ru": "Бутылка",
    "example": {
      "pt": "A garrafa está cheia de água.",
      "ru": "Бутылка полна воды."
    },
    "note": "Существительное женского рода; rr сохраняется.",
    "noun": {
      "article": "a",
      "plural": "garrafas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "gema",
    "wordId": "phonics-word:gema",
    "lemma": "gema",
    "partOfSpeech": "noun",
    "ru": "Желток",
    "example": {
      "pt": "A gema do ovo é amarela.",
      "ru": "Желток яйца жёлтый."
    },
    "note": "Здесь яичный желток, не драгоценный камень.",
    "noun": {
      "article": "a",
      "plural": "gemas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "gigante",
    "wordId": "phonics-word:gigante",
    "lemma": "gigante",
    "partOfSpeech": "noun",
    "ru": "Великан",
    "example": {
      "pt": "O gigante vive numa história.",
      "ru": "Великан живёт в сказке."
    },
    "note": "Здесь существительное: великан. Не прилагательное gigante — огромный.",
    "noun": {
      "article": "o",
      "plural": "gigantes",
      "pluralArticle": "os"
    }
  },
  {
    "key": "globo",
    "wordId": "phonics-word:globo",
    "lemma": "globo",
    "partOfSpeech": "noun",
    "ru": "Глобус",
    "example": {
      "pt": "O globo mostra os continentes.",
      "ru": "Глобус показывает континенты."
    },
    "note": "Здесь модель Земли, globo terrestre; не любой шар.",
    "noun": {
      "article": "o",
      "plural": "globos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "grilo",
    "wordId": "phonics-word:grilo",
    "lemma": "grilo",
    "partOfSpeech": "noun",
    "ru": "Сверчок",
    "example": {
      "pt": "Ouço um grilo no jardim.",
      "ru": "Я слышу сверчка в саду."
    },
    "note": "Здесь насекомое; существительное мужского рода.",
    "noun": {
      "article": "o",
      "plural": "grilos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "guia",
    "wordId": "phonics-word:guia",
    "lemma": "guia",
    "partOfSpeech": "noun",
    "ru": "Гид / экскурсовод",
    "example": {
      "pt": "O guia mostra a cidade aos visitantes.",
      "ru": "Гид показывает город посетителям."
    },
    "note": "Здесь человек: o guia — os guias; a guia — as guias для женщины. Не путеводитель или инструкция.",
    "noun": {
      "article": "o",
      "plural": "guias",
      "pluralArticle": "os"
    }
  },
  {
    "key": "laco",
    "wordId": "phonics-word:laço",
    "lemma": "laço",
    "partOfSpeech": "noun",
    "ru": "Бант",
    "example": {
      "pt": "O presente tem um laço azul.",
      "ru": "На подарке синий бант."
    },
    "note": "Здесь бант из ленты; сохраняем ç.",
    "noun": {
      "article": "o",
      "plural": "laços",
      "pluralArticle": "os"
    }
  },
  {
    "key": "milho",
    "wordId": "phonics-word:milho",
    "lemma": "milho",
    "partOfSpeech": "noun",
    "ru": "Кукуруза",
    "example": {
      "pt": "Há milho na panela.",
      "ru": "В кастрюле есть кукуруза."
    },
    "note": "Как пища обычно единственное число. Milhos — отдельные сорта или посевы; не обычный счёт зёрен.",
    "noun": {
      "article": "o",
      "plural": "milhos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "maximo",
    "wordId": "phonics-word:máximo",
    "lemma": "máximo",
    "partOfSpeech": "adjective",
    "ru": "Максимальный",
    "example": {
      "pt": "A temperatura máxima está indicada no mapa.",
      "ru": "Максимальная температура указана на карте."
    },
    "note": "Сохраняем ударение в máximo; формы согласуются с существительным.",
    "forms": "máximo / máxima — máximos / máximas"
  },
  {
    "key": "planta",
    "wordId": "phonics-word:planta",
    "lemma": "planta",
    "partOfSpeech": "noun",
    "ru": "Растение",
    "example": {
      "pt": "A planta precisa de luz.",
      "ru": "Растению нужен свет."
    },
    "note": "Здесь живое растение; не план здания и не форма глагола plantar.",
    "noun": {
      "article": "a",
      "plural": "plantas",
      "pluralArticle": "as"
    }
  },
  {
    "key": "sombra",
    "wordId": "phonics-word:sombra",
    "lemma": "sombra",
    "partOfSpeech": "noun",
    "ru": "Тень",
    "example": {
      "pt": "A árvore dá sombra.",
      "ru": "Дерево даёт тень."
    },
    "note": "Здесь участок, куда не попадает прямой свет; не оттенок косметики.",
    "noun": {
      "article": "a",
      "plural": "sombras",
      "pluralArticle": "as"
    }
  },
  {
    "key": "terra-soil",
    "wordId": "phonics-word:terra",
    "lemma": "terra",
    "partOfSpeech": "noun",
    "ru": "Земля / почва",
    "example": {
      "pt": "A terra do vaso está húmida.",
      "ru": "Земля в горшке влажная."
    },
    "note": "Здесь почва, обычно единственное число; terras — участки или земли. Не название планеты.",
    "noun": {
      "article": "a",
      "plural": "terras",
      "pluralArticle": "as"
    }
  },
  {
    "key": "terra-planet",
    "wordId": "phonics-word:terra",
    "lemma": "a Terra",
    "partOfSpeech": "chunk",
    "ru": "Земля — планета",
    "example": {
      "pt": "A Terra gira à volta do Sol.",
      "ru": "Земля вращается вокруг Солнца."
    },
    "note": "Собственное название планеты с заглавной буквы и артиклем a. У этого названия не учим счётное множественное число; сохраняем a Terra целиком."
  },
  {
    "key": "tres",
    "wordId": "phonics-word:três",
    "lemma": "três",
    "partOfSpeech": "determiner",
    "ru": "Три",
    "example": {
      "pt": "Tenho três livros na mochila.",
      "ru": "У меня в рюкзаке три книги."
    },
    "note": "Количественное числительное при существительном; не изменяется по роду. Сохраняем ударение в três."
  },
  {
    "key": "caro",
    "wordId": "prep-keyword:r-rr:0",
    "lemma": "caro",
    "partOfSpeech": "adjective",
    "ru": "Дорогой / недешёвый",
    "example": {
      "pt": "Este livro é caro.",
      "ru": "Эта книга дорогая."
    },
    "note": "Здесь высокая цена, не дорогой друг. Caro с одним r и carro — машина с rr — разные слова.",
    "forms": "caro / cara — caros / caras"
  },
  {
    "key": "proximo",
    "wordId": "prep-keyword:x-sounds:2",
    "lemma": "próximo",
    "partOfSpeech": "adjective",
    "ru": "Следующий",
    "example": {
      "pt": "A próxima aula é amanhã.",
      "ru": "Следующий урок завтра."
    },
    "note": "Здесь следующий по порядку; не близкий по расстоянию. Сохраняем ó.",
    "forms": "próximo / próxima — próximos / próximas"
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const readingContrastCardId=(key:string)=>`study:reading-contrast:${key}`;
export const readingContrastRu:Record<string,string>={};
export const readingContrastExamples:Example[]=readingContrastMeanings.map(row=>{
  const translationKey=`reading-contrast.${row.key}.example.ru`;readingContrastRu[translationKey]=row.example.ru;
  return {...base,id:`example:reading-contrast:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[readingContrastCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const readingContrastStudyItems:StudyItem[]=readingContrastMeanings.map((row):StudyItem=>{
  const translationKey=`reading-contrast.${row.key}.ru`;readingContrastRu[translationKey]=row.ru;
  const common={...base,id:readingContrastCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:reading-contrast:${row.key}`,cardEligible:true};
  const senseId=`sense:reading-contrast:${row.key}`;
  if(row.partOfSpeech==="chunk")return {...common,target:{type:"chunk",chunkId:`chunk:reading-contrast:${row.key}`},display:{type:"chunk",text:row.lemma,translationKey}};
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});

export const readingContrastChunks:Chunk[]=readingContrastMeanings.filter(row=>row.partOfSpeech==="chunk").map(row=>({...base,id:`chunk:reading-contrast:${row.key}`,kind:"chunk",text:row.lemma,normalizedText:row.lemma.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey:`reading-contrast.${row.key}.ru`,register:"neutral",exampleIds:[`example:reading-contrast:${row.key}`]}));
const choiceIds=new Set(["phonics-word:cravo", "phonics-word:terra"]);
const targets=new Map(readingContrastMeanings.filter(row=>!choiceIds.has(row.wordId)).map(row=>[row.wordId,readingContrastCardId(row.key)]));
targets.set("phonics-word:ameixa","study:noun-morphology:ameixa");
targets.set("phonics-word:azul","study:color:azul");
targets.set("phonics-word:camisa","study:noun-morphology:camisa");
targets.set("phonics-word:exemplo","study:study-decision:exemplo");
targets.set("phonics-word:guerra","study:action-change:guerra");
targets.set("phonics-word:mundo","study:movement-travel:mundo");
export const readingContrastCardTarget=(wordId:string)=>targets.get(wordId);
export const readingContrastFront=(row:ReadingContrastMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.forms??row.lemma;
