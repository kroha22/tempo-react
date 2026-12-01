export const workshopHref="/learning/workshop";
export const workshopKeys=["cognates-cao","cognates-ivo","cognates-recall","saber","family-story","new-room","new-day","cafe-order","ask-help","study-together","tomorrow-plans","short-story","text-recall","room-scene","listen-directions"] as const;
export type WorkshopKey=typeof workshopKeys[number];
export const workshopTitles:Record<WorkshopKey,string>={"cognates-cao":"Знакомые слова на -ção","cognates-ivo":"Описания на -ivo/-iva","cognates-recall":"Узнаваемые слова: проверка после паузы",saber:"SABER: формы и полные фразы","family-story":"Рассказываем о близких","new-room":"Описываем другую комнату","new-day":"Рассказываем о дне","cafe-order":"Делаем заказ в кафе","ask-help":"Просим о помощи","study-together":"Договариваемся учиться вместе","tomorrow-plans":"Договариваемся на завтра","short-story":"Рассказываем, что произошло","text-recall":"Короткий текст и ответ по памяти","room-scene":"Предметы и расположение","listen-directions":"Слушаем указание пути"};
export const workshopId=(key:WorkshopKey)=>`phrase-chain:workshop-${key}:v1`;
export const workshopChainHref=(key:WorkshopKey)=>`/learning/quick-words?chain=workshop-${key}`;
export const workshopSource=(key:WorkshopKey)=>({id:`lesson:workshop:${key}`,title:workshopTitles[key],href:workshopChainHref(key)});
export const workshopSources=workshopKeys.map(workshopSource);
