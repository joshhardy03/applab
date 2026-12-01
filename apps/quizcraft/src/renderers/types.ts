import type { Quiz } from '../../core/quiz';

/**
 * Every renderer gets exactly this. Renderers are PURE PRESENTATION: they show
 * which answers are found and (after the round) reveal the rest. They never run
 * the timer or do matching — that all lives in core + the game hook.
 */
export interface RendererProps {
  quiz: Quiz;
  foundIds: ReadonlySet<string>;
  /** When true the round is over: reveal every answer. */
  revealed: boolean;
  /** Most recently found answer id, for optional highlight animation. */
  lastFoundId?: string | null;
  /** Spotlight mode: the answer id that is currently being challenged. */
  highlightedId?: string | null;
}
