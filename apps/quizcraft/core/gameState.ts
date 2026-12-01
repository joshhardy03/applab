/**
 * Game state as a pure reducer. No timers, no React here — the host (the RN
 * hook in src/game/useQuizGame.ts) drives `tick`. Keeping this pure makes the
 * scoring logic trivial to unit-test and identical on every board type.
 */
import type { Quiz } from './quiz';
import { buildAnswerIndex, matchGuess, type AnswerIndex } from './answerMatching';

export type GameStatus = 'idle' | 'playing' | 'won' | 'ended';

export interface GameState {
  quiz: Quiz;
  index: AnswerIndex;
  foundIds: Set<string>;
  remainingSec: number;
  status: GameStatus;
  /** Id of the most recently found answer — useful for highlight animations. */
  lastFoundId: string | null;
}

export type GameAction =
  | { type: 'start' }
  | { type: 'tick' }
  | { type: 'guess'; text: string }
  | { type: 'giveUp' }
  | { type: 'reset' };

export function initGameState(quiz: Quiz): GameState {
  return {
    quiz,
    index: buildAnswerIndex(quiz.answers),
    foundIds: new Set(),
    remainingSec: quiz.timeLimitSec,
    status: 'idle',
    lastFoundId: null,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'start':
      return state.status === 'idle' ? { ...state, status: 'playing' } : state;

    case 'tick': {
      if (state.status !== 'playing') return state;
      const remainingSec = state.remainingSec - 1;
      if (remainingSec <= 0) {
        return { ...state, remainingSec: 0, status: 'ended' };
      }
      return { ...state, remainingSec };
    }

    case 'guess': {
      if (state.status !== 'playing') return state;
      const result = matchGuess(action.text, state.index, state.foundIds);
      if (!result || result.alreadyFound) return state;

      const foundIds = new Set(state.foundIds);
      foundIds.add(result.answerId);
      const won = foundIds.size === state.quiz.answers.length;
      return {
        ...state,
        foundIds,
        lastFoundId: result.answerId,
        status: won ? 'won' : 'playing',
      };
    }

    case 'giveUp':
      return state.status === 'playing' ? { ...state, status: 'ended' } : state;

    case 'reset':
      return initGameState(state.quiz);

    default:
      return state;
  }
}

/** Quizzes reveal every answer once the round is over (won or ended/gave up). */
export function isRevealed(state: GameState): boolean {
  return state.status === 'won' || state.status === 'ended';
}
