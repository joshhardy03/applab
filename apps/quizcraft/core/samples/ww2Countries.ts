import type { Quiz, QuizAnswer } from '../quiz';

// [canonicalName, ...aliases]
const RAW: [string, ...string[]][] = [
  // ── Allied Powers ──────────────────────────────────────────────────────────
  ['United Kingdom', 'UK', 'Britain', 'Great Britain', 'England'],
  ['United States', 'USA', 'America', 'United States of America'],
  ['Soviet Union', 'USSR', 'Russia'],
  ['China', 'Republic of China', 'ROC'],
  ['France', 'Free France'],
  ['Canada'],
  ['Australia'],
  ['New Zealand'],
  ['India', 'British India'],
  ['South Africa'],
  ['Poland'],
  ['Yugoslavia'],
  ['Greece'],
  ['Netherlands', 'Holland'],
  ['Belgium'],
  ['Norway'],
  ['Czechoslovakia', 'Czech Republic', 'Czechia'],
  ['Brazil'],
  ['Ethiopia', 'Abyssinia'],
  ['Mexico'],
  ['Philippines'],
  ['Denmark'],
  // ── Axis Powers ────────────────────────────────────────────────────────────
  ['Germany', 'Nazi Germany', 'Third Reich'],
  ['Japan'],
  ['Italy'],
  ['Hungary'],
  ['Romania', 'Rumania'],
  ['Bulgaria'],
  ['Finland'],
  ['Thailand', 'Siam'],
];

const answers: QuizAnswer[] = RAW.map(([name, ...aliases], i) => ({
  id: `ww2-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const ww2CountriesQuiz: Quiz = {
  id: 'ww2-countries',
  title: 'Countries of World War II',
  description: 'Name the 30 major countries that fought in World War II — Allied and Axis. Common aliases accepted.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
