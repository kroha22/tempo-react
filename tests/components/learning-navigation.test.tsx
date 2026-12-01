import {useContext,useState} from "react";
import {beforeEach,expect,it,vi} from "vitest";
import {fireEvent,render,screen,within} from "@testing-library/react";
import {SessionQueryBoundary} from "../../shared/query/SessionQueryBoundary";
import {LegacyLessonLink} from "../../features/practice/LegacyLessonLink";
import {LearningViewVisible} from "../../features/practice/LearningViewVisibility";
import {LearningNavigation} from "../../github-pages/LearningNavigation";
const mounted=vi.hoisted(()=>vi.fn());
vi.mock("../../features/learning/plan/GeneralPlan",()=>({GeneralPlan:()=> <section><h1 tabIndex={-1}>План теста</h1><details data-route-block="B01" open><summary>Блок B01</summary><LegacyLessonLink href="/learning/family?phase=practice">Урок теста</LegacyLessonLink></details></section>}));
vi.mock("../../features/practice/PracticeScreen",()=>({default:()=> <h1 tabIndex={-1}>Каталог теста</h1>}));
vi.mock("../../features/cards/components/Flashcards",()=>({default:()=> <section><h1 tabIndex={-1}>Карточки теста</h1><article data-study-item-id="study:noun:farmacia"><LegacyLessonLink href="/learning/family?phase=practice">Источник карточки</LegacyLessonLink></article></section>}));
vi.mock("../../github-pages/RelatedLearning",()=>({RelatedLearning:({href,onBack}:{href:string;onBack:()=>void})=>{
  const [draft,setDraft]=useState(()=>{mounted(href);return "";}),visible=useContext(LearningViewVisible);
  return <section><h1 tabIndex={-1}>Исполнитель теста</h1><label>Черновик<input value={draft} onChange={event=>setDraft(event.target.value)}/></label><span data-testid="runner-visible">{String(visible)}</span><LegacyLessonLink href="/learning/quick-words?set=hello">Слова урока</LegacyLessonLink><LegacyLessonLink href="/cards">Карточки урока</LegacyLessonLink><button type="button" onClick={onBack}>Назад исполнителя</button></section>;
}}));
const profile={id:"nav-one",name:"Навигация",child:false};
function open(id=profile.id){return render(<SessionQueryBoundary scopeKey={id}><LearningNavigation profile={{...profile,id}}/></SessionQueryBoundary>);}
beforeEach(()=>{window.history.replaceState(null,"","/tempo-react/#/learning/plan");mounted.mockClear();});

it("keeps the lesson draft and restores the originating action through words and cards",()=>{
  open();fireEvent.click(screen.getByRole("link",{name:"Урок теста"}));
  fireEvent.change(screen.getByLabelText("Черновик"),{target:{value:"a minha família"}});
  fireEvent.click(screen.getByRole("link",{name:"Слова урока"}));
  const active=()=>within(document.querySelector<HTMLDivElement>("[data-learning-frame]:not([hidden])")!);
  fireEvent.change(active().getByLabelText("Черновик"),{target:{value:"словарный черновик"}});
  fireEvent.click(active().getByRole("link",{name:"Карточки урока"}));
  expect(screen.getByRole("heading",{name:"Карточки теста"})).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"← Вернуться к источнику"}));
  expect(active().getByLabelText("Черновик")).toHaveValue("словарный черновик");
  expect(active().getByRole("link",{name:"Карточки урока"})).toHaveFocus();
  fireEvent.click(active().getByRole("button",{name:"Назад исполнителя"}));
  expect(active().getByLabelText("Черновик")).toHaveValue("a minha família");
  expect(active().getByRole("link",{name:"Слова урока"})).toHaveFocus();
  expect(mounted).toHaveBeenCalledTimes(2);
});

it("reload restores a source without mounting inactive runners or crossing profiles",()=>{
  const first=open();fireEvent.click(screen.getByRole("link",{name:"Урок теста"}));fireEvent.click(screen.getByRole("link",{name:"Карточки урока"}));
  const state=structuredClone(window.history.state);first.unmount();mounted.mockClear();
  const reloaded=open();expect(mounted).not.toHaveBeenCalled();
  expect(screen.getByRole("heading",{name:"Карточки теста"})).toBeVisible();
  fireEvent.click(screen.getByRole("button",{name:"← Вернуться к источнику"}));expect(mounted).toHaveBeenCalledTimes(1);
  expect(window.location.hash).toBe("#/learning/family?phase=practice");reloaded.unmount();
  window.history.replaceState(state,"","#/cards");mounted.mockClear();open("nav-other");
  expect(screen.queryByRole("button",{name:"← Вернуться к источнику"})).toBeNull();expect(mounted).not.toHaveBeenCalled();
});
it("keeps Cards as the source when reopening an ancestor lesson and restores the card anchor after reload",()=>{
  const first=open();fireEvent.click(screen.getByRole("link",{name:"Урок теста"}));fireEvent.click(screen.getByRole("link",{name:"Карточки урока"}));fireEvent.click(screen.getByRole("link",{name:"Источник карточки"}));
  expect(window.history.state.tempoNavigation.frames).toHaveLength(4);first.unmount();open();
  fireEvent.click(screen.getByRole("button",{name:"← Вернуться к источнику"}));expect(screen.getByRole("heading",{name:"Карточки теста"})).toBeVisible();expect(screen.getByRole("link",{name:"Источник карточки"})).toHaveFocus();
});
