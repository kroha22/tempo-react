/** Resolution of the 16 deferred IDs and three ambiguous IDs from M-02.2. */
type Choice={studyItemId:string;label:string};
type Resolution={wordId:string;choices:readonly Choice[];reason:string};
const added=(key:string,label:string):Choice=>({studyItemId:`study:word-meaning:${key}`,label});
export const reviewedWordMeaningResolutions:readonly Resolution[]=[
  {wordId:"general-vocabulary:noun:escritorio",choices:[added("escritorio-office","Офис")],reason:"Рабочий офис отделён от домашнего кабинета."},
  {wordId:"general-vocabulary:verb:haver",choices:[added("haver-existence","Иметься, существовать")],reason:"Инфинитив безличного глагола, а не карточка конструкции há."},
  {wordId:"general-vocabulary:verb:dever",choices:[added("dever-obligation","Быть обязанным")],reason:"Обязанность отделена от совета с deveria."},
  {wordId:"general-vocabulary:verb:tocar",choices:[added("tocar-touch","Трогать, касаться"),added("tocar-instrument","Играть на инструменте")],reason:"Два значения выбираются отдельно; звон телефона не подходит."},
  {wordId:"general-vocabulary:verb:apresentar",choices:[added("apresentar-introduce","Представлять кого-либо")],reason:"Полноценный глагол с управлением и примером."},
  {wordId:"general-vocabulary:noun:jantar",choices:[added("jantar-meal","Ужин")],reason:"Существительное отделено от глагола ужинать."},
  {wordId:"general-vocabulary:noun:doente",choices:[added("doente-patient","Больной, пациент")],reason:"Существительное отделено от прилагательного."},
  {wordId:"general-vocabulary:noun:pessoa",choices:[added("pessoa-person","Человек")],reason:"Именная парадигма вместо карточки чтения."},
  {wordId:"general-vocabulary:noun:conselho",choices:[added("conselho-advice","Совет, рекомендация")],reason:"Именная парадигма и конкретное значение."},
  {wordId:"general-vocabulary:adjective:diferente",choices:[added("diferente-different","Другой, отличающийся")],reason:"Прилагательное с формами и управлением."},
  {wordId:"general-vocabulary:adverb-or-other:pouco",choices:[added("pouco-adverb","Мало — о действии"),{studyItemId:"study:ga1:determiner:pouco:entry",label:"Мало — количество предметов или времени"}],reason:"Наречие и определитель выбираются по контексту."},
  {wordId:"general-vocabulary:adverb-or-other:bem",choices:[added("bem-basic-manner","Хорошо")],reason:"Основная степень отделена от сравнения bem/melhor."},
  {wordId:"general-vocabulary:adverb-or-other:mal",choices:[added("mal-basic-manner","Плохо")],reason:"Основная степень отделена от сравнения mal/pior."},
  {wordId:"phonics-word:pessoa",choices:[added("pessoa-person","Человек")],reason:"Одна именная карточка для обоих источников pessoa."},
  {wordId:"phonics-word:cinema",choices:[{studyItemId:"study:ga1:noun:cinema:entry",label:"Кинотеатр"}],reason:"Существующий пример Vamos ao cinema уже обозначает посещение кинотеатра; дубль не нужен."},
  {wordId:"prep-keyword:nasal:0",choices:[added("campo-field","Поле")],reason:"Поле отделено от сельской местности."},
  {wordId:"general-vocabulary:verb:ter",choices:[{studyItemId:"study:ga1:verb:ter:entry",label:"Иметь"}],reason:"В том же повседневном наборе уже есть GA1 карточка ter с переводом иметь; используем её. Прежняя Route-цель владения не меняется."},
  {wordId:"general-vocabulary:verb:ficar",choices:[{studyItemId:"study:ga1:verb:ficar:entry",label:"Оставаться"},{studyItemId:"study:verb:ficar:location",label:"Находиться, быть расположенным"}],reason:"Оба существующих значения сохраняются и выбираются отдельно."},
  {wordId:"general-vocabulary:adverb-or-other:muito",choices:[{studyItemId:"study:ga1:adverb:muito:degree",label:"Очень"},{studyItemId:"study:ga1:determiner:muito:quantity",label:"Много"}],reason:"Степень признака и количество выбираются отдельно."},
];
const resolutions=new Map(reviewedWordMeaningResolutions.map(row=>[row.wordId,row]));
export function wordCardMeaningChoices(wordId:string):readonly Choice[]{const choices=resolutions.get(wordId)?.choices;return choices&&choices.length>1?choices:[];}
export function resolvedSingleWordMeaning(wordId:string):string|undefined{const choices=resolutions.get(wordId)?.choices;return choices?.length===1?choices[0].studyItemId:undefined;}
const marker=(id:string)=>`card-meaning:${id}`;
/** Whitelisted, deterministic after JSON source union; never infer from arbitrary profile text. */
export function boundWordCardMeaning(wordId:string,sources:readonly string[]=[]):string|undefined{return wordCardMeaningChoices(wordId).find(choice=>sources.includes(marker(choice.studyItemId)))?.studyItemId;}
export function wordCardMeaningMarker(wordId:string,studyItemId:string):string{
  if(!wordCardMeaningChoices(wordId).some(choice=>choice.studyItemId===studyItemId))throw new Error("Invalid word meaning");
  return marker(studyItemId);
}
