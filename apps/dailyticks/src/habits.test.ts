import assert from "node:assert/strict";
import { test } from "node:test";
import { dayProgress, EVERY_DAY, firstRun, Habit, isDue, move, rate, setDone, State, streaks, weekday } from "./habits";

const daily: Habit = { id: "a", name: "A", emoji: "", days: EVERY_DAY, created: "2026-12-01" };
const weekdays: Habit = { ...daily, id: "b", days: [1, 2, 3, 4, 5] };
const tick = (s: State, id: string, ...days: string[]) => days.reduce((acc, d) => setDone(acc, id, d, true), s);
const empty: State = { habits: [daily, weekdays], done: {} };

test("weekday and due days", () => {
  assert.equal(weekday("2026-12-27"), 0); // Sunday
  assert.equal(isDue(weekdays, "2026-12-27"), false);
  assert.equal(isDue(weekdays, "2026-12-28"), true);
  assert.equal(isDue(daily, "2026-11-30"), false); // before it was created
});

test("ticking twice counts once, and can be undone", () => {
  const s = tick(empty, "a", "2026-12-28", "2026-12-28");
  assert.deepEqual(dayProgress(s, "2026-12-28"), { done: 1, total: 2 });
  assert.deepEqual(dayProgress(setDone(s, "a", "2026-12-28", false), "2026-12-28"), { done: 0, total: 2 });
});

test("an unticked today keeps the streak; a missed day ends it", () => {
  const s = tick(empty, "a", "2026-12-24", "2026-12-25", "2026-12-26");
  assert.deepEqual(streaks(s, daily, "2026-12-27"), { current: 3, best: 3 });
  assert.deepEqual(streaks(s, daily, "2026-12-28"), { current: 0, best: 3 });
});

test("days off do not break a streak", () => {
  const s = tick(empty, "b", "2026-12-24", "2026-12-25", "2026-12-28"); // Thu, Fri, Mon
  assert.deepEqual(streaks(s, weekdays, "2026-12-28"), { current: 3, best: 3 });
});

test("rate ignores days before creation and an unfinished today", () => {
  const h = { ...daily, created: "2026-12-24" };
  const s = tick({ habits: [h], done: {} }, "a", "2026-12-24", "2026-12-25");
  assert.equal(rate(s, h, "2026-12-28"), 0.5);
  assert.equal(rate({ habits: [h], done: {} }, h, "2026-12-24"), null);
});

test("deleted habits' old ticks are not counted", () => {
  const s = tick(empty, "gone", "2026-12-28");
  assert.deepEqual(dayProgress(s, "2026-12-28"), { done: 0, total: 2 });
});

test("move swaps neighbours and stops at the ends", () => {
  assert.deepEqual(move(empty.habits, "b", -1).map((h) => h.id), ["b", "a"]);
  assert.equal(move(empty.habits, "a", -1), empty.habits);
});

test("first run has the three starter habits, due today", () => {
  assert.deepEqual(dayProgress(firstRun("2026-12-27"), "2026-12-27"), { done: 0, total: 3 });
});
