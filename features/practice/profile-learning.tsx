"use client";
import {createContext,useContext} from "react";
import {feelingWords} from "../content/feelings-lesson";
import {parseActivityResults,type ActivityResult} from "./learning-rewards";
import {wordSessionSchema,wordSessionsSchema,viewedWordIdsSchema,type WordLearningSession} from "./word-learning-session";
import {personalDeckSchema,type PersonalWord} from "./personal-word-deck";
import {phraseChainsSchema,type PhraseProgress} from "./phrase-chain-progress";
import {phraseReviewsSchema,type PhraseReview} from "./phrase-review-progress";
import {gameContextsSchema,type WordGameContext} from "./word-game-context";
import {sequenceSchema,type LearningSequence} from "../learning/plan/sequence-model";
export type TopicPhase="words"|"examples"|"practice";
export type ProfileLearning={version:1;lastTopicId:string|null;sequence?:LearningSequence;wordGames?:WordGameContext[];wordSession?:WordLearningSession;wordSessions?:WordLearningSession[];viewedWordIds?:string[];wordDeck?:PersonalWord[];phraseChains?:PhraseProgress[];phraseReviews?:PhraseReview[];activities?:Record<string,ActivityResult>;feelings:{viewed:string[];practised:boolean;repeated:boolean;phase:TopicPhase}};
export const emptyProfileLearning=():ProfileLearning=>({version:1,lastTopicId:null,feelings:{viewed:[],practised:false,repeated:false,phase:"words"}});
export function parseProfileLearning(value:unknown):ProfileLearning{
  if(value===undefined)return emptyProfileLearning();
  const data=value as ProfileLearning;
  const wordGames=data?.wordGames===undefined?undefined:gameContextsSchema.parse(data.wordGames);
  const sequence=data?.sequence===undefined?undefined:sequenceSchema.parse(data.sequence);
  const allowed=new Set(feelingWords.map(word=>word.id));
  if(!data||data.version!==1||!(data.lastTopicId===null||typeof data.lastTopicId==="string"&&/^[a-zA-Z0-9:-]{1,100}$/.test(data.lastTopicId))||!data.feelings||!Array.isArray(data.feelings.viewed)||data.feelings.viewed.length>6||!data.feelings.viewed.every(id=>allowed.has(id))||new Set(data.feelings.viewed).size!==data.feelings.viewed.length||typeof data.feelings.practised!=="boolean"||typeof data.feelings.repeated!=="boolean"||!["words","examples","practice"].includes(data.feelings.phase))throw new Error("Invalid profile learning");
  return {version:1,lastTopicId:data.lastTopicId,...(sequence?{sequence}:{}),...(wordGames?{wordGames}:{}),...(data.phraseReviews!==undefined?{phraseReviews:phraseReviewsSchema.parse(data.phraseReviews)}:{}),...(data.phraseChains!==undefined?{phraseChains:phraseChainsSchema.parse(data.phraseChains)}:{}),...(data.wordSession!==undefined?{wordSession:wordSessionSchema.parse(data.wordSession)}:{}),...(data.wordSessions!==undefined?{wordSessions:wordSessionsSchema.parse(data.wordSessions)}:{}),...(data.viewedWordIds!==undefined?{viewedWordIds:viewedWordIdsSchema.parse(data.viewedWordIds)}:{}),...(data.wordDeck!==undefined?{wordDeck:personalDeckSchema.parse(data.wordDeck)}:{}),feelings:{...data.feelings},activities:parseActivityResults(data.activities)};
}
type LearningContext={profile:{id:string;child:boolean};learning:ProfileLearning;savingError:boolean;openAlbum?:()=>void;albumOpen?:boolean;toggleAlbum?:()=>void;update:(change:(current:ProfileLearning)=>ProfileLearning)=>boolean};
export const ProfileLearningContext=createContext<LearningContext|null>(null);
export const useProfileLearning=()=>useContext(ProfileLearningContext);
export function feelingsRewards(data:ProfileLearning){const words=data.feelings.viewed.length===6,practice=words&&data.feelings.practised;return [words,practice,practice&&data.feelings.repeated];}
