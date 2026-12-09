/*
 * Search-only text folding for Persian, Arabic and English. Persian users
 * often type with an Arabic keyboard layout (ي / ك), with or without the
 * zero-width non-joiner (نیم‌فاصله), and with Persian or Latin digits. Folding
 * both the query and the searched text makes those variants match.
 */

const CHAR_MAP: Record<string, string> = {
  "ي": "ی", "ى": "ی", "ئ": "ی",
  "ك": "ک",
  "ة": "ه", "ۀ": "ه",
  "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا",
  "ؤ": "و",
};

const DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

export function foldForSearch(text: string): string {
  let out = "";
  for (const ch of text.normalize("NFC")) {
    const persian = DIGITS.indexOf(ch);
    const arabic = ARABIC_DIGITS.indexOf(ch);
    if (persian >= 0) out += String(persian);
    else if (arabic >= 0) out += String(arabic);
    else out += CHAR_MAP[ch] ?? ch;
  }
  return out
    // Harakat, tatweel and the dagger alef carry no search meaning.
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    // ZWNJ, ZWJ and hyphen-like joiners become a plain space.
    .replace(/[\u200C\u200D\u00AD\-\u2013\u2014]/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** True when every word of the query appears somewhere in the text. */
export function matchesSearch(haystack: string, query: string): boolean {
  const words = foldForSearch(query).split(" ").filter(Boolean);
  if (words.length === 0) return true;
  const text = foldForSearch(haystack);
  return words.every((word) => text.includes(word));
}
