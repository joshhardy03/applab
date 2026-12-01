/**
 * Longest Rivers in the World — name the 30 longest rivers.
 */
import type { Quiz } from '../quiz';

// [river name, ...aliases]
const RAW: [string, ...string[]][] = [
  ['Nile', 'River Nile'],
  ['Amazon'],
  ['Yangtze', 'Chang Jiang'],
  ['Mississippi', 'Mississippi River'],
  ['Yenisei'],
  ['Yellow River', 'Huang He'],
  ['Ob'],
  ['Congo', 'Zaire River'],
  ['Amur'],
  ['Lena'],
  ['Mekong'],
  ['Mackenzie'],
  ['Niger'],
  ['Murray-Darling', 'Murray', 'Darling'],
  ['Volga'],
  ['Shatt al-Arab', 'Euphrates-Tigris'],
  ['Zambezi'],
  ['Tocantins'],
  ['Ural'],
  ['Ganges', 'Ganga'],
  ['Indus'],
  ['Syr Darya'],
  ['Salween', 'Nu River'],
  ['Irrawaddy'],
  ['Tigris'],
  ['Euphrates'],
  ['Colorado'],
  ['Danube'],
  ['Rhine'],
  ['Okavango'],
];

export const longestRiversQuiz: Quiz = {
  id: 'longest-rivers',
  title: 'Longest Rivers in the World',
  description: 'Can you name the 30 longest rivers on Earth?',
  timeLimitSec: 420,
  board: { type: 'list' },
  answers: RAW.map(([display, ...aliases]) => ({
    id: display.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    display,
    accept: [display, ...aliases],
  })),
};
