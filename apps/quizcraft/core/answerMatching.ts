/**
 * Answer matching — the part that makes typing forgiving. Shared by every
 * board type, because matching has nothing to do with how a quiz looks.
 *
 * A guess matches if its normalized form equals any normalized accepted alias
 * of an answer that hasn't been found yet.
 */
import type { Quiz, QuizAnswer } from './quiz';

/**
 * Lowercase, strip accents, collapse punctuation/whitespace.
 * "São Paulo" -> "sao paulo", "St. Kitts" -> "st kitts".
 */
export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // combining accent marks
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/**
 * Map of normalized alias -> list of answer ids.
 * Most aliases map to exactly one id, but interchangeable positions (e.g. any
 * of 6 defenders can fill any of 3 CB slots) share the same alias across
 * multiple answers. matchGuess picks the first unfilled id from the list.
 */
export type AnswerIndex = Map<string, string[]>;

export function buildAnswerIndex(answers: QuizAnswer[]): AnswerIndex {
  const index: AnswerIndex = new Map();
  for (const answer of answers) {
    for (const alias of answer.accept) {
      const key = normalize(alias);
      if (!key) continue;
      const existing = index.get(key);
      if (existing) {
        if (!existing.includes(answer.id)) existing.push(answer.id);
      } else {
        index.set(key, [answer.id]);
      }
    }
  }
  return index;
}

export interface MatchResult {
  answerId: string;
  /** True if this answer was already found (so the UI can flash a "already got it"). */
  alreadyFound: boolean;
}

/**
 * Returns the matched answer, or null if the guess matches nothing.
 * When multiple answers share an alias (interchangeable pool), returns the
 * first unfilled one. If all are filled, reports alreadyFound on the first.
 */
export function matchGuess(
  guess: string,
  index: AnswerIndex,
  foundIds: ReadonlySet<string>,
): MatchResult | null {
  const key = normalize(guess);
  if (!key) return null;
  const ids = index.get(key);
  if (!ids) return null;
  const unfilled = ids.find(id => !foundIds.has(id));
  if (unfilled) return { answerId: unfilled, alreadyFound: false };
  return { answerId: ids[0], alreadyFound: true };
}

/** Convenience: total answers in a quiz. */
export function totalAnswers(quiz: Quiz): number {
  return quiz.answers.length;
}
