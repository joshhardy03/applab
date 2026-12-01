import Anthropic from '@anthropic-ai/sdk';
import { parseQuiz, type Quiz, BOARD_TYPES } from '../../core/quiz';
import { buildPrompt, type GenerateRequest } from './prompts.js';

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from env

// Generation model. Sonnet is a good cost/quality balance for structured data;
// swap to 'claude-opus-4-8' for the hardest "name them all" lists.
const MODEL = 'claude-sonnet-4-6';

/**
 * A tool whose input_schema is the quiz shape. Forcing this tool
 * (tool_choice) is the most reliable way to get schema-clean JSON back — the
 * model must fill the schema rather than free-form text.
 */
const emitQuizTool: Anthropic.Tool = {
  name: 'emit_quiz',
  description: 'Return the fully generated quiz.',
  input_schema: {
    type: 'object',
    properties: {
      title: { type: 'string' },
      description: { type: 'string' },
      timeLimitSec: { type: 'integer', minimum: 1 },
      board: {
        type: 'object',
        properties: {
          type: { type: 'string', enum: [...BOARD_TYPES] },
          rows: { type: 'integer' },
          cols: { type: 'integer' },
          columns: { type: 'integer' },
          geo: { type: 'string' },
        },
        required: ['type'],
        additionalProperties: true,
      },
      answers: {
        type: 'array',
        minItems: 1,
        items: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            display: { type: 'string' },
            accept: { type: 'array', items: { type: 'string' }, minItems: 1 },
            layout: { type: 'object', additionalProperties: true },
          },
          required: ['id', 'display', 'accept'],
          additionalProperties: false,
        },
      },
    },
    required: ['title', 'timeLimitSec', 'board', 'answers'],
    additionalProperties: false,
  },
};

export async function generateQuiz(req: GenerateRequest): Promise<Quiz> {
  const { system, user } = buildPrompt(req);

  const message = await client.messages.create({
    model: MODEL,
    max_tokens: 8000,
    system,
    tools: [emitQuizTool],
    tool_choice: { type: 'tool', name: 'emit_quiz' },
    messages: [{ role: 'user', content: user }],
  });

  const toolUse = message.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use',
  );
  if (!toolUse) throw new Error('Model did not return structured output');

  // The shared zod schema is the final gate — same validation the app trusts.
  const quiz = parseQuiz({ id: req.idea ? slug(req.idea) : 'generated', ...(toolUse.input as object) });

  // Force the requested board type (don't let the model drift).
  quiz.board.type = req.boardType;
  return quiz;
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48) || 'quiz';
}
