/** The set context preserves provenance without changing the card identity. */
export const wordPracticeSource={id:"topic:word-practice",title:"Практика слов",href:"/learning/quick-words"};
export const wordSetHref=(setId:string)=>`/learning/quick-words?set=${encodeURIComponent(setId)}`;
export const wordSetSourceContext=(setId:string)=>`word-set:${setId}`;
export const wordSetFromContext=(context?:string)=>context?.startsWith("word-set:")?context.slice("word-set:".length):undefined;
