import type {Chunk,Example,StudyItem} from "./types.ts";
type CooperationMeaning={key:string;wordId:string;lemma:string;partOfSpeech:"noun"|"chunk";ru:string;example:{pt:string;ru:string};note:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"}};
/** Explicit bridges for whole cooperation replies and the dialogue noun. */
export const cooperationMeanings:readonly CooperationMeaning[]=[
  {
    "key": "dialogue",
    "wordId": "vocabulary:cooperation:dialogue",
    "lemma": "diálogo",
    "partOfSpeech": "noun",
    "ru": "Диалог",
    "example": {
      "pt": "O diálogo ajuda a resolver o problema.",
      "ru": "Диалог помогает решить проблему."
    },
    "note": "Здесь разговор и обмен мнениями для взаимопонимания; сохраняем ударение в diálogo.",
    "noun": {
      "article": "o",
      "plural": "diálogos",
      "pluralArticle": "os"
    }
  },
  {
    "key": "calm",
    "wordId": "vocabulary:cooperation:calm",
    "lemma": "Vamos falar com calma.",
    "partOfSpeech": "chunk",
    "ru": "Давай поговорим спокойно.",
    "example": {
      "pt": "Vamos falar com calma sobre este problema.",
      "ru": "Давай спокойно поговорим об этой проблеме."
    },
    "note": "Целое предложение совместного действия: vamos + infinitivo. Com calma — спокойно; это не отдельная карточка falar или calmo."
  },
  {
    "key": "dislike",
    "wordId": "vocabulary:cooperation:dislike",
    "lemma": "Não gosto disso.",
    "partOfSpeech": "chunk",
    "ru": "Мне это не нравится.",
    "example": {
      "pt": "Não gosto disso; prefiro outra solução.",
      "ru": "Мне это не нравится; я предпочитаю другое решение."
    },
    "note": "Gosto — первое лицо единственного числа gostar. Disso = de + isso; сохраняем всю реплику несогласия."
  },
  {
    "key": "share",
    "wordId": "vocabulary:cooperation:share",
    "lemma": "Podemos partilhar.",
    "partOfSpeech": "chunk",
    "ru": "Мы можем поделиться.",
    "example": {
      "pt": "Podemos partilhar os materiais.",
      "ru": "Мы можем поделиться материалами."
    },
    "note": "Здесь совместное использование материалов. Podemos — мы можем; сохраняем целую реплику, а не инфинитив partilhar."
  },
  {
    "key": "stop",
    "wordId": "vocabulary:cooperation:stop",
    "lemma": "Podes parar, por favor?",
    "partOfSpeech": "chunk",
    "ru": "Можешь остановиться, пожалуйста?",
    "example": {
      "pt": "Podes parar de fazer barulho, por favor?",
      "ru": "Можешь перестать шуметь, пожалуйста?"
    },
    "note": "Вопрос к одному человеку на tu: podes + infinitivo. Это просьба, не форма повелительного наклонения."
  },
  {
    "key": "your-turn",
    "wordId": "vocabulary:cooperation:your-turn",
    "lemma": "É a tua vez.",
    "partOfSpeech": "chunk",
    "ru": "Твоя очередь.",
    "example": {
      "pt": "Agora é a tua vez de falar.",
      "ru": "Теперь твоя очередь говорить."
    },
    "note": "Целая реплика для передачи очереди. Tua относится к женскому существительному vez; обращение на tu."
  }
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const cooperationCardId=(key:string)=>`study:cooperation:${key}`;
export const cooperationRu:Record<string,string>={};
export const cooperationExamples:Example[]=cooperationMeanings.map(row=>{
  const translationKey=`cooperation.${row.key}.example.ru`;cooperationRu[translationKey]=row.example.ru;
  return {...base,id:`example:cooperation:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[cooperationCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const cooperationStudyItems:StudyItem[]=cooperationMeanings.map((row):StudyItem=>{
  const translationKey=`cooperation.${row.key}.ru`;cooperationRu[translationKey]=row.ru;
  const common={...base,id:cooperationCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:cooperation:${row.key}`,cardEligible:true};
  const senseId=`sense:cooperation:${row.key}`;
  if(row.partOfSpeech==="chunk")return {...common,target:{type:"chunk",chunkId:`chunk:cooperation:${row.key}`},display:{type:"chunk",text:row.lemma,translationKey}};
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  throw new Error(`Unsupported cooperation type: ${row.key}`);
});

export const cooperationChunks:Chunk[]=cooperationMeanings.filter(row=>row.partOfSpeech==="chunk").map(row=>({...base,id:`chunk:cooperation:${row.key}`,kind:"chunk",text:row.lemma,normalizedText:row.lemma.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey:`cooperation.${row.key}.ru`,register:"neutral",exampleIds:[`example:cooperation:${row.key}`]}));
const targets=new Map(cooperationMeanings.map(row=>[row.wordId,cooperationCardId(row.key)]));
export const cooperationCardTarget=(wordId:string)=>targets.get(wordId);
export const cooperationFront=(row:CooperationMeaning)=>row.noun?`${row.noun.article} ${row.lemma} — ${row.noun.pluralArticle} ${row.noun.plural}`:row.lemma;
