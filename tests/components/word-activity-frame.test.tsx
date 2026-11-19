import {expect,it,vi} from "vitest";
import {render,screen,fireEvent,within} from "@testing-library/react";
import {QuickWords} from "@/features/practice/QuickWords";
import {wordBrowseSets} from "@/features/content/word-browse-sets";
import {ProfileLearningContext,emptyProfileLearning} from "@/features/practice/profile-learning";

it.each([false,true])("uses the real cards and pairs with dismissible help (child=%s)",(child)=>{
  const update=vi.fn((fn:(state:ReturnType<typeof emptyProfileLearning>)=>ReturnType<typeof emptyProfileLearning>)=>{void fn;return true;});
  render(<ProfileLearningContext value={{profile:{id:"frame-test",child},learning:emptyProfileLearning(),savingError:false,update}}><QuickWords child={child} initialSetId="fruit" onBack={()=>{}}/></ProfileLearningContext>);
  expect(screen.queryByRole("button",{name:"◇ Сравнить оформление"})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:/Карточки слов/}));
  expect(screen.getByLabelText("Подсказка помощника")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Перевернуть карточку"}));
  expect(screen.queryByLabelText("Подсказка помощника")).not.toBeInTheDocument();
  expect(update).toHaveBeenCalled();
  expect(screen.getByLabelText("Знаешь слово?")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"Показать подсказку"}));
  expect(screen.getByLabelText("Подсказка помощника")).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"К активностям"}));
  fireEvent.click(within(screen.getByRole("group",{name:"Выбери активность"})).getByRole("button",{name:"Пары"}));
  expect(screen.getByLabelText("Подсказка помощника")).toBeVisible();
  const left=within(screen.getByLabelText("Португальские слова")).getAllByRole("button");
  const firstId=left[0].getAttribute("data-word-id");
  const other=wordBrowseSets(child).find(set=>set.id==="fruit")!.words.find(word=>word.id===left[1].getAttribute("data-word-id"))!;
  fireEvent.click(left[0]);
  expect(screen.queryByLabelText("Подсказка помощника")).not.toBeInTheDocument();
  fireEvent.click(within(screen.getByLabelText("Русские переводы")).getByRole("button",{name:other.translation}));
  expect(update.mock.calls.some(([fn])=>fn(emptyProfileLearning()).wordDeck?.some((row:{wordId:string})=>row.wordId===firstId))).toBe(true);
});
