import { test } from "node:test";
import assert from "node:assert/strict";
import { normalize } from "./answerMatching";
import { SAMPLE_QUIZZES } from "./samples/index";

// Keep in step with BOARD_TYPES in quiz.ts (that file needs zod at runtime, so it isn't
// imported here; the app's typecheck guards the real list).
const KNOWN_BOARDS = new Set(["list", "grid", "image-grid", "map", "pitch", "grouped-list"]);

test("every built-in quiz is well formed", () => {
  const ids = new Set<string>();
  for (const q of SAMPLE_QUIZZES) {
    assert.ok(!ids.has(q.id), `duplicate quiz id ${q.id}`);
    ids.add(q.id);
    assert.ok(q.title.trim(), `${q.id}: title`);
    assert.ok(q.timeLimitSec > 0, `${q.id}: time limit`);
    assert.ok(KNOWN_BOARDS.has(q.board.type), `${q.id}: unknown board ${q.board.type}`);
    assert.ok(q.answers.length > 0, `${q.id}: no answers`);
    const answerIds = new Set<string>();
    for (const ans of q.answers) {
      assert.ok(!answerIds.has(ans.id), `${q.id}: duplicate answer id ${ans.id}`);
      answerIds.add(ans.id);
      assert.ok(ans.display.trim(), `${q.id}/${ans.id}: display`);
      assert.ok(ans.accept.some((x) => normalize(x)), `${q.id}/${ans.id}: no usable alias`);
    }
  }
});

// Quizzes where the answer you type is deliberately different from what's shown
// (e.g. "Alabama" is shown, you type "AL").
const DISPLAY_IS_A_CLUE = new Set(["us-state-abbreviations"]);

test("each answer's own display name is accepted", () => {
  const missing: string[] = [];
  for (const q of SAMPLE_QUIZZES) {
    if (DISPLAY_IS_A_CLUE.has(q.id)) continue;
    for (const ans of q.answers) {
      // "London (United Kingdom)" → "London": the bracket is context, not part of the answer.
      const shown = ans.display.replace(/\s*\([^)]*\)\s*$/, "");
      if (!ans.accept.map(normalize).includes(normalize(shown))) missing.push(`${q.id}/${ans.display}`);
    }
  }
  assert.deepEqual(missing.slice(0, 20), [], `${missing.length} answers don't accept their own display name`);
});
