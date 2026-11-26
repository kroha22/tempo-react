import {render,screen,fireEvent,within} from "@testing-library/react";
import {expect,it,vi,beforeEach} from "vitest";
import {ExtraWordSources} from "@/features/practice/ExtraWordSources";
import {makeSearchBoard,searchWords,findSearchWord} from "@/features/practice/word-search";
import {QuickWords} from "@/features/practice/QuickWords";
import {extraGameTitles,extraWordEligible,extraGameBatches,dictationSourceTasks,type ExtraWordGame} from "@/features/practice/extra-word-games";
import {wordBrowseSets} from "@/features/content/word-browse-sets";
import {spaceWords} from "@/features/content/space-vocabulary";
import {directionWords} from "@/features/content/spatial-practice";
import {calendarDays,calendarMonths} from "@/features/content/calendar";
import * as practicePlan from "@/features/practice/plan/PracticePlanContext";
import {emptyPracticePlanProgress} from "@/features/practice/plan/model";
import {ProfileLearningContext,emptyProfileLearning} from "@/features/practice/profile-learning";
import {enrollPersonalWord,type PersonalWordSeed} from "@/features/practice/personal-word-deck";
import * as reviews from "@/features/cards/study-review/api";
import * as legacy from "@/features/cards/api/progress";
vi.mock("@/features/cards/study-review/api",()=>({loadStudyReviews:vi.fn()}));
vi.mock("@/features/cards/api/progress",()=>({loadCardProgress:vi.fn()}));
beforeEach(()=>{vi.mocked(reviews.loadStudyReviews).mockResolvedValue({cards:[],serverNow:Date.now()});vi.mocked(legacy.loadCardProgress).mockResolvedValue([]);});
const sets=wordBrowseSets(false),fruit=sets.find(set=>set.id==="fruit")!,apple=fruit.words[0];
const seed:PersonalWordSeed={wordId:"old-apple",owner:"study",targetId:"original-apple",front:apple.label,back:apple.translation};
function mount(game:ExtraWordGame,words=fruit.words.slice(0,2),extra={}){
  const learning={...emptyProfileLearning(),viewedWordIds:words.map(word=>word.id),wordDeck:enrollPersonalWord([],seed,fruit.id,"extra-seed",1),...extra},mistake=vi.fn();
  render(<ProfileLearningContext value={{profile:{id:`extra-${game}`,child:game!=="paper"},learning,savingError:false,update:()=>true}}><ExtraWordSources sets={[{...fruit,words}]} game={game} child={game!=="paper"} onMistake={mistake}/></ProfileLearningContext>);
  return mistake;
}
it.each(Object.keys(extraGameTitles) as ExtraWordGame[])("%s has real compatible topics in the existing shared library",game=>{
  expect(sets.filter(set=>set.origin==="topics").flatMap(set=>set.words).some(word=>extraWordEligible(game,word))).toBe(true);
});
it.each(Object.keys(extraGameTitles) as ExtraWordGame[])("%s never broadens an empty viewed source",game=>{
  mount(game,[],{viewedWordIds:[],wordDeck:[]});
  expect(screen.getByRole("status")).toHaveTextContent("Пока нет подходящих просмотренных слов");
});
it("sorting excludes unrelated words and forwards the original saved owner on a mistake",async()=>{
  const farm=sets.find(set=>set.id==="farm-animals")!;
  const mistake=mount("sorting",[apple,farm.words[0]]);
  expect(screen.getByText("Подходит слов: 1")).toBeVisible();
  fireEvent.click(screen.getAllByRole("button",{name:/Овощи|Молочные|Мясо|Рыба|Напитки|Крупы|Сладости/})[0]);
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word:apple}),seed);
  fireEvent.click(screen.getByRole("button",{name:"Моя колода"}));
  expect(await screen.findByText("Подходит слов: 1")).toBeVisible();
});
it("writing records a hint once and advances the same original words",()=>{
  const completeWords=vi.fn();
  vi.spyOn(practicePlan,"usePracticePlan").mockReturnValue({progress:emptyPracticePlanProgress(),error:null,retry:()=>{},visit:()=>{},complete:()=>{},completeWords});
  const mistake=mount("writing",[apple]);
  fireEvent.click(screen.getByRole("button",{name:"Подсказка"}));
  fireEvent.click(screen.getByRole("button",{name:"Подсказка"}));
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word:apple}),seed);
  fireEvent.change(screen.getByRole("textbox",{name:"Твой ответ"}),{target:{value:apple.label}});
  fireEvent.click(screen.getByRole("button",{name:"Проверить"}));
  fireEvent.click(screen.getByRole("button",{name:"Завершить"}));
  expect(completeWords).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{name:"Ещё раз"}));
  expect(screen.getByRole("textbox",{name:"Твой ответ"})).toHaveValue("");
});
it("search sends only the specifically revealed word to review",()=>{
  const mistake=mount("search");
  fireEvent.click(screen.getByRole("button",{name:`Перевод: ${apple.label}`}));
  expect(mistake).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button",{name:"Показать на поле"}));
  fireEvent.click(screen.getByRole("button",{name:"Показать на поле"}));
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word:apple}),seed);
});
it("calendar batches keep days and months separate and never exceed six words",()=>{
  const words=[...calendarDays,...calendarMonths].map(([label],index)=>({...apple,id:`calendar-${index}`,label,translation:`calendar ${index}`}));
  const batches=extraGameBatches("sequence",words);
  expect(batches.flat()).toHaveLength(19);
  for(const batch of batches){expect(batch.length).toBeLessThanOrEqual(6);expect(batch.every(word=>calendarDays.some(([pt])=>pt===word.label))||batch.every(word=>calendarMonths.some(([pt])=>pt===word.label))).toBe(true);}
  const mixed=[words[0],...words.slice(7,9)];
  expect(extraGameBatches("sequence",mixed)).toEqual([mixed.slice(1)]);
});
it("compact search places every original target, preserving accented letters",()=>{
  const words=searchWords(fruit.words.slice(0,6)),board=makeSearchBoard(words,731,6);
  expect(board.size).toBe(Math.max(6,words.length,...words.map(word=>word.letters.length)));
  for(const word of words)expect(findSearchWord(board,board.placements[word.id])?.id).toBe(word.id);
  expect(board.cells).toContain("Ç");expect(board.cells).toContain("Ã");
});
it("placement uses only instructions for the selected preposition",()=>{
  const word=spaceWords.find(word=>word.id==="study:chunk:dentro-de")!;
  const mistake=mount("placement",[word]);
  expect(screen.getByRole("heading",{name:"Põe o gato dentro da caixa."})).toBeVisible();
  fireEvent.click(within(screen.getByRole("group",{name:"Выбери предмет"})).getByRole("button",{name:"o gato"}));
  fireEvent.click(screen.getByRole("button",{name:"На коробке"}));
  fireEvent.click(screen.getByRole("button",{name:"Проверить"}));
  expect(mistake).toHaveBeenCalledWith(expect.objectContaining({word}),undefined);
  expect(screen.queryByText(/em cima da caixa/)).toBeNull();
});
it("dictation refuses authored drawings with missing directions",()=>{
  mount("dictation",[directionWords.right]);
  expect(screen.getByRole("status")).toHaveTextContent("нужны все четыре направления");
  expect(dictationSourceTasks(Object.values(directionWords))).toHaveLength(3);
  expect(dictationSourceTasks([directionWords.right])).toEqual([]);
});
it("paper hints send the original word to review without grading it",()=>{
  const mistake=mount("paper",[apple]);
  fireEvent.click(screen.getByRole("button",{name:"Лист готов →"}));
  fireEvent.click(screen.getByRole("button",{name:"Записано · скрыть образец →"}));
  fireEvent.click(screen.getByRole("button",{name:`Подсказка: ${apple.translation}`}));
  expect(mistake).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({word:apple}),seed);
  fireEvent.click(screen.getByRole("button",{name:"Написал(а) · проверить →"}));
  expect(screen.queryByRole("button",{name:"Ещё раз"})).toBeNull();
});
it("offers every compatible game in one compact selector and keeps profile modes isolated",()=>{
  const learning=emptyProfileLearning(),update=vi.fn(()=>true),before=structuredClone(learning);
  const wrap=(child:boolean)=><ProfileLearningContext value={{profile:{id:child?"child":"adult",child},learning,savingError:false,update}}><QuickWords onBack={()=>{}}/></ProfileLearningContext>;
  const view=render(wrap(false));
  fireEvent.click(screen.getByRole("button",{name:"Игры со словами"}));
  expect(screen.getByRole("option",{name:"Сортировка еды"})).toBeInTheDocument();
  expect(screen.getByRole("option",{name:"По порядку"})).toBeInTheDocument();
  expect(screen.getByRole("option",{name:"Расставить"})).toBeInTheDocument();
  expect(screen.queryByRole("option",{name:"Написать"})).toBeNull();
  fireEvent.change(screen.getByRole("combobox",{name:"Игра со словами"}),{target:{value:"paper"}});
  view.rerender(wrap(true));
  expect(screen.getByRole("combobox",{name:"Игра со словами"})).toHaveValue("catch");
  expect(screen.queryByRole("option",{name:"Бумажная гармошка"})).toBeNull();
  expect(screen.getByRole("option",{name:"Написать"})).toBeInTheDocument();
  expect(screen.getByRole("option",{name:"Поиск слов"})).toBeInTheDocument();
  fireEvent.change(screen.getByRole("combobox",{name:"Игра со словами"}),{target:{value:"sorting"}});
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  fireEvent.change(screen.getByRole("combobox",{name:"Игра со словами"}),{target:{value:"placement"}});
  fireEvent.click(screen.getByRole("button",{name:"Выбранные темы"}));
  expect(screen.getByRole("group",{name:"Выбери предмет"})).toBeVisible();
  expect(learning).toEqual(before);expect(update).not.toHaveBeenCalled();
});
