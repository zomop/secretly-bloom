/**
 * Response classification for Secretly Bloom.
 *
 * Everything runs client-side. The hidden horror ending is triggered only by
 * deliberate, word-boundary-aware matches so ordinary words like "view" or
 * "review" never accidentally summon Momo.
 */

export type EndingKind = "horror" | "love" | "confused" | "gentle";

/**
 * Lowercases, trims, strips accents and turns punctuation into whitespace so
 * keywords can be detected anywhere in a sentence ("Ew!!", "najis...", etc.).
 */
export function normalizeResponse(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/<3|♡|♥|❤/g, " love ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Wraps a pattern with whitespace word boundaries on both sides. */
const bounded = (source: string): RegExp =>
  new RegExp(`(?:^|\\s)(?:${source})(?:$|\\s)`);

/** Matches the whole word plus natural elongations like "ewwww" or "najiiis". */
const elongated = (word: string): RegExp => {
  const [stem, ...rest] = word.split("");
  const tail = rest.join("");
  const suffix = tail ? `${tail}+` : "";
  return bounded(`${stem}${suffix}`);
};

const HORROR_KEYWORDS: Array<{ label: string; pattern: RegExp }> = [
  { label: "ew", pattern: bounded("e[w]+") },
  { label: "yuck", pattern: elongated("yuck") },
  { label: "disgusting", pattern: elongated("disgusting") },
  { label: "gross", pattern: bounded("gros+s+") },
  { label: "nope", pattern: elongated("nope") },
  { label: "najis", pattern: elongated("najis") },
  { label: "jijik", pattern: elongated("jijik") },
  { label: "gamau", pattern: elongated("gamau") },
  {
    label: "nggak mau / tidak mau",
    pattern: bounded("(?:nggak|ngga|nggga|gak|ga|tidak|tak)\\s+mau+"),
  },
  { label: "males", pattern: bounded("male+s+") },
  { label: "ogah", pattern: elongated("ogah") },
];

const POSITIVE_PATTERN = bounded(
  [
    "y+(?:e+)?s+",
    "iya+",
    "iyah+",
    "iye+",
    "mau+",
    "suka+",
    "love+",
    "cute+",
    "gemes+",
    "imut+",
    "manis+",
    "senang+",
    "bahagia+",
    "peluk+",
    "hug+",
    "hehe+",
    "heee+",
    "boleh+",
    "oke+",
    "ok+",
    "yay+",
    "jujur+",
    "tulus+",
    "kangen+",
    "sayang+",
    "aku juga",
    "kamu juga",
    "me too",
    "i like you",
    "i do",
    "of course",
    "absolutely",
    "aww+",
    "yes please",
  ].join("|")
);

/** Negated affection is respectful rejection, not positivity. */
const NEGATED_AFFECTION_PATTERN = bounded(
  [
    "(?:nggak|ngga|nggga|gak|ga|tidak|tak)\\s+(?:suka|senang|sayang)",
    "(?:dont|do not|not)\\s+(?:like|love)",
  ].join("|")
);

const UNCERTAIN_PATTERN = bounded(
  [
    "maybe",
    "perhaps",
    "probably",
    "mungkin+",
    "h+m+",
    "idk",
    "dunno",
    "not sure",
    "unsure",
    "bingung+",
    "gatau+",
    "(?:ga|gak|nggak|ngga|tidak|tak|belum|masih)\\s+tau+",
    "apa+",
    "hah+",
    "huh+",
    "eh+",
    "gimana+",
    "bisa jadi",
    "what",
    "wait",
  ].join("|")
);

const GENTLE_PATTERN = bounded(
  [
    "no+",
    "(?:nggak|ngga|nggga|gak|ga|tidak|tak)(?:\\s+(?:suka|jadi|bisa|mau))?",
    "maaf+",
    "sorry",
    "not interested",
    "cuma teman",
    "hanya teman",
    "temanan",
    "friend(?:ship)?",
    "jangan+",
    "bukan+",
    "stop",
    "saya",
  ].join("|")
);

/** Returns the first horror keyword found in the response, if any. */
export function findHorrorKeyword(input: string): string | null {
  const normalized = normalizeResponse(input);
  for (const { label, pattern } of HORROR_KEYWORDS) {
    if (pattern.test(normalized)) return label;
  }
  return null;
}

/** Classifies a visitor's response into one of four endings. */
export function classifyResponse(input: string): EndingKind {
  const normalized = normalizeResponse(input);
  if (!normalized) return "confused";

  if (findHorrorKeyword(normalized)) return "horror";
  if (NEGATED_AFFECTION_PATTERN.test(normalized)) return "gentle";
  if (POSITIVE_PATTERN.test(normalized)) return "love";
  if (UNCERTAIN_PATTERN.test(normalized)) return "confused";
  if (GENTLE_PATTERN.test(normalized)) return "gentle";

  // Anything unrecognized gets a kind, respectful ending rather than the
  // horror Easter egg.
  return "gentle";
}
