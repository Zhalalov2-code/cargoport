import type { Locale } from "./config";
import type { Dictionary } from "./types";
import lt from "./lt";
import en from "./en";
import ru from "./ru";
import de from "./de";

const dictionaries: Record<Locale, Dictionary> = { lt, en, ru, de };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.lt;
}
