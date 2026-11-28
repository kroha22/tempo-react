import {readingCardChoices} from "./reading-cards.ts";

/** Reviewed contextual links only; a glossary translation alone is not an identity. */
export const supplementaryLessonHintIds={
  family:{escrever:"study:ga1:verb:escrever:entry"},
  food:{escrever:"study:ga1:verb:escrever:entry"},
} as const;
export type SupplementaryHintOwner=keyof typeof supplementaryLessonHintIds;
export function supplementaryLessonHint(owner:SupplementaryHintOwner,pt:string){
  const form=pt.normalize("NFC").toLocaleLowerCase("pt-PT");
  const links:Readonly<Record<string,string>>=supplementaryLessonHintIds[owner];
  const id=links[form];
  return id?readingCardChoices(form).find(choice=>choice.studyItemId===id):undefined;
}
