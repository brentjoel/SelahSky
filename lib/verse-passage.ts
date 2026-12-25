import "server-only";
import { getVerseText, hasVerseReference } from "@/lib/verses";
import type { TranslationId } from "@/lib/translations";

export interface VersePassage {
  text: string;
  translationId: TranslationId;
}

/** The one place Results and Compare get their text, so a licensed provider could be added here later. */
export function getVersePassage(reference: string, translationId: TranslationId): VersePassage {
  if (!hasVerseReference(reference)) throw new Error("Unknown verse reference.");
  return { text: getVerseText(reference, translationId), translationId };
}
