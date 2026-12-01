import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Alex Bass',             'Bass'],
  ['Vicente Reyes',         'Reyes'],
  ['Peter Kioso',           'Kioso'],
  ["Thomas O'Connor",       "O'Connor", 'O Connor'],
  ['George Nevett',         'Nevett'],
  ['David Okagbue',         'Okagbue'],
  ['Carl Johnston',         'Johnston'],
  ['James Dornelly',        'Dornelly'],
  ['Harley Mills',          'Mills'],
  ['Tom Lees',              'Lees'],
  ['Jacob Mendy',           'Mendy'],
  ['Lucca Mendonca',        'Mendonca'],
  ['Archie Collins',        'Collins'],
  ['Matthew Garbett',       'Garbett'],
  ['Brandon Khela',         'Khela'],
  ['Ben Woods',             'Woods'],
  ["Donay O'Brien-Brady",   "O'Brien-Brady", 'O Brien Brady'],
  ['Patryk Sykut',          'Sykut'],
  ['Harry Leonard',         'Leonard'],
  ['Gustav Lindgren',       'Lindgren'],
  ['Jimmy-Jay Morgan',      'Morgan', 'Jimmy Morgan', 'Jimmy Jay Morgan'],
  ['Cian Hayes',            'Hayes'],
  ['Kyrell Lisbie',         'Lisbie'],
  ['Klaidi Lolos',          'Lolos'],
  ['Abraham Odoh',          'Odoh'],
  ['Declan Frith',          'Frith'],
  ['David Kamara',          'Kamara'],
  ['Pemi Aderoju',          'Aderoju'],
  ['Bradley Ihionvien',     'Ihionvien'],
  ['Boluwatife Shofowoke',  'Shofowoke'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `pbo-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const peterboroughStartersQuiz: Quiz = {
  id: 'peterborough-starters-2526',
  title: 'Peterborough United 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Peterborough United in the 2025/26 League One season.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
