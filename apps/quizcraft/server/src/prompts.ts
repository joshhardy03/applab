import type { BoardType } from '../../core/quiz';

/**
 * Per-board-type guidance. This is the other half of "dynamic scaling": each
 * board type tells Claude exactly which layout fields to attach to every
 * answer, so the generated quiz drops straight into the matching renderer.
 *
 * Adding a new board type? Add a case here and a renderer in the app. Done.
 */
function boardGuidance(boardType: BoardType): string {
  switch (boardType) {
    case 'list':
      return [
        'board: { "type": "list" }',
        'Each answer: { id, display, accept }. No layout needed.',
      ].join('\n');

    case 'grid':
      return [
        'board: { "type": "grid", "rows": <int>, "cols": <int> }',
        'Each answer.layout: { "row": <1..rows>, "col": <1..cols>, "symbol": "<short label shown in the cell>" }.',
        'Positions must be unique. Use the conventional layout if the subject has one (e.g. the periodic table).',
      ].join('\n');

    case 'image-grid':
      return [
        'board: { "type": "image-grid", "columns": <int, usually 4-5> }',
        'Each answer.layout: { "imageUrl": "<public https image url>" }.',
        'Only use stable, hotlinkable image URLs. If unsure, omit imageUrl and the tile shows a placeholder.',
      ].join('\n');

    case 'map':
      return [
        'board: { "type": "map", "geo": "<name of a geojson collection the app has>" }',
        'Each answer.layout: { "regionId": "<id matching a Feature id in that collection>" }.',
        'Only emit regionIds you are confident exist in the named collection.',
      ].join('\n');

    default:
      return 'board: { "type": "list" }';
  }
}

export interface GenerateRequest {
  idea: string;
  boardType: BoardType;
  /** Optional caps so the model knows when to stop. */
  maxAnswers?: number;
  timeLimitSec?: number;
}

export function buildPrompt(req: GenerateRequest): { system: string; user: string } {
  const system = [
    'You generate quiz content for a JetPunk-style "name them all" game.',
    'You return data ONLY by calling the emit_quiz tool — never plain prose.',
    'Rules:',
    '- Every answer needs a canonical `display` and an `accept` array of all reasonable spellings/aliases (lowercase or mixed; the app normalizes).',
    '- Include obvious abbreviations and alternate names in `accept` (e.g. "UK", "Britain" for United Kingdom).',
    '- `id` must be a short stable string, unique within the quiz.',
    '- Be exhaustive and accurate. Do not invent items.',
    '- Pick a sensible timeLimitSec if the caller did not specify one (roughly 4-6 seconds per answer).',
  ].join('\n');

  const constraints: string[] = [];
  if (req.maxAnswers) constraints.push(`Aim for about ${req.maxAnswers} answers.`);
  if (req.timeLimitSec) constraints.push(`Use timeLimitSec = ${req.timeLimitSec}.`);

  const user = [
    `Quiz idea: ${req.idea}`,
    '',
    `Board type: ${req.boardType}`,
    boardGuidance(req.boardType),
    constraints.length ? '\n' + constraints.join('\n') : '',
  ].join('\n');

  return { system, user };
}
