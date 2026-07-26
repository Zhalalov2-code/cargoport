import type { Locale } from "./config";
import type { Dictionary } from "./types";
import lt from "./lt";
import en from "./en";

const dictionaries: Record<Locale, Dictionary> = { lt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.lt;
}
