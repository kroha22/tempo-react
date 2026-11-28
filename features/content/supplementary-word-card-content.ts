import type {Example,OtherWordClass,StudyItem} from "./types.ts";

type Meaning={key:string;lemma:string;partOfSpeech:"noun"|"verb"|OtherWordClass;ru:string;example:{pt:string;ru:string};note?:string;noun?:{article:"o"|"a";plural:string;pluralArticle:"os"|"as"};forms?:string};
/** M-02.3: authored senses, independent of the reading fragments and comparison cards. */
export const supplementaryWordMeanings:readonly Meaning[]=[
  {key:"escritorio-office",lemma:"escritório",partOfSpeech:"noun",ru:"офис",noun:{article:"o",plural:"escritórios",pluralArticle:"os"},example:{pt:"Trabalho num escritório no centro da cidade.",ru:"Я работаю в офисе в центре города."},note:"Здесь офис как место работы. Домашний рабочий кабинет изучается отдельно."},
  {key:"haver-existence",lemma:"haver",partOfSpeech:"verb",ru:"иметься, существовать",example:{pt:"Pode haver atrasos.",ru:"Могут быть задержки."},note:"Безличное haver в значении существования; после pode — инфинитив. Конструкция há и вспомогательное haver — отдельные цели."},
  {key:"dever-obligation",lemma:"dever",partOfSpeech:"verb",ru:"быть должным, быть обязанным",example:{pt:"Devo entregar o relatório hoje.",ru:"Я должен сдать отчёт сегодня."},note:"dever + инфинитив: обязанность в данном контексте. Совет с deveria изучается отдельно."},
  {key:"tocar-touch",lemma:"tocar",partOfSpeech:"verb",ru:"трогать, касаться",example:{pt:"Ele toca na parede.",ru:"Он касается стены."},note:"tocar em algo — касаться чего-либо; na = em + a. Не звонить и не играть на инструменте."},
  {key:"tocar-instrument",lemma:"tocar",partOfSpeech:"verb",ru:"играть на музыкальном инструменте",example:{pt:"Ela toca piano.",ru:"Она играет на пианино."},note:"tocar + название инструмента. Звон телефона и прикосновение — другие значения."},
  {key:"apresentar-introduce",lemma:"apresentar",partOfSpeech:"verb",ru:"представлять кого-либо, знакомить",example:{pt:"A Ana apresenta o irmão aos colegas.",ru:"Ана представляет брата коллегам."},note:"apresentar alguém a alguém — представить кого-либо кому-либо."},
  {key:"jantar-meal",lemma:"jantar",partOfSpeech:"noun",ru:"ужин",noun:{article:"o",plural:"jantares",pluralArticle:"os"},example:{pt:"O jantar está na mesa.",ru:"Ужин на столе."},note:"Существительное o jantar. Глагол jantar — ужинать — остаётся отдельной карточкой."},
  {key:"doente-patient",lemma:"doente",partOfSpeech:"noun",ru:"больной, пациент",noun:{article:"o",plural:"doentes",pluralArticle:"os"},example:{pt:"O médico observa o doente.",ru:"Врач осматривает пациента."},note:"Также a doente — as doentes о женщине. Прилагательное doente («больной») изучается отдельно."},
  {key:"pessoa-person",lemma:"pessoa",partOfSpeech:"noun",ru:"человек",noun:{article:"a",plural:"pessoas",pluralArticle:"as"},example:{pt:"Há três pessoas à espera.",ru:"Три человека ждут."},note:"Существительное женского рода a pessoa независимо от пола человека."},
  {key:"conselho-advice",lemma:"conselho",partOfSpeech:"noun",ru:"совет, рекомендация",noun:{article:"o",plural:"conselhos",pluralArticle:"os"},example:{pt:"Preciso de um conselho.",ru:"Мне нужен совет."},note:"Здесь рекомендация, а не совет как организация."},
  {key:"diferente-different",lemma:"diferente",partOfSpeech:"adjective",ru:"другой, отличающийся",forms:"diferente / diferentes",example:{pt:"Esta casa é diferente daquela.",ru:"Этот дом отличается от того."},note:"Одна форма для обоих родов; множественное число diferentes. diferente de — отличающийся от."},
  {key:"pouco-adverb",lemma:"pouco",partOfSpeech:"adverb",ru:"мало (о действии)",example:{pt:"Durmo pouco.",ru:"Я мало сплю."},note:"Наречие не изменяется. Количество перед существительным, например pouco tempo, — отдельная цель."},
  {key:"bem-basic-manner",lemma:"bem",partOfSpeech:"adverb",ru:"хорошо",example:{pt:"Ela canta bem.",ru:"Она хорошо поёт."},note:"Основная степень. Сравнение bem / melhor («лучше») остаётся отдельной карточкой."},
  {key:"mal-basic-manner",lemma:"mal",partOfSpeech:"adverb",ru:"плохо",example:{pt:"Dormi mal esta noite.",ru:"Этой ночью я плохо спал."},note:"Основная степень. Сравнение mal / pior («хуже») остаётся отдельной карточкой."},
  {key:"campo-field",lemma:"campo",partOfSpeech:"noun",ru:"поле",noun:{article:"o",plural:"campos",pluralArticle:"os"},example:{pt:"O agricultor trabalha no campo de trigo.",ru:"Земледелец работает на пшеничном поле."},note:"Участок земли, поле; сельская местность и спортивная площадка — другие значения."},
];
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const supplementaryWordCardId=(key:string)=>`study:word-meaning:${key}`;
export const supplementaryWordRu:Record<string,string>={};
export const supplementaryWordExamples:Example[]=supplementaryWordMeanings.map(row=>{
  const translationKey=`word-meaning.${row.key}.example.ru`;supplementaryWordRu[translationKey]=row.example.ru;
  return {...base,id:`example:word-meaning:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[supplementaryWordCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const supplementaryWordStudyItems:StudyItem[]=supplementaryWordMeanings.map((row):StudyItem=>{
  const translationKey=`word-meaning.${row.key}.ru`;supplementaryWordRu[translationKey]=row.ru;
  const common={...base,id:supplementaryWordCardId(row.key),kind:"study-item" as const,defaultExampleId:`example:word-meaning:${row.key}`,cardEligible:true};
  const senseId=`sense:word-meaning:${row.key}`;
  if(row.partOfSpeech==="noun"){
    if(!row.noun)throw new Error(`Missing noun paradigm: ${row.key}`);
    return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"noun"},display:{type:"noun",lemma:row.lemma,definiteArticle:row.noun.article,plural:row.noun.plural,pluralDefiniteArticle:row.noun.pluralArticle,translationKey}};
  }
  if(row.partOfSpeech==="verb")return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:"verb"},display:{type:"verb",infinitive:row.lemma,translationKey}};
  return {...common,target:{type:"lexeme-sense",senseId,partOfSpeech:row.partOfSpeech},display:{type:"word",text:row.forms??row.lemma,partOfSpeech:row.partOfSpeech,translationKey}};
});
