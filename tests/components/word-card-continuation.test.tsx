import {useState,type ReactNode} from "react";
import {beforeEach,expect,it,vi} from "vitest";
import {render,screen,fireEvent,cleanup,waitFor} from "@testing-library/react";
import {ProfileLearningContext,emptyProfileLearning,parseProfileLearning,type ProfileLearning} from "../../features/practice/profile-learning";
import {PersonalWordReview,usePersonalWords} from "../../features/practice/PersonalWordReview";
import {enrollPersonalWord,ratePersonalWord,mergePersonalDeck} from "../../features/practice/personal-word-deck";
import {bindPersonalWordMeaning,personalWordIdentity} from "../../features/practice/personal-word-identity";
import {personalReviewCounts} from "../../features/practice/personal-review-counts";
import {wordCardMeaningChoices} from "../../features/content/reviewed-word-card-meanings";
import {studyReviewCardById,studyReviewCards} from "../../features/cards/study-review/catalog";
import {wordBrowseSets} from "../../features/content/word-browse-sets";
import {catchSourceSets} from "../../features/practice/catch-word-sources";
import {gameSeedMatches} from "../../features/practice/game-card-identity";
import {PairsWordSources} from "../../features/practice/MemoryWordSources";
import {GameRoundContext,useGameRound} from "../../features/practice/use-game-round";
import {mergeGameContexts} from "../../features/practice/word-game-context";
import * as reviews from "../../features/cards/study-review/api";
import * as legacy from "../../features/cards/api/progress";
import {mergeBrowserData} from "../../github-pages/local-backup";
import {parseProfileData} from "../../github-pages/profiles";
vi.mock("../../features/cards/study-review/api",()=>({loadStudyReviews:vi.fn(),gradeStudyReview:vi.fn()}));
vi.mock("../../features/cards/api/progress",()=>({loadCardProgress:vi.fn(),saveCardProgress:vi.fn()}));
let stored:ProfileLearning;
beforeEach(()=>{stored=emptyProfileLearning();vi.mocked(reviews.loadStudyReviews).mockResolvedValue({cards:[],serverNow:Date.now()});vi.mocked(legacy.loadCardProgress).mockResolvedValue([]);});
function Learner({children}:{children:ReactNode}){const [learning,setLearning]=useState(stored);return <ProfileLearningContext value={{profile:{id:"continuation",child:false},learning,savingError:false,update:fn=>{stored=parseProfileLearning(fn(stored));setLearning(stored);return true;}}}>{children}</ProfileLearningContext>;}
const raw="general-vocabulary:noun:conta",choices=wordCardMeaningChoices(raw);
const pack=wordBrowseSets(false).find(set=>set.words.some(word=>word.id===raw))!;
const word=pack.words.find(word=>word.id===raw)!;
it("keeps distinct saved senses in a game and sends an error to the original bound schedule",()=>{
  const first=studyReviewCardById.get(choices[0].studyItemId)!,second=studyReviewCardById.get(choices[1].studyItemId)!;
  const firstSeed={wordId:raw,owner:"study" as const,targetId:first.studyItemId,front:first.front,back:first.back};
  const secondSeed={wordId:raw,owner:"study" as const,targetId:second.studyItemId,front:second.front,back:second.back};
  const previous={cardId:`word:${raw}`,due:9999999999999,interval:30,ease:2.5,repetitions:7,lapses:1,lastGrade:2 as const};
  let rows=ratePersonalWord(enrollPersonalWord([],{wordId:raw,owner:"word",targetId:raw,front:word.label,back:word.translation},pack.id,"old",1),`word:${raw}`,2,2,previous);
  rows=bindPersonalWordMeaning(rows,firstSeed,pack.id,"choose-first",3);
  rows=bindPersonalWordMeaning(rows,secondSeed,pack.id,"choose-second",4);
  stored.wordDeck=rows;
  const pool=catchSourceSets([{...pack,words:[word]}],"deck",[],rows,[],()=>true);
  expect(pool.count).toBe(2);expect(new Set(pool.sets[0].words.map(word=>word.id)).size).toBe(2);
  const task=pool.sets[0].words.find(word=>word.id===first.studyItemId)!;
  function Mistake(){const personal=usePersonalWords();return <button onClick={()=>personal.add(task,pack,true,pool.seeds.get(task.id))}>Ошибка</button>;}
  render(<Learner><Mistake/></Learner>);fireEvent.click(screen.getByText("Ошибка"));
  expect(stored.wordDeck).toHaveLength(2);
  const owner=stored.wordDeck!.find(row=>personalWordIdentity(row)===`study:${first.studyItemId}`)!;
  expect(owner.id).toBe(`word:${raw}`);expect(owner.progress).toEqual(previous);expect(owner.errors).toBe(1);expect(owner.needsPractice).toBe(true);
  expect(stored.wordDeck!.find(row=>row.targetId===second.studyItemId)?.errors).toBe(0);
  expect(gameSeedMatches({id:second.studyItemId,label:first.front,translation:first.back},firstSeed)).toBe(false);
});
it("retains an unresolved word error without choosing a sense",()=>{
  function Mistake(){const personal=usePersonalWords();return <button onClick={()=>personal.add(word,pack,true)}>Ошибка</button>;}
  render(<Learner><Mistake/></Learner>);fireEvent.click(screen.getByText("Ошибка"));
  expect(stored.wordDeck?.[0]).toMatchObject({owner:"word",targetId:raw,errors:1,needsPractice:true});
  expect(personalWordIdentity(stored.wordDeck![0])).toBe(`word:${raw}`);
});
it("offers saved lesson cards absent from all selected thematic packs",async()=>{
  const cards=studyReviewCards.filter(card=>!wordBrowseSets(false).some(set=>set.words.some(word=>word.id===card.studyItemId))).slice(0,2);
  stored.wordDeck=cards.reduce((rows,card)=>enrollPersonalWord(rows,{wordId:card.studyItemId,owner:"study",targetId:card.studyItemId,front:card.front,back:card.back},"existing",card.studyItemId,1),stored.wordDeck??[]);
  render(<Learner><PairsWordSources sets={[]} child={false} onMistake={()=>{}}/></Learner>);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  await screen.findByText("Подходит слов: 2");expect(screen.getByText("Раунд 1 / 1")).toBeVisible();
  expect(stored.wordGames?.[0]).toMatchObject({game:"pairs",source:"deck"});
});
it("searches both languages, filters sources, and reversibly pauses a card without losing its schedule",async()=>{
  const old=enrollPersonalWord([],{wordId:"custom:cat",owner:"word",targetId:"custom:cat",front:"gato",back:"Кот"},"fruit","save",1,true);
  stored.wordDeck=ratePersonalWord(old,"word:custom:cat",2,2);
  stored.wordDeck=enrollPersonalWord(stored.wordDeck,{wordId:"custom:dog",owner:"word",targetId:"custom:dog",front:"cão",back:"Собака"},"farm-animals","save-dog",1);
  const previous=structuredClone(stored.wordDeck[0].progress);
  render(<Learner><PersonalWordReview/></Learner>);fireEvent.click(await screen.findByRole("button",{name:"Все · 2"}));
  const search=screen.getByRole("searchbox",{name:"Поиск в моей колоде"});fireEvent.change(search,{target:{value:"кот"}});
  expect(screen.getByText("gato")).toBeVisible();expect(screen.queryByText("cão")).toBeNull();
  fireEvent.change(search,{target:{value:"gato"}});expect(screen.getByText("Кот")).toBeVisible();
  fireEvent.change(screen.getByRole("combobox",{name:"Тема или источник карточек"}),{target:{value:"farm-animals"}});
  expect(screen.getByText("Карточек по выбранным условиям нет.")).toBeVisible();
  fireEvent.change(screen.getByRole("combobox",{name:"Тема или источник карточек"}),{target:{value:""}});
  fireEvent.click(screen.getByRole("button",{name:"Отложить"}));
  expect(stored.wordDeck?.find(row=>row.wordId==="custom:cat")?.progress).toEqual(previous);
  cleanup();stored=parseProfileLearning(JSON.parse(JSON.stringify(stored)));render(<Learner><PersonalWordReview/></Learner>);
  fireEvent.click(await screen.findByRole("button",{name:"Все · 1"}));fireEvent.click(screen.getByRole("checkbox",{name:"Показывать отложенные"}));
  fireEvent.click(screen.getByRole("button",{name:"Вернуть в повторение"}));
  await waitFor(()=>expect(stored.wordDeck?.find(row=>row.wordId==="custom:cat")?.suspended).toBe(false));
  expect(stored.wordDeck?.find(row=>row.wordId==="custom:cat")?.progress).toEqual(previous);
  expect(mergePersonalDeck(old,stored.wordDeck).find(row=>row.wordId==="custom:cat")?.progress).toEqual(previous);
  const paused=stored.wordDeck!.map(row=>({...row,suspended:true}));expect(personalReviewCounts(paused,[],[],Date.now())).toMatchObject({due:0,errors:0});
});
it("restores the current round after JSON reload, resets a changed pool and merges contexts per game",()=>{
  function Rounds({ids}:{ids:string[]}){const [round,next]=useGameRound(ids,3);return <button onClick={next}>Раунд {round+1}</button>;}
  const wrap=(ids:string[])=><Learner><GameRoundContext value={{game:"pairs",source:"themes",selected:[pack.id]}}><Rounds ids={ids}/></GameRoundContext></Learner>;
  render(wrap(["a","b","c"]));fireEvent.click(screen.getByText("Раунд 1"));expect(screen.getByText("Раунд 2")).toBeVisible();
  cleanup();stored=parseProfileLearning(JSON.parse(JSON.stringify(stored)));render(wrap(["a","b","c"]));expect(screen.getByText("Раунд 2")).toBeVisible();
  const before=stored.wordGames![0];cleanup();render(wrap(["changed","b","c"]));expect(screen.getByText("Раунд 1")).toBeVisible();
  expect(mergeGameContexts([before],[{...before,round:0,updatedAt:before.updatedAt-1},{...before,game:"memory"}])).toHaveLength(2);
  cleanup();stored=emptyProfileLearning();render(wrap(["a","b","c"]));expect(screen.getByText("Раунд 1")).toBeVisible();
});
it("merges a previous JSON backup without dropping paused cards or newer game continuation",()=>{
  const rows=ratePersonalWord(enrollPersonalWord([],{wordId:"custom:gato",owner:"word",targetId:"custom:gato",front:"gato",back:"Кот"},"old","old-save",1),"word:custom:gato",2,2);
  const game={game:"pairs",source:"deck" as const,selected:[],round:2,pool:"same-pool",updatedAt:10};
  const plan={version:1,lastStepId:null,completed:{}};
  const old=parseProfileData({version:1,plan,cards:[],learning:{...emptyProfileLearning(),wordDeck:rows}});
  const current=parseProfileData({version:1,plan,cards:[],learning:{...emptyProfileLearning(),wordDeck:rows.map(row=>({...row,suspended:true,updatedAt:10})),wordGames:[game]}});
  const result=mergeBrowserData(current,old);
  expect(result.learning.wordDeck?.[0]).toMatchObject({suspended:true,progress:rows[0].progress});
  expect(result.learning.wordGames).toEqual([game]);
  expect(parseProfileLearning(JSON.parse(JSON.stringify(result.learning)))).toEqual(result.learning);
});
