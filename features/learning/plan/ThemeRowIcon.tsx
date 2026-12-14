import {iconPaths,type IconKind} from "./theme-icon-model";
export {unitIcon} from "./theme-icon-model";
export {resourceIcon} from "./thematic-icons";

/** Original white line drawings; adjacent text supplies the accessible name. */
export function ThemeRowIcon({kind="book"}:{kind?:IconKind}){
  const text=kind.startsWith("text:")?kind.slice(5):undefined;
  const path=Object.hasOwn(iconPaths,kind)?iconPaths[kind as keyof typeof iconPaths]:iconPaths.book;
  return <span className="theme-row-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{text?<text x="12" y="16" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Fredoka, sans-serif" fontSize={text.length>4?8:12} fontWeight="600">{text}</text>:<path d={path}/>} {kind==="time"&&<circle cx="12" cy="14" r="8"/>}</svg></span>;
}
