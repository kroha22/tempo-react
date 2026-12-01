import {adultRouteBlocks,adultMaterialsForBlock,type AdultRouteBlockKey} from "./adult-route";
import {adultRequiredLessons} from "./adult-route-lessons";
import {workshopChainHref,type WorkshopKey} from "./workshop-sources";
const applications:Partial<Record<AdultRouteBlockKey,WorkshopKey>>={B02:"family-story",B03:"new-room",B04:"new-day",B05:"cafe-order",B07:"ask-help",B08:"study-together",B09:"tomorrow-plans",B10:"short-story"};
export const workshopCoverage=adultRouteBlocks.map(block=>({block:block.key,requiredKeys:[...adultRequiredLessons[block.key]],materialReferences:adultMaterialsForBlock(block.key),applicationHref:applications[block.key]?workshopChainHref(applications[block.key]!):block.key==="B01"?"/learning/introduction?phase=practice":"/learning/quick-words?chain=city-route-dialogue",scope:"Короткое применение; не полное покрытие блока/книжных тем"}));
