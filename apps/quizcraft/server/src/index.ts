import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { BOARD_TYPES, type BoardType } from '../../core/quiz';
import { generateQuiz } from './generate.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ ok: true }));

/**
 * POST /api/quizzes/generate
 * body: { idea: string, boardType: 'list'|'grid'|'image-grid'|'map', maxAnswers?, timeLimitSec? }
 * -> a validated Quiz the app can render directly.
 *
 * In production you'd persist the result and serve cached quizzes on replay;
 * generation should run once per quiz, not once per play.
 */
app.post('/api/quizzes/generate', async (req, res) => {
  const { idea, boardType, maxAnswers, timeLimitSec } = req.body ?? {};

  if (typeof idea !== 'string' || !idea.trim()) {
    return res.status(400).json({ error: 'Missing "idea".' });
  }
  if (!BOARD_TYPES.includes(boardType as BoardType)) {
    return res.status(400).json({ error: `"boardType" must be one of ${BOARD_TYPES.join(', ')}.` });
  }

  try {
    const quiz = await generateQuiz({ idea, boardType, maxAnswers, timeLimitSec });
    res.json(quiz);
  } catch (err) {
    console.error('generate failed:', err);
    res.status(502).json({ error: 'Generation failed. Check server logs and ANTHROPIC_API_KEY.' });
  }
});

const port = Number(process.env.PORT ?? 8787);
app.listen(port, () => console.log(`QuizCraft server on http://localhost:${port}`));
