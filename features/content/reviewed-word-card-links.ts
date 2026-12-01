import {pastFormCardTarget} from "./past-form-card-content.ts";
import {presentFormCardTarget} from "./present-form-card-content.ts";
import {schoolFriendCardTarget} from "./school-friend-card-content.ts";
import {schoolActionCardTarget} from "./school-action-card-content.ts";
import {schoolRequestCardTarget} from "./school-request-card-content.ts";
import {readingContrastCardTarget} from "./reading-contrast-card-content.ts";
import {shoppingServiceCardTarget} from "./shopping-service-card-content.ts";
import {actionChangeCardTarget} from "./action-change-card-content.ts";
import {studyDecisionCardTarget} from "./study-decision-card-content.ts";
import {relationsCardTarget} from "./relations-card-content.ts";
import {cooperationCardTarget} from "./cooperation-card-content.ts";
import {movementTravelCardTarget} from "./movement-travel-card-content.ts";
import {homeTechCardTarget} from "./home-tech-card-content.ts";
import {healthBodyCardTarget} from "./health-body-card-content.ts";
import {foodExpansionCardTarget} from "./food-expansion-card-content.ts";
import {spatialCardTarget} from "./spatial-card-content.ts";
import {calendarOrderCardTarget} from "./calendar-order-card-content.ts";
import {colorCardTarget} from "./color-card-content.ts";
import {shopCafeCardTarget} from "./shop-cafe-card-content.ts";
import {meetingCardTarget} from "./meeting-card-content.ts";
import {smallTalkCardTarget} from "./small-talk-card-content.ts";
import {everydayRequestCardTarget} from "./everyday-request-card-content.ts";
import {politenessCardTarget} from "./politeness-card-content.ts";
import {greetingCardTarget} from "./greeting-card-content.ts";
import {resolvedSingleWordMeaning} from "./reviewed-word-card-meanings.ts";
import {nounMorphologyCardTarget} from "./noun-card-morphology.ts";
/** Historical M-02.2 decisions; M-02.3 resolutions below supersede deferred rows. */
export const reviewedWordCardLinks = [
  {"wordId": "general-vocabulary:verb:dizer", "studyItemId": "study:ga1:verb:dizer:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:o-gato", "studyItemId": "study:noun:gato", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "clothing-camisola", "studyItemId": "study:ga1:noun:camisola:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "vocabulary:space:atras-de", "studyItemId": "study:ga1:chunk:atras-de:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "vocabulary:space:entre", "studyItemId": "study:ga1:preposition:entre:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:a-casa", "studyItemId": "study:ga1:noun:casa:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:a-escola", "studyItemId": "study:ga1:noun:escola:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:a-farmacia", "studyItemId": "study:noun:farmacia", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:a-cadeira", "studyItemId": "study:noun:cadeira", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:a-mesa", "studyItemId": "study:noun:mesa", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "house-janela", "studyItemId": "study:noun:janela", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "house-cama", "studyItemId": "study:noun:cama", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "house-mesa", "studyItemId": "study:noun:mesa", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "house-carro", "studyItemId": "study:ga1:noun:carro:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:apartamento", "studyItemId": "study:ga1:noun:apartamento:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:chave", "studyItemId": "study:noun:chave", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:conversar", "studyItemId": "study:ga1:verb:conversar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:contar", "studyItemId": "study:ga1:verb:contar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:estacao", "studyItemId": "study:noun:estacao", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:escritorio", "studyItemId": "study:home:noun:escritorio:home-office", "decision": "defer", "reason": "Офис и домашний рабочий кабинет требуют различения значения."},
  {"wordId": "general-vocabulary:verb:haver", "studyItemId": "study:chunk:ha-presence", "decision": "defer", "reason": "Инфинитив haver и конструкция há — разные учебные цели."},
  {"wordId": "general-vocabulary:verb:poder", "studyItemId": "study:ga1:verb:poder:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:dever", "studyItemId": "study:ga1:verb:dever:entry", "decision": "defer", "reason": "Обязанность и совет «следовало бы» требуют различения значения."},
  {"wordId": "general-vocabulary:verb:passar", "studyItemId": "study:ga1:verb:passar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:chegar", "studyItemId": "study:ga1:verb:chegar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:voltar", "studyItemId": "study:ga1:verb:voltar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:levantar-se", "studyItemId": "study:ga1:verb:levantar-se:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:deitar-se", "studyItemId": "study:ga1:verb:deitar-se:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:perder", "studyItemId": "study:ga1:verb:perder:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:tocar", "studyItemId": "study:ga1:verb:tocar:entry", "decision": "defer", "reason": "Трогать/играть на инструменте и звонить — разные значения."},
  {"wordId": "general-vocabulary:verb:subir", "studyItemId": "study:ga1:verb:subir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:descer", "studyItemId": "study:ga1:verb:descer:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:viajar", "studyItemId": "study:ga1:verb:viajar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:conduzir", "studyItemId": "study:ga1:verb:conduzir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:dirigir", "studyItemId": "study:ga1:verb:dirigir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:encontrar-se", "studyItemId": "study:ga1:verb:encontrar-se:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:conhecer", "studyItemId": "study:ga1:verb:conhecer:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:decidir", "studyItemId": "study:ga1:verb:decidir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:conseguir", "studyItemId": "study:ga1:verb:conseguir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:proteger", "studyItemId": "study:ga1:verb:proteger:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:responder", "studyItemId": "study:ga1:verb:responder:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:compreender", "studyItemId": "study:ga1:verb:compreender:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:discutir", "studyItemId": "study:ga1:verb:discutir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:destruir", "studyItemId": "study:ga1:verb:destruir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:acontecer", "studyItemId": "study:ga1:verb:acontecer:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:organizar", "studyItemId": "study:ga1:verb:organizar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:vestir", "studyItemId": "study:ga1:verb:vestir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:despir", "studyItemId": "study:ga1:verb:despir:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:enviar", "studyItemId": "study:ga1:verb:enviar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:emprestar", "studyItemId": "study:ga1:verb:emprestar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:oferecer", "studyItemId": "study:ga1:verb:oferecer:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:convidar", "studyItemId": "study:ga1:verb:convidar:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:verb:apresentar", "studyItemId": "study:reading:apresentar", "decision": "defer", "reason": "Карточка чтения не заменяет подготовленную глагольную цель."},
  {"wordId": "general-vocabulary:verb:acabar-de", "studyItemId": "study:ga1:chunk:acabar-de:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:sala", "studyItemId": "study:noun:sala", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:revista", "studyItemId": "study:ga1:noun:revista:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:negocio", "studyItemId": "study:ga1:noun:negocio:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:jantar", "studyItemId": "study:ga1:verb:jantar:entry", "decision": "defer", "reason": "Существительное «ужин» не объединяется с глаголом «ужинать»."},
  {"wordId": "general-vocabulary:noun:estrada", "studyItemId": "study:ga1:noun:estrada:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:viagem", "studyItemId": "study:ga1:noun:viagem:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:doente", "studyItemId": "study:ga1:adjective:doente:entry", "decision": "defer", "reason": "Существительное «больной» не объединяется с прилагательным."},
  {"wordId": "general-vocabulary:noun:pessoa", "studyItemId": "study:reading:pessoa", "decision": "defer", "reason": "Карточка чтения не содержит полной именной парадигмы."},
  {"wordId": "general-vocabulary:noun:noticia", "studyItemId": "study:ga1:noun:noticia:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:medo", "studyItemId": "study:ga1:noun:medo:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:pais", "studyItemId": "study:ga1:noun:pais:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:noun:conselho", "studyItemId": "study:reading:conselho", "decision": "defer", "reason": "Карточка чтения не содержит полной именной парадигмы."},
  {"wordId": "general-vocabulary:adjective:limpo", "studyItemId": "study:ga1:adjective:limpo:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:adjective:sujo", "studyItemId": "study:ga1:adjective:sujo:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:adjective:salgado", "studyItemId": "study:ga1:adjective:salgado:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:adjective:azedo", "studyItemId": "study:ga1:adjective:azedo:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:adjective:inteligente", "studyItemId": "study:ga1:adjective:inteligente:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "general-vocabulary:adjective:diferente", "studyItemId": "study:reading:diferente", "decision": "defer", "reason": "Карточка чтения не заменяет подготовленную цель прилагательного."},
  {"wordId": "general-vocabulary:adverb-or-other:pouco", "studyItemId": "study:ga1:determiner:pouco:entry", "decision": "defer", "reason": "Наречие и определитель требуют проверки контекста."},
  {"wordId": "general-vocabulary:adverb-or-other:bem", "studyItemId": "study:ga1:adverb:bem:manner", "decision": "defer", "reason": "Общее «хорошо» и сравнительная цель bem/melhor не объединяются."},
  {"wordId": "general-vocabulary:adverb-or-other:mal", "studyItemId": "study:ga1:adverb:mal:manner", "decision": "defer", "reason": "Общее «плохо» и сравнительная цель mal/pior не объединяются."},
  {"wordId": "phonics-word:pessoa", "studyItemId": "study:reading:pessoa", "decision": "defer", "reason": "Карточка чтения не содержит полной именной парадигмы."},
  {"wordId": "phonics-word:cinema", "studyItemId": "study:ga1:noun:cinema:entry", "decision": "defer", "reason": "Кинотеатр и кино требуют уточнения значения существующей карточки."},
  {"wordId": "phonics-word:festa", "studyItemId": "study:ga1:noun:festa:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "prep-keyword:nasal:0", "studyItemId": "study:ga1:noun:campo:entry", "decision": "defer", "reason": "Поле и сельская местность требуют различения значения."},
  {"wordId": "prep-keyword:clusters:0", "studyItemId": "study:body:noun:braco:arm", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "scene-word:o-livro", "studyItemId": "study:noun:livro", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
  {"wordId": "prep-keyword:timeline:1", "studyItemId": "study:ga1:adverb:antes:entry", "decision": "link", "reason": "Совпадают учебное значение и подготовленная карточка; используются её формы и примеры."},
 ] as const;
const approved = new Map<string,string>(reviewedWordCardLinks.filter(row=>row.decision==="link").map(row=>[row.wordId,row.studyItemId]));
export function reviewedWordCardTarget(wordId:string):string|undefined{return pastFormCardTarget(wordId)??presentFormCardTarget(wordId)??schoolFriendCardTarget(wordId)??schoolActionCardTarget(wordId)??schoolRequestCardTarget(wordId)??readingContrastCardTarget(wordId)??shoppingServiceCardTarget(wordId)??actionChangeCardTarget(wordId)??studyDecisionCardTarget(wordId)??relationsCardTarget(wordId)??cooperationCardTarget(wordId)??movementTravelCardTarget(wordId)??homeTechCardTarget(wordId)??healthBodyCardTarget(wordId)??foodExpansionCardTarget(wordId)??spatialCardTarget(wordId)??calendarOrderCardTarget(wordId)??colorCardTarget(wordId)??shopCafeCardTarget(wordId)??meetingCardTarget(wordId)??smallTalkCardTarget(wordId)??everydayRequestCardTarget(wordId)??politenessCardTarget(wordId)??greetingCardTarget(wordId)??resolvedSingleWordMeaning(wordId)??nounMorphologyCardTarget(wordId)??approved.get(wordId);}
