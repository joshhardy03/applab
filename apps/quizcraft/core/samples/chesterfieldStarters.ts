import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Zach Hemming',              'Hemming'],
  ['Ryan Boot',                 'Boot'],
  ['Kyle McFadzean',            'McFadzean'],
  ['Chey Dunkley',              'Dunkley'],
  ['Sil Swinkels',              'Swinkels'],
  ['Janoi Donacien',            'Donacien'],
  ['Lewis Gordon',              'Gordon'],
  ['Sam Curtis',                'Curtis'],
  ['Devan Tanton',              'Tanton'],
  ['Vontae Daley-Campbell',     'Daley-Campbell', 'Daley Campbell'],
  ['Adam Lewis',                'Lewis'],
  ['Malik Owolabi-Belewu',      'Owolabi-Belewu', 'Owolabi Belewu'],
  ['Jamie Grimes',              'Grimes'],
  ['Tom Pearce',                'Pearce'],
  ['Tom Naylor',                'Naylor'],
  ['Ryan Stirk',                'Stirk'],
  ['Liam Mandeville',           'Mandeville'],
  ['Dylan Duffy',               'Duffy'],
  ['Ronan Darcy',               'Darcy'],
  ['John Fleck',                'Fleck'],
  ['Sammy Braybrooke',          'Braybrooke'],
  ['Luke Butterfield',          'Butterfield'],
  ['Matt Dibley-Dias',          'Dibley-Dias', 'Dibley Dias'],
  ['Lee Bonis',                 'Bonis'],
  ['Dilan Markanday',           'Markanday'],
  ['Armando Dobra',             'Dobra'],
  ['James Berry',               'Berry'],
  ['Will Grigg',                'Grigg'],
  ['Will Dickson',              'Dickson'],
  ['Freddie Ladapo',            'Ladapo'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `ches-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const chesterfieldStartersQuiz: Quiz = {
  id: 'chesterfield-starters-2526',
  title: 'Chesterfield 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Chesterfield in the 2025/26 League Two season.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
