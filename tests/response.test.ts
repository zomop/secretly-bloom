import { describe, expect, it } from "vitest";
import { classifyResponse, findHorrorKeyword, normalizeResponse } from "../src/lib/response";

const horrorInputs = [
  "eww",
  "EWWW!!",
  "ew",
  "eww, seriously??",
  "Yuck.",
  "that's disgusting",
  "gross!!!",
  "Nope.",
  "najis",
  "NAJIS!!!",
  "jijik banget",
  "gamau",
  "gamauuuu",
  "nggak mau",
  "nggak mauu deh",
  "tidak mau",
  "ga mau",
  "gak mau",
  "males",
  "ogah",
  "I mean... ewww no thanks",
  "mau? nggak mau!",
  "  EW  ",
  "jijik, tapi maaf ya",
];

const positiveInputs = [
  "Yess, tell me!",
  "iya aku juga :3",
  "I like you too <3",
  "yesss!",
  "mau dong",
  "aku suka kamu ♡",
  "so cute!!",
  "gemes banget hehe",
  "of course yes",
  "yay!! i do",
  "sayang banget",
];

const uncertainInputs = [
  "maybe",
  "hmm...",
  "hmmm",
  "idk",
  "bingung banget :(",
  "gatau ya",
  "nggak tau",
  "not sure",
  "apa maksudnya?",
  "eh?",
  "?",
  "bisa jadi",
];

const gentleInputs = [
  "no",
  "nooo",
  "maaf ya, aku nggak",
  "sorry",
  "kita cuma teman ya",
  "jangan",
  "gak suka",
  "tidak",
  "I don't feel the same",
  "nothing to say really",
];

describe("response classification", () => {
  for (const input of horrorInputs) {
    it(`triggers horror for ${JSON.stringify(input)}`, () => {
      expect(classifyResponse(input)).toBe("horror");
      expect(findHorrorKeyword(input)).not.toBeNull();
    });
  }

  for (const input of positiveInputs) {
    it(`returns love for ${JSON.stringify(input)}`, () => {
      expect(classifyResponse(input)).toBe("love");
    });
  }

  for (const input of uncertainInputs) {
    it(`returns confused for ${JSON.stringify(input)}`, () => {
      expect(classifyResponse(input)).toBe("confused");
    });
  }

  for (const input of gentleInputs) {
    it(`returns gentle for ${JSON.stringify(input)}`, () => {
      expect(classifyResponse(input)).toBe("gentle");
    });
  }

  it("respects word boundaries so unrelated words never trigger horror", () => {
    for (const input of [
      "a nice view of the garden",
      "reviewing my notes",
      "she wears a necklace",
      "new websites",
    ]) {
      expect(findHorrorKeyword(input)).toBeNull();
      expect(classifyResponse(input)).toBe("gentle");
    }
  });

  it("normalizes case, whitespace, punctuation, accents and hearts", () => {
    expect(normalizeResponse("  ÉWw!!  ")).toBe("eww");
    expect(normalizeResponse("Nggak   mau... ")).toBe("nggak mau");
    expect(normalizeResponse("I like you ♡")).toBe("i like you love");
    expect(normalizeResponse("!!!")).toBe("");
  });
});
