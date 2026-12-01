import type { Quiz, QuizAnswer } from '../quiz';

// All 34 unique Formula 1 World Drivers' Champions (1950–2024)
// display = driver name, accept = common name variants
const RAW: [string, ...string[]][] = [
  ['Nino Farina',          'Giuseppe Farina'],
  ['Juan Manuel Fangio',   'Fangio'],
  ['Alberto Ascari',       'Ascari'],
  ['Mike Hawthorn',        'Hawthorn'],
  ['Jack Brabham',         'Brabham'],
  ['Phil Hill',            'Philip Hill'],
  ['Graham Hill'],
  ['Jim Clark',            'James Clark'],
  ['John Surtees',         'Surtees'],
  ['Denny Hulme',          'Denis Hulme'],
  ['Jackie Stewart',       'James Stewart'],
  ['Jochen Rindt'],
  ['Emerson Fittipaldi',   'Fittipaldi'],
  ['Niki Lauda',           'Lauda'],
  ['James Hunt',           'Hunt'],
  ['Mario Andretti',       'Andretti'],
  ['Jody Scheckter',       'Scheckter'],
  ['Alan Jones'],
  ['Nelson Piquet',        'Piquet'],
  ['Keke Rosberg',         'Rosberg'],
  ['Alain Prost',          'Prost', 'The Professor'],
  ['Ayrton Senna',         'Senna'],
  ['Nigel Mansell',        'Mansell'],
  ['Michael Schumacher',   'Schumacher'],
  ['Damon Hill'],
  ['Jacques Villeneuve',   'Villeneuve'],
  ['Mika Häkkinen',        'Mika Hakkinen', 'Hakkinen', 'Häkkinen'],
  ['Fernando Alonso',      'Alonso'],
  ['Kimi Räikkönen',       'Kimi Raikkonen', 'Räikkönen', 'Raikkonen', 'The Iceman'],
  ['Lewis Hamilton',       'Hamilton'],
  ['Jenson Button',        'Button'],
  ['Sebastian Vettel',     'Vettel'],
  ['Nico Rosberg'],
  ['Max Verstappen',       'Verstappen'],
];

const answers: QuizAnswer[] = RAW.map(([name, ...aliases], i) => ({
  id: `f1-champ-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const f1ChampionsQuiz: Quiz = {
  id: 'f1-champions',
  title: 'Formula 1 World Champions',
  description: 'Name all 34 unique Formula 1 World Drivers\' Champions from 1950 to 2024. Common name variations accepted.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
