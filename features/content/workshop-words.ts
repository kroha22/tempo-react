import {catalogWords} from "./learning-catalog-view";
import {gramaticaVocabulary,vocabularyFront} from "./gramatica-vocabulary";
import {recognisableWords} from "./recognisable-words";
import {basicWordCards} from "../cards/data/basic-word-cards";
import {quickWordSets} from "./quick-word-sets";
import {studyDecisionMeanings} from "./study-decision-card-content";
import {healthBodyMeanings} from "./health-body-card-content";
import type {VocabularyWord} from "./vocabulary-model";
const words=new Map<string,VocabularyWord>([...basicWordCards.map(card=>({id:card.id,label:card.portuguese,translation:card.translation})),...quickWordSets.flatMap(set=>set.words),...catalogWords,...gramaticaVocabulary.map(entry=>({id:entry.studyItemId,label:vocabularyFront(entry).split(" — ")[0],translation:entry.translation,example:entry.examples[0],...(entry.noun?{noun:{lemma:entry.lemma,article:entry.noun.article,plural:entry.noun.plural,pluralArticle:entry.noun.pluralArticle}}:{})})),...recognisableWords].map(word=>[word.id,word]));
const preparedNouns=[...studyDecisionMeanings,...healthBodyMeanings].filter(row=>row.noun);
export function workshopWords(ids:readonly string[]){return ids.map(id=>{const word=words.get(id);if(!word)throw new Error(`Missing canonical workshop word: ${id}`);const prepared=preparedNouns.find(row=>row.wordId===id);return prepared?.noun?{...word,label:`${prepared.noun.article} ${prepared.lemma}`,translation:prepared.ru,example:prepared.example,noun:{lemma:prepared.lemma,...prepared.noun}}:word;});}
