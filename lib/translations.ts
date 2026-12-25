// The first entry is the default translation. All of these are local public-domain files in data/verses/.
export const translations = [
  { id: "bsb", shortName: "BSB", fullName: "Berean Standard Bible", description: "Modern English for reading, study, and sharing." },
  { id: "kjv", shortName: "KJV", fullName: "King James Version", description: "Traditional English from the 1769 text." },
  { id: "web", shortName: "WEB", fullName: "World English Bible", description: "Clear modern English, freely shared." },
  { id: "asv", shortName: "ASV", fullName: "American Standard Version", description: "A closely worded translation first published in 1901." },
] as const;

export type Translation = (typeof translations)[number];
export type TranslationId = Translation["id"];
export const defaultTranslation: TranslationId = "bsb";
export const fallbackTranslation = "web";
/** NLT was the default until Tyndale closed its API (January 1, 2027). Old cookies, links, saves and backups still name it. */
export const RETIRED_TRANSLATION = "nlt";

export function isTranslationId(value: unknown): value is TranslationId {
  return translations.some(translation => translation.id === value);
}

/** Missing, unknown and retired ids all read as the default. */
export function resolveTranslation(value: unknown): TranslationId {
  return isTranslationId(value) ? value : defaultTranslation;
}
