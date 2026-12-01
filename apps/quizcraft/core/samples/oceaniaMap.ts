import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, string, ...string[]][] = [
  ['AUS', 'Australia'],
  ['FJI', 'Fiji'],
  ['NZL', 'New Zealand'],
  ['PNG', 'Papua New Guinea', 'PNG'],
  ['SLB', 'Solomon Islands'],
  ['VUT', 'Vanuatu'],
];

const answers: QuizAnswer[] = RAW.map(([regionId, name, ...aliases]) => ({
  id: regionId,
  display: name,
  accept: [name, ...aliases],
  layout: { regionId },
}));

export const oceaniaMapQuiz: Quiz = {
  id: 'oceania-map',
  title: 'Countries of Oceania',
  description: 'Type a country name and watch it fill in. Can you get all 6?',
  timeLimitSec: 180,
  board: { type: 'map', geo: 'oceania' },
  answers,
};
