import type {Chunk,Example,StudyItem} from "./types.ts";

/** Reviewed whole expressions. Identity is explicit and independent of punctuation or translation. */
export const spatialCardWords = [
  {"key":"para-baixo","wordId":"vocabulary:space:baixo","pt":"para baixo","ru":"Вниз","example":{"pt":"A seta aponta para baixo.","ru":"Стрелка направлена вниз."},"note":"Направление вниз. Сохраняем целое выражение para baixo; оно не меняется по роду и числу."},
  {"key":"para-cima","wordId":"vocabulary:space:cima","pt":"para cima","ru":"Вверх","example":{"pt":"A seta aponta para cima.","ru":"Стрелка направлена вверх."},"note":"Направление вверх. Para cima обозначает направление; em cima de связывает положение предмета с ориентиром."},
  {"key":"para-a-direita","wordId":"vocabulary:space:direita","pt":"para a direita","ru":"Направо","example":{"pt":"A seta aponta para a direita.","ru":"Стрелка направлена направо."},"note":"Направление вправо. В этой форме para и артикль a пишутся отдельно: para a direita."},
  {"key":"em-frente-de","wordId":"vocabulary:space:em-frente-de","pt":"em frente de","ru":"Перед / напротив","example":{"pt":"A cadeira está em frente da mesa.","ru":"Стул стоит перед столом."},"note":"Положение перед ориентиром или напротив него. После de возможны do/da/dos/das: em frente da mesa. Изучаем целую форму отдельно от à frente de и направления para a frente."},
  {"key":"para-a-esquerda","wordId":"vocabulary:space:esquerda","pt":"para a esquerda","ru":"Налево","example":{"pt":"O carro vira para a esquerda.","ru":"Машина поворачивает налево."},"note":"Направление влево. Сохраняем предлог и артикль: para a esquerda."},
  {"key":"para-a-frente","wordId":"vocabulary:space:frente","pt":"para a frente","ru":"Вперёд","example":{"pt":"Dou dois passos para a frente.","ru":"Я делаю два шага вперёд."},"note":"Движение вперёд. Para a frente задаёт направление, а em frente de — положение относительно ориентира."},
  {"key":"longe-de","wordId":"vocabulary:space:longe-de","pt":"longe de","ru":"Далеко от","example":{"pt":"A escola fica longe da minha casa.","ru":"Школа находится далеко от моего дома."},"note":"Расстояние до ориентира: longe de. Перед артиклем de соединяется с ним: longe do parque, longe da escola."},
  {"key":"para-tras","wordId":"vocabulary:space:tras","pt":"para trás","ru":"Назад","example":{"pt":"Dou um passo para trás.","ru":"Я делаю шаг назад."},"note":"Движение назад. Сохраняем ударение в trás и целую форму para trás."},
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const spatialCardId=(key:string)=>`study:spatial:${key}`;
const targets=new Map<string,string>(spatialCardWords.map(row=>[row.wordId,spatialCardId(row.key)]));
export const spatialCardTarget=(wordId:string)=>targets.get(wordId);
export const spatialRu:Record<string,string>={};
export const spatialChunks:Chunk[]=spatialCardWords.map(row=>{
  const glossKey=`spatial.${row.key}.ru`;spatialRu[glossKey]=row.ru;
  return {...base,id:`chunk:spatial:${row.key}`,kind:"chunk",text:row.pt,normalizedText:row.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey,register:"neutral",exampleIds:[`example:spatial:${row.key}`]};
});
export const spatialExamples:Example[]=spatialCardWords.map(row=>{
  const translationKey=`spatial.${row.key}.example.ru`;spatialRu[translationKey]=row.example.ru;
  return {...base,id:`example:spatial:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[spatialCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const spatialStudyItems:StudyItem[]=spatialCardWords.map(row=>({...base,id:spatialCardId(row.key),kind:"study-item",target:{type:"chunk",chunkId:`chunk:spatial:${row.key}`},display:{type:"chunk",text:row.pt,translationKey:`spatial.${row.key}.ru`},defaultExampleId:`example:spatial:${row.key}`,cardEligible:true}));
