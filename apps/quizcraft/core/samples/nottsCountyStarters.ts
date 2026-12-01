import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Kelle Roos',            'Roos'],
  ['James Belshaw',         'Belshaw'],
  ['Jacob Bedeau',          'Bedeau'],
  ['Lewis Macari',          'Macari'],
  ['Lucas Ness',            'Ness'],
  ['Matty Platt',           'Platt'],
  ['Rod McDonald',          'McDonald'],
  ['Conor Grant',           'Grant'],
  ['Tom Iorpenda',          'Iorpenda'],
  ['Jodi Jones',            'Jones'],
  ['Oliver Norburn',        'Norburn'],
  ['Keanan Bennetts',       'Bennetts'],
  ['Tyrese Hall',           'Hall'],
  ['Scott Robertson',       'Robertson'],
  ['Matt Palmer',           'Palmer'],
  ['Nick Tsaroulla',        'Tsaroulla'],
  ['Matthew Dennis',        'Dennis'],
  ['Maziar Kouhyar',        'Kouhyar'],
  ['Alassana Jatta',        'Jatta'],
  ['Lee Ndlovu',            'Ndlovu'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `nco-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const nottsCountyStartersQuiz: Quiz = {
  id: 'notts-county-starters-2526',
  title: 'Notts County 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Notts County in the 2025/26 League Two season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers,
};
