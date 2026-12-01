import {expect,it,vi} from "vitest";
import {render,screen,fireEvent,cleanup} from "@testing-library/react";
import {wordBrowseSets,legacyWordBrowseSet} from "@/features/content/word-browse-sets";
import {wordLibraryFor} from "@/features/content/word-learning-library";
import {displayWordPosition,uniqueDisplayWords,wordMeaningKey} from "@/features/content/word-display-projection";
import {emptyProfileLearning,parseProfileLearning,ProfileLearningContext,type ProfileLearning} from "@/features/practice/profile-learning";
import {QuickWords} from "@/features/practice/QuickWords";
import {personalWordSeed} from "@/features/practice/PersonalWordReview";
import {enrollPersonalWord,ratePersonalWord} from "@/features/practice/personal-word-deck";
import {parseBackup,mergeBrowserData} from "@/github-pages/local-backup";
import {legacyBackup} from "../browser/fixtures/legacy-profile";

it.each([false,true])("hides exact daily dictionary duplicates while retaining all original source objects (%s)",child=>{
  const library=wordLibraryFor(child),before=JSON.stringify(library);
  const shown=wordBrowseSets(child).find(set=>set.id==="browse:deck:basic")!;
  const old=legacyWordBrowseSet(shown.id,child)!;
  // Membership is invariant during this read-only audit; build the lookups once, retaining object identity.
  const libraryWords=new Set(library.flatMap(set=>set.words)),shownMeanings=new Set(shown.words.map(wordMeaningKey));
  expect(old.words).toHaveLength(737);expect(shown.words).toHaveLength(698);
  expect(shown.id).toBe(old.id);expect(shown.aliases).toEqual(old.aliases);
  expect(shown.pairId).not.toBe(old.pairId??`quick:${old.id}`);
  expect(shownMeanings.size).toBe(shown.words.length);
  for(const word of old.words){
    expect(libraryWords.has(word)).toBe(true);
    expect(shownMeanings.has(wordMeaningKey(word))).toBe(true);
    // Every old position, including hidden IDs, projects to the same meaning.
    const position=displayWordPosition(shown,{index:old.words.indexOf(word),viewed:[word.id]},old);
    expect(wordMeaningKey(shown.words[position.index])).toBe(wordMeaningKey(word));
    expect(position.viewed).toEqual([shown.words[position.index].id]);
  }
  expect(JSON.stringify(library)).toBe(before);
});

it("keeps different senses, articles and accents; chooses the first existing ID for exact duplicates",()=>{
  const words=[{id:"a",label:"pôr",translation:"Класть"},{id:"b",label:"pôr",translation:"класть"},{id:"c",label:"pôr",translation:"Ставить"},{id:"d",label:"por",translation:"Класть"},{id:"e",label:"o pôr",translation:"Класть"}];
  expect(uniqueDisplayWords(words)).toEqual([words[0],words[2],words[3],words[4]]);
});

it.each([false,true])("resumes old and new ordering, including direct links, without rewriting stored progress (%s)",child=>{
  const shown=wordBrowseSets(child).find(set=>set.id==="browse:deck:basic")!;
  const old=legacyWordBrowseSet(shown.id,child)!;
  const index=old.words.findIndex((word,index)=>index>0&&old.words.slice(0,index).some(other=>wordMeaningKey(other)===wordMeaningKey(word)));
  const target=old.words[index],position=displayWordPosition(shown,{index,viewed:[target.id]},old);
  for(const modern of [false,true])for(const direct of [false,true]){
    const saved={setId:shown.id,index:modern?position.index:index,viewed:[modern?shown.words[position.index].id:target.id],stage:"cards" as const,mode:"pairs" as const,updatedAt:123,...(modern?{displayVersion:2 as const}:{})};
    const learning=parseProfileLearning({...emptyProfileLearning(),wordSession:saved});
    const writes:ProfileLearning[]=[];
    const before=JSON.stringify(learning),update=vi.fn((change:(current:ProfileLearning)=>ProfileLearning)=>{writes.push(change(learning));return true;});
    render(<ProfileLearningContext value={{profile:{id:"dedup-test",child},learning,savingError:false,update}}><QuickWords child={child} onBack={()=>{}} {...(direct?{initialSetId:shown.id,resumeInitial:true}:{})}/></ProfileLearningContext>);
    if(!direct)fireEvent.click(screen.getByRole("button",{name:"Продолжить · Повседневный словарь"}));
    expect(screen.getByRole("button",{name:"Перевернуть карточку"})).toHaveTextContent(target.label);
    if(!direct){
      expect(update.mock.calls).toHaveLength(1);
      expect(writes[0].wordSession).toMatchObject({setId:shown.id,index:position.index,displayVersion:2,viewed:position.viewed});
      expect(parseProfileLearning(JSON.parse(JSON.stringify(writes[0])))).toEqual(writes[0]);
    }else expect(update).not.toHaveBeenCalled();
    expect(JSON.stringify(learning)).toBe(before);
    expect(parseProfileLearning(JSON.parse(before)).wordSession).toEqual(saved);
    cleanup();
  }
});

it("round-trips a legacy backup without merging hidden card identities or changing review histories",()=>{
  const shown=wordBrowseSets(false).find(set=>set.id==="browse:deck:basic")!,old=legacyWordBrowseSet(shown.id,false)!;
  const duplicates=old.words.filter(word=>word.label==="ter"&&word.translation.toLowerCase()==="иметь");
  expect(duplicates).toHaveLength(2);
  const file=legacyBackup();
  // Historical fallback precedes the explicit TER mapping; do not manufacture it via today's resolver.
  let deck=duplicates.reduce((rows,word,index)=>enrollPersonalWord(rows,word.id.startsWith("general-vocabulary:")?{wordId:word.id,owner:"word",targetId:word.id,front:word.label,back:word.translation}:personalWordSeed(word,old),old.id,`old-error-${index}`,100+index,true),file.browser.learning.wordDeck??[]);
  const local=deck.find(row=>row.owner==="word")!;expect(local).toBeDefined();
  deck=ratePersonalWord(deck,local.id,2,200);
  expect(deck).toHaveLength(2);
  const index=old.words.indexOf(duplicates[1]),session={setId:old.id,index,viewed:duplicates.map(word=>word.id),mode:"pairs" as const,stage:"cards" as const,updatedAt:300};
  file.browser.learning={...file.browser.learning,wordDeck:deck,wordSession:session};
  const before=parseBackup(JSON.stringify(file)),position=displayWordPosition(shown,session,old);
  const browser=mergeBrowserData(before.browser,{...before.browser,learning:{...before.browser.learning,wordSession:{...session,...position,displayVersion:2,updatedAt:301}}});
  const after=parseBackup(JSON.stringify({...before,browser}));
  expect(after.learning).toEqual(before.learning);
  expect(after.browser.cards).toEqual(before.browser.cards);
  expect(after.browser.plan).toEqual(before.browser.plan);
  expect(after.browser.learning.wordDeck).toEqual(deck);
  expect(after.browser.learning.wordSession).toMatchObject({setId:old.id,index:position.index,displayVersion:2});
  expect(after.browser.learning.wordDeck?.map(row=>row.wordId)).toEqual(deck.map(row=>row.wordId));
});
