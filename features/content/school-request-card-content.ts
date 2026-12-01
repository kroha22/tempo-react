import type {Chunk,Example,StudyItem} from "./types.ts";

/** Whole classroom instructions and requests; independent of verb lemmas and exercise results. */
export const schoolRequestCardWords = [
  {
    "key": "posso-entrar",
    "wordId": "quick:phrase:enter",
    "pt": "Posso entrar?",
    "ru": "Можно войти?",
    "register": "neutral",
    "example": {
      "pt": "— Posso entrar? — Sim, a aula ainda não começou.",
      "ru": "— Можно войти? — Да, урок ещё не начался."
    },
    "note": "Posso — вопрос о разрешении для себя; не просьба к другому человеку войти."
  },
  {
    "key": "posso-sair",
    "wordId": "quick:phrase:leave",
    "pt": "Posso sair?",
    "ru": "Можно выйти?",
    "register": "neutral",
    "example": {
      "pt": "— Posso sair? — Sim, a aula terminou.",
      "ru": "— Можно выйти? — Да, урок закончился."
    },
    "note": "Просьба разрешить выйти; не сообщение Vou sair о намерении."
  },
  {
    "key": "posso-sentar-me-aqui",
    "wordId": "quick:phrase:sit",
    "pt": "Posso sentar-me aqui?",
    "ru": "Можно сесть здесь?",
    "register": "neutral",
    "example": {
      "pt": "— Posso sentar-me aqui? — Sim, este lugar está livre.",
      "ru": "— Можно сесть здесь? — Да, это место свободно."
    },
    "note": "Просим разрешения сесть здесь; сохраняем возвратное sentar-me целиком."
  },
  {
    "key": "o-que-e-para-fazer",
    "wordId": "quick:phrase:what-do",
    "pt": "O que é para fazer?",
    "ru": "Что нужно сделать?",
    "register": "neutral",
    "example": {
      "pt": "Não percebi a tarefa. O que é para fazer?",
      "ru": "Я не понял задание. Что нужно сделать?"
    },
    "note": "Вопрос о требуемом действии в задании; не O que fazes? о том, что собеседник делает сейчас."
  },
  {
    "key": "assinala-a-resposta-certa",
    "wordId": "school:instruction:assinalar",
    "pt": "Assinala a resposta certa.",
    "ru": "Отметь правильный ответ.",
    "register": "informal",
    "example": {
      "pt": "Assinala a resposta certa com uma cruz.",
      "ru": "Отметь правильный ответ крестиком."
    },
    "note": "Указание одному ученику на tu; assinala — отметь вариант, не подпиши документ. Сохраняем целую инструкцию."
  },
  {
    "key": "completa-a-frase",
    "wordId": "school:instruction:completar",
    "pt": "Completa a frase.",
    "ru": "Дополни фразу.",
    "register": "informal",
    "example": {
      "pt": "Completa a frase com a palavra que falta.",
      "ru": "Дополни фразу недостающим словом."
    },
    "note": "Школьная инструкция на tu: вставить недостающую часть фразы. Не инфинитив completar."
  },
  {
    "key": "escolhe-uma-opcao",
    "wordId": "school:instruction:escolher",
    "pt": "Escolhe uma opção.",
    "ru": "Выбери вариант.",
    "register": "informal",
    "example": {
      "pt": "Escolhe uma opção entre A e B.",
      "ru": "Выбери один вариант: A или B."
    },
    "note": "Обращение к одному ученику на tu; uma opção — один вариант из предложенных."
  },
  {
    "key": "escreve-no-caderno",
    "wordId": "school:instruction:escrever",
    "pt": "Escreve no caderno.",
    "ru": "Пиши в тетради.",
    "register": "informal",
    "example": {
      "pt": "Escreve no caderno o teu nome e a data.",
      "ru": "Напиши в тетради своё имя и дату."
    },
    "note": "Указание на tu; no caderno — в тетради. Не вежливая просьба Pode escrever? и не сообщение Escrevi."
  },
  {
    "key": "le-o-texto",
    "wordId": "school:instruction:ler",
    "pt": "Lê o texto.",
    "ru": "Прочитай текст.",
    "register": "informal",
    "example": {
      "pt": "Lê o texto antes de responder às perguntas.",
      "ru": "Прочитай текст, прежде чем отвечать на вопросы."
    },
    "note": "Указание на tu от ler; сохраняем ударение в lê и целое задание."
  },
  {
    "key": "liga-as-palavras",
    "wordId": "school:instruction:ligar",
    "pt": "Liga as palavras.",
    "ru": "Соедини слова.",
    "register": "informal",
    "example": {
      "pt": "Liga as palavras às imagens com uma linha.",
      "ru": "Соедини слова с картинками линией."
    },
    "note": "Здесь ligar — соединить элементы упражнения, не позвонить или включить прибор; обращение на tu."
  },
  {
    "key": "pinta-o-desenho",
    "wordId": "school:instruction:pintar",
    "pt": "Pinta o desenho.",
    "ru": "Раскрась рисунок.",
    "register": "informal",
    "example": {
      "pt": "Pinta o desenho com lápis de cor.",
      "ru": "Раскрась рисунок цветными карандашами."
    },
    "note": "Здесь раскрасить готовый рисунок, не нарисовать новый; обращение на tu."
  },
  {
    "key": "responde-a-pergunta",
    "wordId": "school:instruction:responder",
    "pt": "Responde à pergunta.",
    "ru": "Ответь на вопрос.",
    "register": "informal",
    "example": {
      "pt": "Responde à pergunta com uma frase completa.",
      "ru": "Ответь на вопрос полным предложением."
    },
    "note": "Указание на tu; responder a uma pergunta. В à соединены предлог a и артикль a."
  },
  {
    "key": "posso-usar-um-lapis",
    "wordId": "school:request:pencil",
    "pt": "Posso usar um lápis?",
    "ru": "Можно воспользоваться карандашом?",
    "register": "neutral",
    "example": {
      "pt": "— Posso usar um lápis? — Sim, usa este.",
      "ru": "— Можно воспользоваться карандашом? — Да, пользуйся этим."
    },
    "note": "Просьба о разрешении использовать карандаш; не просьба подарить его. Lápis пишется с ударением."
  },
  {
    "key": "posso-ir-a-casa-de-banho",
    "wordId": "school:request:toilet",
    "pt": "Posso ir à casa de banho?",
    "ru": "Можно пойти в туалет?",
    "register": "neutral",
    "example": {
      "pt": "— Posso ir à casa de banho? — Sim, podes ir.",
      "ru": "— Можно пойти в туалет? — Да, можешь идти."
    },
    "note": "Просьба разрешить выйти в туалет; pt-PT casa de banho. Не вопрос о том, где он находится."
  },
  {
    "key": "posso-beber-agua",
    "wordId": "school:request:water",
    "pt": "Posso beber água?",
    "ru": "Можно попить воды?",
    "register": "neutral",
    "example": {
      "pt": "— Posso beber água? — Sim, a tua garrafa está na mochila.",
      "ru": "— Можно попить воды? — Да, твоя бутылка в рюкзаке."
    },
    "note": "Просьба о разрешении попить, не заказ напитка; сохраняем água."
  },
  {
    "key": "pode-dar-outro-exemplo",
    "wordId": "tempo:phrase:study:another-example",
    "pt": "Pode dar outro exemplo?",
    "ru": "Можете привести другой пример?",
    "register": "formal",
    "example": {
      "pt": "Pode dar outro exemplo com este verbo?",
      "ru": "Можете привести другой пример с этим глаголом?"
    },
    "note": "Вежливая просьба привести ещё один пример; dar um exemplo — привести пример, не передать предмет."
  },
  {
    "key": "escrevi-a-resposta-no-caderno",
    "wordId": "tempo:phrase:study:answer-in-notebook",
    "pt": "Escrevi a resposta no caderno.",
    "ru": "Я записал ответ в тетрадь.",
    "register": "neutral",
    "example": {
      "pt": "Escrevi a resposta no caderno, na página dez.",
      "ru": "Я записал ответ в тетрадь на десятой странице."
    },
    "note": "Сообщение о завершённом действии от первого лица: escrevi. Не команда Escreve no caderno."
  },
  {
    "key": "vamos-comparar-as-duas-respostas",
    "wordId": "tempo:phrase:study:compare-answers",
    "pt": "Vamos comparar as duas respostas.",
    "ru": "Давайте сравним два ответа.",
    "register": "neutral",
    "example": {
      "pt": "Vamos comparar as duas respostas antes de entregar o trabalho.",
      "ru": "Давайте сравним два ответа, прежде чем сдавать работу."
    },
    "note": "Совместное предложение: vamos comparar. Duas согласуется с respostas; речь именно о двух ответах."
  },
  {
    "key": "nao-percebi-a-ultima-palavra",
    "wordId": "tempo:phrase:study:last-word",
    "pt": "Não percebi a última palavra.",
    "ru": "Я не понял последнее слово.",
    "register": "neutral",
    "example": {
      "pt": "Não percebi a última palavra. Pode repeti-la?",
      "ru": "Я не понял последнее слово. Можете его повторить?"
    },
    "note": "Уточнение, какая часть сказанного непонятна: именно последнее слово. Общая фраза Não percebi не указывает на конкретное слово."
  },
  {
    "key": "ja-consigo-explicar-isto-por-outras-palavras",
    "wordId": "tempo:phrase:study:other-words",
    "pt": "Já consigo explicar isto por outras palavras.",
    "ru": "Я уже могу объяснить это другими словами.",
    "register": "neutral",
    "example": {
      "pt": "Já consigo explicar isto por outras palavras, sem ler o texto.",
      "ru": "Я уже могу объяснить это другими словами, не читая текст."
    },
    "note": "Сообщение о появившемся умении: já consigo. Por outras palavras — другими словами; не задание повторить дословно."
  },
  {
    "key": "esta-forma-usa-se-no-passado",
    "wordId": "tempo:phrase:study:past-form",
    "pt": "Esta forma usa-se no passado.",
    "ru": "Эта форма используется в прошедшем времени.",
    "register": "neutral",
    "example": {
      "pt": "Esta forma usa-se no passado, como em «ontem estudei».",
      "ru": "Эта форма используется в прошедшем времени, как в «вчера я занимался»."
    },
    "note": "Фраза о форме в конкретном примере; не правило, что любая форма относится только к прошлому. Usa-se сохраняем целиком."
  },
  {
    "key": "vou-ler-a-frase-mais-uma-vez",
    "wordId": "tempo:phrase:study:read-again",
    "pt": "Vou ler a frase mais uma vez.",
    "ru": "Я прочитаю фразу ещё раз.",
    "register": "neutral",
    "example": {
      "pt": "Vou ler a frase mais uma vez para perceber melhor.",
      "ru": "Я прочитаю фразу ещё раз, чтобы лучше понять."
    },
    "note": "Намерение говорящего: vou ler; mais uma vez — ещё раз. Не приказ собеседнику перечитать."
  },
  {
    "key": "preciso-de-mais-um-minuto-para-pensar",
    "wordId": "tempo:phrase:study:thinking-time",
    "pt": "Preciso de mais um minuto para pensar.",
    "ru": "Мне нужна ещё одна минута, чтобы подумать.",
    "register": "neutral",
    "example": {
      "pt": "Preciso de mais um minuto para pensar na resposta.",
      "ru": "Мне нужна ещё одна минута, чтобы подумать над ответом."
    },
    "note": "Просьба дать дополнительное время; preciso de — мне нужно, а не точная характеристика."
  },
  {
    "key": "abre-o-livro",
    "wordId": "vocabulary:essential:abre-o-livro",
    "pt": "Abre o livro.",
    "ru": "Открой книгу.",
    "register": "informal",
    "example": {
      "pt": "Abre o livro na página vinte.",
      "ru": "Открой книгу на двадцатой странице."
    },
    "note": "Инструкция одному ученику на tu: abre. Не формальное Abra, por favor."
  },
  {
    "key": "arruma-o-material",
    "wordId": "vocabulary:essential:arruma-o-material",
    "pt": "Arruma o material.",
    "ru": "Убери принадлежности.",
    "register": "informal",
    "example": {
      "pt": "Arruma o material na mochila antes de sair.",
      "ru": "Убери принадлежности в рюкзак перед выходом."
    },
    "note": "Здесь material — школьные принадлежности; arrumar — убрать на место, не выбросить. Обращение на tu."
  },
  {
    "key": "como-se-escreve",
    "wordId": "vocabulary:essential:como-se-escreve",
    "pt": "Como se escreve?",
    "ru": "Как это пишется?",
    "register": "neutral",
    "example": {
      "pt": "— Como se escreve? — Escreve-se com dois erres.",
      "ru": "— Как это пишется? — Пишется с двумя r."
    },
    "note": "Вопрос о написании слова, уже известного из контекста; не просьба назвать его значение."
  },
  {
    "key": "em-que-pagina-estamos",
    "wordId": "vocabulary:essential:em-que-pagina-estamos",
    "pt": "Em que página estamos?",
    "ru": "На какой мы странице?",
    "register": "neutral",
    "example": {
      "pt": "— Em que página estamos? — Na página doze.",
      "ru": "— На какой мы странице? — На двенадцатой."
    },
    "note": "Уточнение общей страницы в книге; сохраняем страницу как контекст фразы, не физическое местонахождение."
  },
  {
    "key": "esqueci-me-do-caderno",
    "wordId": "vocabulary:essential:esqueci-me-do-caderno",
    "pt": "Esqueci-me do caderno.",
    "ru": "Я забыл / забыла тетрадь.",
    "register": "neutral",
    "example": {
      "pt": "Esqueci-me do caderno. Posso escrever numa folha?",
      "ru": "Я забыл тетрадь. Можно написать на листе?"
    },
    "note": "Pt-PT esquecer-se de: esqueci-me do caderno. Сохраняем местоимение и предлог в целой фразе."
  },
  {
    "key": "faz-uma-fila",
    "wordId": "vocabulary:essential:faz-uma-fila",
    "pt": "Faz uma fila.",
    "ru": "Постройся в ряд / встань в очередь.",
    "register": "informal",
    "example": {
      "pt": "Faz uma fila com os teus colegas junto à porta.",
      "ru": "Постройся в ряд с одноклассниками у двери."
    },
    "note": "Инструкция на tu: вместе с другими образовать ряд или очередь. Здесь не fila на экране и не отдельный глагол fazer."
  },
  {
    "key": "fecha-o-caderno",
    "wordId": "vocabulary:essential:fecha-o-caderno",
    "pt": "Fecha o caderno.",
    "ru": "Закрой тетрадь.",
    "register": "informal",
    "example": {
      "pt": "Fecha o caderno e pousa-o na mesa.",
      "ru": "Закрой тетрадь и положи её на стол."
    },
    "note": "Инструкция одному ученику на tu: fecha. Не просьба разрешить закрыть дверь."
  },
  {
    "key": "levanta-a-mao",
    "wordId": "vocabulary:essential:levanta-a-mao",
    "pt": "Levanta a mão.",
    "ru": "Подними руку.",
    "register": "informal",
    "example": {
      "pt": "Levanta a mão se quiseres responder.",
      "ru": "Подними руку, если хочешь ответить."
    },
    "note": "Инструкция на tu; a mão — рука. Не levantar-se — встать со стула."
  },
  {
    "key": "nao-consigo-ouvir",
    "wordId": "vocabulary:essential:nao-consigo-ouvir",
    "pt": "Não consigo ouvir.",
    "ru": "Мне не слышно.",
    "register": "neutral",
    "example": {
      "pt": "Não consigo ouvir. Pode falar mais alto?",
      "ru": "Мне не слышно. Можете говорить громче?"
    },
    "note": "Сообщение, что не удаётся расслышать; не просьба говорить медленнее и не непонимание значения услышанного."
  },
  {
    "key": "nao-consigo-ver",
    "wordId": "vocabulary:essential:nao-consigo-ver",
    "pt": "Não consigo ver.",
    "ru": "Мне не видно.",
    "register": "neutral",
    "example": {
      "pt": "Não consigo ver. Posso sentar-me mais perto do quadro?",
      "ru": "Мне не видно. Можно сесть ближе к доске?"
    },
    "note": "Сообщение о затруднении видеть в данной ситуации; не утверждение о постоянном состоянии зрения."
  },
  {
    "key": "o-que-significa",
    "wordId": "vocabulary:essential:o-que-significa",
    "pt": "O que significa?",
    "ru": "Что это значит?",
    "register": "neutral",
    "example": {
      "pt": "— O que significa? — Significa «obrigado».",
      "ru": "— Что это значит? — Это значит «спасибо»."
    },
    "note": "Вопрос о значении известного из контекста слова или выражения; не о написании."
  },
  {
    "key": "pode-explicar-outra-vez",
    "wordId": "vocabulary:essential:pode-explicar-outra-vez",
    "pt": "Pode explicar outra vez?",
    "ru": "Можете объяснить ещё раз?",
    "register": "formal",
    "example": {
      "pt": "Pode explicar outra vez como se faz este exercício?",
      "ru": "Можете ещё раз объяснить, как выполнять это упражнение?"
    },
    "note": "Вежливая просьба объяснить снова; не обязательно повторить те же слова. Отдельно от Pode repetir."
  },
  {
    "key": "posso-abrir-a-janela",
    "wordId": "vocabulary:essential:posso-abrir-a-janela",
    "pt": "Posso abrir a janela?",
    "ru": "Можно открыть окно?",
    "register": "neutral",
    "example": {
      "pt": "Está calor. Posso abrir a janela?",
      "ru": "Жарко. Можно открыть окно?"
    },
    "note": "Говорящий просит разрешения самому открыть окно; не команда другому человеку."
  },
  {
    "key": "posso-fazer-uma-pergunta",
    "wordId": "vocabulary:essential:posso-fazer-uma-pergunta",
    "pt": "Posso fazer uma pergunta?",
    "ru": "Можно задать вопрос?",
    "register": "neutral",
    "example": {
      "pt": "Posso fazer uma pergunta sobre o texto?",
      "ru": "Можно задать вопрос по тексту?"
    },
    "note": "Просьба разрешить задать вопрос; fazer uma pergunta — задать вопрос."
  },
  {
    "key": "posso-fechar-a-porta",
    "wordId": "vocabulary:essential:posso-fechar-a-porta",
    "pt": "Posso fechar a porta?",
    "ru": "Можно закрыть дверь?",
    "register": "neutral",
    "example": {
      "pt": "Há barulho no corredor. Posso fechar a porta?",
      "ru": "В коридоре шумно. Можно закрыть дверь?"
    },
    "note": "Говорящий просит разрешения самому закрыть дверь; не повелительная форма."
  },
  {
    "key": "posso-ir-ao-quadro",
    "wordId": "vocabulary:essential:posso-ir-ao-quadro",
    "pt": "Posso ir ao quadro?",
    "ru": "Можно выйти к доске?",
    "register": "neutral",
    "example": {
      "pt": "Posso ir ao quadro escrever a resposta?",
      "ru": "Можно выйти к доске и написать ответ?"
    },
    "note": "Здесь quadro — классная доска; ir ao quadro — подойти к ней для задания."
  },
  {
    "key": "posso-ir-buscar-o-livro",
    "wordId": "vocabulary:essential:posso-ir-buscar-o-livro",
    "pt": "Posso ir buscar o livro?",
    "ru": "Можно сходить за книгой?",
    "register": "neutral",
    "example": {
      "pt": "Posso ir buscar o livro à biblioteca?",
      "ru": "Можно сходить за книгой в библиотеку?"
    },
    "note": "Ir buscar — сходить за чем-либо и принести; не искать неизвестное местонахождение книги."
  },
  {
    "key": "posso-trabalhar-contigo",
    "wordId": "vocabulary:essential:posso-trabalhar-contigo",
    "pt": "Posso trabalhar contigo?",
    "ru": "Можно работать с тобой?",
    "register": "informal",
    "example": {
      "pt": "Posso trabalhar contigo neste exercício?",
      "ru": "Можно работать с тобой над этим упражнением?"
    },
    "note": "Вопрос одному однокласснику на tu; contigo — с тобой, не вежливое com o senhor."
  },
  {
    "key": "senta-te",
    "wordId": "vocabulary:essential:senta-te",
    "pt": "Senta-te.",
    "ru": "Садись.",
    "register": "informal",
    "example": {
      "pt": "Senta-te aqui, ao meu lado.",
      "ru": "Садись здесь, рядом со мной."
    },
    "note": "Указание на tu от sentar-se: senta-te. Не сообщение sentas-te о привычном действии."
  }
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const schoolRequestCardId=(key:string)=>`study:school-request:${key}`;
const targets=new Map<string,string>(schoolRequestCardWords.map(row=>[row.wordId,schoolRequestCardId(row.key)]));
export const schoolRequestCardTarget=(wordId:string)=>targets.get(wordId);
export const schoolRequestRu:Record<string,string>={};
export const schoolRequestChunks:Chunk[]=schoolRequestCardWords.map(row=>{
  const glossKey=`school-request.${row.key}.ru`;schoolRequestRu[glossKey]=row.ru;
  return {...base,id:`chunk:school-request:${row.key}`,kind:"chunk",text:row.pt,normalizedText:row.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey,register:row.register,exampleIds:[`example:school-request:${row.key}`]};
});
export const schoolRequestExamples:Example[]=schoolRequestCardWords.map(row=>{
  const translationKey=`school-request.${row.key}.example.ru`;schoolRequestRu[translationKey]=row.example.ru;
  return {...base,id:`example:school-request:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[schoolRequestCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const schoolRequestStudyItems:StudyItem[]=schoolRequestCardWords.map(row=>({...base,id:schoolRequestCardId(row.key),kind:"study-item",target:{type:"chunk",chunkId:`chunk:school-request:${row.key}`},display:{type:"chunk",text:row.pt,translationKey:`school-request.${row.key}.ru`},defaultExampleId:`example:school-request:${row.key}`,cardEligible:true}));
