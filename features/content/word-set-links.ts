import {topicForWordSet} from "./topic-navigation.ts";
import {workshopWordSetLinks} from "./workshop-paths.ts";
import {allGramaticaLessons} from "./gramatica-ativa.ts";
import {introductionWordPractice} from "./lesson-word-practice.ts";
import type {WordLearningSet} from "./word-learning-library.ts";

/** Existing, explicit topic aliases and book units only; never guesses from titles. */
export function wordSetLessonLinks(set:WordLearningSet){
  const topic=topicForWordSet(set),links:{href:string;label:string}[]=[...workshopWordSetLinks(set.id,set.aliases)];
  if(set.id===introductionWordPractice.setId)links.push({href:introductionWordPractice.source.href,label:"К уроку: Первые разговоры →"});
  if(topic)links.push({href:topic.href,label:`К уроку: ${topic.title} →`});
  if(set.unit)for(const lesson of allGramaticaLessons.filter(row=>row.unit===set.unit))links.push({href:`/learning/gramatica-ativa/${lesson.slug}/explanation`,label:`Объяснение U${String(set.unit).padStart(2,"0")} →`});
  return [...new Map(links.map(link=>[link.href,link])).values()];
}
