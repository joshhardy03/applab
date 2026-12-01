import { useEffect, useMemo, useReducer } from 'react';
import type { Quiz } from '../../core/quiz';
import {
  gameReducer,
  initGameState,
  isRevealed,
  type GameState,
} from '../../core/gameState';

export interface UseQuizGame {
  state: GameState;
  found: number;
  total: number;
  percent: number;
  clock: string; // mm:ss
  revealed: boolean;
  start: () => void;
  guess: (text: string) => void;
  giveUp: () => void;
  reset: () => void;
}

function mmss(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/**
 * Drives the pure reducer in core/gameState and owns the 1s timer. The board
 * renderer never touches this — it only receives foundIds + revealed.
 */
export function useQuizGame(quiz: Quiz): UseQuizGame {
  const [state, dispatch] = useReducer(gameReducer, quiz, initGameState);

  useEffect(() => {
    if (state.status !== 'playing') return;
    const id = setInterval(() => dispatch({ type: 'tick' }), 1000);
    return () => clearInterval(id);
  }, [state.status]);

  const total = quiz.answers.length;
  const found = state.foundIds.size;

  return useMemo<UseQuizGame>(
    () => ({
      state,
      found,
      total,
      percent: total ? Math.round((found / total) * 100) : 0,
      clock: mmss(state.remainingSec),
      revealed: isRevealed(state),
      start: () => dispatch({ type: 'start' }),
      guess: (text: string) => dispatch({ type: 'guess', text }),
      giveUp: () => dispatch({ type: 'giveUp' }),
      reset: () => dispatch({ type: 'reset' }),
    }),
    [state, found, total],
  );
}
