import { test } from "node:test";
import assert from "node:assert/strict";
import { buildAnswerIndex, matchGuess, normalize } from "./answerMatching";
import type { QuizAnswer } from "./quiz";

const a = (id: string, ...accept: string[]): QuizAnswer => ({ id, display: accept[0], accept } as QuizAnswer);

test("normalize: case, accents, punctuation, spaces", () => {
  assert.equal(normalize("São Paulo"), "sao paulo");
  assert.equal(normalize("St. Kitts & Nevis"), "st kitts nevis");
  assert.equal(normalize("  CÔTE   d'Ivoire "), "cote d ivoire");
  assert.equal(normalize("!!!"), "");
});

test("aliases match, unknown guesses don't", () => {
  const index = buildAnswerIndex([a("ars", "Arsenal", "The Gunners"), a("avl", "Aston Villa", "Villa")]);
  assert.deepEqual(matchGuess("the gunners", index, new Set()), { answerId: "ars", alreadyFound: false });
  assert.deepEqual(matchGuess("VILLA", index, new Set()), { answerId: "avl", alreadyFound: false });
  assert.equal(matchGuess("Spurs", index, new Set()), null);
  assert.equal(matchGuess("   ", index, new Set()), null);
});

test("already found is reported, not double-counted", () => {
  const index = buildAnswerIndex([a("ars", "Arsenal")]);
  assert.deepEqual(matchGuess("arsenal", index, new Set(["ars"])), { answerId: "ars", alreadyFound: true });
});

test("shared aliases fill interchangeable slots in order", () => {
  const index = buildAnswerIndex([a("cb1", "Defender"), a("cb2", "Defender")]);
  assert.equal(matchGuess("defender", index, new Set())?.answerId, "cb1");
  assert.equal(matchGuess("defender", index, new Set(["cb1"]))?.answerId, "cb2");
  assert.deepEqual(matchGuess("defender", index, new Set(["cb1", "cb2"])), { answerId: "cb1", alreadyFound: true });
});
