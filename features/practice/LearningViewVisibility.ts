import {createContext} from "react";
/** Hidden retained lessons keep drafts; their modal word views must leave the top layer. */
export const LearningViewVisible=createContext(true);
export const LearningViewHref=createContext<string|null>(null);
