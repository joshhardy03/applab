import type { Quiz, QuizAnswer } from '../quiz';

// Combined EFL quiz: Championship + League One + League Two 2024/25
// layout.group controls the section header in GroupedListRenderer

type RawEntry = [string, ...string[]];

function makeAnswers(raw: RawEntry[], group: string, prefix: string): QuizAnswer[] {
  return raw.map(([name, ...aliases], i) => ({
    id: `${prefix}-${i + 1}`,
    display: name,
    accept: [name, ...aliases],
    layout: { group },
  }));
}

const CHAMPIONSHIP: RawEntry[] = [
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
  ['Oxford United',          'Oxford', "The U's"],
  ['Plymouth Argyle',        'Plymouth', 'Argyle', 'Pilgrims'],
  ['Portsmouth',             'Pompey'],
  ['Preston North End',      'Preston', 'PNE', 'Lilywhites'],
  ['Queens Park Rangers',    'QPR'],
  ['Sheffield United',       'Sheffield Utd', 'Blades'],
  ['Sheffield Wednesday',    'Sheffield Wed', 'The Owls', 'Wednesday'],
  ['Stoke City',             'Stoke', 'Potters'],
  ['Sunderland',             'SAFC', 'Black Cats'],
  ['Swansea City',           'Swansea', 'Swans'],
  ['Watford',                'Hornets'],
  ['West Bromwich Albion',   'West Brom', 'WBA', 'Baggies'],
];

const LEAGUE_ONE: RawEntry[] = [
  ['Barnsley',            'Reds', 'Tykes'],
  ['Birmingham City',     'Birmingham', 'Blues', 'BCFC'],
  ['Blackpool',           'Seasiders', 'Pool'],
  ['Bolton Wanderers',    'Bolton', 'Trotters'],
  ['Bristol Rovers',      'Rovers', 'Pirates', 'Gas'],
  ['Burton Albion',       'Burton', 'Brewers'],
  ['Cambridge United',    'Cambridge', "U's"],
  ['Charlton Athletic',   'Charlton', 'Addicks'],
  ['Crawley Town',        'Crawley', 'Reds'],
  ['Exeter City',         'Exeter', 'Grecians'],
  ['Huddersfield Town',   'Huddersfield', 'Terriers'],
  ['Leyton Orient',       'Orient', "O's"],
  ['Lincoln City',        'Lincoln', 'Imps'],
  ['Northampton Town',    'Northampton', 'Cobblers'],
  ['Peterborough United', 'Peterborough', 'Posh'],
  ['Reading',             'Royals'],
  ['Rotherham United',    'Rotherham', 'Millers'],
  ['Shrewsbury Town',     'Shrewsbury', 'Shrews'],
  ['Stevenage',           'Boro'],
  ['Stockport County',    'Stockport', 'Hatters', 'County'],
  ['Wigan Athletic',      'Wigan', 'Latics'],
  ['Wrexham',             'Red Dragons'],
  ['Wycombe Wanderers',   'Wycombe', 'Chairboys'],
  ['Fleetwood Town',      'Fleetwood', 'Cod Army'],
];

const LEAGUE_TWO: RawEntry[] = [
  ['AFC Wimbledon',       'Wimbledon', 'The Dons'],
  ['Accrington Stanley',  'Accrington', 'Stanley'],
  ['Barrow',              'Bluebirds'],
  ['Bradford City',       'Bradford', 'Bantams'],
  ['Bromley',             'Ravens'],
  ['Carlisle United',     'Carlisle', 'Cumbrians'],
  ['Cheltenham Town',     'Cheltenham', 'Robins'],
  ['Chesterfield',        'Spireites'],
  ['Colchester United',   'Colchester', "U's"],
  ['Crewe Alexandra',     'Crewe', 'Alex', 'Railwaymen'],
  ['Doncaster Rovers',    'Doncaster', 'Rovers'],
  ['Forest Green Rovers', 'Forest Green', 'FGR'],
  ['Gillingham',          'Gills'],
  ['Grimsby Town',        'Grimsby', 'Mariners'],
  ['Harrogate Town',      'Harrogate'],
  ['MK Dons',             'Milton Keynes Dons', 'MKD'],
  ['Morecambe',           'Shrimps'],
  ['Newport County',      'Newport', 'Exiles'],
  ['Notts County',        'Notts', 'Magpies'],
  ['Port Vale',           'Vale', 'Valiants'],
  ['Salford City',        'Salford', 'Ammies'],
  ['Swindon Town',        'Swindon', 'Robins'],
  ['Tranmere Rovers',     'Tranmere', 'Super Whites'],
  ['Walsall',             'Saddlers'],
];

const answers: QuizAnswer[] = [
  ...makeAnswers(CHAMPIONSHIP, 'Championship', 'ch'),
  ...makeAnswers(LEAGUE_ONE,   'League One',   'l1'),
  ...makeAnswers(LEAGUE_TWO,   'League Two',   'l2'),
];

export const eflAllTeamsQuiz: Quiz = {
  id: 'efl-all-teams',
  title: 'EFL Teams — All Three Divisions',
  description: 'Name all 72 clubs across the Championship, League One, and League Two 2024/25. Nicknames accepted.',
  timeLimitSec: 900,
  board: { type: 'grouped-list' },
  answers,
};
