import { test } from "node:test";
import assert from "node:assert/strict";
import { gameReducer, initGameState, isRevealed } from "./gameState";
import type { Quiz } from "./quiz";

const quiz = {
  id: "t", title: "Test", description: "", timeLimitSec: 3, board: { type: "list" },
  answers: [
    { id: "a", display: "Alpha", accept: ["Alpha"] },
    { id: "b", display: "Beta", accept: ["Beta", "B"] },
  ],
} as unknown as Quiz;

test("guesses only count while playing", () => {
  let s = initGameState(quiz);
  s = gameReducer(s, { type: "guess", text: "alpha" });
  assert.equal(s.foundIds.size, 0);
  s = gameReducer(s, { type: "start" });
  s = gameReducer(s, { type: "guess", text: "alpha" });
  assert.equal(s.foundIds.size, 1);
  assert.equal(s.lastFoundId, "a");
  assert.equal(s.status, "playing");
});

test("finding everything wins and reveals", () => {
  let s = gameReducer(initGameState(quiz), { type: "start" });
  s = gameReducer(s, { type: "guess", text: "Alpha" });
  s = gameReducer(s, { type: "guess", text: "b" });
  assert.equal(s.status, "won");
  assert.ok(isRevealed(s));
});

test("timer runs out and ends the round", () => {
  let s = gameReducer(initGameState(quiz), { type: "start" });
  for (let i = 0; i < 3; i++) s = gameReducer(s, { type: "tick" });
  assert.equal(s.remainingSec, 0);
  assert.equal(s.status, "ended");
  assert.ok(isRevealed(s));
  assert.equal(gameReducer(s, { type: "tick" }), s);
});

test("give up, then reset starts fresh", () => {
  let s = gameReducer(initGameState(quiz), { type: "start" });
  s = gameReducer(s, { type: "guess", text: "alpha" });
  s = gameReducer(s, { type: "giveUp" });
  assert.equal(s.status, "ended");
  s = gameReducer(s, { type: "reset" });
  assert.equal(s.status, "idle");
  assert.equal(s.foundIds.size, 0);
  assert.equal(s.remainingSec, 3);
});

test("a repeated guess doesn't change state", () => {
  let s = gameReducer(initGameState(quiz), { type: "start" });
  s = gameReducer(s, { type: "guess", text: "alpha" });
  assert.equal(gameReducer(s, { type: "guess", text: "ALPHA" }), s);
});
