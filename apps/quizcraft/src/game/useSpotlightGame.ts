import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import type { Quiz } from '../../core/quiz';
import { buildAnswerIndex, matchGuess } from '../../core/answerMatching';

type Status = 'idle' | 'playing' | 'won' | 'ended';

interface State {
  status: Status;
  foundIds: Set<string>;
  skippedIds: Set<string>;
  currentId: string | null;
  remainingSec: number;
}

type Action =
  | { type: 'start' }
  | { type: 'tick' }
  | { type: 'found'; id: string }
  | { type: 'skip' }
  | { type: 'advance'; nextId: string | null }
  | { type: 'giveUp' };

function pickNext(
  answers: Quiz['answers'],
  foundIds: ReadonlySet<string>,
  skippedIds: ReadonlySet<string>,
  excludeId: string | null,
): string | null {
  const unfound = answers.filter(a => !foundIds.has(a.id));
  if (unfound.length === 0) return null;
  // Prefer unskipped first, fall back to skipped ones
  const unskipped = unfound.filter(a => !skippedIds.has(a.id));
  const pool = unskipped.length > 0 ? unskipped : unfound;
  const options = pool.filter(a => a.id !== excludeId);
  const from = options.length > 0 ? options : pool;
  return from[Math.floor(Math.random() * from.length)].id;
}

function makeReducer(answers: Quiz['answers'], timeLimitSec: number) {
  const firstId = answers.length > 0
    ? answers[Math.floor(Math.random() * answers.length)].id
    : null;

  const init: State = {
    status: 'idle',
    foundIds: new Set(),
    skippedIds: new Set(),
    currentId: firstId,
    remainingSec: timeLimitSec,
  };

  function reducer(s: State, a: Action): State {
    switch (a.type) {
      case 'start':
        return s.status === 'idle' ? { ...s, status: 'playing' } : s;

      case 'tick': {
        if (s.status !== 'playing') return s;
        const next = s.remainingSec - 1;
        if (next <= 0) return { ...s, remainingSec: 0, status: 'ended' };
        return { ...s, remainingSec: next };
      }

      case 'found': {
        const foundIds = new Set(s.foundIds).add(a.id);
        if (foundIds.size === answers.length) {
          return { ...s, foundIds, status: 'won', currentId: null };
        }
        return { ...s, foundIds };
      }

      case 'advance':
        return { ...s, currentId: a.nextId };

      case 'skip': {
        const skippedIds = new Set(s.skippedIds).add(s.currentId!);
        return { ...s, skippedIds };
      }

      case 'giveUp':
        return { ...s, status: 'ended' };

      default:
        return s;
    }
  }

  return { init, reducer };
}

function mmss(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export interface UseSpotlightGame {
  status: Status;
  foundIds: Set<string>;
  skippedIds: Set<string>;
  currentId: string | null;
  remainingSec: number;
  clock: string;
  found: number;
  total: number;
  percent: number;
  revealed: boolean;
  // Returns true if the guess matched the current answer
  guess: (text: string) => boolean;
  skip: () => void;
  start: () => void;
  giveUp: () => void;
}

export function useSpotlightGame(quiz: Quiz): UseSpotlightGame {
  const { init, reducer } = useMemo(
    () => makeReducer(quiz.answers, quiz.timeLimitSec),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [quiz.id],
  );
  const [state, dispatch] = useReducer(reducer, init);

  // Build a per-answer match index (just for the current answer)
  const answerMap = useMemo(() => {
    const m = new Map<string, Quiz['answers'][number]>();
    for (const a of quiz.answers) m.set(a.id, a);
    return m;
  }, [quiz]);

  // Tick timer
  useEffect(() => {
    if (state.status !== 'playing') return;
    const id = setInterval(() => dispatch({ type: 'tick' }), 1000);
    return () => clearInterval(id);
  }, [state.status]);

  // After a 'found' or 'skip' action we need to advance to the next id.
  // We track whether an advance is pending so we can schedule it in an effect.
  const pendingAdvance = useRef<{ from: string; isSkip: boolean } | null>(null);

  useEffect(() => {
    const pa = pendingAdvance.current;
    if (!pa) return;
    pendingAdvance.current = null;
    const next = pickNext(
      quiz.answers,
      state.foundIds,
      pa.isSkip ? state.skippedIds : new Set(), // don't avoid skipped when advancing after correct answer
      pa.from,
    );
    dispatch({ type: 'advance', nextId: next });
  });

  const guess = useCallback(
    (text: string): boolean => {
      if (state.status !== 'playing' || !state.currentId) return false;
      const answer = answerMap.get(state.currentId);
      if (!answer) return false;
      // Build a mini index for just this answer
      const idx = buildAnswerIndex([answer]);
      const result = matchGuess(text, idx, state.foundIds);
      if (result && !result.alreadyFound) {
        dispatch({ type: 'found', id: state.currentId });
        pendingAdvance.current = { from: state.currentId, isSkip: false };
        return true;
      }
      return false;
    },
    [state.status, state.currentId, state.foundIds, answerMap],
  );

  const skip = useCallback(() => {
    if (state.status !== 'playing' || !state.currentId) return;
    const fromId = state.currentId;
    dispatch({ type: 'skip' });
    pendingAdvance.current = { from: fromId, isSkip: true };
  }, [state.status, state.currentId]);

  const start  = useCallback(() => dispatch({ type: 'start' }), []);
  const giveUp = useCallback(() => dispatch({ type: 'giveUp' }), []);

  const total = quiz.answers.length;
  const found = state.foundIds.size;

  return {
    status: state.status,
    foundIds: state.foundIds,
    skippedIds: state.skippedIds,
    currentId: state.currentId,
    remainingSec: state.remainingSec,
    clock: mmss(state.remainingSec),
    found,
    total,
    percent: total ? Math.round((found / total) * 100) : 0,
    revealed: state.status === 'ended' || state.status === 'won',
    guess,
    skip,
    start,
    giveUp,
  };
}
