import type { Quiz, QuizAnswer, QuizLevel } from '../quiz';

// Badge images downloaded from thesportsdb — stored at /images/badges/{id}.png
const badge = (id: string) => `/images/badges/${id}.png`;

// [id, display, accept[]]
type RawEntry = [string, string, string[]];

// Easy = Championship clubs (most recognisable)
const CHAMPIONSHIP_RAW: RawEntry[] = [
  ['champ-burnley',    'Burnley',              ['Clarets']],
  ['champ-leeds',      'Leeds United',         ['Leeds', 'LUFC']],
  ['champ-sunderland', 'Sunderland',           ['Black Cats', 'SAFC']],
  ['champ-norwich',    'Norwich City',         ['Norwich', 'Canaries']],
  ['champ-sheffield-u','Sheffield United',     ['Sheffield Utd', 'Blades']],
  ['champ-watford',    'Watford',              ['Hornets']],
  ['champ-west-brom',  'West Bromwich Albion', ['West Brom', 'WBA', 'Baggies']],
  ['champ-derby',      'Derby County',         ['Derby', 'Rams']],
  ['champ-hull',       'Hull City',            ['Hull', 'Tigers']],
  ['champ-millwall',   'Millwall',             ['The Lions', 'Lions']],
  ['champ-swansea',    'Swansea City',         ['Swansea', 'Swans']],
  ['champ-boro',       'Middlesbrough',        ['Boro', 'Middlesborough']],
  ['champ-cardiff',    'Cardiff City',         ['Cardiff', 'Bluebirds']],
  ['champ-coventry',   'Coventry City',        ['Coventry', 'Sky Blues']],
  ['champ-luton',      'Luton Town',           ['Luton', 'Hatters']],
  ['champ-oxford',     'Oxford United',        ['Oxford', "The U's"]],
  ['champ-plymouth',   'Plymouth Argyle',      ['Plymouth', 'Argyle', 'Pilgrims']],
  ['champ-pompey',     'Portsmouth',           ['Pompey']],
  ['champ-pne',        'Preston North End',    ['Preston', 'PNE', 'Lilywhites']],
  ['champ-qpr',        'Queens Park Rangers',  ['QPR']],
  ['champ-sheffield-w','Sheffield Wednesday',  ['Sheffield Wed', 'The Owls']],
  ['champ-stoke',      'Stoke City',           ['Stoke', 'Potters']],
  ['champ-blackburn',  'Blackburn Rovers',     ['Blackburn']],
  ['champ-bristol-c',  'Bristol City',         ['Bristol City FC']],
];

// Medium = League One clubs
const LEAGUE_ONE_RAW: RawEntry[] = [
  ['l1-barnsley',      'Barnsley',             ['Reds', 'Tykes']],
  ['l1-birmingham',    'Birmingham City',       ['Birmingham', 'Blues']],
  ['l1-bolton',        'Bolton Wanderers',      ['Bolton', 'Trotters']],
  ['l1-charlton',      'Charlton Athletic',     ['Charlton', 'Addicks']],
  ['l1-huddersfield',  'Huddersfield Town',     ['Huddersfield', 'Terriers']],
  ['l1-peterborough',  'Peterborough United',   ['Peterborough', 'Posh']],
  ['l1-reading',       'Reading',               ['Royals']],
  ['l1-rotherham',     'Rotherham United',      ['Rotherham', 'Millers']],
  ['l1-wigan',         'Wigan Athletic',        ['Wigan', 'Latics']],
  ['l1-wrexham',       'Wrexham',               ['Red Dragons']],
  ['l1-wycombe',       'Wycombe Wanderers',     ['Wycombe', 'Chairboys']],
  ['l1-leyton-orient', 'Leyton Orient',         ['Orient', "O's"]],
  ['l1-blackpool',     'Blackpool',             ['Seasiders', 'Pool']],
  ['l1-cambridge',     'Cambridge United',      ['Cambridge', "U's"]],
  ['l1-exeter',        'Exeter City',           ['Exeter', 'Grecians']],
  ['l1-lincoln',       'Lincoln City',          ['Lincoln', 'Imps']],
  ['l1-northampton',   'Northampton Town',      ['Northampton', 'Cobblers']],
  ['l1-shrewsbury',    'Shrewsbury Town',       ['Shrewsbury', 'Shrews']],
  ['l1-stevenage',     'Stevenage',             ['Boro']],
  ['l1-stockport',     'Stockport County',      ['Stockport', 'Hatters', 'County']],
  ['l1-burton',        'Burton Albion',         ['Burton', 'Brewers']],
  ['l1-crawley',       'Crawley Town',          ['Crawley', 'Reds']],
  ['l1-bristol-r',     'Bristol Rovers',        ['Rovers', 'Pirates', 'Gas']],
  ['l1-fleetwood',     'Fleetwood Town',        ['Fleetwood', 'Cod Army']],
];

// Hard = League Two clubs (less widely recognised)
const LEAGUE_TWO_RAW: RawEntry[] = [
  ['l2-notts-county',  'Notts County',          ['Notts', 'Magpies']],
  ['l2-grimsby',       'Grimsby Town',          ['Grimsby', 'Mariners']],
  ['l2-bradford',      'Bradford City',         ['Bradford', 'Bantams']],
  ['l2-doncaster',     'Doncaster Rovers',      ['Doncaster', 'Rovers']],
  ['l2-swindon',       'Swindon Town',          ['Swindon', 'Robins']],
  ['l2-walsall',       'Walsall',               ['Saddlers']],
  ['l2-colchester',    'Colchester United',     ['Colchester', "U's"]],
  ['l2-crewe',         'Crewe Alexandra',       ['Crewe', 'Alex', 'Railwaymen']],
  ['l2-tranmere',      'Tranmere Rovers',       ['Tranmere', 'Super Whites']],
  ['l2-gillingham',    'Gillingham',            ['Gills']],
  ['l2-salford',       'Salford City',          ['Salford', 'Ammies']],
  ['l2-newport',       'Newport County',        ['Newport', 'Exiles']],
  ['l2-mk-dons',       'MK Dons',               ['Milton Keynes Dons', 'MKD']],
  ['l2-morecambe',     'Morecambe',             ['Shrimps']],
  ['l2-port-vale',     'Port Vale',             ['Vale', 'Valiants']],
  ['l2-afc-wimbledon', 'AFC Wimbledon',         ['Wimbledon', 'The Dons']],
  ['l2-accrington',    'Accrington Stanley',    ['Accrington', 'Stanley']],
  ['l2-barrow',        'Barrow',                ['Bluebirds']],
  ['l2-bromley',       'Bromley',               ['Ravens']],
  ['l2-carlisle',      'Carlisle United',       ['Carlisle', 'Cumbrians']],
  ['l2-cheltenham',    'Cheltenham Town',       ['Cheltenham', 'Robins']],
  ['l2-chesterfield',  'Chesterfield',          ['Spireites']],
  ['l2-forest-green',  'Forest Green Rovers',   ['Forest Green', 'FGR']],
  ['l2-harrogate',     'Harrogate Town',        ['Harrogate']],
];

function makeAnswers(raw: RawEntry[]): QuizAnswer[] {
  return raw.map(([id, display, extras]) => ({
    id,
    display,
    accept: [display, ...extras],
    layout: { imageUrl: badge(id) },
  }));
}

const allAnswers = makeAnswers([...CHAMPIONSHIP_RAW, ...LEAGUE_ONE_RAW, ...LEAGUE_TWO_RAW]);

const EASY_IDS   = CHAMPIONSHIP_RAW.map(([id]) => id);
const MEDIUM_IDS = LEAGUE_ONE_RAW.map(([id]) => id);
const HARD_IDS   = LEAGUE_TWO_RAW.map(([id]) => id);

const levels: QuizLevel[] = [
  {
    id: 'easy',
    label: 'Easy',
    emoji: '🟢',
    description: 'EFL Championship clubs — the second tier',
    answerIds: EASY_IDS,
    pickCount: 12,
  },
  {
    id: 'medium',
    label: 'Medium',
    emoji: '🟡',
    description: 'EFL League One clubs — the third tier',
    answerIds: MEDIUM_IDS,
    pickCount: 12,
  },
  {
    id: 'hard',
    label: 'Hard',
    emoji: '🔴',
    description: 'EFL League Two clubs — the fourth tier',
    answerIds: HARD_IDS,
    pickCount: 12,
  },
];

export const eflLogosQuiz: Quiz = {
  id: 'efl-logos',
  title: 'EFL Club Logos',
  description: 'Identify EFL club badges from Championship down to League Two. New set each round.',
  timeLimitSec: 300,
  board: { type: 'image-grid', columns: 4, showImages: true },
  answers: allAnswers,
  levels,
};
