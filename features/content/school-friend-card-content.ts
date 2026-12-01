import type {Chunk,Example,StudyItem} from "./types.ts";

/** Whole peer invitations and game replies; the previously linked outra vez keeps its owner. */
export const schoolFriendCardWords = [
  {
    "key": "vem-brincar",
    "wordId": "quick:phrase:come-play",
    "pt": "Vem brincar!",
    "ru": "Приходи поиграть!",
    "register": "informal",
    "example": {
      "pt": "Vem brincar connosco no jardim!",
      "ru": "Приходи поиграть с нами в саду!"
    },
    "note": "Приглашение одному человеку на tu: vem от vir. Это не вопрос о желании и не форма vêm — они приходят."
  },
  {
    "key": "podes-ajudar-me",
    "wordId": "quick:phrase:help-friend",
    "pt": "Podes ajudar-me?",
    "ru": "Можешь мне помочь?",
    "register": "informal",
    "example": {
      "pt": "Podes ajudar-me a montar este puzzle?",
      "ru": "Можешь помочь мне собрать этот пазл?"
    },
    "note": "Просьба знакомому на tu: podes. Вежливая форма Pode ajudar-me? обращается к собеседнику иначе."
  },
  {
    "key": "e-a-minha-vez",
    "wordId": "quick:phrase:my-turn",
    "pt": "É a minha vez.",
    "ru": "Моя очередь.",
    "register": "neutral",
    "example": {
      "pt": "É a minha vez de lançar o dado.",
      "ru": "Моя очередь бросать кубик."
    },
    "note": "Vez здесь означает очередь участника игры; не отдельный случай или раз. Фраза от первого лица."
  },
  {
    "key": "abre-por-favor",
    "wordId": "quick:phrase:open-friend",
    "pt": "Abre, por favor.",
    "ru": "Открой, пожалуйста.",
    "register": "informal",
    "example": {
      "pt": "Abre a caixa do jogo, por favor.",
      "ru": "Открой коробку с игрой, пожалуйста."
    },
    "note": "Просьба одному человеку на tu: abre от abrir. Не вежливое Abra, por favor.; предмет уточняется в ситуации."
  },
  {
    "key": "queres-brincar",
    "wordId": "quick:phrase:play-question",
    "pt": "Queres brincar?",
    "ru": "Хочешь поиграть?",
    "register": "informal",
    "example": {
      "pt": "Queres brincar comigo no recreio?",
      "ru": "Хочешь поиграть со мной на перемене?"
    },
    "note": "Вопрос о желании одного собеседника: queres. Не собственное желание Quero brincar и не команда."
  },
  {
    "key": "vamos-juntos",
    "wordId": "quick:phrase:together",
    "pt": "Vamos juntos!",
    "ru": "Пойдём вместе!",
    "register": "neutral",
    "example": {
      "pt": "Vamos juntos para o recreio!",
      "ru": "Пойдём вместе на перемену!"
    },
    "note": "Здесь предложение идти вместе. Juntos относится к тем, кто пойдёт вместе: для группы девочек — juntas."
  },
  {
    "key": "espera-por-favor",
    "wordId": "quick:phrase:wait-friend",
    "pt": "Espera, por favor.",
    "ru": "Подожди, пожалуйста.",
    "register": "informal",
    "example": {
      "pt": "Espera aqui, por favor. Vou buscar o jogo.",
      "ru": "Подожди здесь, пожалуйста. Я схожу за игрой."
    },
    "note": "Просьба одному человеку на tu: espera от esperar. Не вежливое Espere, por favor. и не сообщение о надежде."
  },
  {
    "key": "muito-bem",
    "wordId": "quick:phrase:well-done",
    "pt": "Muito bem!",
    "ru": "Молодец! / Отлично!",
    "register": "neutral",
    "example": {
      "pt": "Muito bem! Conseguiste montar o puzzle.",
      "ru": "Отлично! Тебе удалось собрать пазл."
    },
    "note": "Здесь похвала за действие: молодец, отлично. Форма не меняется по полу собеседника; не описание самочувствия."
  },
  {
    "key": "ganhei",
    "wordId": "quick:phrase:won",
    "pt": "Ganhei!",
    "ru": "Я выиграл / выиграла!",
    "register": "neutral",
    "example": {
      "pt": "Ganhei! Tenho mais pontos.",
      "ru": "Я выиграл! У меня больше очков."
    },
    "note": "В этом контексте победа в игре: ganhei — прошедшее время, первое лицо. Не заработок денег и не команда."
  },
  {
    "key": "agora-es-tu",
    "wordId": "vocabulary:essential:agora-es-tu",
    "pt": "Agora és tu!",
    "ru": "Теперь ты!",
    "register": "informal",
    "example": {
      "pt": "Eu já joguei. Agora és tu!",
      "ru": "Я уже сделал ход. Теперь ты!"
    },
    "note": "Передаём ход одному собеседнику на tu. Здесь его очередь, в отличие от É a minha vez — моя очередь."
  },
  {
    "key": "espera-pela-tua-vez",
    "wordId": "vocabulary:essential:espera-pela-tua-vez",
    "pt": "Espera pela tua vez.",
    "ru": "Дождись своей очереди.",
    "register": "informal",
    "example": {
      "pt": "Espera pela tua vez antes de lançar o dado.",
      "ru": "Дождись своей очереди, прежде чем бросать кубик."
    },
    "note": "Указание на tu: ждать своей очереди. Pela = por + a; отличается от общего Espera, por favor."
  },
  {
    "key": "quais-sao-as-regras",
    "wordId": "vocabulary:essential:quais-sao-as-regras",
    "pt": "Quais são as regras?",
    "ru": "Какие правила?",
    "register": "neutral",
    "example": {
      "pt": "Quais são as regras deste jogo?",
      "ru": "Какие правила у этой игры?"
    },
    "note": "Вопрос о правилах игры во множественном числе: quais são. Не вопрос о том, кто начинает."
  },
  {
    "key": "quem-comeca",
    "wordId": "vocabulary:essential:quem-comeca",
    "pt": "Quem começa?",
    "ru": "Кто начинает?",
    "register": "neutral",
    "example": {
      "pt": "Quem começa a jogar? Podemos tirar à sorte.",
      "ru": "Кто начинает играть? Можем решить жребием."
    },
    "note": "Вопрос о первом участнике: quem começa. С quem используется третье лицо единственного числа; сохраняем ç."
  },
  {
    "key": "queres-ser-meu-amigo",
    "wordId": "vocabulary:essential:queres-ser-meu-amigo",
    "pt": "Queres ser meu amigo?",
    "ru": "Хочешь быть моим другом?",
    "register": "informal",
    "example": {
      "pt": "Queres ser meu amigo? Podemos brincar juntos.",
      "ru": "Хочешь быть моим другом? Мы можем играть вместе."
    },
    "note": "Вопрос одному мальчику или мужчине на tu: meu amigo. Род amigo относится к тому, кого приглашают дружить, а не к говорящему."
  },
  {
    "key": "queres-ser-minha-amiga",
    "wordId": "vocabulary:essential:queres-ser-minha-amiga",
    "pt": "Queres ser minha amiga?",
    "ru": "Хочешь быть моей подругой?",
    "register": "informal",
    "example": {
      "pt": "Queres ser minha amiga? Podemos brincar no recreio.",
      "ru": "Хочешь быть моей подругой? Мы можем играть на перемене."
    },
    "note": "Вопрос одной девочке или женщине на tu: minha amiga. Род amiga относится к собеседнице; пол говорящего не определяет эту форму."
  },
  {
    "key": "queres-vir-comigo",
    "wordId": "vocabulary:essential:queres-vir-comigo",
    "pt": "Queres vir comigo?",
    "ru": "Хочешь пойти со мной?",
    "register": "informal",
    "example": {
      "pt": "Queres vir comigo buscar a bola?",
      "ru": "Хочешь пойти со мной за мячом?"
    },
    "note": "Приглашение одному собеседнику на tu; comigo — со мной. Не утверждение, что мы уже идём вместе."
  },
  {
    "key": "senta-te-aqui",
    "wordId": "vocabulary:essential:senta-te-aqui",
    "pt": "Senta-te aqui!",
    "ru": "Садись здесь!",
    "register": "informal",
    "example": {
      "pt": "Senta-te aqui, ao meu lado, para veres o jogo.",
      "ru": "Садись здесь, рядом со мной, чтобы видеть игру."
    },
    "note": "Указание одному собеседнику на tu. Aqui уточняет место: здесь; общая команда Senta-te. места не указывает."
  },
  {
    "key": "vamos-jogar-a-bola",
    "wordId": "vocabulary:essential:vamos-jogar-a-bola",
    "pt": "Vamos jogar à bola!",
    "ru": "Давай поиграем в мяч!",
    "register": "neutral",
    "example": {
      "pt": "Vamos jogar à bola no recreio!",
      "ru": "Давай поиграем в мяч на перемене!"
    },
    "note": "Совместное предложение; в pt-PT jogar à bola — играть в мяч, часто в футбол. Здесь à — a + a; не бросить один мяч."
  },
  {
    "key": "vamos-partilhar",
    "wordId": "vocabulary:essential:vamos-partilhar",
    "pt": "Vamos partilhar!",
    "ru": "Давай поделимся!",
    "register": "neutral",
    "example": {
      "pt": "Vamos partilhar os lápis de cor!",
      "ru": "Давай поделимся цветными карандашами!"
    },
    "note": "Предложение пользоваться чем-то сообща или поделиться. В этом примере — материалами для рисования, не личными данными в интернете."
  },
  {
    "key": "vamos-tentar-outra-vez",
    "wordId": "vocabulary:essential:vamos-tentar-outra-vez",
    "pt": "Vamos tentar outra vez!",
    "ru": "Давай попробуем ещё раз!",
    "register": "neutral",
    "example": {
      "pt": "A torre caiu. Vamos tentar outra vez!",
      "ru": "Башня упала. Давай попробуем ещё раз!"
    },
    "note": "Совместное предложение повторить попытку: vamos tentar. Это целая фраза, отдельно от краткого Outra vez! — ещё раз."
  }
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const schoolFriendCardId=(key:string)=>`study:school-friend:${key}`;
const targets=new Map<string,string>(schoolFriendCardWords.map(row=>[row.wordId,schoolFriendCardId(row.key)]));
export const schoolFriendCardTarget=(wordId:string)=>targets.get(wordId);
export const schoolFriendRu:Record<string,string>={};
export const schoolFriendChunks:Chunk[]=schoolFriendCardWords.map(row=>{
  const glossKey=`school-friend.${row.key}.ru`;schoolFriendRu[glossKey]=row.ru;
  return {...base,id:`chunk:school-friend:${row.key}`,kind:"chunk",text:row.pt,normalizedText:row.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey,register:row.register,exampleIds:[`example:school-friend:${row.key}`]};
});
export const schoolFriendExamples:Example[]=schoolFriendCardWords.map(row=>{
  const translationKey=`school-friend.${row.key}.example.ru`;schoolFriendRu[translationKey]=row.example.ru;
  return {...base,id:`example:school-friend:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[schoolFriendCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const schoolFriendStudyItems:StudyItem[]=schoolFriendCardWords.map(row=>({...base,id:schoolFriendCardId(row.key),kind:"study-item",target:{type:"chunk",chunkId:`chunk:school-friend:${row.key}`},display:{type:"chunk",text:row.pt,translationKey:`school-friend.${row.key}.ru`},defaultExampleId:`example:school-friend:${row.key}`,cardEligible:true}));
