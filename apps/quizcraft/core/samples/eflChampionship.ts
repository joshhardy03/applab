import type { Quiz, QuizAnswer } from '../quiz';

// EFL Championship 2024/25 — 24 clubs
const RAW: [string, ...string[]][] = [
  ['Blackburn Rovers',       'Blackburn'],
  ['Bristol City',           'Bristol City FC'],
  ['Burnley',                'Clarets'],
  ['Cardiff City',           'Cardiff', 'Bluebirds'],
  ['Coventry City',          'Coventry', 'Sky Blues'],
  ['Derby County',           'Derby', 'Rams'],
  ['Hull City',              'Hull', 'Tigers'],
  ['Leeds United',           'Leeds', 'LUFC'],
  ['Luton Town',             'Luton', 'Hatters'],
  ['Middlesbrough',          'Boro', 'MFC'],
  ['Millwall',               'The Lions'],
  ['Norwich City',           'Norwich', 'Canaries'],
  ['Oxford United',          'Oxford', 'The U\'s'],
  ['Plymouth Argyle',        'Plymouth', 'Argyle', 'Pilgrims'],
  ['Portsmouth',             'Pompey'],
  ['Preston North End',      'Preston', 'PNE', 'Lilywhites'],
  ['Queens Park Rangers',    'QPR', 'Queens Park'],
  ['Sheffield United',       'Sheffield Utd', 'Sheffield United FC', 'Blades'],
  ['Sheffield Wednesday',    'Sheffield Wed', 'The Owls', 'Wednesday'],
  ['Stoke City',             'Stoke', 'Potters'],
  ['Sunderland',             'SAFC', 'Black Cats'],
  ['Swansea City',           'Swansea', 'Swans'],
  ['Watford',                'Hornets'],
  ['West Bromwich Albion',   'West Brom', 'WBA', 'Baggies'],
];

const answers: QuizAnswer[] = RAW.map(([name, ...aliases], i) => ({
  id: `champ-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const eflChampionshipQuiz: Quiz = {
  id: 'efl-championship',
  title: 'EFL Championship Clubs 2024/25',
  description: 'Name all 24 clubs in the EFL Championship for the 2024/25 season. Nicknames and short names accepted.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers,
};
