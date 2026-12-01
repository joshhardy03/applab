import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Lee Nicholls',          'Nicholls'],
  ['Owen Goodman',          'Goodman'],
  ['Jak Alnwick',           'Alnwick'],
  ['Murray Wallace',        'Wallace'],
  ['Lasse Sørensen',        'Sorensen', 'Lasse Sorensen'],
  ['Sean Roughan',          'Roughan'],
  ['Josh Feeney',           'Feeney'],
  ['Lynden Gooch',          'Gooch'],
  ['Joe Low',               'Low'],
  ['Radinio Balker',        'Balker'],
  ['Ruben Roosken',         'Roosken'],
  ['Jack Whatmough',        'Whatmough'],
  ['Bali Mumba',            'Mumba'],
  ['Ryan Ledson',           'Ledson'],
  ['Marcus Harness',        'Harness'],
  ['David Kasumu',          'Kasumu'],
  ['Leo Castledine',        'Castledine'],
  ['Ben Wiles',             'Wiles'],
  ['Cameron Humphreys',     'Humphreys'],
  ['Marcus McGuane',        'McGuane'],
  ['Will Alves',            'Alves'],
  ['Antony Evans',          'Evans'],
  ['Mickel Miller',         'Miller'],
  ['Cameron Ashia',         'Ashia'],
  ['Daniel Vost',           'Vost'],
  ['Herbie Kane',           'Kane'],
  ['Alfie May',             'May'],
  ['Dion Charles',          'Charles'],
  ['Bojan Radulović',       'Radulovic', 'Bojan Radulovic'],
  ['Joe Taylor',            'Taylor'],
  ['Bobby Wales',           'Wales'],
  ['George Sebine',         'Sebine'],
  ['Ryan Hardie',           'Hardie'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `hud-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const huddersfieldStartersQuiz: Quiz = {
  id: 'huddersfield-starters-2526',
  title: 'Huddersfield Town 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Huddersfield Town in the 2025/26 League One season.',
  timeLimitSec: 540,
  board: { type: 'list' },
  answers,
};
