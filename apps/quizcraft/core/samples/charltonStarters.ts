import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Thomas Kaminski',       'Kaminski'],
  ['Will Mannion',          'Mannion'],
  ['James Bree',            'Bree'],
  ['Harry Clarke',          'Clarke'],
  ['Lloyd Jones',           'Jones'],
  ['Conor Coady',           'Coady'],
  ['Luke Chambers',         'Chambers'],
  ['Kayne Ramsay',          'Ramsay'],
  ['Joe Rankin-Costello',   'Rankin-Costello', 'Rankin Costello'],
  ['Reece Burke',           'Burke'],
  ["Amari'i Bell",          'Bell', 'Amarii Bell', 'Amari Bell'],
  ['Josh Edwards',          'Edwards'],
  ['Collins Sichenje',      'Sichenje'],
  ['Macaulay Gillesphey',   'Gillesphey'],
  ['Sonny Carey',           'Carey'],
  ['Conor Coventry',        'Coventry'],
  ['Harvey Knibbs',         'Knibbs'],
  ['Greg Docherty',         'Docherty'],
  ['Ibrahim Fullah',        'Fullah'],
  ['Karoy Anderson',        'Anderson'],
  ['Luke Berry',            'Berry'],
  ['Keenan Gough',          'Gough'],
  ['Charlie Kelman',        'Kelman'],
  ['Rob Apter',             'Apter'],
  ['Tyreece Campbell',      'Campbell'],
  ['Miles Leaburn',         'Leaburn'],
  ['Lyndon Dykes',          'Dykes'],
  ['Tanto Olaofe',          'Olaofe'],
  ['Jayden Fevrier',        'Fevrier'],
  ['Onel Hernández',        'Hernandez', 'Onel Hernandez'],
  ['Matty Godden',          'Godden'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `cafc-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const charltonStartersQuiz: Quiz = {
  id: 'charlton-starters-2526',
  title: 'Charlton Athletic 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Charlton Athletic in the 2025/26 Championship season.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
