import {mkdir,writeFile} from "node:fs/promises";
import {resolve,join} from "node:path";
import {wordLibraryFor} from "../features/content/word-learning-library.ts";
import {wordBrowseSets} from "../features/content/word-browse-sets.ts";
import {wordCardCoverage,type CardCoverageStatus} from "../features/content/word-card-coverage.ts";
import {firstVerticalSliceContentPack as pack} from "../features/content/manifest.ts";
import {studyReviewCardById} from "../features/cards/study-review/catalog.ts";
import {grammarReadingGlossary} from "../features/content/grammar-reading.ts";
import {readingCardChoices} from "../features/content/reading-cards.ts";
import {introductionGlossary} from "../features/content/introduction-flow.ts";
import {familyGlossary} from "../features/content/family-flow.ts";
import {foodGlossary} from "../features/content/food-flow.ts";
import {bodyGlossary} from "../features/content/body-flow.ts";
import {homeGlossary} from "../features/content/home-flow.ts";
import {familyCardWords} from "../features/content/family-cards.ts";
import {foodProductWords,foodPreferenceCard} from "../features/content/food-cards.ts";
import {bodyCardWords} from "../features/content/body-cards.ts";
import {homeCardWords} from "../features/content/home-cards.ts";
import {professionWords} from "../features/content/identity.ts";
import {supplementaryLessonHint} from "../features/content/lesson-hint-card-links.ts";

// Static authored data only: never opens profiles, IndexedDB, progress or backups.
const rows=([false,true] as const).flatMap(child=>(["library","browse"] as const).flatMap(catalog=>
  (catalog==="library"?wordLibraryFor(child):wordBrowseSets(child)).flatMap(set=>set.words.map(word=>({
    audience:child?"child":"adult",catalog,setId:set.id,setTitle:set.title,origin:set.origin,wordId:word.id,pt:word.label,ru:word.translation,...wordCardCoverage(word,set),
  })))));
const statuses:CardCoverageStatus[]=["linked","choice-required","missing-link","ambiguous","missing-morphology","missing-review","unsupported"];
const unique=new Map<string,typeof rows[number]>();
for(const row of rows){const old=unique.get(row.wordId);if(!old||row.status==="linked")unique.set(row.wordId,row);}
const counts=(values:typeof rows)=>Object.fromEntries(statuses.map(status=>[status,values.filter(row=>row.status===status).length]));
const eligible=pack.studyItems.filter(item=>item.cardEligible);
const hints=Object.entries({grammar:grammarReadingGlossary,introduction:introductionGlossary,family:familyGlossary,food:foodGlossary,body:bodyGlossary,home:homeGlossary}).flatMap(([owner,glossary])=>Object.entries(glossary).map(([pt,ru])=>{
  // Model the currently selected UI resolver, including thematic overrides.
  const form=pt.normalize("NFC").toLocaleLowerCase("pt-PT");
  const choice=owner==="family"?familyCardWords.find(word=>word.noun?[word.noun.lemma,word.noun.plural].includes(form):professionWords.find(role=>role.id===word.wordId)?.acceptedAnswers?.pt?.includes(form))
    :owner==="food"?(["gostar","gostar de","gosto de","gostas de","gosta de"].includes(form)?foodPreferenceCard:foodProductWords.find(word=>[word.noun.lemma,word.noun.plural].includes(form)))
    :owner==="body"?bodyCardWords.find(word=>word.noun?[word.noun.lemma,word.noun.plural].includes(form):word.forms.split(" / ").includes(form))
    :owner==="home"?homeCardWords.find(word=>word.display.type==="noun"?[word.display.lemma,word.display.plural].includes(form):word.key==="onde-esta"?form==="onde está":word.pt.toLocaleLowerCase("pt-PT")===form):undefined;
  const extra=owner==="family"||owner==="food"?supplementaryLessonHint(owner,pt):undefined;
  const choices=["family","food","body","home"].includes(owner)?choice?[choice]:extra?[extra]:[]:readingCardChoices(pt);
  const ready=choices.filter(choice=>studyReviewCardById.has(choice.studyItemId));
  return {owner,pt,ru,status:ready.length===choices.length&&ready.length>0?"available":"missing-save",targetIds:choices.map(choice=>choice.studyItemId)};
}));
const summary={
  scope:"Library and visible browse sets for both presentations; stable IDs, not unique Portuguese spellings. Surface candidates are not approved identity mappings. Paragraph tokens and private books are outside this inventory.",
  appearances:rows.length,uniqueWordIds:unique.size,appearanceStatuses:counts(rows),uniqueWordStatuses:counts([...unique.values()]),
  lessonStudyItems:{eligible:eligible.length,withReview:eligible.filter(item=>studyReviewCardById.has(item.id)).length,missingReview:eligible.filter(item=>!studyReviewCardById.has(item.id)).map(item=>item.id)},
  lessonHints:Object.fromEntries([...new Set(hints.map(row=>row.owner))].map(owner=>{const rows=hints.filter(row=>row.owner===owner);return [owner,{terms:rows.length,available:rows.filter(row=>row.status==="available").length,missing:rows.filter(row=>row.status==="missing-save").length}];})),
  catalogs:([false,true] as const).map(child=>({audience:child?"child":"adult",librarySets:wordLibraryFor(child).length,browseSets:wordBrowseSets(child).length})),
};
const output=process.argv[2];
if(output){
  const directory=resolve(output);await mkdir(directory,{recursive:true});
  const columns=["audience","catalog","setId","setTitle","origin","wordId","pt","ru","status","reason","fallbackOwner","targetIds","candidateIds"] as const;
  const cell=(value:unknown)=>`"${String(Array.isArray(value)?value.join(" | "):value).replaceAll('"','""')}"`;
  await writeFile(join(directory,"coverage.csv"),[columns.join(","),...rows.map(row=>columns.map(column=>cell(row[column])).join(","))].join("\n")+"\n");
  await writeFile(join(directory,"summary.json"),JSON.stringify(summary,null,2)+"\n");
  await writeFile(join(directory,"lesson-hints.csv"),["owner,pt,ru,status,targetIds",...hints.map(row=>[row.owner,row.pt,row.ru,row.status,row.targetIds].map(cell).join(","))].join("\n")+"\n");
}
console.log(JSON.stringify(summary,null,2));
