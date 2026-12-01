import {it,expect,vi} from "vitest";
const {buildPresentationLibrary}=vi.hoisted(()=>({buildPresentationLibrary:vi.fn(()=>{throw new Error("Progress import must not build the presentation library");})}));
vi.mock("@/features/content/word-learning-library",()=>({wordLibraryFor:buildPresentationLibrary}));
import {phraseChainsSchema} from "@/features/practice/phrase-chain-progress";
import {phraseChainById} from "@/features/content/phrase-chains";

it("imports progress schemas and canonical chain words without choosing an adult or child library first",()=>{
  expect(phraseChainsSchema.parse([])).toEqual([]);expect(phraseChainById("phrase-chain:city-directions:v1")?.words).toHaveLength(8);expect(phraseChainById("phrase-chain:city-explain-directions:v1")?.words).toHaveLength(8);expect(buildPresentationLibrary).not.toHaveBeenCalled();
  expect(phraseChainById("phrase-chain:city-route-dialogue:v1")?.words).toHaveLength(14);expect(buildPresentationLibrary).not.toHaveBeenCalled();
});
