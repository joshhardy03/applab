import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Sam Walker',            'Walker'],
  ['Harrison Ashby',        'Ashby'],
  ['Tom McIntyre',          'McIntyre'],
  ['Joe Wright',            'Wright'],
  ['Aden Baldwin',          'Baldwin'],
  ['Brad Halliday',         'Halliday'],
  ['Matthew Pennington',    'Pennington'],
  ['Ibou Touray',           'Touray'],
  ['Ciarán Kelly',          'Kelly', 'Ciaran Kelly'],
  ['Neill Byrne',           'Byrne'],
  ['Curtis Tilt',           'Tilt'],
  ['Josh Neufville',        'Neufville'],
  ['Bobby Pointon',         'Pointon'],
  ['Tommy Leigh',           'Leigh'],
  ['Tyreik Wright',         'Tyreik'],
  ['Jenson Metcalfe',       'Metcalfe'],
  ['Lee Evans',             'Evans'],
  ['Alex Pattison',         'Pattison'],
  ['George Lapslie',        'Lapslie'],
  ['Max Power',             'Power'],
  ['Nick Powell',           'Powell'],
  ['Antoni Sarcevic',       'Sarcevic'],
  ['Stephen Humphrys',      'Humphrys'],
  ['Paul Mullin',           'Mullin'],
  ['Will Swan',             'Swan'],
  ['Calum Kavanagh',        'Kavanagh'],
  ['Ethan Wheatley',        'Wheatley'],
  ['Kayden Jackson',        'Jackson'],
  ['Andy Cook',             'Cook'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `brd-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const bradfordStartersQuiz: Quiz = {
  id: 'bradford-starters-2526',
  title: 'Bradford City 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Bradford City in the 2025/26 League One season.',
  timeLimitSec: 420,
  board: { type: 'list' },
  answers,
};
