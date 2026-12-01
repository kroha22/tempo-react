import {directionsPhraseChain} from "./directions-phrase-chain";
import {explainDirectionsChain} from "./explain-directions-chain";
import {politenessCardWords} from "./politeness-card-content";
import {verbs} from "../conjugation/data";
import type {PhraseChainDefinition,PhraseChainStep} from "./phrase-chain-types";
import type {VocabularyWord} from "./vocabulary-model";
import {routeDialogueId,routeDialogueSource} from "./route-dialogue-source";

const pool:readonly VocabularyWord[]=[...directionsPhraseChain.words,...explainDirectionsChain.words,...politenessCardWords.map(row=>({id:row.wordId,label:row.pt,translation:row.ru,example:row.example}))];
const word=(id:string)=>{const found=pool.find(word=>word.id===id);if(!found)throw new Error(`Missing dialogue word: ${id}`);return found;};
const ids=["study:noun:estacao","study:noun:hotel","study:chunk:onde-fica","quick:com-licenca","school:request:repeat",...explainDirectionsChain.words.filter(word=>!["study:noun:estacao","study:chunk:ga1:por-favor"].includes(word.id)).map(word=>word.id),"quick:obrigada","quick:obrigado","quick:de-nada"];
export const routeDialogueWords:readonly VocabularyWord[]=ids.map(word);
const place=(id:string)=>{const noun=word(id).noun!;return `${noun.article} ${noun.lemma}`;};
const attention=word("quick:com-licenca").label.replace(/[.!?]+$/,"");
const question=(id:string)=>[`${attention}, onde ${verbs.ficar.forms.present.ele} ${place(id)}?`,`${attention}. Onde ${verbs.ficar.forms.present.ele} ${place(id)}?`,`${attention} onde ${verbs.ficar.forms.present.ele} ${place(id)}?`];
const explain=(id:string)=>{const found=explainDirectionsChain.steps.find(step=>step.id===id);if(!found)throw new Error(`Missing explanation: ${id}`);return [...found.task.answers];};
const route=explain("ahead-then-right");
const newRoute=explain("go-ahead").flatMap(second=>{
  const first=explain("turn-left")[0],next=second[0].toLocaleLowerCase("pt-PT")+second.slice(1),stem=first.replace(/\.$/,"");
  return [`${first} Depois, ${next}`,`${first} Depois ${next}`,`${stem}; depois, ${next}`,`${stem}; depois ${next}`,`${stem}, depois ${next}`,`${stem} e depois ${next}`];
});
function step(id:string,mode:PhraseChainStep["mode"],sceneId:string,speaker:string,label:string,prompt:string,target:string,answers:string[],hint:string,explanation:string,extra:Partial<NonNullable<PhraseChainStep["dialogue"]>>={}):PhraseChainStep{
  return {id,mode,label,hint,task:{id:`phrase:city-route-dialogue:${id}`,stage:mode==="guided"?"guided":"exit",prompt,target,answers,explanation},dialogue:{...extra,sceneId,speaker}};
}
export const routeDialogueSteps:readonly PhraseChainStep[]=[
  step("rita-ask","guided","station","Рита","Начинаем разговор","Начни с Com licença и спроси с Onde fica, где находится станция.","grammar:politeness:request",question("study:noun:estacao"),"Вопрос Риты: Com licença + onde fica + a estação.","Нужны вежливое начало и вопрос о станции, а не об отеле."),
  step("rui-route","guided","station","Руй","Объясняем путь","Объясни путь по схеме: вперёд, потом направо. Используй Vá, Vire, depois и para a direita.","grammar:route:sequence",route,"Две инструкции: Vá para a frente. Depois, vire para a direita.","В этом маршруте сначала движение вперёд, затем поворот направо. Обращаемся к одному человеку формально."),
  step("rita-repeat","practice","station","Рита","Просим повторить","Ты не расслышала ответ. Попроси повторить с Pode repetir и por favor.","chunk:politeness:repeat",[word("school:request:repeat").label,"Pode repetir por favor?","Por favor, pode repetir?"],"Используй готовую вежливую формулу Pode repetir, por favor?","Здесь просьба повторить, а не новый вопрос о месте."),
  step("rui-repeat-route","practice","station","Руй","Повторяем маршрут","Повтори тот же путь: вперёд, потом направо. Используй Vá, Vire, depois и para a direita.","grammar:route:sequence",[...route],"Направление не меняется после переспроса.","Повторяем исходный маршрут. Поменять местами действия или заменить direita на esquerda нельзя."),
  step("rita-confirm","practice","station","Рита","Уточняем услышанное","Проверь, правильно ли поняла: «Вперёд и потом направо?» Скажи вопрос без глаголов, с e depois и para a direita.","grammar:route:confirmation",["Para a frente e depois para a direita?","Em frente e depois para a direita?","Para a frente e, depois, para a direita?","Em frente e, depois, para a direita?"],"Короткий переспрос: Para a frente e depois para a direita?","Нужно уточнить вперёд-направо. Инструкция с Vire — другая реплика; сейчас говорит Рита."),
  step("rita-thanks","practice","station","Рита","Завершаем разговор","Руй подтвердил путь. Поблагодари за Риту одним словом.","chunk:politeness:thanks",[word("quick:obrigada").label],"Рита говорит от своего лица: Obrigada.","От лица Риты — Obrigada. Форма зависит от говорящего, а не от адресата.",{before:[{speaker:"Руй",pt:"Sim."}],after:[{speaker:"Руй",pt:word("quick:de-nada").label}]}),
  step("miguel-ask-hotel","transfer","hotel","Мигел","Новый собеседник","Начни с Com licença и спроси с Onde fica, где находится отель.","grammar:politeness:request",question("study:noun:hotel"),"Новое место — o hotel; вежливая конструкция знакома.","Мигел спрашивает об отеле, а не о станции. У hotel артикль o."),
  step("rui-new-route","transfer","hotel","Руй","Новый маршрут","Объясни Мигелу путь по новой схеме: налево, потом вперёд. Используй Vire, Vá, depois и para a esquerda.","grammar:route:sequence",newRoute,"Теперь первым идёт поворот налево, а после depois — движение вперёд.","У отеля другая схема: Vire para a esquerda. Depois, vá para a frente. Старый маршрут вперёд-направо не подходит.",{after:[{speaker:"Мигел",pt:word("quick:obrigado").label},{speaker:"Руй",pt:word("quick:de-nada").label}]}),
];
export const routeDialogueChain:PhraseChainDefinition={
  id:routeDialogueId,key:"city-route-dialogue",title:"Диалог о дороге",region:"Диалог о дороге: спросить и объяснить",
  canDo:"Могу пройти разговор: спросить путь, объяснить его, переспросить, уточнить и поблагодарить.",
  prerequisites:"По очереди говоришь за участников учебного диалога; текущая роль указана на каждом ходу. Реплика собеседника — контекст задания. Полная история открывается как помощь. В новой ситуации меняются место и маршрут.",
  sequenceDescription:"Сначала две реплики с моделью, затем четыре хода разговора. В конце — новая ситуация из двух реплик. Сценарные ответы собеседников не оцениваются.",
  summaryTitle:"Диалог завершён",words:routeDialogueWords,steps:routeDialogueSteps,source:routeDialogueSource,accents:["á","ã","ç","ê"],
  models:[{pt:question("study:noun:estacao")[0],ru:"Извините, где находится станция?"},{pt:route[0],ru:"Идите вперёд. Потом поверните направо."}],
  dialogue:{scenes:[{id:"station",title:"У гостиницы",context:"Рита ищет станцию. Учебный маршрут: вперёд → направо."},{id:"hotel",title:"Новая ситуация · у музея",context:"Мигел ищет отель. Новая схема: налево → вперёд."}]},
  support:[{href:"/learning/quick-words?chain=city-directions",intro:"Отдельно: спросить дорогу →",active:"Открыть вопросы · с помощью →"},{href:"/learning/quick-words?chain=city-explain-directions",intro:"Отдельно: объяснить дорогу →",active:"Открыть инструкции · с помощью →"}],
  returnLink:{href:"/learning/city",label:"К теме «Город и дорога» →"},
};
