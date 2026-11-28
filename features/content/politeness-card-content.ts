import type {Chunk,Example,StudyItem} from "./types.ts";

/** Whole courtesy formulas: explicit identities, without matching arbitrary text at runtime. */
export const politenessCardWords = [
  {key:"obrigado",wordId:"quick:obrigado",pt:"Obrigado.",ru:"Спасибо (говорит мужчина или мальчик).",register:"neutral",example:{pt:"O Rui diz: «Obrigado pela ajuda!»",ru:"Руй говорит: «Спасибо за помощь!»"},note:"Форма благодарности от лица мужчины или мальчика. Выбор obrigado/obrigada зависит от говорящего, а не от адресата. Не значение «обязанный»."},
  {key:"obrigada",wordId:"quick:obrigada",pt:"Obrigada.",ru:"Спасибо (говорит женщина или девочка).",register:"neutral",example:{pt:"A Ana diz: «Obrigada pela ajuda!»",ru:"Ана говорит: «Спасибо за помощь!»"},note:"Форма благодарности от лица женщины или девочки. Выбор формы зависит от того, кто благодарит, а не от пола собеседника."},
  {key:"de-nada",wordId:"quick:de-nada",pt:"De nada.",ru:"Не за что.",register:"neutral",example:{pt:"— Obrigado pela ajuda! — De nada!",ru:"— Спасибо за помощь! — Не за что!"},note:"Ответ на благодарность. Целая формула, отдельно от nada («ничего»)."},
  {key:"desculpa",wordId:"quick:desculpa",pt:"Desculpa.",ru:"Извини (на ты).",register:"informal",example:{pt:"Desculpa, enganei-me no teu nome.",ru:"Извини, я ошибся в твоём имени."},note:"Обращение на tu: извинение знакомому человеку. Здесь формула, а не существительное a desculpa («оправдание»)."},
  {key:"com-licenca",wordId:"quick:com-licenca",pt:"Com licença.",ru:"Разрешите / извините (чтобы пройти).",register:"neutral",example:{pt:"Com licença, posso passar?",ru:"Разрешите, можно пройти?"},note:"Чтобы пройти, войти или вежливо привлечь внимание. Не ответ на благодарность и не извинение за ошибку."},
  {key:"preciso-de-ajuda",wordId:"vocabulary:cooperation:help",pt:"Preciso de ajuda.",ru:"Мне нужна помощь.",register:"neutral",example:{pt:"Preciso de ajuda com este exercício.",ru:"Мне нужна помощь с этим упражнением."},note:"Целая просьба о помощи от первого лица. Существительное a ajuda и глагол ajudar изучаются отдельно."},
  {key:"desculpe",wordId:"vocabulary:essential:desculpe",pt:"Desculpe.",ru:"Извините (вежливо).",register:"formal",example:{pt:"Desculpe, enganei-me no seu nome.",ru:"Извините, я ошибся в Вашем имени."},note:"Вежливое обращение к одному человеку; здесь извинение за ошибку. Отдельно от формы desculpa при обращении на tu."},
  {key:"esta-tudo-bem",wordId:"vocabulary:essential:esta-tudo-bem",pt:"Está tudo bem.",ru:"Всё в порядке.",register:"neutral",example:{pt:"Não te preocupes, está tudo bem.",ru:"Не волнуйся, всё в порядке."},note:"Утверждение, что всё в порядке. Отдельно от приветственного вопроса Tudo bem? и целого Olá, tudo bem?."},
  {key:"muito-obrigada",wordId:"vocabulary:essential:muito-obrigada",pt:"Muito obrigada.",ru:"Большое спасибо (говорит женщина или девочка).",register:"neutral",example:{pt:"A Ana diz: «Muito obrigada pelo presente!»",ru:"Ана говорит: «Большое спасибо за подарок!»"},note:"Усиленная благодарность от лица женщины или девочки. Muito остаётся неизменным; obrigada согласуется с говорящей."},
  {key:"muito-obrigado",wordId:"vocabulary:essential:muito-obrigado",pt:"Muito obrigado.",ru:"Большое спасибо (говорит мужчина или мальчик).",register:"neutral",example:{pt:"O Rui diz: «Muito obrigado pelo presente!»",ru:"Руй говорит: «Большое спасибо за подарок!»"},note:"Усиленная благодарность от лица мужчины или мальчика. Отдельно от краткого Obrigado и женской формы Muito obrigada."},
  {key:"nao-faz-mal",wordId:"vocabulary:essential:nao-faz-mal",pt:"Não faz mal.",ru:"Ничего страшного.",register:"neutral",example:{pt:"— Desculpa o atraso. — Não faz mal.",ru:"— Извини за опоздание. — Ничего страшного."},note:"Здесь успокаивающий ответ на извинение. Не буквальное утверждение о вреде для здоровья."},
  {key:"se-faz-favor",wordId:"vocabulary:essential:se-faz-favor",pt:"Se faz favor.",ru:"Пожалуйста (при просьбе).",register:"service-formula",example:{pt:"Um copo de água, se faz favor.",ru:"Стакан воды, пожалуйста."},note:"Формула вежливой просьбы, распространённая в Португалии. Отдельная формула от Por favor; не ответ «не за что»."},
] as const;
const base={schemaVersion:1,contentRevision:1,status:"reviewed" as const};
export const politenessCardId=(key:string)=>`study:politeness:${key}`;
const targets=new Map<string,string>(politenessCardWords.map(row=>[row.wordId,politenessCardId(row.key)]));
export const politenessCardTarget=(wordId:string)=>targets.get(wordId);
export const politenessRu:Record<string,string>={};
export const politenessChunks:Chunk[]=politenessCardWords.map(row=>{
  const glossKey=`politeness.${row.key}.ru`;politenessRu[glossKey]=row.ru;
  return {...base,id:`chunk:politeness:${row.key}`,kind:"chunk",text:row.pt,normalizedText:row.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),glossKey,register:row.register,exampleIds:[`example:politeness:${row.key}`]};
});
export const politenessExamples:Example[]=politenessCardWords.map(row=>{
  const translationKey=`politeness.${row.key}.example.ru`;politenessRu[translationKey]=row.example.ru;
  return {...base,id:`example:politeness:${row.key}`,kind:"example",locale:"pt-PT",text:row.example.pt,normalizedText:row.example.pt.normalize("NFC").toLocaleLowerCase("pt-PT"),translationKey,targetIds:[politenessCardId(row.key)],difficulty:"entry",presentationProfileIds:["adult"],quality:{ptPtReviewed:true,translationReviewedLocales:["ru"],naturalness:"preferred",synthetic:true}};
});
export const politenessStudyItems:StudyItem[]=politenessCardWords.map(row=>({...base,id:politenessCardId(row.key),kind:"study-item",target:{type:"chunk",chunkId:`chunk:politeness:${row.key}`},display:{type:"chunk",text:row.pt,translationKey:`politeness.${row.key}.ru`},defaultExampleId:`example:politeness:${row.key}`,cardEligible:true}));
