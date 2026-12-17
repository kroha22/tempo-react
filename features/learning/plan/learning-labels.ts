/** Display text only. Source titles, route keys and result owners stay unchanged. */
export function learningTitle(title:string){
  if(/^Повторение U\d+[–-]U\d+$/u.test(title))return "Повторение основ";
  return title.replace(/^U\d+\s*[·:—-]\s*/u,"");
}
