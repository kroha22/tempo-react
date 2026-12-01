import {readingSourceById} from "./reading-sources.ts";
import {wordPracticeSource,wordSetFromContext,wordSetHref} from "./word-card-source.ts";
import {vocabularyHref} from "./gramatica-vocabulary.ts";

type Source={sourceId:string;sourceContextId?:string};
export function cardSourceLinks(sources:readonly Source[]){
  const links:{href:string;label:string}[]=[];
  for(const source of sources){
    const set=source.sourceId===wordPracticeSource.id?wordSetFromContext(source.sourceContextId):undefined;
    const lesson=readingSourceById.get(source.sourceId);
    if(set)links.push({href:wordSetHref(set),label:"К набору слов →"});
    else if(source.sourceId===wordPracticeSource.id)links.push({href:wordPracticeSource.href,label:"К наборам слов →"});
    else if(lesson)links.push({href:lesson.href,label:`${/^lesson:(time-day|family|food|body|home):/.test(source.sourceId)?"К словам":"К объяснению"}: ${lesson.title} →`});
    const unit=source.sourceContextId?.match(/^unit:ga1:u(\d{2})$/);
    if(unit)links.push({href:vocabularyHref(Number(unit[1])),label:`К словарю урока ${Number(unit[1])} →`});
  }
  return [...new Map(links.map(link=>[link.href,link])).values()];
}
