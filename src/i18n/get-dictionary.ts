import type { Locale } from "./config";
import type { Dictionary } from "./types";
import de from "./de";
import en from "./en";

const dictionaries: Record<Locale, Dictionary> = { de, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.de;
}
