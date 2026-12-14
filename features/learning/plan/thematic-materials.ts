import {adultMaterialSources} from "../../content/adult-route-catalog";
import {wordBrowseSets} from "../../content/word-browse-sets";
import {wordLibraryFor} from "../../content/word-learning-library";
import {phraseChains} from "../../content/phrase-chains";
import {learningThemes,laterThemes,type ThemeResource} from "./thematic-plan";
import {thematicPlacements} from "./thematic-placements";
import {generalPlanUnits} from "./model";
import {resourceIcons} from "./thematic-icons";
import {isIconKind,unitIcon} from "./theme-icon-model";

type Projection={materials:Map<string,ThemeResource[]>;unplaced:string[]};
const cache=new Map<boolean,Projection>();
/** Additional rows projected from the previous inventories; no new content or state. */
function projectMaterials(child:boolean):Projection{
  const cached=cache.get(child);if(cached)return cached;
  const available=[...wordBrowseSets(child),...wordLibraryFor(child)];
  const used=new Set<string>(),result=new Map<string,ThemeResource[]>(),unplaced:string[]=[];
  for(const theme of [...learningThemes,...laterThemes])for(const resource of theme.resources){
    if(resource.adultOnly&&child)continue;
    if(resource.href)used.add(resource.href);
    if(resource.wordSource){const set=available.find(set=>set.id===resource.wordSource||set.aliases.includes(resource.wordSource!));if(set)used.add(`words:${set.id}`);}
  }
  function add(row:ThemeResource){
    const key=row.wordSource?`words:${row.wordSource}`:row.href;
    if(!key||used.has(key))return;
    used.add(key);
    const place=Object.hasOwn(thematicPlacements,key)?thematicPlacements[key]:undefined;
    if(!place){unplaced.push(key);return;}
    result.set(place.theme,[...result.get(place.theme)??[],{...row,section:place.section}]);
  }

  for(const source of adultMaterialSources()){
    if(source.kind==="book")continue; // All 54 word/lesson owners are placed explicitly.
    if(source.kind==="word-set")continue;
    if(child&&!["preparation","short-grammar","practice-step"].includes(source.kind))continue;
    if(source.legacyOnly||!source.href)continue; // Retired category containers are not another course.
    add({title:source.title,href:source.href,schoolId:source.kind==="preparation"?source.sourceId:undefined,practiceId:source.kind==="short-grammar"?`practice:grammar:${source.sourceId}`:source.kind==="practice-step"?source.sourceId:undefined});
  }
  // Keep actual audience-specific sets; omit the two standalone dictionary decks.
  const catalog=wordBrowseSets(child).filter(set=>!set.aliases.some(id=>id==="deck:verbs"||id==="deck:basic"));
  const aliases=new Set(catalog.flatMap(set=>[set.id,...set.aliases]));
  const sets=[...catalog,...wordLibraryFor(child).filter(set=>set.origin!=="lessons"&&!aliases.has(set.id)&&!set.aliases.some(id=>id==="deck:verbs"||id==="deck:basic"))];
  for(const set of sets){
    add({title:set.title,wordSource:set.id});
  }
  if(!child)for(const chain of phraseChains){
    add({title:chain.title,href:`/learning/quick-words?chain=${encodeURIComponent(chain.key)}`,adultOnly:true});
  }
  const projection={materials:result,unplaced};cache.set(child,projection);return projection;
}

/** Unknown material has no implicit destination; the production content gate rejects it. */
export function thematicMaterials(child:boolean){return projectMaterials(child).materials;}
export function validateThematicPlacement(){
  const errors:string[]=[],themes=[...learningThemes,...laterThemes],ids=new Set(themes.map(theme=>theme.id));
  for(const [key,place] of Object.entries(thematicPlacements)){
    if(!ids.has(place.theme))errors.push(`Unknown collection for ${key}: ${place.theme}`);
    if(place.section&&!["work","advanced"].includes(place.section))errors.push(`Unknown subsection for ${key}`);
  }
  const units=themes.flatMap(theme=>[...theme.units,...theme.advancedUnits??[],...theme.furtherUnits??[]]);
  for(const unit of generalPlanUnits)if(units.filter(number=>number===unit.unit).length!==1)errors.push(`Primary placement must be unique for U${unit.unit}`);
  for(const number of units)if(!generalPlanUnits.some(unit=>unit.unit===number))errors.push(`Unknown grammar unit ${number}`);
  const iconSources=new Set<string>();
  for(const theme of themes)for(const row of theme.resources){
    const key=row.wordSource?`words:${row.wordSource}`:row.href;
    if(key)iconSources.add(key);
  }
  for(const child of [false,true]){
    const projection=projectMaterials(child);
    for(const key of projection.unplaced)errors.push(`Unplaced ${child?"child":"adult"} material: ${key}`);
    for(const rows of projection.materials.values())for(const row of rows){
      const key=row.wordSource?`words:${row.wordSource}`:row.href;
      if(key)iconSources.add(key);
    }
  }
  for(const key of iconSources)if(!Object.hasOwn(resourceIcons,key))errors.push(`Missing semantic icon: ${key}`);
  for(const [key,icon] of Object.entries(resourceIcons)){
    if(!isIconKind(icon))errors.push(`Unknown semantic icon for ${key}: ${icon}`);
    if(!iconSources.has(key))errors.push(`Stale semantic icon source: ${key}`);
  }
  for(const unit of generalPlanUnits)if(!isIconKind(unitIcon(unit.unit)))errors.push(`Unknown icon for U${unit.unit}`);
  return errors;
}
