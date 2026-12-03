import type {PhraseChainDefinition,PhraseChainStep} from "./phrase-chain-types";
import {workshopBank,workshopStep} from "./workshop-factory";
import {workshopChainHref,type WorkshopKey} from "./workshop-sources";
import {workshopWords} from "./workshop-words";
import {recognisableEntries,recognisableWords,recognisableId} from "./recognisable-words";
import {classPreparationWords,weatherPreparationWords} from "./figjam-word-sets";
import type {VocabularyWord} from "./vocabulary-model";

type Row={prompt:string;answer:string;target:string;explanation:string;options?:string[];alternatives?:string[];context?:string};
const row=(prompt:string,answer:string,target:string,explanation:string,extra:Partial<Row>={}):Row=>({prompt,answer,target,explanation,...extra});
function steps(key:WorkshopKey,rows:readonly Row[],repeat=false):PhraseChainStep[]{return rows.map((r,i)=>{
  const step=workshopStep(key,i,r.prompt,r.answer,{},rows.length);
  return {...step,...(repeat?{mode:"transfer" as const,label:"Новое условие"}:{}),hint:r.explanation,task:{...step.task,target:r.target,answers:[...new Set([...step.task.answers,...(r.alternatives??[])])],explanation:r.explanation,...(r.options?{options:r.options}:{})},...(r.context?{stimulus:{kind:"text" as const,pt:r.context,requiredContext:true}}:{})};
});}
function scenario(key:WorkshopKey,canDo:string,words:readonly VocabularyWord[],rows:readonly Row[],rule:string,models:PhraseChainDefinition["models"],repeatKey:WorkshopKey,repeatRows:readonly Row[],supportHref:string):PhraseChainDefinition[]{
  const support=[{href:supportHref,intro:"Разобрать опоры перед практикой →",active:"Открыть объяснение · с помощью →"}];
  return [workshopBank(key,canDo,words,steps(key,rows),{prerequisites:rule,models,support,sequenceDescription:"Два образца, практика выбора и письма, затем другое условие. Выбор из вариантов и самостоятельная фраза показаны в итоге отдельно.",shortRepeat:{href:workshopChainHref(repeatKey),label:"Короткий повтор с другим условием"},summaryTitle:"Сценарий пройден"}),workshopBank(repeatKey,canDo,words,steps(repeatKey,repeatRows,true),{prerequisites:"Короткий повтор с новым условием. Можно открыть слова и помощь. Это отдельная попытка, она не изменяет результат основного сценария.",support,sequenceDescription:"Три коротких задания по новому условию; выбор и письмо учитываются отдельно.",returnLink:{href:workshopChainHref(key),label:"К основному сценарию →"},summaryTitle:"Короткий повтор завершён"})];
}

// N-04: all 24 existing senses are used in context; no new lexical identities.
const cognateRows:readonly {key:WorkshopKey;groups:readonly string[];goal:string;rule:string;rows:readonly (readonly [string,string,string])[]}[]=[
  {key:"cognates-city",groups:["idade","al"],goal:"Могу описать место занятия и выбрать нужное сведение о городе.",rule:"У существительных сохраняем артикль. Natural/normal/central имеют одну форму для двух родов, plural на -ais. O hospital — существительное, не прилагательное. Все восемь целей уже есть в наборах слов.",rows:[
    ["universidade","Где занятие? «Занятие в университете». Начни с A aula é na.","A aula é na universidade."],
    ["cidade","Опиши место: «В этом городе есть парк». Начни с Esta cidade.","Esta cidade tem um parque."],
    ["possibilidade","Прогноз не уверен: «Есть вероятность дождя». Используй Há uma possibilidade de.","Há uma possibilidade de chuva."],
    ["atividade","В расписании одно занятие: «Это занятие начинается в девять». Начни с Esta atividade.","Esta atividade começa às nove."],
    ["natural","Свет идёт из окна: «Свет естественный». Начни с A luz.","A luz é natural."],
    ["normal","Температура в норме: «Температура нормальная». Начни с A temperatura está.","A temperatura está normal."],
    ["central","Уточни район: «Школа в центральном районе». Используй A escola fica numa zona.","A escola fica numa zona central."],
    ["hospital","Уточни ориентир: «Больница рядом со школой». Используй O hospital fica perto da.","O hospital fica perto da escola."],
    ["universidade","Другой город: «Университет находится в Порту». Начни с A universidade fica.","A universidade fica no Porto."],
    ["atividade","Другое время: «Это занятие начинается в десять». Начни с Esta atividade.","Esta atividade começa às dez."]]},
  {key:"cognates-describe",groups:["ico","oso"],goal:"Могу выбрать описание курса, места или человека и согласовать его.",rule:"У этих прилагательных -o/-a и -os/-as. Окончание помогает узнать слово, но не определяет значение: perigoso — опасный. Значения и модели доступны в словах; английский не нужен.",rows:[
    ["basico","Ты выбираешь начальный курс: «Этот курс базовый». Начни с Este curso.","Este curso é básico."],
    ["publico","Парк открыт для всех: «Этот парк общественный». Начни с Este parque.","Este parque é público."],
    ["artistico","Опиши проект: «Этот проект художественный». Начни с Este projeto.","Este projeto é artístico."],
    ["democratico","Все участвовали в решении: «Это решение демократическое». Начни с Esta decisão.","Esta decisão é democrática."],
    ["famoso","Певицу все знают: «Певица знаменита». Начни с A cantora.","A cantora é famosa."],
    ["curioso","Рита задаёт много вопросов: «Рита любопытная». Начни с A Rita.","A Rita é curiosa."],
    ["delicioso","Тебе очень понравился суп: «Суп восхитительно вкусный». Начни с A sopa.","A sopa é deliciosa."],
    ["perigoso","По этой дороге опасно идти: «Эта дорога опасная». Начни с Esta estrada.","Esta estrada é perigosa."],
    ["basico","Теперь несколько курсов: «Эти курсы базовые». Начни с Estes cursos.","Estes cursos são básicos."],
    ["curioso","Теперь о Руи: «Руй любопытный». Начни с O Rui.","O Rui é curioso."]]},
  {key:"cognates-people",groups:["ista","mento"],goal:"Могу сказать, кто что делает и какая вещь нужна в ситуации.",rule:"У artista/turista/dentista/jornalista род показывает артикль: o/a; plural -istas. Слова на -mento здесь существительные мужского рода. Карточка каждого значения остаётся прежней.",rows:[
    ["artista","Опиши человека: «Художник работает здесь». Начни с O artista.","O artista trabalha aqui."],
    ["turista","Помоги с ориентиром: «Турист ищет станцию». Начни с O turista.","O turista procura a estação."],
    ["dentista","Уточни место работы: «Стоматолог работает в центре». Начни с O dentista.","O dentista trabalha no centro."],
    ["jornalista","Интервью: «Журналистка задаёт вопрос». Начни с A jornalista.","A jornalista faz uma pergunta."],
    ["movimento","Опиши упражнение: «Это движение медленное». Начни с Este movimento.","Este movimento é lento."],
    ["documento","Для записи нужен документ: «Мне нужен этот документ». Начни с Preciso deste.","Preciso deste documento."],
    ["momento","Сейчас решающий момент: «Этот момент важен». Начни с Este momento.","Este momento é importante."],
    ["instrumento","Опиши вещь: «Этот инструмент маленький». Начни с Este instrumento.","Este instrumento é pequeno."],
    ["jornalista","Другой участник: «Журналист задаёт вопрос». Начни с O jornalista.","O jornalista faz uma pergunta."],
    ["documento","Теперь несколько: «Мне нужны эти документы». Начни с Preciso destes.","Preciso destes documentos."]]}
];
const cognateChains=cognateRows.map(({key,groups,goal,rule,rows})=>{
  const words=recognisableWords.filter((_,i)=>groups.includes(recognisableEntries[i].group));
  const authored=rows.map(([target,prompt,answer])=>row(prompt,answer,recognisableId(recognisableEntries.find(entry=>entry.key===target)!),"Сохрани смысл ситуации, заданное начало и согласование. Модель можно открыть отдельно."));
  return workshopBank(key,goal,words,steps(key,authored),{prerequisites:rule,models:words.slice(0,2).map(word=>word.example!),support:groups.map(group=>({href:`/learning/quick-words?set=recognisable%3A${group}`,intro:"Повторить слова семейства →",active:"Открыть слова · с помощью →"})),sequenceDescription:"Восемь знакомых целей в контексте, затем два изменённых примера. После прохода можно повторить слабые места."});
});

const routine=scenario("routine-now","Могу отличить привычку от действия сейчас и описать свой распорядок.",workshopWords(["study:ga1:verb:levantar-se:entry","study:ga1:verb:estudar:entry","study:ga1:verb:trabalhar:entry","study:ga1:verb:ler:entry"]),[
  row("Обычный распорядок: «Я встаю в семь». Начни с Levanto-me.","Levanto-me às sete.","grammar:reflexive:eu","В обычной утвердительной фразе: levanto-me; местоимение после глагола."),
  row("Прямо сейчас: «Я сейчас учусь». Начни с Agora, estou.","Agora, estou a estudar.","grammar:estar-a:eu","Estou a + инфинитив обозначает действие в процессе."),
  row("Выбери фразу о ежедневной привычке, а не наблюдаемом сейчас действии.","Estudo todos os dias.","grammar:habit-now:meaning","Todos os dias задаёт повторяемость; простое настоящее подходит для привычки.",{options:["Estou a estudar neste momento.","Estudo todos os dias.","Estudei ontem."]}),
  row("Ты обычно работаешь дома, но сейчас читаешь. Опиши только действие сейчас: «Сейчас я читаю». Начни с Agora, estou.","Agora, estou a ler.","grammar:habit-now:production","Выбран текущий процесс: estou a ler, а не обычная работа."),
  row("Отрицательный распорядок: «Я не встаю в восемь». Используй Não и me.","Não me levanto às oito.","grammar:reflexive:negative","После não местоимение стоит перед глаголом: não me levanto."),
  row("Обычный день: «Я учусь утром». Начни с Estudo.","Estudo de manhã.","grammar:habit:production","Распорядок выражен простым настоящим: estudo de manhã."),
  row("Новый распорядок: «Мы встаём в восемь». Начни с Levantamo-nos.","Levantamo-nos às oito.","grammar:reflexive:nos","Перед -nos конечная -s исчезает: levantamo-nos."),
  row("В новом кадре Рита работает в этот момент. «Рита сейчас работает». Начни с A Rita está.","A Rita está a trabalhar agora.","grammar:estar-a:ela","У Риты está, затем a trabalhar; agora в конце по заданной рамке.")
],"Опоры U15: levanto-me, levantamo-nos, não me levanto. Привычка: estudo; действие в процессе: estou a estudar. Здесь меняем смысл и лицо. Вспомни формы ESTAR, прежде чем начинать.",[{pt:"Levanto-me às sete.",ru:"Я встаю в семь."},{pt:"Estou a estudar agora.",ru:"Я сейчас учусь."}],"routine-return",[
  row("Другой день: «Я встаю в девять». Начни с Levanto-me.","Levanto-me às nove.","grammar:reflexive:eu","Утвердительная привычка: levanto-me."),
  row("Выбери описание текущего действия Руи.","O Rui está a ler agora.","grammar:habit-now:meaning","Está a ler agora — процесс в этот момент.",{options:["O Rui lê todos os dias.","O Rui leu ontem.","O Rui está a ler agora."]}),
  row("Теперь мы учимся в этот момент. «Мы сейчас учимся». Начни с Estamos.","Estamos a estudar agora.","grammar:estar-a:nos","Estamos a + инфинитив, agora в конце.")
],"/learning/practice?lesson=habit-now");

const invitation=scenario("invite-reason","Могу пригласить на занятие, принять приглашение или отказаться с причиной.",workshopWords(["study:ga1:verb:estudar:entry","study:ga1:verb:poder:entry","study:ga1:verb:trabalhar:entry","study:ga1:adverb:amanha:entry"]),[
  row("Пригласи товарища на завтра: «Хочешь учиться завтра?» Используй Queres.","Queres estudar amanhã?","chunk:invite:queres","Queres + инфинитив — приглашение на tu."),
  row("Прими приглашение: «Да, могу». Используй posso.","Sim, posso.","grammar:poder:eu","Вопрос к tu, ответ о себе: eu posso."),
  row("Рита приглашает завтра утром, но у тебя работа. Выбери вежливый отказ с этой причиной.","Desculpa, não posso. Vou trabalhar de manhã.","dialogue:refuse:reason","Отказ сохраняет причину: работа утром. Оба других ответа не выражают нужный отказ.",{options:["Sim, posso.","Desculpa, não posso. Vou trabalhar de manhã.","Vamos estudar de manhã."]}),
  row("Откажись коротко: «Извини, не могу». Начни с Desculpa.","Desculpa, não posso.","grammar:poder:negative","Não перед posso; desculpa смягчает отказ."),
  row("Объясни причину: «Завтра я буду работать». Начни с Amanhã vou.","Amanhã vou trabalhar.","grammar:ir-plan:eu","Ближайший план: vou + инфинитив. Сложное будущее не требуется."),
  row("Предложи другое время: «Можем учиться в десять?» Начни с Podemos.","Podemos estudar às dez?","grammar:poder:nos","Podemos + инфинитив; время às dez."),
  row("Новая ситуация — приглашение на сегодня. «Хочешь учиться сегодня?» Начни с Queres.","Queres estudar hoje?","dialogue:invite:transfer","Меняется день, сохраняется Queres estudar."),
  row("Ты свободен сегодня: «Да, могу учиться сегодня». Начни с Sim, posso.","Sim, posso estudar hoje.","dialogue:accept:transfer","Ответ соответствует новому приглашению: hoje, а не amanhã.")
],"Здесь достаточно QUERER/PODER в настоящем и IR + infinitivo: queres, posso, podemos, vou trabalhar. Это ограниченное применение перед более широкими U23/U30; condicional и сложные прошедшие не нужны. Вежливый отказ не обязан содержать новую сложную конструкцию.",[{pt:"Queres estudar amanhã?",ru:"Хочешь учиться завтра?"},{pt:"Desculpa, não posso. Vou trabalhar.",ru:"Извини, не могу. Буду работать."}],"invite-return",[
  row("Товарищ приглашает сегодня, но ты работаешь. Выбери ответ по условию.","Desculpa, não posso. Vou trabalhar hoje.","dialogue:refuse:reason","Отказ содержит заданную причину и сегодня.",{options:["Sim, posso estudar hoje.","Desculpa, não posso. Vou trabalhar hoje.","Vou estudar amanhã."]}),
  row("Предложи завтра: «Хочешь учиться завтра?» Начни с Queres.","Queres estudar amanhã?","dialogue:invite:transfer","Сохрани новое время amanhã."),
  row("Договоритесь на девять: «Можем учиться в девять?» Начни с Podemos.","Podemos estudar às nove?","grammar:poder:nos","Podemos estudar às nove — предложение времени.")
],"/learning/future");

const history=scenario("past-context","Могу восстановить события и отличить прошлую привычку от разового события.",workshopWords(["study:ga1:verb:estudar:entry","study:ga1:verb:trabalhar:entry","study:ga1:verb:morar:entry","study:ga1:verb:chegar:entry"]),[
  row("Событие за вчера: «Вчера я учился дома». Начни с Ontem estudei.","Ontem estudei em casa.","grammar:perfeito:event","Perfeito: estudei — завершённое занятие вчера."),
  row("Привычка в тот период: «В то время я учился дома каждый день». Начни с Naquela altura, estudava.","Naquela altura, estudava em casa todos os dias.","grammar:imperfeito:habit","Imperfeito: estudava описывает повторявшуюся привычку в тот период."),
  row("Прочитай рассказ и выбери событие, которое произошло сразу после прихода домой.","Estudou português.","reading:sequence","В тексте сначала приход домой, потом учёба, затем работа.",{context:"A Rita chegou a casa. Depois, estudou português. Mais tarde, trabalhou.",options:["Trabalhou.","Chegou a casa.","Estudou português."]}),
  row("Рита в тот период жила в Порту. Впиши MORAR в imperfeito: Naquela altura, a Rita ___ no Porto.","morava","grammar:imperfeito:background","Morava — фон рассказа, а не отдельный переезд."),
  row("Вчера Рита закончила работу в рамках рассказа. Впиши TRABALHAR в perfeito: Ontem, a Rita ___ em casa.","trabalhou","grammar:perfeito:event","Trabalhou — завершённый эпизод вчера; здесь целенаправленно нужен Perfeito."),
  row("Фон для прихода: «Я учился, когда Рита пришла». Используй Estudava quando.","Estudava quando a Rita chegou.","grammar:past:contrast","Estudava — процесс-фон; chegou — событие на этом фоне."),
  row("Новая история: что произошло последним? Выбери карточку.","Estudou português.","reading:sequence:transfer","В новом рассказе сначала работа, потом приход домой, последней идёт учёба.",{context:"O Rui trabalhou. Depois, chegou a casa. À noite, estudou português.",options:["Estudou português.","Trabalhou.","Chegou a casa."]}),
  row("Новый фон — работа: «Я работал, когда Руй пришёл». Используй Trabalhava quando.","Trabalhava quando o Rui chegou.","grammar:past:transfer","Trabalhava — длительный фон, chegou — разовое событие.")
],"Perfeito сообщает о завершённом эпизоде; Imperfeito — о фоне или привычке в прошлом. Вводим только estudava/trabalhava/morava и знакомые события. Одно ontem само по себе не выбирает время: важно намерение рассказчика. Ответы ограничены указанной конструкцией.",[{pt:"Estudei em casa.",ru:"Я поучился дома (завершённый эпизод)."},{pt:"Estudava quando a Rita chegou.",ru:"Я учился, когда Рита пришла."}],"past-return",[
  row("Другая последовательность: что было первым? Выбери карточку.","Chegou a casa.","reading:sequence:transfer","Сначала Руй пришёл домой, затем работал, потом учился.",{context:"O Rui chegou a casa. Depois, trabalhou. À noite, estudou.",options:["Estudou.","Chegou a casa.","Trabalhou."]}),
  row("Фон для события: впиши ESTUDAR в imperfeito: Eu ___ quando o Rui chegou.","estudava","grammar:imperfeito:background","Учёба идёт в момент прихода: estudava."),
  row("Завершённый эпизод: «Вчера Рита училась». Начни с Ontem, a Rita.","Ontem, a Rita estudou.","grammar:perfeito:transfer","По условию это законченный эпизод: estudou.")
],"/learning/practice?lesson=past");

// Existing source IDs are explicit: no spelling-based aliases are created here.
const school=scenario("prepare-class","Могу подготовить вещи к занятию и вежливо попросить недостающее.",classPreparationWords,[
  row("На занятие нужен карандаш. Выбери предмет.","o lápis","meaning:school:pencil","O lápis — карандаш, a caneta — ручка.",{options:["a caneta","o lápis","a borracha"]}),
  row("Не хватает карандаша. Попроси разрешения воспользоваться им: «Можно воспользоваться карандашом?» Используй Posso usar.","Posso usar um lápis?","chunk:school:request-pencil","Готовая просьба Posso usar um lápis? подходит и на взрослом занятии."),
  row("В списке только тетрадь и карандаш. Что из вариантов лишнее?","a borracha","reading:school:list","Ластик не указан в этом списке; он не лишний вообще.",{context:"Lista: um caderno e um lápis.",options:["o caderno","a borracha","o lápis"]}),
  row("Сообщи: «У меня есть карандаш и тетрадь». Начни с Tenho um lápis.","Tenho um lápis e um caderno.","grammar:ter:school","Для двух предметов: um lápis e um caderno."),
  row("Ты не расслышал преподавателя. Попроси повторить на вы с Pode и por favor.","Pode repetir, por favor?","chunk:school:repeat","Pode repetir, por favor? — готовая вежливая просьба к преподавателю."),
  row("Сообщи, чего не хватает: «У меня нет ручки». Начни с Não tenho.","Não tenho caneta.","grammar:ter:negative","В значении отсутствия предмета естественно Não tenho caneta. Вариант Não tenho uma caneta тоже принимается; артикль не обязателен.",{alternatives:["Não tenho uma caneta."]}),
  row("Новый список: выбери ровно тот комплект, который указан.","um caderno e uma caneta","reading:school:list-transfer","В новом списке тетрадь и ручка; карандаш был в прежней ситуации.",{context:"Para a próxima aula: um caderno e uma caneta.",options:["um lápis e uma borracha","um caderno e uma caneta","uma mochila e um lápis"]}),
  row("На новом занятии ты снова не расслышал. Попроси повторить на вы с Pode и por favor.","Pode repetir, por favor?","chunk:school:repeat-transfer","Просьба применима и в новой ситуации; форма обращения сохраняется.")
],"Подготовка к занятию подходит взрослой и детской подаче. Читаем список и выбираем предметы; затем просим недостающее. Новых словарных карточек нет. Posso usar um lápis? — готовая просьба; свободную речь автоматически не оцениваем.",[{pt:"Tenho um lápis e um caderno.",ru:"У меня есть карандаш и тетрадь."},{pt:"Posso usar um lápis?",ru:"Можно воспользоваться карандашом?"}],"class-return",[
  row("Другой список. Какой комплект нужен?","uma caneta e uma borracha","reading:school:list-transfer","Нужно прочитать новый список, а не повторить прежний комплект.",{context:"Lista: uma caneta e uma borracha.",options:["um caderno e um lápis","uma caneta e uma borracha","uma mochila e um caderno"]}),
  row("Нет карандаша, а он понадобился для рисунка. Попроси разрешения воспользоваться карандашом с Posso usar.","Posso usar um lápis?","chunk:school:request-pencil","Используй ту же вежливую просьбу в новом контексте."),
  row("Теперь сообщи: «У меня есть ручка». Начни с Tenho.","Tenho uma caneta.","grammar:ter:school-transfer","Caneta женского рода: uma caneta.")
],"/learning/quick-words?set=application%3Aclass-materials");

const weather=scenario("weather-kit","Могу выбрать вещи по погоде и объяснить свой выбор одной фразой.",weatherPreparationWords,[
  row("Идёт дождь. Выбери вещь, которую берут с собой от дождя.","o guarda-chuva","meaning:weather:umbrella","Guarda-chuva — зонт от дождя; его берут, а не надевают.",{context:"Está a chover.",options:["o guarda-chuva","o caderno","a borracha"]}),
  row("Объясни выбор: «Я возьму зонт, потому что идёт дождь». Начни с Vou levar и свяжи причину словом porque.","Vou levar o guarda-chuva porque está a chover.","grammar:weather:reason","Levar — взять с собой; porque связывает выбор с погодой."),
  row("Холодно и идёт дождь. Нужна защита от холода и дождя; обувь можно добавить. Выбери подходящий комплект.","o casaco e o guarda-chuva","reading:weather:constraints","Оба комплекта с курткой и зонтом допустимы по условию; сапоги можно добавить.",{context:"Está frio e está a chover.",options:["o casaco e o guarda-chuva","o casaco, as botas e o guarda-chuva","o caderno e a caneta"],alternatives:["o casaco, as botas e o guarda-chuva"]}),
  row("Холодно. «Я надену куртку, потому что холодно». Начни с Vou vestir и свяжи причину словом porque.","Vou vestir o casaco porque está frio.","grammar:weather:wear","Vestir o casaco — надеть куртку; levar o guarda-chuva — взять зонт."),
  row("Выбери фразу «Идёт дождь» среди описаний погоды.","Está a chover.","reading:weather:forecast","Нужно распознать описание дождя, а не холода.",{options:["Está frio.","Está a chover.","Está calor."]}),
  row("Скажи о сапогах: «Я надену сапоги». Используй Vou calçar.","Vou calçar as botas.","grammar:weather:footwear","Для обуви calçar: calçar as botas."),
  row("Новый прогноз: холодно, но дождя нет. Нужна тёплая верхняя одежда; обувь можно добавить. Выбери комплект.","o casaco","reading:weather:transfer","Куртка соответствует холоду. Куртка с сапогами тоже допустима; тетрадь не одежда.",{context:"Está frio, mas não está a chover.",options:["o casaco e as botas","o caderno","o casaco"],alternatives:["o casaco e as botas"]}),
  row("Объясни новый выбор: «Я надену куртку, потому что холодно». Начни с Vou vestir и свяжи причину словом porque.","Vou vestir o casaco porque está frio.","grammar:weather:reason-transfer","Причина — холод. Не повторяй прежнюю причину про дождь.")
],"Это чтение прогноза, не проверка слуха. Está a chover — идёт дождь; está frio — холодно. Levar — взять с собой, vestir — надеть одежду, calçar — надеть обувь. Условие каждого выбора задаёт допустимые вещи; правильных комплектов может быть несколько.",[{pt:"Vou levar o guarda-chuva porque está a chover.",ru:"Я возьму зонт, потому что идёт дождь."},{pt:"Vou vestir o casaco porque está frio.",ru:"Я надену куртку, потому что холодно."}],"weather-return",[
  row("Другой прогноз: дождь без холода. Нужна защита от дождя; обувь можно добавить. Выбери вещи.","o guarda-chuva","reading:weather:constraints-return","По условию допустим зонт либо зонт с сапогами.",{context:"Está a chover, mas não está frio.",options:["o guarda-chuva e as botas","o casaco","o guarda-chuva"],alternatives:["o guarda-chuva e as botas"]}),
  row("Объясни: «Я возьму зонт, потому что идёт дождь». Начни с Vou levar и свяжи причину словом porque.","Vou levar o guarda-chuva porque está a chover.","grammar:weather:reason-return","Возвращаем знакомую конструкцию по новому прогнозу."),
  row("На улице холодно. «Я надену куртку». Используй Vou vestir.","Vou vestir o casaco.","grammar:weather:wear-return","Для куртки vestir; зонт берут с levar.")
],"/learning/quick-words?set=clothes-basic");

export const figjamChains:readonly PhraseChainDefinition[]=[...cognateChains,...routine,...invitation,...history,...school,...weather];
