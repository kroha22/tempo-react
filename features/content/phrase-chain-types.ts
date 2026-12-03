import type {GrammarTask} from "./gramatica-ativa";
import type {VocabularyWord} from "./vocabulary-model";
import type {ReadingSource} from "./reading-sources";

export type DialogueLine={speaker:string;pt:string};
export type PhraseStimulus={kind:"text";pt:string;requiredContext?:boolean}|{kind:"scene";objects:readonly {label:string;row:number;column:number}[]}|{kind:"audio";pt:string};
export type PhraseChainStep={id:string;mode:"guided"|"practice"|"transfer";label:string;hint:string;task:GrammarTask;english?:string;stimulus?:PhraseStimulus;dialogue?:{sceneId:string;speaker:string;before?:readonly DialogueLine[];after?:readonly DialogueLine[]}};
export type PhraseChainDefinition={
  id:string;key:string;title:string;region:string;canDo:string;prerequisites:string;
  words:readonly VocabularyWord[];steps:readonly PhraseChainStep[];models:readonly {pt:string;ru:string}[];
  source:ReadingSource;accents:readonly string[];
  support:readonly {href:string;intro:string;active:string}[];returnLink:{href:string;label:string};
  sequenceDescription?:string;summaryTitle?:string;
  shortRepeat?:{href:string;label:string};
  dialogue?:{scenes:readonly {id:string;title:string;context:string}[]};
  reference?:readonly {label:string;value:string}[];
  unlockAfter?:{chainIds:readonly string[];delayMs:number};
};
