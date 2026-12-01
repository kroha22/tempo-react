import {expect,it} from "vitest";
import {cardSourceLinks} from "../../features/content/card-source-links";
import {wordSetLessonLinks} from "../../features/content/word-set-links";
import {navigationTopics} from "../../features/content/topic-navigation";
import {wordLibraryFor} from "../../features/content/word-learning-library";
import {introductionFamilySource} from "../../features/content/introduction-flow";
import {safeLearningHref} from "../../features/learning/navigation";

it("resolves exact source owners, dedupes links without mutating provenance and keeps the bridge",()=>{
  const sources=[{sourceId:introductionFamilySource.id},{sourceId:"topic:word-practice",sourceContextId:"word-set:book:u1:0"},{sourceId:"course:ga1:pt-pt",sourceContextId:"unit:ga1:u01"}];
  const before=JSON.stringify(sources),links=cardSourceLinks([...sources,...sources]);
  expect(JSON.stringify(sources)).toBe(before);expect(new Set(links.map(row=>row.href)).size).toBe(links.length);
  expect(links.some(row=>row.href===introductionFamilySource.href)).toBe(true);
  expect(links.some(row=>row.href==="/learning/quick-words?set=book%3Au1%3A0")).toBe(true);
  const set=wordLibraryFor(false).find(row=>row.id==="book:u1:0")!;
  expect(wordSetLessonLinks(set).some(row=>row.href==="/learning/introduction?phase=words")).toBe(true);
  expect(cardSourceLinks([{sourceId:"unknown-source"}])).toEqual([]);
  for(const topic of navigationTopics)expect(safeLearningHref(topic.href)).toBe(topic.href);
});
