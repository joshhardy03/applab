import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, string, ...string[]][] = [
  ['ARG', 'Argentina'],
  ['BOL', 'Bolivia'],
  ['BRA', 'Brazil', 'Brasil'],
  ['CHL', 'Chile'],
  ['COL', 'Colombia'],
  ['ECU', 'Ecuador'],
  ['GUY', 'Guyana'],
  ['PRY', 'Paraguay'],
  ['PER', 'Peru'],
  ['SUR', 'Suriname'],
  ['URY', 'Uruguay'],
  ['VEN', 'Venezuela'],
];

const answers: QuizAnswer[] = RAW.map(([regionId, name, ...aliases]) => ({
  id: regionId,
  display: name,
  accept: [name, ...aliases],
  layout: { regionId },
}));

export const southAmericaMapQuiz: Quiz = {
  id: 'south-america-map',
  title: 'Countries of South America',
  description: 'Type a country name and watch it fill in. Can you get all 12?',
  timeLimitSec: 360,
  board: { type: 'map', geo: 'southAmerica' },
  answers,
};
