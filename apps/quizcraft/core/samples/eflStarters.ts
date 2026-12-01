import type { Quiz, QuizAnswer } from '../quiz';

function a(id: string, display: string, ...extra: string[]): QuizAnswer {
  return { id, display, accept: [display, ...extra] };
}

// ── Birmingham City (2025-26 Championship) ────────────────────────────────────
const BHAM: QuizAnswer[] = [
  a('bham-gk1', 'James Beadle',              'Beadle'),
  a('bham-gk2', 'Ryan Allsop',               'Allsop'),
  a('bham-d1',  'Christoph Klarer',          'Klarer'),
  a('bham-d2',  'Phil Neumann',              'Neumann'),
  a('bham-d3',  'Bright Osayi-Samuel',       'Osayi-Samuel', 'Osayi Samuel'),
  a('bham-d4',  'Alex Cochrane',             'Cochrane'),
  a('bham-d5',  'Ethan Laird',               'Laird'),
  a('bham-d6',  'Kai Wagner',                'Wagner'),
  a('bham-d7',  'Jack Robinson',             'Robinson'),
  a('bham-d8',  'Jonathan Panzo',            'Panzo'),
  a('bham-m1',  'Tomoki Iwata',              'Iwata'),
  a('bham-m2',  'Seung-ho Paik',             'Paik', 'Paik Seung-ho', 'Seungho Paik'),
  a('bham-m3',  'Tommy Doyle',               'Doyle', 'Tom Doyle'),
  a('bham-m4',  'Marc Leonard',              'Leonard'),
  a('bham-f1',  'Jay Stansfield',            'Stansfield'),
  a('bham-f2',  'Demarai Gray',              'Gray'),
  a('bham-f3',  'Patrick Roberts',           'Roberts', 'Pat Roberts'),
  a('bham-f4',  'Marvin Ducksch',            'Ducksch'),
  a('bham-f5',  'Lewis Koumas',              'Koumas'),
  a('bham-f6',  'Carlos Vicente',            'Vicente'),
  a('bham-f7',  'August Priske',             'Priske'),
  a('bham-f8',  'Ibrahim Osman',             'Osman'),
];

export const birminghamStartersQuiz: Quiz = {
  id: 'birmingham-2526',
  title: 'Birmingham City 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Birmingham City in the 2025/26 Championship season.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers: BHAM,
};

// ── Wrexham AFC (2025-26 Championship) ────────────────────────────────────────
const WREXHAM: QuizAnswer[] = [
  a('wrex-gk1', 'Arthur Okonkwo',            'Okonkwo'),
  a('wrex-gk2', 'Danny Ward',                'Ward'),
  a('wrex-d1',  'Max Cleworth',              'Cleworth'),
  a('wrex-d2',  'Dominic Hyam',              'Hyam'),
  a('wrex-d3',  'Callum Doyle',              'Doyle', 'C Doyle'),
  a('wrex-d4',  'Issa Kaboré',               'Kabore', 'Kaboré'),
  a('wrex-d5',  'Dan Scarr',                 'Scarr'),
  a('wrex-m1',  'Josh Windass',              'Windass'),
  a('wrex-m2',  'George Dobson',             'Dobson'),
  a('wrex-m3',  'Matty James',               'James', 'Matt James'),
  a('wrex-m4',  'Nathan Broadhead',          'Broadhead'),
  a('wrex-m5',  "Lewis O'Brien",             "O'Brien"),
  a('wrex-m6',  'George Thomason',           'Thomason'),
  a('wrex-m7',  'Ryan Longman',              'Longman'),
  a('wrex-m8',  'Ben Sheaf',                 'Sheaf'),
  a('wrex-m9',  'Oliver Rathbone',           'Rathbone'),
  a('wrex-f1',  'Sam Smith',                 'Smith', 'S Smith'),
  a('wrex-f2',  'Kieffer Moore',             'Moore', 'Kieffer'),
];

export const wrexhamStartersQuiz: Quiz = {
  id: 'wrexham-2526',
  title: 'Wrexham AFC 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Wrexham AFC in the 2025/26 Championship season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: WREXHAM,
};

// ── Charlton Athletic (2025-26 Championship) ──────────────────────────────────
const CHARLTON: QuizAnswer[] = [
  a('cat-gk1',  'Thomas Kaminski',           'Kaminski', 'Tom Kaminski'),
  a('cat-d1',   'Lloyd Jones',               'Jones', 'L Jones'),
  a('cat-d2',   'Macaulay Gillesphey',       'Gillesphey'),
  a('cat-d3',   "Amari'i Bell",              'Bell', 'Amarii Bell'),
  a('cat-d4',   'Kayne Ramsay',              'Ramsay'),
  a('cat-d5',   'Joe Rankin-Costello',       'Rankin-Costello', 'Rankin Costello'),
  a('cat-d6',   'Reece Burke',               'Burke'),
  a('cat-d7',   'Conor Coady',               'Coady'),
  a('cat-m1',   'Sonny Carey',               'Carey'),
  a('cat-m2',   'Conor Coventry',            'Coventry'),
  a('cat-m3',   'Greg Docherty',             'Docherty'),
  a('cat-m4',   'Harvey Knibbs',             'Knibbs'),
  a('cat-f1',   'Tyreece Campbell',          'Campbell'),
  a('cat-f2',   'Miles Leaburn',             'Leaburn'),
  a('cat-f3',   'Charlie Kelman',            'Kelman'),
  a('cat-f4',   'Tanto Olaofe',              'Olaofe'),
  a('cat-f5',   'Lyndon Dykes',              'Dykes'),
  a('cat-f6',   'Matty Godden',              'Godden'),
];

export const charltonStartersQuiz: Quiz = {
  id: 'charlton-2526',
  title: 'Charlton Athletic 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Charlton Athletic in the 2025/26 Championship season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: CHARLTON,
};

// ── Huddersfield Town (2025-26 League One) ────────────────────────────────────
const HUDDERSFIELD: QuizAnswer[] = [
  a('hud-gk1',  'Lee Nicholls',              'Nicholls'),
  a('hud-gk2',  'Owen Goodman',              'Goodman'),
  a('hud-d1',   'Lasse Sørensen',            'Sorensen', 'Lasse Sorensen'),
  a('hud-d2',   'Murray Wallace',            'Wallace'),
  a('hud-d3',   'Sean Roughan',              'Roughan'),
  a('hud-d4',   'Lynden Gooch',              'Gooch'),
  a('hud-d5',   'Joe Low',                   'Low'),
  a('hud-d6',   'Radinio Balker',            'Balker'),
  a('hud-d7',   'Josh Feeney',               'Feeney'),
  a('hud-d8',   'Ruben Roosken',             'Roosken'),
  a('hud-m1',   'Ryan Ledson',               'Ledson'),
  a('hud-m2',   'Marcus Harness',            'Harness'),
  a('hud-m3',   'David Kasumu',              'Kasumu'),
  a('hud-m4',   'Leo Castledine',            'Castledine'),
  a('hud-m5',   'Ben Wiles',                 'Wiles'),
  a('hud-m6',   'Cameron Humphreys',         'Humphreys'),
  a('hud-f1',   'Alfie May',                 'May'),
  a('hud-f2',   'Dion Charles',              'Charles'),
  a('hud-f3',   'Bojan Radulović',           'Radulovic', 'Radulović'),
  a('hud-f4',   'Joe Taylor',                'Taylor', 'J Taylor'),
];

export const huddersFieldStartersQuiz: Quiz = {
  id: 'huddersfield-2526',
  title: 'Huddersfield Town 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Huddersfield Town in the 2025/26 League One season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: HUDDERSFIELD,
};

// ── Peterborough United (2025-26 League One) ──────────────────────────────────
const PETERBOROUGH: QuizAnswer[] = [
  a('pbo-gk1',  'Alex Bass',                 'Bass'),
  a('pbo-d1',   'Tom Lees',                  'Lees'),
  a('pbo-d2',   'David Okagbue',             'Okagbue'),
  a('pbo-d3',   'Peter Kioso',               'Kioso'),
  a('pbo-d4',   'Carl Johnston',             'Johnston'),
  a('pbo-d5',   'James Dornelly',            'Dornelly'),
  a('pbo-d6',   'Harley Mills',              'Mills'),
  a('pbo-d7',   'George Nevett',             'Nevett'),
  a('pbo-d8',   "Thomas O'Connor",           "O'Connor"),
  a('pbo-m1',   'Archie Collins',            'Collins'),
  a('pbo-m2',   'Brandon Khela',             'Khela'),
  a('pbo-m3',   'Matthew Garbett',           'Garbett'),
  a('pbo-m4',   'Ben Woods',                 'Woods'),
  a('pbo-m5',   'Cian Hayes',                'Hayes'),
  a('pbo-m6',   'Declan Frith',              'Frith'),
  a('pbo-m7',   'Kyrell Lisbie',             'Lisbie'),
  a('pbo-f1',   'Harry Leonard',             'Leonard'),
];

export const peterboroughStartersQuiz: Quiz = {
  id: 'peterborough-2526',
  title: 'Peterborough United 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Peterborough United in the 2025/26 League One season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: PETERBOROUGH,
};

// ── Bradford City (2025-26 League One) ───────────────────────────────────────
const BRADFORD: QuizAnswer[] = [
  a('bra-gk1',  'Sam Walker',                'Walker'),
  a('bra-d1',   'Ibou Touray',               'Touray'),
  a('bra-d2',   'Aden Baldwin',              'Baldwin'),
  a('bra-d3',   'Curtis Tilt',               'Tilt'),
  a('bra-d4',   'Joe Wright',                'Wright', 'J Wright'),
  a('bra-d5',   'Matthew Pennington',        'Pennington'),
  a('bra-m1',   'Josh Neufville',            'Neufville'),
  a('bra-m2',   'Max Power',                 'Power'),
  a('bra-m3',   'Antoni Sarcevic',           'Sarcevic'),
  a('bra-m4',   'Jenson Metcalfe',           'Metcalfe'),
  a('bra-m5',   'Bobby Pointon',             'Pointon'),
  a('bra-m6',   'Tyreik Wright',             'T Wright', 'Tyreik'),
  a('bra-f1',   'Stephen Humphrys',          'Humphrys'),
  a('bra-f2',   'Will Swan',                 'Swan'),
];

export const bradfordStartersQuiz: Quiz = {
  id: 'bradford-2526',
  title: 'Bradford City 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Bradford City in the 2025/26 League One season.',
  timeLimitSec: 240,
  board: { type: 'list' },
  answers: BRADFORD,
};

// ── Notts County (2025-26 League Two) ────────────────────────────────────────
const NOTTS_COUNTY: QuizAnswer[] = [
  a('nco-gk1',  'Kelle Roos',               'Roos'),
  a('nco-gk2',  'James Belshaw',            'Belshaw'),
  a('nco-d1',   'Jacob Bedeau',             'Bedeau'),
  a('nco-d2',   'Lewis Macari',             'Macari'),
  a('nco-d3',   'Matty Platt',              'Platt', 'Matt Platt'),
  a('nco-d4',   'Rod McDonald',             'McDonald', 'Rodney McDonald'),
  a('nco-m1',   'Tom Iorpenda',             'Iorpenda'),
  a('nco-m2',   'Conor Grant',              'Grant'),
  a('nco-m3',   'Oliver Norburn',           'Norburn'),
  a('nco-m4',   'Jodi Jones',               'Jones', 'J Jones'),
  a('nco-m5',   'Nick Tsaroulla',           'Tsaroulla'),
  a('nco-m6',   'Maziar Kouhyar',           'Kouhyar'),
  a('nco-m7',   'Tyrese Hall',              'Hall'),
  a('nco-m8',   'Matt Palmer',              'Palmer', 'Matthew Palmer'),
  a('nco-m9',   'Keanan Bennetts',          'Bennetts'),
  a('nco-m10',  'Scott Robertson',          'Robertson'),
  a('nco-f1',   'Matthew Dennis',           'Dennis', 'Matt Dennis'),
  a('nco-f2',   'Alassana Jatta',           'Jatta'),
  a('nco-f3',   'Lee Ndlovu',               'Ndlovu'),
];

export const nottsCountyStartersQuiz: Quiz = {
  id: 'notts-county-2526',
  title: 'Notts County 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Notts County in the 2025/26 League Two season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: NOTTS_COUNTY,
};

// ── Chesterfield (2025-26 League Two) ────────────────────────────────────────
const CHESTERFIELD: QuizAnswer[] = [
  a('ches-gk1', 'Zach Hemming',             'Hemming', 'Zachary Hemming'),
  a('ches-d1',  'Kyle McFadzean',           'McFadzean'),
  a('ches-d2',  'Chey Dunkley',             'Dunkley'),
  a('ches-d3',  'Lewis Gordon',             'Gordon'),
  a('ches-d4',  'Sam Curtis',               'Curtis'),
  a('ches-d5',  'Sil Swinkels',             'Swinkels'),
  a('ches-d6',  'Janoi Donacien',           'Donacien'),
  a('ches-m1',  'Liam Mandeville',          'Mandeville'),
  a('ches-m2',  'Tom Naylor',               'Naylor'),
  a('ches-m3',  'Ryan Stirk',               'Stirk'),
  a('ches-m4',  'Dylan Duffy',              'Duffy'),
  a('ches-m5',  'Dilan Markanday',          'Markanday'),
  a('ches-m6',  'James Berry',              'Berry'),
  a('ches-m7',  'Armando Dobra',            'Dobra'),
  a('ches-m8',  'Ronan Darcy',              'Darcy'),
  a('ches-m9',  'Sammy Braybrooke',         'Braybrooke'),
  a('ches-m10', 'John Fleck',               'Fleck'),
  a('ches-f1',  'Lee Bonis',                'Bonis'),
  a('ches-f2',  'Will Grigg',               'Grigg'),
];

export const chesterfieldStartersQuiz: Quiz = {
  id: 'chesterfield-2526',
  title: 'Chesterfield 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Chesterfield in the 2025/26 League Two season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: CHESTERFIELD,
};

// ── MK Dons (2025-26 League Two) ─────────────────────────────────────────────
const MK_DONS: QuizAnswer[] = [
  a('mkd-gk1',  'Craig MacGillivray',       'MacGillivray'),
  a('mkd-d1',   'Marvin Ekpiteta',          'Ekpiteta'),
  a('mkd-d2',   'Luke Offord',              'Offord'),
  a('mkd-d3',   'Jack Sanders',             'Sanders'),
  a('mkd-d4',   'Gethin Jones',             'Jones', 'G Jones'),
  a('mkd-d5',   'Curtis Nelson',            'Nelson'),
  a('mkd-d6',   'Laurence Maguire',         'Maguire'),
  a('mkd-m1',   'Alex Gilbey',              'Gilbey'),
  a('mkd-m2',   'Liam Kelly',               'Kelly'),
  a('mkd-m3',   'Jon Mellish',              'Mellish'),
  a('mkd-m4',   'Aaron Nemane',             'Nemane'),
  a('mkd-m5',   'Dan Crowley',              'Crowley'),
  a('mkd-m6',   'Connor Lemonheigh-Evans',  'Lemonheigh-Evans', 'Lemonheigh Evans'),
  a('mkd-m7',   'Kane Thompson-Sommers',    'Thompson-Sommers', 'Thompson Sommers'),
  a('mkd-m8',   'Will Collar',              'Collar'),
  a('mkd-m9',   'Joe Tomlinson',            'Tomlinson'),
  a('mkd-m10',  'Ben Wiles',                'Wiles'),
  a('mkd-f1',   'Callum Paterson',          'Paterson'),
  a('mkd-f2',   'Rushian Hepburn-Murphy',   'Hepburn-Murphy', 'Hepburn Murphy'),
  a('mkd-f3',   'Aaron Collins',            'Collins', 'A Collins'),
  a('mkd-f4',   'Nathaniel Méndez-Laing',   'Mendez-Laing', 'Mendez Laing'),
  a('mkd-f5',   'Scott Hogan',              'Hogan'),
];

export const mkDonsStartersQuiz: Quiz = {
  id: 'mk-dons-2526',
  title: 'MK Dons 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for MK Dons in the 2025/26 League Two season.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers: MK_DONS,
};

// ── Swindon Town (2025-26 League Two) ────────────────────────────────────────
const SWINDON: QuizAnswer[] = [
  a('swi-gk1',  'Connor Ripley',            'Ripley'),
  a('swi-d1',   'Joel McGregor',            'McGregor'),
  a('swi-d2',   'Will Wright',              'Wright', 'William Wright', 'W Wright'),
  a('swi-d3',   'Jamie Knight-Lebel',       'Knight-Lebel', 'Knight Lebel'),
  a('swi-d4',   'Filozofe Mabete',          'Mabete'),
  a('swi-d5',   'Tom Wilson-Brown',         'Wilson-Brown', 'Wilson Brown'),
  a('swi-d6',   'Ryan Tafazolli',           'Tafazolli'),
  a('swi-d7',   'Finley Munroe',            'Munroe'),
  a('swi-d8',   'Billy Kirkman',            'Kirkman'),
  a('swi-m1',   'Tom Nichols',              'Nichols'),
  a('swi-m2',   'Darren Oldaker',           'Oldaker'),
  a('swi-m3',   'Gavin Kilkenny',           'Kilkenny'),
  a('swi-m4',   'Joe Snowdon',              'Snowdon'),
  a('swi-m5',   'Ollie Clarke',             'Clarke', 'Oliver Clarke'),
  a('swi-m6',   'Paul Glatzel',             'Glatzel'),
  a('swi-f1',   'Ollie Palmer',             'Palmer', 'Oliver Palmer'),
  a('swi-f2',   'Aaron Drinan',             'Drinan'),
  a('swi-f3',   'Billy Bodin',              'Bodin'),
  a('swi-f4',   'Fletcher Holman',          'Holman'),
];

export const swindonStartersQuiz: Quiz = {
  id: 'swindon-2526',
  title: 'Swindon Town 2025/26 Starters',
  description: 'Name every player who made 5+ league starts for Swindon Town in the 2025/26 League Two season.',
  timeLimitSec: 300,
  board: { type: 'list' },
  answers: SWINDON,
};
