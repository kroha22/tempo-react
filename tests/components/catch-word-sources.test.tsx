import {render,screen,fireEvent,within} from "@testing-library/react";
import {expect,it,vi,beforeEach} from "vitest";
import {catchSourceSets} from "@/features/practice/catch-word-sources";
import {catchTopics,fallingWordRound} from "@/features/practice/falling-word-round";
import {wordBrowseSets} from "@/features/content/word-browse-sets";
import {CatchWordSources} from "@/features/practice/CatchWordSources";
import {MemoryWordSources,PairsWordSources,BuilderWordSources,ListeningWordSources,LetterWordSources} from "@/features/practice/MemoryWordSources";
import {makeMemoryBoard,memoryWords} from "@/features/practice/word-memory";
import {wordRoundRanges} from "@/features/practice/word-learning-session";
import {ProfileLearningContext,emptyProfileLearning,parseProfileLearning} from "@/features/practice/profile-learning";
import {enrollPersonalWord,type PersonalWordSeed} from "@/features/practice/personal-word-deck";
import * as reviews from "@/features/cards/study-review/api";
import * as legacy from "@/features/cards/api/progress";
vi.mock("@/features/cards/study-review/api",()=>({loadStudyReviews:vi.fn()}));
vi.mock("@/features/cards/api/progress",()=>({loadCardProgress:vi.fn()}));
beforeEach(()=>{vi.mocked(reviews.loadStudyReviews).mockResolvedValue({cards:[],serverNow:Date.now()});vi.mocked(legacy.loadCardProgress).mockResolvedValue([]);});
const sets=wordBrowseSets(false),fruit=sets.find(set=>set.id==="fruit")!,farm=sets.find(set=>set.id==="farm-animals")!,clothes=sets.find(set=>set.id==="clothes-basic")!;
const sample=[fruit,farm,clothes];
it("letter rounds use viewed words and preserve the original owner for accented-letter errors",()=>{
  const words=fruit.words.slice(0,2),seed:PersonalWordSeed={wordId:"old-letter",owner:"study",targetId:"original-letter",front:words[0].label,back:words[0].translation};
  const learning={...emptyProfileLearning(),viewedWordIds:words.map(word=>word.id),wordDeck:enrollPersonalWord([],seed,fruit.id,"letters-test",1)},mistake=vi.fn();
  render(<ProfileLearningContext value={{profile:{id:"letters-viewed",child:true},learning,savingError:false,update:()=>true}}><LetterWordSources sets={sample} child onMistake={mistake}/></ProfileLearningContext>);
  expect(screen.getByText("Подходит слов: 2")).toBeVisible();
  expect(screen.getByText("1 / 2")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"a"}));
  fireEvent.click(screen.getByRole("button",{name:"e"}));
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word:words[0]}),seed);
  for(let index=0;index<words.length;index++){
    const lemma=words[index].label.replace(/^(o|a|os|as) /,"");
    fireEvent.click(screen.getByRole("button",{name:lemma[Math.floor(lemma.length/2)]}));
    fireEvent.click(screen.getByRole("button",{name:index===words.length-1?"Завершить":"Дальше"}));
  }
  expect(screen.getByText("Готово · 1 / 2")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Ещё раз"}));
  expect(screen.getByText("1 / 2")).toBeVisible();
});
it("letter sources filter unsuitable labels before counting and never add unsaved deck words",async()=>{
  const words=fruit.words.slice(0,2),bad={...fruit.words[2],id:"not-a-lemma",label:"bom dia"};
  const wordDeck=[...words,bad].reduce((rows,word)=>enrollPersonalWord(rows,{wordId:word.id,owner:"word",targetId:word.id,front:word.label,back:word.translation},fruit.id,`letters:${word.id}`,1),emptyProfileLearning().wordDeck??[]);
  render(<ProfileLearningContext value={{profile:{id:"letters-deck",child:false},learning:{...emptyProfileLearning(),wordDeck},savingError:false,update:()=>true}}><LetterWordSources sets={[{...fruit,words:[...fruit.words,bad]}]} child={false} onMistake={()=>{}}/></ProfileLearningContext>);
  expect(screen.getByRole("status")).toHaveTextContent("Пока нет подходящих просмотренных слов");
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 2")).toBeVisible();
  expect(screen.getByText("1 / 2")).toBeVisible();
});
it("letter themes run short batches and advance to the next words",()=>{
  const words=fruit.words.slice(0,7);
  render(<ProfileLearningContext value={{profile:{id:"letters-themes",child:false},learning:emptyProfileLearning(),savingError:false,update:()=>true}}><LetterWordSources sets={[{...fruit,words}]} child={false} onMistake={()=>{}}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  expect(screen.getByText("Раунд 1 / 2")).toBeVisible();
  for(let index=0;index<3;index++){
    const lemma=words[index].label.replace(/^(o|a|os|as) /,"");
    fireEvent.click(screen.getByRole("button",{name:lemma[Math.floor(lemma.length/2)]}));
    fireEvent.click(screen.getByRole("button",{name:index===2?"Завершить":"Дальше"}));
  }
  fireEvent.click(screen.getByRole("button",{name:"Следующие слова →"}));
  expect(screen.getByText("Раунд 2 / 2")).toBeVisible();
  expect(screen.getByText("1 / 4")).toBeVisible();
});
it("listening keeps viewed words only, records each failed target once and replays a short round",()=>{
  const words=fruit.words.slice(0,2),seed:PersonalWordSeed={wordId:"old-listening",owner:"study",targetId:"original-listening",front:words[0].label,back:words[0].translation};
  const learning={...emptyProfileLearning(),viewedWordIds:words.map(word=>word.id),wordDeck:enrollPersonalWord([],seed,fruit.id,"listening-test",1)},mistake=vi.fn();
  render(<ProfileLearningContext value={{profile:{id:"listening-viewed",child:true},learning,savingError:false,update:()=>true}}><ListeningWordSources sets={sample} child onMistake={mistake}/></ProfileLearningContext>);
  expect(screen.getByText("Подходит слов: 2")).toBeVisible();
  expect(screen.getByRole("button",{name:"Послушать задание"})).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:words[1].translation}));
  fireEvent.click(screen.getByRole("button",{name:words[1].translation}));
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word:words[0]}),seed);
  fireEvent.click(screen.getByRole("button",{name:words[0].translation}));
  fireEvent.click(screen.getByRole("button",{name:"Дальше"}));
  fireEvent.click(screen.getByRole("button",{name:words[1].translation}));
  fireEvent.click(screen.getByRole("button",{name:"Завершить"}));
  expect(screen.getByText("Готово · 1 / 2")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Ещё раз"}));
  expect(screen.getByText("1 / 2")).toBeVisible();
});
it("listening accepts phrase themes and uses only selected topics, with at most six targets",()=>{
  const phrases={...fruit,id:"test-phrases",kind:"phrases" as const,title:"Просьбы",words:fruit.words.slice(0,7).map((word,index)=>({...word,label:`por favor ${index}`}))};
  render(<ProfileLearningContext value={{profile:{id:"listening-themes",child:false},learning:emptyProfileLearning(),savingError:false,update:()=>true}}><ListeningWordSources sets={[phrases]} child={false} onMistake={()=>{}}/></ProfileLearningContext>);
  expect(screen.getByRole("status")).toHaveTextContent("Пока нет подходящих просмотренных слов");
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  expect(screen.getByText("Подходит слов: 0")).toBeVisible();
  fireEvent.click(screen.getByText("Выбрать темы · 0"));
  fireEvent.click(screen.getByRole("checkbox",{name:"Просьбы"}));
  expect(screen.getByText("Раунд 1 / 2")).toBeVisible();
  expect(screen.getByText("1 / 3")).toBeVisible();
  expect(screen.getByRole("button",{name:"por favor 0"})).toBeVisible();
});
it("listening draws from the personal deck without including unsaved words",async()=>{
  const words=fruit.words.slice(0,2);
  const wordDeck=words.reduce((rows,word)=>enrollPersonalWord(rows,{wordId:word.id,owner:"word",targetId:word.id,front:word.label,back:word.translation},fruit.id,`deck:${word.id}`,1),emptyProfileLearning().wordDeck??[]);
  render(<ProfileLearningContext value={{profile:{id:"listening-deck",child:false},learning:{...emptyProfileLearning(),wordDeck},savingError:false,update:()=>true}}><ListeningWordSources sets={sample} child={false} onMistake={()=>{}}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 2")).toBeVisible();
  const game=within(screen.getByRole("region",{name:"Послушай и выбери"}));
  for(const word of words)expect(game.getByRole("button",{name:word.translation})).toBeVisible();
  expect(game.queryByRole("button",{name:fruit.words[2].translation})).toBeNull();
});
it("builder uses a single deck word, preserves accented letters and original mistake ownership",async()=>{
  const word=fruit.words.find(word=>word.label.includes("maçã"))!,seed:PersonalWordSeed={wordId:"old-apple",owner:"study",targetId:"original-apple",front:word.label,back:word.translation};
  const learning={...emptyProfileLearning(),wordDeck:enrollPersonalWord([],seed,fruit.id,"builder-test",1)},mistake=vi.fn();
  render(<ProfileLearningContext value={{profile:{id:"builder-deck",child:false},learning,savingError:false,update:()=>true}}><BuilderWordSources sets={sample} child={false} onMistake={mistake}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 1")).toBeVisible();
  const letters=Array.from(word.label.replace(/^(o|a|os|as) /,""));
  const pick=(letter:string)=>fireEvent.click(screen.getAllByRole("button",{name:letter}).find(button=>!button.hasAttribute("disabled"))!);
  for(const letter of [...letters].reverse())pick(letter);
  fireEvent.click(screen.getByRole("button",{name:"Проверить"}));
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word}),seed);
  for(let index=0;index<letters.length;index++)fireEvent.click(screen.getByRole("button",{name:"⌫ Убрать"}));
  for(const letter of letters)pick(letter);
  fireEvent.click(screen.getByRole("button",{name:"Проверить"}));
  fireEvent.click(screen.getByRole("button",{name:"Завершить"}));
  fireEvent.click(screen.getByRole("button",{name:"Ещё раз"}));
  expect(screen.getByRole("region",{name:"Собери слово"})).toBeVisible();
  expect(screen.getByText("1 / 1")).toBeVisible();
});
it("builder excludes phrases and hyphenated labels before counting and making rounds",()=>{
  const words=[...fruit.words.slice(0,2),{...fruit.words[0],id:"phrase",label:"bom dia"},{...fruit.words[0],id:"hyphen",label:"segunda-feira"}];
  const learning={...emptyProfileLearning(),viewedWordIds:words.map(word=>word.id)};
  render(<ProfileLearningContext value={{profile:{id:"builder-viewed",child:true},learning,savingError:false,update:()=>true}}><BuilderWordSources sets={[{...fruit,words}]} child onMistake={()=>{}}/></ProfileLearningContext>);
  expect(screen.getByText("Подходит слов: 2")).toBeVisible();
  expect(screen.getByText("1 / 2")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  expect(screen.getByText("Подходит слов: 2")).toBeVisible();
});
it("pairs uses only viewed words and forwards both mistakes to original review owners",()=>{
  const words=fruit.words.slice(0,2),seed:PersonalWordSeed={wordId:"alias",owner:"study",targetId:"original",front:words[0].label,back:words[0].translation};
  const learning={...emptyProfileLearning(),viewedWordIds:words.map(word=>word.id),wordDeck:enrollPersonalWord([],seed,fruit.id,"pairs-test",1)},mistake=vi.fn();
  const {container}=render(<ProfileLearningContext value={{profile:{id:"pairs-source",child:false},learning,savingError:false,update:()=>true}}><PairsWordSources sets={sample} child={false} onMistake={mistake}/></ProfileLearningContext>);
  expect(screen.getByText("Подходит слов: 2")).toBeVisible();
  expect(container.querySelectorAll('[data-side="left"]')).toHaveLength(2);
  fireEvent.click(container.querySelector(`[data-side="left"][data-word-id="${words[0].id}"]`)!);
  fireEvent.click(container.querySelector(`[data-side="right"][data-word-id="${words[1].id}"]`)!);
  expect(mistake).toHaveBeenCalledTimes(2);
  expect(mistake).toHaveBeenCalledWith(expect.objectContaining({word:words[0]}),seed);
});
it("pairs offers short rounds from selected themes and handles an empty personal deck",async()=>{
  const {container}=render(<ProfileLearningContext value={{profile:{id:"pairs-empty",child:true},learning:emptyProfileLearning(),savingError:false,update:()=>true}}><PairsWordSources sets={sample} child onMistake={()=>{}}/></ProfileLearningContext>);
  expect(screen.getByRole("status")).toHaveTextContent("Пока нет подходящих просмотренных слов");
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  expect(screen.getByText(/Раунд 1/)).toBeVisible();
  expect(container.querySelectorAll('[data-side="left"]')).toHaveLength(3);
  expect(screen.getByText("0 / 5")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 0")).toBeVisible();
  expect(container.querySelector('[data-side="left"]')).toBeNull();
});
it("offers memory from one viewed theme without introducing unviewed cards",()=>{
  const learning={...emptyProfileLearning(),viewedWordIds:fruit.words.slice(0,2).map(word=>word.id)};
  render(<ProfileLearningContext value={{profile:{id:"memory-viewed",child:true},learning,savingError:false,update:()=>true}}><MemoryWordSources sets={sample} child onMistake={()=>{}}/></ProfileLearningContext>);
  expect(screen.getByText("Подходит слов: 2")).toBeVisible();
  expect(within(screen.getByRole("group",{name:"Карточки мемори"})).getAllByRole("button")).toHaveLength(4);
});
it("keeps memory rounds small and forwards mistakes with original deck ownership",async()=>{
  const word=fruit.words[0],seed:PersonalWordSeed={wordId:"old-apple",owner:"study",targetId:"original-apple",front:word.label,back:word.translation};
  const learning={...emptyProfileLearning(),wordDeck:enrollPersonalWord([],seed,fruit.id,"memory-test",1)},mistake=vi.fn();
  render(<ProfileLearningContext value={{profile:{id:"memory-deck",child:false},learning,savingError:false,update:()=>true}}><MemoryWordSources sets={sample} child={false} onMistake={mistake}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  const cards=within(screen.getByRole("group",{name:"Карточки мемори"})).getAllByRole("button");
  expect(cards.length).toBeLessThanOrEqual(12);
  const words=memoryWords(sample.flatMap(set=>set.words)),range=wordRoundRanges(words.length)[0],board=makeMemoryBoard(words.slice(range.start,range.end));
  fireEvent.click(cards[board.findIndex(card=>card.word.id===word.id&&card.side==="pt")]);
  fireEvent.click(cards[board.findIndex(card=>card.word.id!==word.id&&card.side==="meaning")]);
  expect(mistake).toHaveBeenCalledWith(expect.objectContaining({word}),seed);
  expect(mistake).toHaveBeenCalledTimes(2);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 1")).toBeVisible();
  expect(screen.getByRole("status")).toHaveTextContent("хотя бы два разных слова");
});
it("only uses viewed words for targets AND distractors, with a short balanced round",()=>{
  const ids=[fruit.words[0].id,farm.words[0].id];
  const pool=catchSourceSets(sample,"viewed",ids,[],[]),topics=catchTopics(pool.sets,true);
  const round=fallingWordRound(topics,fruit.id,3);
  expect(round).toHaveLength(2);expect(round.filter(item=>item.target)).toHaveLength(1);
  expect(new Set(round.map(item=>item.word.id))).toEqual(new Set(ids));
});
it("excludes unselected topics and overlapping words from distractors",()=>{
  const pool=catchSourceSets(sample,"themes",[],[],[fruit.id,farm.id]);
  expect(pool.sets.map(set=>set.id)).toEqual([fruit.id,farm.id]);
  for(const item of fallingWordRound(catchTopics(pool.sets,true),fruit.id,1))expect(item.source.id).not.toBe(clothes.id);
});
it("does not use mixed phonics and overview sets as semantic catching themes",()=>{
  const mixed={...fruit,id:"school:words:reading"},overview={...farm,id:"browse:essentials"};
  expect(catchSourceSets([mixed,overview],"themes",[],[],[mixed.id,overview.id]).count).toBe(0);
  expect(catchTopics([mixed,overview],true)).toEqual([]);
});
it("resolves deck aliases by meaning and retains the original review owner and target",()=>{
  const word=fruit.words[0];
  const seed:PersonalWordSeed={wordId:"old-word-id",owner:"study",targetId:"study:original",front:word.label,back:word.translation};
  const pool=catchSourceSets(sample,"deck",[],[seed],[]);
  expect(pool.count).toBe(1);expect(pool.seeds.get(word.id)).toBe(seed);
  expect(pool.sets[0].words[0]).toBe(word);
});
it("recognizes a viewed dictionary alias without adding other unviewed words",()=>{
  const word=fruit.words[0],dictionary={...fruit,id:"browse:deck:basic",words:[{...word,id:"dictionary-alias"}]};
  const pool=catchSourceSets([...sample,dictionary],"viewed",["dictionary-alias"],[],[]);
  expect(pool.count).toBe(1);expect(pool.sets[0].words).toEqual([word]);
});
it("does not treat an overlapping word as a distractor in another topic",()=>{
  const word=fruit.words[0],overlap={...farm,words:[{...word,id:"alias",label:` ${word.label.toUpperCase()} `}]};
  const topics=catchTopics([{...fruit,words:[word]},overlap],true);
  expect(fallingWordRound(topics,fruit.id,1)).toEqual([]);
});
it("includes existing legacy review cards even when the personal enrollment list is empty",async()=>{
  const verbs=sets.find(set=>set.id==="basic-irregular")!,word=verbs.words[0];
  vi.mocked(legacy.loadCardProgress).mockResolvedValue([{cardId:word.id,due:1,interval:1,ease:2.5,repetitions:1,lapses:0,lastGrade:2}]);
  render(<ProfileLearningContext value={{profile:{id:"legacy-pool",child:false},learning:emptyProfileLearning(),savingError:false,update:()=>true}}><CatchWordSources sets={[verbs,fruit]} onMistake={()=>{}}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 1")).toBeVisible();
  expect(screen.getByText(/Для игры нужны разные слова/)).toBeVisible();
});
it("does not replace an empty viewed pool with unstudied words",()=>{
  render(<ProfileLearningContext value={{profile:{id:"empty-source",child:false},learning:emptyProfileLearning(),savingError:false,update:()=>true}}><CatchWordSources sets={sample} onMistake={()=>{}}/></ProfileLearningContext>);
  expect(screen.getByRole("status")).toHaveTextContent("Пока нет подходящих просмотренных слов");
  expect(screen.queryByRole("button",{name:/Начать/})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  expect(screen.getByRole("button",{name:"Начать · 12 слов"})).toBeVisible();
  fireEvent.click(screen.getByText("Выбрать темы · 3"));
  fireEvent.click(screen.getByRole("checkbox",{name:"Одежда"}));
  expect(within(screen.getByRole("group",{name:"Тема раунда"})).queryByRole("button",{name:"Одежда"})).not.toBeInTheDocument();
});
it("uses the selected deck pool and reports mistakes against its original review seed",async()=>{
  const seeds=[fruit.words[0],farm.words[0]].map(word=>({wordId:word.id,owner:"word" as const,targetId:word.id,front:word.label,back:word.translation}));
  const deck=seeds.reduce((rows,seed)=>enrollPersonalWord(rows,seed,"original","add",1),[] as ReturnType<typeof enrollPersonalWord>),mistake=vi.fn();
  render(<ProfileLearningContext value={{profile:{id:"deck-source",child:false},learning:{...emptyProfileLearning(),wordDeck:deck},savingError:false,update:()=>true}}><CatchWordSources sets={sample} onMistake={mistake}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  const start=await screen.findByRole("button",{name:"Начать · 2 слова"});
  fireEvent.click(screen.getByRole("checkbox",{name:"Без движения"}));fireEvent.click(start);
  for(let i=0;i<2;i++)fireEvent.click(within(screen.getByLabelText("Падающие слова")).getByRole("button",{name:/Поймать:/}));
  expect(mistake).toHaveBeenCalledOnce();expect(mistake.mock.calls[0][1]).toEqual(seeds[1]);
});
it("accepts old profiles and validates the cumulative viewed-word history",()=>{
  expect(parseProfileLearning(emptyProfileLearning()).viewedWordIds).toBeUndefined();
  expect(parseProfileLearning({...emptyProfileLearning(),viewedWordIds:[fruit.words[0].id]}).viewedWordIds).toHaveLength(1);
  expect(()=>parseProfileLearning({...emptyProfileLearning(),viewedWordIds:["x","x"]})).toThrow();
});
