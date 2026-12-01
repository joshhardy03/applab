import type { Quiz, QuizAnswer } from '../quiz';

// EFL League One 2024/25 — 24 clubs
const RAW: [string, ...string[]][] = [
  ['Barnsley',           'Reds', 'Tykes'],
  ['Birmingham City',    'Birmingham', 'Blues', 'BCFC'],
  ['Blackpool',          'Seasiders', 'Pool'],
  ['Bolton Wanderers',   'Bolton', 'Trotters'],
  ['Bristol Rovers',     'Rovers', 'Pirates', 'Gas'],
  ['Burton Albion',      'Burton', 'Brewers'],
  ['Cambridge United',   'Cambridge', 'U\'s'],
  ['Charlton Athletic',  'Charlton', 'Addicks'],
  ['Crawley Town',       'Crawley', 'Reds'],
  ['Exeter City',        'Exeter', 'Grecians'],
  ['Huddersfield Town',  'Huddersfield', 'Terriers'],
  ['Leyton Orient',      'Orient', 'O\'s'],
  ['Lincoln City',       'Lincoln', 'Imps'],
  ['Northampton Town',   'Northampton', 'Cobblers'],
  ['Peterborough United','Peterborough', 'Posh'],
  ['Reading',            'Royals'],
  ['Rotherham United',   'Rotherham', 'Millers'],
  ['Shrewsbury Town',    'Shrewsbury', 'Shrews'],
  ['Stevenage',          'Boro'],
  ['Stockport County',   'Stockport', 'Hatters', 'County'],
  ['Wigan Athletic',     'Wigan', 'Latics'],
  ['Wrexham',            'Red Dragons'],
  ['Wycombe Wanderers',  'Wycombe', 'Chairboys'],
  ['Fleetwood Town',     'Fleetwood', 'Cod Army'],
];

const answers: QuizAnswer[] = RAW.map(([name, ...aliases], i) => ({
  id: `l1-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const eflLeagueOneQuiz: Quiz = {
  id: 'efl-league-one',
  title: 'EFL League One Clubs 2024/25',
  description: 'Name all 24 clubs in EFL League One for 2024/25. Nicknames accepted.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers,
};
