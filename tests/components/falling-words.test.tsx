import {afterEach,expect,it,vi} from "vitest";
import {act,fireEvent,render,screen,within} from "@testing-library/react";
import {wordBrowseSets} from "@/features/content/word-browse-sets";
import {catchTopics,fallingWordRound,fallingWordResult} from "@/features/practice/falling-word-round";
import {FallingWords} from "@/features/practice/FallingWords";
import {QuickWords} from "@/features/practice/QuickWords";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "@/features/practice/profile-learning";

afterEach(()=>{vi.useRealTimers();vi.unstubAllGlobals();});
it("defaults to the static alternative when reduced motion is requested",()=>{
  vi.stubGlobal("matchMedia",()=>({matches:true,addEventListener:vi.fn(),removeEventListener:vi.fn()}));
  render(<FallingWords sets={wordBrowseSets(false)}/>);
  expect(screen.getByRole("checkbox",{name:"Без движения"})).toBeChecked();
  fireEvent.click(screen.getByRole("checkbox",{name:"Без движения"}));
  expect(screen.getByRole("checkbox",{name:"Без движения"})).not.toBeChecked();
});
it.each([false,true])("builds balanced distinct rounds from existing source cards (%s)",child=>{
  const topics=catchTopics(wordBrowseSets(child));expect(topics).toHaveLength(3);
  for(const topic of topics){
    const round=fallingWordRound(topics,topic.id,2);
    expect(round).toHaveLength(12);expect(round.filter(item=>item.target)).toHaveLength(6);
    expect(new Set(round.map(item=>item.id)).size).toBe(12);
    for(const item of round){
      expect(item.source.words).toContain(item.word);
      expect(fallingWordResult(item,true)).toBe(item.target?"correct":"wrong");
      expect(fallingWordResult(item,false)).toBe(item.target?"missed":"ignored");
    }
    expect(fallingWordRound(topics,topic.id,3).map(item=>item.id)).not.toEqual(round.map(item=>item.id));
  }
});
it("scores every word once, retains mistake sources and restarts with a clean round",()=>{
  const sets=wordBrowseSets(false),topics=catchTopics(sets),round=fallingWordRound(topics,"fruit",2),mistake=vi.fn();
  render(<FallingWords sets={sets} onMistake={mistake}/>);
  fireEvent.click(screen.getByRole("checkbox",{name:"Без движения"}));fireEvent.click(screen.getByRole("button",{name:"Начать · 12 слов"}));
  for(const item of round){const token=screen.getByRole("button",{name:`Поймать: ${item.word.label}`});fireEvent.click(token);fireEvent.click(token);}
  expect(screen.getByRole("heading",{name:"Раунд завершён"})).toHaveFocus();
  expect(screen.getByText(/✓ Поймано/)).toHaveTextContent("6 / 6");
  expect(screen.getByText(/× Ошибок/)).toHaveTextContent("6");
  expect(mistake.mock.calls.map(([item])=>item.id)).toEqual(round.filter(item=>!item.target).map(item=>item.id));
  fireEvent.click(screen.getByRole("button",{name:"Ещё раунд"}));
  expect(screen.getByLabelText("Поймано правильно")).toHaveTextContent("0");
  expect(screen.getByLabelText("Поймано ошибочно")).toHaveTextContent("0");
});
it("pauses falling and expiration, resolves ignored words and misses, and clears timers",()=>{
  vi.useFakeTimers();const intervals=vi.spyOn(window,"setInterval"),cleared=vi.spyOn(window,"clearInterval");
  const mistake=vi.fn();const view=render(<FallingWords sets={wordBrowseSets(false)} onMistake={mistake}/>);
  fireEvent.click(screen.getByRole("button",{name:"Начать · 12 слов"}));
  expect(within(screen.getByLabelText("Падающие слова")).getAllByRole("button")).toHaveLength(1);
  fireEvent.click(screen.getByRole("button",{name:"Пауза"}));act(()=>vi.advanceTimersByTime(45_000));
  expect(mistake).not.toHaveBeenCalled();expect(screen.queryByRole("heading",{name:"Раунд завершён"})).not.toBeInTheDocument();
  fireEvent.click(screen.getAllByRole("button",{name:"Продолжить игру"})[0]);
  act(()=>vi.advanceTimersByTime(40_000));
  expect(screen.getByRole("heading",{name:"Раунд завершён"})).toBeVisible();
  expect(screen.getByText(/Пропущено/)).toHaveTextContent("6");expect(mistake).toHaveBeenCalledTimes(6);
  view.unmount();for(const result of intervals.mock.results)expect(cleared).toHaveBeenCalledWith(result.value);
});
it("opens the pilot from the word catalogue and returns without changing the word session",()=>{
  const session={setId:"colors-basic",stage:"cards" as const,index:2,viewed:[],mode:"pairs" as const,updatedAt:123};
  let stored:ProfileLearning={...emptyProfileLearning(),wordSession:session};
  const update=vi.fn((change:(current:ProfileLearning)=>ProfileLearning)=>{stored=change(stored);return true;});
  render(<ProfileLearningContext value={{profile:{id:"catch-test",child:false},learning:stored,savingError:false,update}}><QuickWords onBack={()=>{}}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Игры со словами"}));
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  fireEvent.click(within(screen.getByRole("group",{name:"Тема раунда"})).getByRole("button",{name:"Фрукты и ягоды"}));
  expect(screen.getByRole("group",{name:"Тема раунда"})).toBeVisible();
  expect(stored.wordSession).toBe(session);
  expect(stored.wordGames).toEqual([expect.objectContaining({game:"catch",source:"themes",target:"fruit"})]);
  fireEvent.click(screen.getByRole("checkbox",{name:"Без движения"}));fireEvent.click(screen.getByRole("button",{name:"Начать · 12 слов"}));
  const round=fallingWordRound(catchTopics(wordBrowseSets(false)),"fruit",2),wrong=round.find(item=>!item.target)!;
  for(const item of round){fireEvent.click(screen.getByRole("button",{name:`Поймать: ${item.word.label}`}));if(item===wrong)break;}
  expect(stored.wordDeck?.[0]).toMatchObject({wordId:wrong.word.id,errors:1,needsPractice:true,sources:[wrong.source.id],progress:null});
  expect(stored.wordSession).toBe(session);
  fireEvent.click(screen.getByRole("button",{name:"Все подборки"}));
  expect(screen.getByRole("button",{name:"Поиск подборок"})).toBeVisible();
});
