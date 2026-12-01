import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Craig MacGillivray',        'MacGillivray', 'McGillivray'],
  ['Connal Trueman',            'Trueman'],
  ['Jack Sanders',              'Sanders'],
  ['Marvin Ekpiteta',           'Ekpiteta'],
  ['Luke Offord',               'Offord'],
  ['Gethin Jones',              'Jones'],
  ['Curtis Nelson',             'Nelson'],
  ['Nathan Thompson',           'Thompson'],
  ['Liam Kelly',                'Kelly'],
  ['Alex Gilbey',               'Gilbey'],
  ['Jon Mellish',               'Mellish'],
  ['Ben Wiles',                 'Wiles'],
  ['Dan Crowley',               'Crowley'],
  ['Will Collar',               'Collar'],
  ['Joe Tomlinson',             'Tomlinson'],
  ['Kane Thompson-Sommers',     'Thompson-Sommers', 'Thompson Sommers'],
  ['Connor Lemonheigh-Evans',   'Lemonheigh-Evans', 'Lemonheigh Evans'],
  ['Aaron Nemane',              'Nemane'],
  ['Aaron Collins',             'Collins'],
  ['Callum Paterson',           'Paterson'],
  ['Rushian Hepburn-Murphy',    'Hepburn-Murphy', 'Hepburn Murphy'],
  ['Nathaniel Méndez-Laing',    'Mendez-Laing', 'Mendez Laing', 'Nathaniel Mendez-Laing'],
  ['Scott Hogan',               'Hogan'],
  ['Jonathan Leko',             'Leko'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `mkd-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const mkdonsStartersQuiz: Quiz = {
  id: 'mkdons-starters-2526',
  title: 'MK Dons 2025/26 Starters',
  description: 'Name every player who started 5+ matches for MK Dons in the 2025/26 League Two season.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers,
};
