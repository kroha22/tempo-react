import {useState} from "react";
import {fireEvent,render,screen,within} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {expect,it,vi} from "vitest";
import {VocabularyHub} from "@/features/practice/VocabularyHub";
import {ProfileLearningContext,emptyProfileLearning,type ProfileLearning} from "@/features/practice/profile-learning";
import {preparationPhonics} from "@/features/content/preparation-phonics";
import {createProfile,profileStores} from "@/github-pages/profiles";
import {preparationUnits} from "@/features/content/test-preparation";
import {TestPreparation} from "@/features/practice/TestPreparation";

it("opens all ten language lessons and keeps the full preparation available",()=>{
  const view=render(<VocabularyHub onOpenCards={vi.fn()}/>);
  fireEvent.click(screen.getByRole("button",{name:/Буквы и чтение/}));
  expect(screen.getByText("10 тем · 10 всего")).toBeVisible();
  expect(screen.queryByRole("navigation",{name:"Предмет подготовки"})).not.toBeInTheDocument();
  for(const {title:[title]} of preparationUnits.filter(unit=>unit.subject==="portuguese")){
    const lesson=screen.getByRole("button",{name:new RegExp(title.replace(/[?]/g,"\\?")),hidden:true});expect(lesson).toBeVisible();fireEvent.click(lesson);
    expect(screen.getByRole("heading",{level:2,name:title})).toBeVisible();
    expect(screen.queryByText(/на памятке/)).not.toBeInTheDocument();
    const back=screen.getByRole("button",{name:"← К буквам и чтению",hidden:true});expect(back).toBeVisible();fireEvent.click(back);
  }
  fireEvent.click(screen.getByRole("button",{name:"← Ко всем темам"}));
  expect(screen.queryByRole("button",{name:/Подготовка к тесту/})).not.toBeInTheDocument();
  view.unmount();render(<VocabularyHub initialTopicId="school:preparation" onOpenCards={vi.fn()}/>);
  expect(screen.getByRole("link",{name:/^Буквы и чтение/})).toBeVisible();
  expect(screen.getByRole("link",{name:/^Буквы и чтение/})).toHaveAttribute("href","/learning/reading");
});

it.each(["c-cedilla","s-z","g-gu","nasal","digraphs","x-sounds","clusters"])("keeps %s answers and existing progress after remount and a worse retry",id=>{
  localStorage.clear();
  const profile=createProfile("F02",false,false),stores=profileStores(profile.id);
  const old={title:"Алфавит",group:"Слова в жизни",correct:1,total:1} as const;
  stores.learning.save({...stores.learning.load(),activities:{"prep:phonics:letters:vowels":old}});
  function Session({reading=true}:{reading?:boolean}){
    const [learning,setLearning]=useState(()=>stores.learning.load());
    return <ProfileLearningContext value={{profile,learning,savingError:false,update:change=>{const next=change(stores.learning.load());stores.learning.save(next);setLearning(next);return true;}}}><TestPreparation reading={reading} initialUnitId={id} onUnitChange={()=>{}} onBack={()=>{}} onOpen={()=>{}}/></ProfileLearningContext>;
  }
  const words=preparationPhonics[id],view=render(<Session/>);
  fireEvent.click(screen.getByRole("button",{name:"Praticar"}));
  const spelling=within(screen.getByRole("region",{name:"Вставь сочетания букв"}));
  for(const word of words){const card=spelling.getByText(word.meaning,{exact:true}).closest("article")!;fireEvent.click(within(card).getByRole("button",{name:`${word.meaning}: ${word.group}`}));}
  fireEvent.click(screen.getByRole("button",{name:"Verificar"}));
  expect(stores.learning.load().activities?.[`prep:phonics:${id}`]).toMatchObject({correct:words.length,total:words.length});
  view.unmount();render(<Session reading={false}/>);
  fireEvent.click(screen.getByRole("button",{name:"Praticar"}));
  const repeatedSpelling=within(screen.getByRole("region",{name:"Вставь сочетания букв"}));
  for(const word of words){const wrong=words.find(other=>other.group!==word.group)!.group;const card=repeatedSpelling.getByText(word.meaning,{exact:true}).closest("article")!;fireEvent.click(within(card).getByRole("button",{name:`${word.meaning}: ${wrong}`}));}
  fireEvent.click(screen.getByRole("button",{name:"Verificar"}));
  const results=stores.learning.load().activities!;
  expect(results[`prep:phonics:${id}`]).toMatchObject({correct:words.length,total:words.length});
  expect(results["prep:phonics:letters:vowels"]).toEqual(old);
  expect(Object.keys(results).sort()).toEqual(["prep:phonics:letters:vowels",`prep:phonics:${id}`].sort());
});

it.each([false,true])("shares spelling results with preparation (previous best: %s)",async(previousBest)=>{
  const user=userEvent.setup();
  let persisted:ProfileLearning={...emptyProfileLearning(),activities:previousBest?{"prep:phonics:r-rr":{title:"R/RR",group:"Слова в жизни",correct:12,total:12}}:{}};
  function Session({legacy=false}:{legacy?:boolean}){
    const [learning,setLearning]=useState<ProfileLearning>(()=>persisted);
    return <ProfileLearningContext value={{profile:{id:"reading-test",child:false},learning,savingError:false,update:change=>{persisted=change(persisted);setLearning(persisted);return true;}}}><VocabularyHub initialTopicId={legacy?"school:preparation":undefined} onOpenCards={vi.fn()}/><output aria-label="Saved results">{JSON.stringify(learning.activities)}</output></ProfileLearningContext>;
  }
  const view=render(<Session/>);
  await user.click(screen.getByRole("button",{name:/Буквы и чтение/}));
  await user.click(screen.getByRole("button",{name:/R ou RR/}));
  await user.click(within(screen.getByRole("navigation",{name:"Теория и практика"})).getByRole("button",{name:"Praticar"}));
  const words=preparationPhonics["r-rr"];
  for(let offset=0;offset<12;offset+=4){
    const round=within(screen.getByRole("region",{name:"Вставь сочетания букв"}));
    for(const [i,word] of words.slice(offset,offset+4).entries())fireEvent.click(round.getByRole("button",{name:`${word.meaning}: ${offset===0&&i===0?"rr":word.group}`}));
    fireEvent.click(round.getByRole("button",{name:"Verificar"}));
    fireEvent.click(round.getByRole("button",{name:offset===8?"Concluir":"Seguinte →"}));
  }
  expect(screen.getByText("11 / 12")).toBeVisible();
  expect(JSON.parse(screen.getByLabelText("Saved results").textContent!)["prep:phonics:r-rr"].correct).toBe(previousBest?12:11);
  await user.click(screen.getByRole("button",{name:"← К буквам и чтению"}));
  await user.click(screen.getByRole("button",{name:"← Ко всем темам"}));
  expect(screen.queryByRole("button",{name:/Подготовка к тесту/})).not.toBeInTheDocument();
  view.unmount();render(<Session legacy/>);
  await user.click(screen.getByRole("button",{name:/Буквы и чтение/}));
  await user.click(screen.getByRole("button",{name:/R ou RR/}));
  await user.click(within(screen.getByRole("navigation",{name:"Теория и практика"})).getByRole("button",{name:"Praticar"}));
  expect(screen.getByText("Ronda 1 / 3 · 4 palavras")).toBeVisible();
  expect(Object.keys(JSON.parse(screen.getByLabelText("Saved results").textContent!))).toEqual(["prep:phonics:r-rr"]);
});

it.each(["letters","s-ss"])("persists %s under the original activity key and keeps another profile unchanged",async(id)=>{
  localStorage.clear();
  const profile=createProfile("Чтение QA",false,false),other=createProfile("Другой профиль",false,false);
  const stores=profileStores(profile.id),otherBefore=profileStores(other.id).learning.load();
  function Session(){
    const [learning,setLearning]=useState(()=>stores.learning.load());
    return <ProfileLearningContext value={{profile,learning,savingError:false,update:change=>{const next=change(stores.learning.load());stores.learning.save(next);setLearning(next);return true;}}}><VocabularyHub onOpenCards={vi.fn()}/></ProfileLearningContext>;
  }
  const user=userEvent.setup(),view=render(<Session/>);
  await user.click(screen.getByRole("button",{name:/Буквы и чтение/}));
  await user.click(screen.getByRole("button",{name:id==="letters"?/O alfabeto/:/S ou SS/}));
  await user.click(within(screen.getByRole("navigation",{name:"Теория и практика"})).getByRole("button",{name:"Praticar"}));
  if(id==="letters"){
    const alphabet=within(screen.getByRole("region",{name:"Практика алфавита"}));
    for(const letter of "AEIOU")await user.click(alphabet.getByRole("button",{name:`${letter} ${letter.toLowerCase()}`}));
    await user.click(alphabet.getByRole("button",{name:"Verificar"}));
  }else{
    for(let offset=0;offset<8;offset+=4){
      const round=within(screen.getByRole("region",{name:"Вставь сочетания букв"}));
      for(const word of preparationPhonics[id].slice(offset,offset+4))await user.click(round.getByRole("button",{name:`${word.meaning}: ${word.group}`}));
      await user.click(round.getByRole("button",{name:"Verificar"}));
      await user.click(round.getByRole("button",{name:offset===4?"Concluir":"Seguinte →"}));
    }
  }
  const key=id==="letters"?"prep:phonics:letters:vowels":"prep:phonics:s-ss";
  const saved=stores.learning.load();
  expect(saved.activities?.[key]).toMatchObject({correct:id==="letters"?1:8,total:id==="letters"?1:8});
  view.unmount();render(<Session/>);
  expect(stores.learning.load()).toEqual(saved);
  expect(profileStores(other.id).learning.load()).toEqual(otherBefore);
  expect(Object.keys(saved.activities??{})).toEqual([key]);
});
