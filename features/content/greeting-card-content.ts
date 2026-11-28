import type {Chunk,Example,StudyItem} from "./types.ts";

/** Reviewed whole expressions. Identity is explicit and independent of punctuation or translation. */
export const greetingCardWords = [
  {key:"bom-dia",wordId:"greetings:hello:phrase:bom-dia",pt:"Bom dia!",ru:"Доброе утро! / Добрый день!",example:{pt:"Bom dia, Ana!",ru:"Доброе утро, Ана!"},note:"Приветствие в первой половине дня."},
  {key:"boa-tarde",wordId:"greetings:hello:phrase:boa-tarde",pt:"Boa tarde!",ru:"Добрый день!",example:{pt:"Boa tarde, senhor Silva!",ru:"Добрый день, господин Силва!"},note:"Приветствие после полудня."},
  {key:"boa-noite",wordId:"greetings:hello:phrase:boa-noite",pt:"Boa noite!",ru:"Добрый вечер! / Спокойной ночи!",example:{pt:"Boa noite, até amanhã!",ru:"Спокойной ночи, до завтра!"},note:"Вечернее приветствие, прощание вечером или пожелание перед сном. Это одна речевая формула."},
  {key:"adeus",wordId:"greetings:goodbye:phrase:adeus",pt:"Adeus!",ru:"До свидания! / Пока!",example:{pt:"Adeus, boa viagem!",ru:"До свидания, счастливого пути!"},note:"Прощание без указания времени следующей встречи."},
  {key:"ate-logo",wordId:"greetings:goodbye:phrase:ate-logo",pt:"Até logo!",ru:"До скорого!",example:{pt:"Até logo, vemos-nos à tarde!",ru:"До скорого, увидимся днём!"},note:"Обычно при ожидании встречи позже в тот же день."},
  {key:"ate-amanha",wordId:"greetings:goodbye:phrase:ate-amanha",pt:"Até amanhã!",ru:"До завтра!",example:{pt:"Até amanhã, a aula começa às nove!",ru:"До завтра, урок начинается в девять!"},note:"Прощание до следующего дня."},
  {key:"bom-fim-de-semana",wordId:"greetings:goodbye:phrase:bom-fim-de-semana",pt:"Bom fim de semana!",ru:"Хороших выходных!",example:{pt:"Bom fim de semana, até segunda!",ru:"Хороших выходных, до понедельника!"},note:"Пожелание перед выходными."},
  {key:"ola-tudo-bem",wordId:"vocabulary:essential:ola-tudo-bem",pt:"Olá, tudo bem?",ru:"Привет, как дела?",example:{pt:"Olá, tudo bem? Sim, obrigado!",ru:"Привет, как дела? Хорошо, спасибо!"},note:"Целое приветствие с вопросом; отдельные Olá и Tudo bem? сохраняют собственные цели."},
  {key:"ate-ja",wordId:"vocabulary:essential:ate-ja",pt:"Até já!",ru:"До скорой встречи (совсем скоро)!",example:{pt:"Vou à loja e volto já. Até já!",ru:"Я схожу в магазин и сейчас вернусь. До скорого!"},note:"Следующая встреча ожидается очень скоро; отдельно от Até logo."},
  {key:"boa-semana",wordId:"vocabulary:essential:boa-semana",pt:"Boa semana!",ru:"Хорошей недели!",example:{pt:"Boa semana e bom trabalho!",ru:"Хорошей недели и удачной работы!"},note:"Пожелание на неделю."},
  {key:"boas-ferias",wordId:"vocabulary:essential:boas-ferias",pt:"Boas férias!",ru:"Хорошего отпуска! / Хороших каникул!",example:{pt:"Boas férias, aproveita a praia!",ru:"Хорошего отпуска, наслаждайся пляжем!"},note:"Формула целиком; férias употребляется во множественном числе."},
  {key:"boas-festas",wordId:"vocabulary:essential:boas-festas",pt:"Boas festas!",ru:"С праздниками!",example:{pt:"Boas festas e feliz Ano Novo!",ru:"С праздниками и счастливого Нового года!"},note:"Праздничное пожелание, в частности на Рождество и Новый год."},
  {key:"ate-a-proxima",wordId:"vocabulary:essential:ate-a-proxima",pt:"Até à próxima!",ru:"До следующей встречи!",example:{pt:"Gostei da conversa. Até à próxima!",ru:"Мне понравился разговор. До следующей встречи!"},note:"До следующего раза, без точной даты; сохраняем написание pt-PT с à."},
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const greetingCardId=(key:string)=>`study:greeting:${key}`;
const targets=new Map<string,string>(greetingCardWords.map(row=>[row.wordId,greetingCardId(row.key)]));
export const greetingCardTarget=(wordId:string)=>targets.get(wordId);
export const greetingRu:Record<string,string>={};
export const greetingChunks:Chunk[]=greetingCardWords.map(row=>{
  const glossKey=`greeting.${row.key}.ru`;greetingRu[glossKey]=row.ru;
  return {...base,id:`chunk:greeting:${row.key}`,kind:"chunk",text:row.pt,normalizedText:row.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey,register:"neutral",exampleIds:[`example:greeting:${row.key}`]};
});
export const greetingExamples:Example[]=greetingCardWords.map(row=>{
  const translationKey=`greeting.${row.key}.example.ru`;greetingRu[translationKey]=row.example.ru;
  return {...base,id:`example:greeting:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[greetingCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const greetingStudyItems:StudyItem[]=greetingCardWords.map(row=>({...base,id:greetingCardId(row.key),kind:"study-item",target:{type:"chunk",chunkId:`chunk:greeting:${row.key}`},display:{type:"chunk",text:row.pt,translationKey:`greeting.${row.key}.ru`},defaultExampleId:`example:greeting:${row.key}`,cardEligible:true}));
