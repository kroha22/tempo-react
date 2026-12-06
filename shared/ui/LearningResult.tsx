import type {ReactNode} from "react";
import {CompactIcon} from "./CompactIcon";

/** Presentation only; callers retain the original result calculations and labels. */
export function LearningResultHeading({children}:{children:ReactNode}){
  return <h2 className="learning-result-heading"><span aria-hidden="true"><CompactIcon name="award"/></span>{children}</h2>;
}
export function LearningResultStats({items}:{items:readonly {label:string;value:ReactNode}[]}){
  return <dl className="learning-result-stats">{items.map(item=><div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>;
}
