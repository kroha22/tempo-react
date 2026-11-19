import {afterEach,expect,it,vi} from "vitest";
import {render,screen,fireEvent,act,within} from "@testing-library/react";
import {WordDesignPreview} from "@/features/practice/WordDesignPreview";
import {wordBrowseSets} from "@/features/content/word-browse-sets";
import {ProfileLearningContext,emptyProfileLearning} from "@/features/practice/profile-learning";
import {QuickWords} from "@/features/practice/QuickWords";
afterEach(()=>vi.useRealTimers());
const words=wordBrowseSets(false).find(set=>set.id==="fruit")!.words;
it("uses existing words and real card flipping in the warm visual variant",()=>{
  render(<WordDesignPreview words={words}/>);
  expect(screen.getByRole("button",{name:"Перевернуть карточку"})).toHaveTextContent(words[0].label);
  fireEvent.click(screen.getByRole("button",{name:"Перевернуть карточку"}));
  expect(screen.getByRole("button",{name:"Перевернуть карточку"})).toHaveTextContent(words[0].translation);
  expect(screen.queryByLabelText("Подсказка помощника")).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Показать подсказку"}));
  expect(screen.getByLabelText("Подсказка помощника")).toHaveTextContent("Переворачивай, слушай");
  fireEvent.click(screen.getByRole("button",{name:"Скрыть помощника"}));
  expect(screen.queryByLabelText("Подсказка помощника")).not.toBeInTheDocument();
});
it("runs all six pairs without recording practice, awards or SRS in the outer profile",()=>{
  vi.useFakeTimers();const update=vi.fn(()=>true),learning=emptyProfileLearning();
  render(<ProfileLearningContext value={{profile:{id:"preview-test",child:true},learning,savingError:false,update}}><WordDesignPreview words={words}/></ProfileLearningContext>);
  fireEvent.click(screen.getByRole("button",{name:"Пары"}));
  for(let i=0;i<6;i++){
    const left=within(screen.getByLabelText("Португальские слова")).getAllByRole("button")[0];
    const word=words.find(word=>word.id===left.getAttribute("data-word-id"))!;
    fireEvent.click(left);fireEvent.click(within(screen.getByLabelText("Русские переводы")).getByRole("button",{name:word.translation}));
    act(()=>vi.advanceTimersByTime(700));
  }
  expect(screen.getByRole("button",{name:"Ещё раз"})).toBeVisible();
  expect(update).not.toHaveBeenCalled();expect(learning).toEqual(emptyProfileLearning());
  fireEvent.click(screen.getByRole("button",{name:"Ещё раз"}));
  expect(screen.getByLabelText("Португальские слова")).toBeVisible();
});
it("enters and exits the design comparison from the word catalogue",()=>{
  render(<QuickWords onBack={()=>{}}/>);
  fireEvent.click(screen.getByRole("button",{name:"◇ Сравнить оформление"}));
  expect(screen.getByRole("group",{name:"Вариант оформления"})).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Все подборки"}));
  expect(screen.getByRole("searchbox",{name:"Найти подборку"})).toBeVisible();
});
