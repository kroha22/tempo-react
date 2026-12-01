import {firstVerticalSliceContentPack as pack} from "./manifest";
import {gramaticaVocabulary} from "./gramatica-vocabulary";
import {allGramaticaLessons} from "./gramatica-ativa";
import {spatialCardWords} from "./spatial-card-content";
import {calendarOrderCardWords} from "./calendar-order-card-content";
import type {VocabularyWord} from "./vocabulary-model";
import type {PhraseChainDefinition,PhraseChainStep} from "./phrase-chain-types";
import {explainDirectionsChainId,explainDirectionsSource} from "./explain-directions-source";

// Canonical data only: importing progress must not build a presentation library.
function studyWord(id:string):VocabularyWord{
  const item=pack.studyItems.find(item=>item.id===id);if(!item)throw new Error(`Missing directions StudyItem: ${id}`);
  const d=item.display;
  return {id,label:d.type==="noun"?`${d.definiteArticle} ${d.lemma}`:d.type==="verb"?d.infinitive:d.text,translation:pack.locales.ru[d.translationKey],...(d.type==="noun"?{noun:{lemma:d.lemma,article:d.definiteArticle,plural:d.plural,pluralArticle:d.pluralDefiniteArticle}}:{})};
}
const verb=(lemma:string)=>{const entry=gramaticaVocabulary.find(row=>row.id===`vocabulary:ga1:verb:${lemma}:entry`);if(!entry)throw new Error(`Missing directions verb: ${lemma}`);return studyWord(entry.studyItemId);};
const direction=(id:string)=>{const row=spatialCardWords.find(row=>row.wordId===id);if(!row)throw new Error(`Missing direction: ${id}`);return {id:row.wordId,label:row.pt,translation:row.ru,example:row.example};};
const later=calendarOrderCardWords.find(row=>row.key==="depois")!;
const right=direction("vocabulary:space:direita"),left=direction("vocabulary:space:esquerda"),ahead=direction("vocabulary:space:frente");
const please=studyWord("study:chunk:ga1:por-favor");
export const explainDirectionsWords:readonly VocabularyWord[]=[verb("virar"),verb("ir"),right,left,ahead,please,{id:later.wordId,label:later.lemma,translation:later.ru,example:later.example},studyWord("study:noun:estacao")];
const turn=allGramaticaLessons.find(lesson=>lesson.slug==="affirmative-instructions")!.tasks.find(task=>task.id.endsWith(":formal-turn"))!.answers[0];
// IR's formal singular vá is already taught explicitly in U27's irregular forms.
const go="vá",cap=(s:string)=>s[0].toLocaleUpperCase("pt-PT")+s.slice(1);
const turnTo=(where:string,polite=false)=>`${cap(turn)} ${where}${polite?`, ${please.label.replace(/[.!?]+$/,"")}`:""}.`;
const straight=[`${cap(go)} ${ahead.label}.`,`${cap(go)} em frente.`];
const route=(first:string,second:string)=>{
  const next=second[0].toLocaleLowerCase("pt-PT")+second.slice(1),stem=first.replace(/\.$/,"");
  return [`${first} ${cap(later.lemma)}, ${next}`,`${first} ${cap(later.lemma)} ${next}`,`${stem}; ${later.lemma}, ${next}`,`${stem}; ${later.lemma} ${next}`,`${stem}, ${later.lemma} ${next}`,`${stem} e ${later.lemma} ${next}`];
};
const straightThen=(where:string)=>straight.flatMap(first=>route(first,turnTo(where)));
function step(id:string,mode:PhraseChainStep["mode"],label:string,prompt:string,target:string,answers:string[],hint:string,explanation:string):PhraseChainStep{return {id,mode,label,hint,task:{id:`phrase:city-explain-directions:${id}`,stage:mode==="guided"?"guided":"exit",prompt,target,answers,explanation}};}
export const explainDirectionsSteps:readonly PhraseChainStep[]=[
  step("turn-right","guided","Объясняем поворот","Прохожему нужно повернуть направо. Обратись к одному человеку формально: используй Vire и para a direita.","grammar:imperative:formal-turn",[turnTo(right.label)],"Vire — форма для одного человека при формальном обращении. Направо — para a direita.","Нужна инструкция Vire para a direita. Virar — инфинитив, а vira — обращение на tu."),
  step("go-ahead","guided","Идём вперёд","Теперь объясни: «Идите вперёд». Используй форму Vá.","grammar:imperative:formal-go",straight,"Vá — формальное обращение к одному человеку. Вперёд: para a frente или em frente без de.","Vá para a frente. / Vá em frente. Не vou («я иду») и не vai (обращение на tu)."),
  step("turn-left","practice","Меняем направление","Теперь нужен поворот налево. Объясни его с Vire и para a esquerda.","chunk:direction:left",[turnTo(left.label)],"Сохрани Vire, замени только направление на para a esquerda.","Поворот налево: Vire para a esquerda. Нельзя заменить esquerda на direita."),
  step("polite-left","practice","Добавляем вежливость","Попроси повернуть налево. Используй Vire, para a esquerda и добавь por favor в конце.","chunk:politeness:please",[turnTo(left.label,true),`${cap(turn)} ${left.label} ${please.label}.`],"К инструкции поворота добавь por favor.","Vire para a esquerda, por favor. Сохрани направление и вежливое завершение."),
  step("ahead-then-right","practice","Соединяем два шага","К станции нужно сначала идти вперёд, потом повернуть направо. Дай две инструкции: первая с Vá, вторая начинается с Depois и использует Vire. Направо — para a direita.","grammar:route:sequence",straightThen(right.label),"Сначала Vá para a frente. Затем Depois, vire para a direita.","Сохрани порядок: вперёд, затем направо. Depois — «потом»; не depois de перед формой vire."),
  step("return-right","practice","Возвращаем знакомое","Вернись к одной короткой инструкции: поверните направо. Используй Vire и para a direita, без por favor.","grammar:imperative:formal-turn",[turnTo(right.label)],"Снова только один поворот направо.","Нужно Vire para a direita. Здесь нет шага вперёд и второго действия."),
  step("transfer-ahead-left","transfer","Новый маршрут","Другому прохожему нужен иной путь: вперёд, потом налево. Дай две инструкции с Vá и Vire; вторую начни с Depois. Налево — para a esquerda.","grammar:route:sequence",straightThen(left.label),"Знакомая схема, но после движения вперёд поворот теперь налево.","Не повторяй прежнее направление: Vá para a frente. Depois, vire para a esquerda."),
  step("transfer-right-ahead","transfer","Меняем порядок","Ещё один маршрут: сначала направо, затем вперёд. Дай две инструкции с Vire и Vá; вторую начни с Depois. Направо — para a direita.","grammar:route:sequence",straight.flatMap(second=>route(turnTo(right.label),second)),"Теперь первым идёт поворот направо, а после Depois — движение вперёд.","Сохрани новый порядок: Vire para a direita. Depois, vá para a frente. Вперёд-направо — другой маршрут."),
];
export const explainDirectionsChain:PhraseChainDefinition={
  id:explainDirectionsChainId,key:"city-explain-directions",title:"Объяснить дорогу · строим фразы",region:"Объяснить дорогу: строим фразы",
  canDo:"Могу вежливо объяснить поворот и последовательность двух действий на коротком маршруте.",
  prerequisites:"Повторяем знакомые направления и depois («потом»). Vire и Vá — инструкции одному человеку при формальном обращении из U26/U27; в первых двух шагах они показаны как модели. Em frente здесь означает движение вперёд, а em frente de — положение перед ориентиром.",
  words:explainDirectionsWords,steps:explainDirectionsSteps,source:explainDirectionsSource,accents:["á","ã","ç"],
  models:[{pt:turnTo(right.label),ru:"Поверните направо."},{pt:straight[0],ru:"Идите вперёд."}],
  support:[{href:"/learning/gramatica-ativa/affirmative-instructions",intro:"Инструкции и обращения · U26 →",active:"Открыть инструкции · с помощью →"},{href:"/learning/gramatica-ativa/negative-instructions",intro:"Особые формы, включая IR · U27 →",active:"Открыть формы IR · с помощью →"}],
  returnLink:{href:"/learning/city",label:"К теме «Город и дорога» →"},
};
