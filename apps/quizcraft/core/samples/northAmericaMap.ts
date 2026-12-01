import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, string, ...string[]][] = [
  ['BHS', 'Bahamas', 'The Bahamas'],
  ['BLZ', 'Belize'],
  ['CAN', 'Canada'],
  ['CRI', 'Costa Rica'],
  ['CUB', 'Cuba'],
  ['DOM', 'Dominican Republic', 'Dominican Rep'],
  ['SLV', 'El Salvador', 'Salvador'],
  ['GTM', 'Guatemala'],
  ['HTI', 'Haiti'],
  ['HND', 'Honduras'],
  ['JAM', 'Jamaica'],
  ['MEX', 'Mexico'],
  ['NIC', 'Nicaragua'],
  ['PAN', 'Panama'],
  ['TTO', 'Trinidad and Tobago', 'Trinidad'],
  ['USA', 'United States', 'USA', 'America', 'United States of America'],
];

const answers: QuizAnswer[] = RAW.map(([regionId, name, ...aliases]) => ({
  id: regionId,
  display: name,
  accept: [name, ...aliases],
  layout: { regionId },
}));

export const northAmericaMapQuiz: Quiz = {
  id: 'north-america-map',
  title: 'Countries of North America',
  description: 'Type a country name and watch it fill in. Can you get all 16?',
  timeLimitSec: 480,
  board: { type: 'map', geo: 'northAmerica' },
  answers,
};
