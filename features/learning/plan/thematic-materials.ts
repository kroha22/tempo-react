import {adultMaterialSources,type AdultMaterialSource} from "../../content/adult-route-catalog";
import {adultRouteMaterials,adultMaterialKey} from "../../content/adult-route";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {wordLibraryFor} from "../../content/word-learning-library";
import {topicForWordSet} from "../../content/topic-navigation";
import {phraseChains} from "../../content/phrase-chains";
import {workshopPaths} from "../../content/workshop-paths";
import {readingLessonIds} from "../../content/reading-lessons";
import {learningThemes,laterThemes,legacyBlockTheme,type ThemeResource} from "./thematic-plan";

const topicThemes:Readonly<Record<string,string>>={"foundation:hello":"first-words","topic:reading":"first-words","topic:vocabulary-family":"people","topic:vocabulary-house":"space","topic:vocabulary-clothing":"weather","topic:vocabulary-calendar":"everyday","topic:food":"needs","topic:vocabulary-body":"body-health","topic:vocabulary-cooperation":"together","topic:city":"city","topic:work":"class-actions"};
const preparationThemes:Readonly<Record<string,string>>={hours:"everyday",months:"everyday","ordinals-first":"classroom","ordinals-last":"classroom",cooperation:"together",bones:"body-health",organs:"body-health",prevention:"body-health",wellbeing:"body-health",timeline:"past"};
const placement=new Map(adultRouteMaterials.map(ref=>[adultMaterialKey(ref),ref.block?legacyBlockTheme[ref.block]:undefined]));

function themeFor(source:AdultMaterialSource){
  if(source.kind==="short-grammar"||source.kind==="practice-step"){
    const id=source.sourceId.replace(/^practice:grammar:/,"");
    if(["ser","estar","ser-estar"].includes(id))return "people";
    if(id==="ter")return "needs";
    if(id==="past")return "past";
    if(id==="ir-plans")return "linked-actions";
    if(/^(present-|estar-a|habit-now|reflexive)/.test(id))return "everyday";
  }
  if(source.kind==="checkpoint")return "people";
  if(source.kind==="preparation")return (readingLessonIds as readonly string[]).includes(source.sourceId)?"first-words":preparationThemes[source.sourceId];
  if(source.kind==="topic")return topicThemes[source.sourceId];
  if(source.kind==="word-set"){
    const set=source.wordSets?.[0],topic=set&&topicForWordSet(set),id=[source.sourceId,...source.aliases??[]].join(" ");
    if(topic&&topicThemes[topic.id])return topicThemes[topic.id];
    if(/school:words:reading|recognisable|cognate|hello|polite/.test(id))return "first-words";
    if(/backpack|class-material|color|ordinal/.test(id))return "classroom";
    if(/cooperat|child-friend|child-game/.test(id))return "together";
    if(/instruction|request|classroom|school-action|study/.test(id))return "class-actions";
    if(/weather|rain|clothes/.test(id))return "weather";
    if(/perfeito|past/.test(id))return "past";
    if(/animal|nature|farm/.test(id))return "nature";
    if(/food|fruit|meal|cafe|shop/.test(id))return "needs";
    if(/space|location|house|home/.test(id))return "space";
    if(/city|transport|street|park|beach|movement/.test(id))return "city";
  }
  return placement.get(adultMaterialKey(source))??"everyday";
}
const cache=new Map<boolean,Map<string,ThemeResource[]>>();
/** Additional rows projected from the previous inventories; no new content or state. */
export function thematicMaterials(child:boolean){
  const cached=cache.get(child);if(cached)return cached;
  const available=[...wordBrowseSets(child),...wordLibraryFor(child)];
  const used=new Set<string>(),result=new Map<string,ThemeResource[]>();
  for(const theme of [...learningThemes,...laterThemes])for(const resource of theme.resources){
    if(resource.href)used.add(resource.href);
    if(resource.wordSource){const set=available.find(set=>set.id===resource.wordSource||set.aliases.includes(resource.wordSource!));if(set)used.add(`words:${set.id}`);}
  }
  function add(theme:string,row:ThemeResource){
    const key=row.wordSource?`words:${row.wordSource}`:row.href;
    if(!key||used.has(key))return;
    used.add(key);result.set(theme,[...result.get(theme)??[],row]);
  }
  for(const source of adultMaterialSources()){
    if(source.kind==="book")continue; // All 54 word/lesson owners are placed explicitly.
    if(source.kind==="word-set")continue;
    if(child&&!["preparation","short-grammar","practice-step"].includes(source.kind))continue;
    if(source.legacyOnly||!source.href)continue; // Retired category containers are not another course.
    add(themeFor(source)??"everyday",{title:source.title,href:source.href,schoolId:source.kind==="preparation"?source.sourceId:undefined,practiceId:source.kind==="short-grammar"?`practice:grammar:${source.sourceId}`:source.kind==="practice-step"?source.sourceId:undefined});
  }
  // Keep actual audience-specific sets; omit the two standalone dictionary decks.
  const catalog=wordBrowseSets(child).filter(set=>!set.aliases.some(id=>id==="deck:verbs"||id==="deck:basic"));
  const aliases=new Set(catalog.flatMap(set=>[set.id,...set.aliases]));
  const sets=[...catalog,...wordLibraryFor(child).filter(set=>set.origin!=="lessons"&&!aliases.has(set.id)&&!set.aliases.some(id=>id==="deck:verbs"||id==="deck:basic"))];
  for(const set of sets){
    const source:AdultMaterialSource={kind:"word-set",sourceId:set.id,title:set.title,availability:"available",source:set,wordSets:[set],aliases:set.aliases};
    add(themeFor(source)??"everyday",{title:set.title,wordSource:set.id});
  }
  if(!child)for(const chain of phraseChains){
    const path=workshopPaths.find(path=>`workshop-${path.key}`===chain.key);
    const theme=/haver|window|book-purpose|gradual/.test(chain.key)?"instructions":/yesterday|past|short-story/.test(chain.key)?"past":/weather/.test(chain.key)?"weather":/class/.test(chain.key)?"class-actions":/family/.test(chain.key)?"people":/direction|route-dialogue/.test(chain.key)?"city":path?legacyBlockTheme[path.block]:"linked-actions";
    add(theme,{title:chain.title,href:`/learning/quick-words?chain=${encodeURIComponent(chain.key)}`,adultOnly:true});
  }
  cache.set(child,result);return result;
}
