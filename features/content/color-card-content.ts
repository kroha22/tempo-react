import type {Example,WordStudyItem} from "./types.ts";

/** Colour adjectives, separate from nominal colour names, fruit and flower senses. */
export const colorCardWords = [
  {"key":"amarelo","wordId":"vocabulary:color:amarelo","lemma":"amarelo","ru":"Жёлтый","forms":{"ms":"amarelo","fs":"amarela","mp":"amarelos","fp":"amarelas"},"example":{"pt":"A camisola é amarela e os sapatos são amarelos.","ru":"Свитер жёлтый, а туфли жёлтые."},"note":"Форма согласуется с родом и числом существительного в португальском: amarelo, amarela, amarelos, amarelas."},
  {"key":"azul","wordId":"vocabulary:color:azul","lemma":"azul","ru":"Синий / голубой","forms":{"ms":"azul","fs":"azul","mp":"azuis","fp":"azuis"},"example":{"pt":"O céu é azul e as portas são azuis.","ru":"Небо голубое, а двери синие."},"note":"Общая форма для двух родов: azul; множественное число azuis. В русском по контексту — синий или голубой."},
  {"key":"bege","wordId":"vocabulary:color:bege","lemma":"bege","ru":"Бежевый","forms":{"ms":"bege","fs":"bege","mp":"beges","fp":"beges"},"example":{"pt":"O casaco é bege e as calças são beges.","ru":"Куртка бежевая, а брюки бежевые."},"note":"Одна форма для двух родов; множественное число beges. Используем португальское написание bege."},
  {"key":"branco","wordId":"vocabulary:color:branco","lemma":"branco","ru":"Белый","forms":{"ms":"branco","fs":"branca","mp":"brancos","fp":"brancas"},"example":{"pt":"As paredes são brancas e o teto é branco.","ru":"Стены белые, а потолок белый."},"note":"Четыре формы по роду и числу: branco, branca, brancos, brancas."},
  {"key":"castanho","wordId":"vocabulary:color:castanho","lemma":"castanho","ru":"Коричневый","forms":{"ms":"castanho","fs":"castanha","mp":"castanhos","fp":"castanhas"},"example":{"pt":"As botas são castanhas e o casaco é castanho.","ru":"Сапоги коричневые, а куртка коричневая."},"note":"Для коричневого используем обычное в Португалии castanho. Здесь цвет предмета, отдельно от существительного castanha — каштан."},
  {"key":"cinzento","wordId":"vocabulary:color:cinzento","lemma":"cinzento","ru":"Серый","forms":{"ms":"cinzento","fs":"cinzenta","mp":"cinzentos","fp":"cinzentas"},"example":{"pt":"A saia é cinzenta e os casacos são cinzentos.","ru":"Юбка серая, а куртки серые."},"note":"Цветовое прилагательное с четырьмя формами. Для серого в этом наборе используем cinzento."},
  {"key":"laranja","wordId":"vocabulary:color:laranja","lemma":"laranja","ru":"Оранжевый","forms":{"ms":"laranja","fs":"laranja","mp":"laranja","fp":"laranja"},"example":{"pt":"O casaco é laranja e as camisas são laranja.","ru":"Куртка оранжевая, а рубашки оранжевые."},"note":"В выбранной цветовой форме laranja не меняется по роду и числу: casaco laranja, camisas laranja. Существительное a laranja — апельсин — отдельная цель."},
  {"key":"preto","wordId":"vocabulary:color:preto","lemma":"preto","ru":"Чёрный","forms":{"ms":"preto","fs":"preta","mp":"pretos","fp":"pretas"},"example":{"pt":"O gato é preto e as botas são pretas.","ru":"Кот чёрный, а сапоги чёрные."},"note":"Четыре формы цвета по роду и числу: preto, preta, pretos, pretas."},
  {"key":"rosa","wordId":"vocabulary:color:rosa","lemma":"rosa","ru":"Розовый","forms":{"ms":"rosa","fs":"rosa","mp":"rosa","fp":"rosa"},"example":{"pt":"O vestido é rosa e as camisas são rosa.","ru":"Платье розовое, а рубашки розовые."},"note":"В выбранной цветовой форме rosa не меняется по роду и числу: vestido rosa, camisas rosa. Существительное a rosa — цветок — отдельная цель."},
  {"key":"roxo","wordId":"vocabulary:color:roxo","lemma":"roxo","ru":"Фиолетовый","forms":{"ms":"roxo","fs":"roxa","mp":"roxos","fp":"roxas"},"example":{"pt":"O vestido é roxo e as flores são roxas.","ru":"Платье фиолетовое, а цветы фиолетовые."},"note":"Здесь цвет предмета: roxo, roxa, roxos, roxas. Форму определяет существительное, не пол говорящего."},
  {"key":"verde","wordId":"vocabulary:color:verde","lemma":"verde","ru":"Зелёный","forms":{"ms":"verde","fs":"verde","mp":"verdes","fp":"verdes"},"example":{"pt":"A porta é verde e os carros são verdes.","ru":"Дверь зелёная, а машины зелёные."},"note":"Общая форма verde для двух родов; множественное число verdes."},
  {"key":"vermelho","wordId":"vocabulary:color:vermelho","lemma":"vermelho","ru":"Красный","forms":{"ms":"vermelho","fs":"vermelha","mp":"vermelhos","fp":"vermelhas"},"example":{"pt":"A mala é vermelha e os livros são vermelhos.","ru":"Сумка красная, а книги красные."},"note":"Четыре формы цвета: vermelho, vermelha, vermelhos, vermelhas."},
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const colorCardId=(key:string)=>`study:color:${key}`;
const targets=new Map<string,string>(colorCardWords.map(row=>[row.wordId,colorCardId(row.key)]));
export const colorCardTarget=(wordId:string)=>targets.get(wordId);
export function colorCardFront(row:typeof colorCardWords[number]):string{
  const singular=[...new Set([row.forms.ms,row.forms.fs])].join(" / ");
  const plural=[...new Set([row.forms.mp,row.forms.fp])].join(" / ");
  return singular===plural?singular:`${singular} — ${plural}`;
}
export const colorCardRu:Record<string,string>={};
export const colorCardExamples:Example[]=colorCardWords.map(row=>{
  colorCardRu[`color.${row.key}.ru`]=row.ru;
  const translationKey=`color.${row.key}.example.ru`;colorCardRu[translationKey]=row.example.ru;
  return {...base,id:`example:color:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[colorCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const colorCardStudyItems:WordStudyItem[]=colorCardWords.map(row=>({...base,id:colorCardId(row.key),kind:"study-item",target:{type:"lexeme-sense",senseId:`sense:color:${row.key}:appearance`,partOfSpeech:"adjective"},display:{type:"word",text:colorCardFront(row),partOfSpeech:"adjective",translationKey:`color.${row.key}.ru`},defaultExampleId:`example:color:${row.key}`,cardEligible:true}));
