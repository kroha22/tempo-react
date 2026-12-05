"use client";
import {useMemo} from "react";
import type {PersonalWord} from "../../practice/personal-word-deck";
import {personalWordIdentity} from "../../practice/personal-word-identity";
import {useProfileLearning} from "../../practice/profile-learning";
import {wordLibraryFor} from "../../content/word-learning-library";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {wordSetHref} from "../../content/word-card-source";
import {cardSourceLinks} from "../../content/card-source-links";
import {savedItemsOptions} from "../query/queries";
import {useQuery} from "@tanstack/react-query";
import {useCardsScope} from "../query/CardsQueryBoundary";
import {LegacyLessonLink} from "../../practice/LegacyLessonLink";

export function PersonalCardSources({word}:{word:PersonalWord}){
  const learner=useProfileLearning(),scope=useCardsScope();
  const library=useMemo(()=>{const child=learner?.profile.child??false;return [...wordBrowseSets(child),...wordLibraryFor(child)];},[learner?.profile.child]);
  const identity=personalWordIdentity(word),studyId=identity.startsWith("study:")?identity.slice(6):undefined;
  const query=useQuery({...savedItemsOptions(scope.scopeKey),enabled:!!studyId&&!scope.blocked});
  const links=cardSourceLinks(query.data?.sources.filter(row=>row.studyItemId===studyId)??[]);
  for(const source of word.sources){const set=library.find(row=>row.id===source)??library.find(row=>row.aliases.includes(source));if(set)links.push({href:wordSetHref(set.id),label:`К набору: ${set.title} →`});}
  const unique=[...new Map(links.map(link=>[link.href,link])).values()];
  return unique.length?<nav className="card-source-links" aria-label="Источники карточки">{unique.map(link=><LegacyLessonLink key={link.href} href={link.href}>{link.label}</LegacyLessonLink>)}</nav>:null;
}
