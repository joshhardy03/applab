/**
 * Generates public/quizzes.json from the TypeScript sample definitions.
 * Run: npx tsx scripts/export-quizzes.ts
 *
 * The JSON file is served at /quizzes.json by the web server. The app fetches
 * it at startup so you can add or update quizzes by editing this file on the
 * server — no rebuild required.
 */
import * as fs from 'fs';
import * as path from 'path';
import { SAMPLE_QUIZZES } from '../core/samples/index';

const outDir = path.join(__dirname, '..', 'public');
const outFile = path.join(outDir, 'quizzes.json');

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(SAMPLE_QUIZZES, null, 2), 'utf8');

console.log(`Exported ${SAMPLE_QUIZZES.length} quizzes → ${outFile}`);
SAMPLE_QUIZZES.forEach(q =>
  console.log(`  · ${q.id.padEnd(28)} ${q.answers.length} answers, ${q.timeLimitSec}s`)
);
