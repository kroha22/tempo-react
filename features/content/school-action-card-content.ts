import type {Chunk,Example,StudyItem} from "./types.ts";

/** Whole first-person school actions; source exercises and review owners remain stable. */
export const schoolActionCardWords = [
  {
    "key": "ja-acabei",
    "wordId": "quick:phrase:finished",
    "pt": "Já acabei.",
    "ru": "Я уже закончил / закончила.",
    "register": "neutral",
    "example": {
      "pt": "Já acabei o exercício. Posso guardar o caderno?",
      "ru": "Я уже закончил упражнение. Можно убрать тетрадь?"
    },
    "note": "Сообщение о завершённой работе: já — уже, acabei — закончил / закончила. Не конструкция acabar de о только что совершённом действии."
  },
  {
    "key": "vou-para-casa",
    "wordId": "quick:phrase:go-home",
    "pt": "Vou para casa.",
    "ru": "Я иду домой.",
    "register": "neutral",
    "example": {
      "pt": "A aula acabou. Vou para casa.",
      "ru": "Урок закончился. Я иду домой."
    },
    "note": "Сообщение о направлении: para casa — домой, без артикля. Не ir para a casa de alguém — идти к кому-то домой."
  },
  {
    "key": "vou-para-a-escola",
    "wordId": "quick:phrase:go-school",
    "pt": "Vou para a escola.",
    "ru": "Я иду в школу.",
    "register": "neutral",
    "example": {
      "pt": "Vou para a escola com a minha irmã.",
      "ru": "Я иду в школу с сестрой."
    },
    "note": "Сообщение о направлении: para a escola — в школу. Сам глагол ir не определяет, пешком человек идёт или едет."
  },
  {
    "key": "estou-a-ler",
    "wordId": "quick:phrase:reading",
    "pt": "Estou a ler.",
    "ru": "Я читаю.",
    "register": "neutral",
    "example": {
      "pt": "Estou a ler um texto sobre animais.",
      "ru": "Я читаю текст о животных."
    },
    "note": "Pt-PT estar a + инфинитив: действие происходит сейчас. Это не команда Lê o texto и не отдельный инфинитив ler."
  },
  {
    "key": "quero-brincar",
    "wordId": "quick:phrase:want-play",
    "pt": "Quero brincar.",
    "ru": "Я хочу поиграть.",
    "register": "neutral",
    "example": {
      "pt": "Quero brincar com os meus amigos no recreio.",
      "ru": "Я хочу поиграть с друзьями на перемене."
    },
    "note": "Quero выражает желание, не действие, уже происходящее сейчас. Brincar — играть, забавляться; для конкретного спорта или игры по правилам часто используется jogar."
  },
  {
    "key": "estou-a-escrever",
    "wordId": "quick:phrase:writing",
    "pt": "Estou a escrever.",
    "ru": "Я пишу.",
    "register": "neutral",
    "example": {
      "pt": "Estou a escrever a resposta no caderno.",
      "ru": "Я пишу ответ в тетради."
    },
    "note": "Действие в процессе: estou a escrever. Отличается от команды Escreve и завершённого Escrevi."
  },
  {
    "key": "arrumo-a-mochila",
    "wordId": "vocabulary:essential:arrumo-a-mochila",
    "pt": "Arrumo a mochila.",
    "ru": "Я собираю рюкзак.",
    "register": "neutral",
    "example": {
      "pt": "Arrumo a mochila antes de ir para a escola.",
      "ru": "Я собираю рюкзак перед тем, как идти в школу."
    },
    "note": "Здесь arrumar a mochila — складывать вещи в рюкзак, приводить его в порядок. Arrumo — первое лицо, не команда Arruma."
  },
  {
    "key": "estou-a-comer",
    "wordId": "vocabulary:essential:estou-a-comer",
    "pt": "Estou a comer.",
    "ru": "Я ем.",
    "register": "neutral",
    "example": {
      "pt": "Estou a comer uma maçã no intervalo.",
      "ru": "Я ем яблоко на перемене."
    },
    "note": "Pt-PT estar a + инфинитив описывает действие сейчас; это не общая привычка и не только название еды."
  },
  {
    "key": "estou-a-desenhar",
    "wordId": "vocabulary:essential:estou-a-desenhar",
    "pt": "Estou a desenhar.",
    "ru": "Я рисую.",
    "register": "neutral",
    "example": {
      "pt": "Estou a desenhar uma árvore no caderno.",
      "ru": "Я рисую дерево в тетради."
    },
    "note": "Desenhar — рисовать, создавать рисунок. Не путать с pintar o desenho — раскрашивать готовый рисунок в школьном задании."
  },
  {
    "key": "estou-a-estudar",
    "wordId": "vocabulary:essential:estou-a-estudar",
    "pt": "Estou a estudar.",
    "ru": "Я учусь.",
    "register": "neutral",
    "example": {
      "pt": "Estou a estudar português para o teste de amanhã.",
      "ru": "Я занимаюсь португальским к завтрашнему тесту."
    },
    "note": "Действие в процессе: сейчас учусь или занимаюсь. Это не только сообщение о статусе школьника или студента."
  },
  {
    "key": "lavo-as-maos",
    "wordId": "vocabulary:essential:lavo-as-maos",
    "pt": "Lavo as mãos.",
    "ru": "Я мою руки.",
    "register": "neutral",
    "example": {
      "pt": "Lavo as mãos antes de comer.",
      "ru": "Я мою руки перед едой."
    },
    "note": "Сообщение от первого лица; as mãos — руки. При названии частей тела здесь используется определённый артикль; не команда Lava."
  },
  {
    "key": "vou-ao-recreio",
    "wordId": "vocabulary:essential:vou-ao-recreio",
    "pt": "Vou ao recreio.",
    "ru": "Я иду на перемену.",
    "register": "neutral",
    "example": {
      "pt": "A aula terminou. Vou ao recreio brincar com os meus colegas.",
      "ru": "Урок закончился. Я иду на перемену играть с одноклассниками."
    },
    "note": "В школьном контексте ir ao recreio — выйти на перемену, к месту отдыха и игр. Ao = a + o; не passeio — прогулка вообще."
  }
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const schoolActionCardId=(key:string)=>`study:school-action:${key}`;
const targets=new Map<string,string>(schoolActionCardWords.map(row=>[row.wordId,schoolActionCardId(row.key)]));
export const schoolActionCardTarget=(wordId:string)=>targets.get(wordId);
export const schoolActionRu:Record<string,string>={};
export const schoolActionChunks:Chunk[]=schoolActionCardWords.map(row=>{
  const glossKey=`school-action.${row.key}.ru`;schoolActionRu[glossKey]=row.ru;
  return {...base,id:`chunk:school-action:${row.key}`,kind:"chunk",text:row.pt,normalizedText:row.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey,register:row.register,exampleIds:[`example:school-action:${row.key}`]};
});
export const schoolActionExamples:Example[]=schoolActionCardWords.map(row=>{
  const translationKey=`school-action.${row.key}.example.ru`;schoolActionRu[translationKey]=row.example.ru;
  return {...base,id:`example:school-action:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[schoolActionCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const schoolActionStudyItems:StudyItem[]=schoolActionCardWords.map(row=>({...base,id:schoolActionCardId(row.key),kind:"study-item",target:{type:"chunk",chunkId:`chunk:school-action:${row.key}`},display:{type:"chunk",text:row.pt,translationKey:`school-action.${row.key}.ru`},defaultExampleId:`example:school-action:${row.key}`,cardEligible:true}));
