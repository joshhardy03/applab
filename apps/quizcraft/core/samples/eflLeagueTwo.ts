import type { Quiz, QuizAnswer } from '../quiz';

// EFL League Two 2024/25 — 24 clubs
const RAW: [string, ...string[]][] = [
  ['AFC Wimbledon',        'Wimbledon', 'The Dons'],
  ['Accrington Stanley',   'Accrington', 'Stanley'],
  ['Barrow',               'Bluebirds'],
  ['Bradford City',        'Bradford', 'Bantams'],
  ['Bromley',              'Ravens'],
  ['Carlisle United',      'Carlisle', 'Cumbrians'],
  ['Cheltenham Town',      'Cheltenham', 'Robins'],
  ['Chesterfield',         'Spireites'],
  ['Colchester United',    'Colchester', 'U\'s', 'Col U'],
  ['Crewe Alexandra',      'Crewe', 'Alex', 'Railwaymen'],
  ['Doncaster Rovers',     'Doncaster', 'Rovers', 'Dons'],
  ['Forest Green Rovers',  'Forest Green', 'FGR'],
  ['Gillingham',           'Gills'],
  ['Grimsby Town',         'Grimsby', 'Mariners'],
  ['Harrogate Town',       'Harrogate'],
  ['MK Dons',              'Milton Keynes Dons', 'MKD'],
  ['Morecambe',            'Shrimps'],
  ['Newport County',       'Newport', 'Exiles'],
  ['Notts County',         'Notts', 'Magpies'],
  ['Port Vale',            'Vale', 'Valiants'],
  ['Salford City',         'Salford', 'Ammies'],
  ['Swindon Town',         'Swindon', 'Robins'],
  ['Tranmere Rovers',      'Tranmere', 'Rovers', 'Super Whites'],
  ['Walsall',              'Saddlers'],
];

const answers: QuizAnswer[] = RAW.map(([name, ...aliases], i) => ({
  id: `l2-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const eflLeagueTwoQuiz: Quiz = {
  id: 'efl-league-two',
  title: 'EFL League Two Clubs 2024/25',
  description: 'Name all 24 clubs in EFL League Two for 2024/25. Nicknames accepted.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers,
};
