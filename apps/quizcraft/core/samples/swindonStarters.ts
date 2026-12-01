import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Connor Ripley',             'Ripley'],
  ['Lewis Ward',                'Ward'],
  ['Will Wright',               'Wright', 'William Wright'],
  ['Jamie Knight-Lebel',        'Knight-Lebel', 'Knight Lebel'],
  ['Finley Munroe',             'Munroe'],
  ['Jake Batty',                'Batty'],
  ['Joel McGregor',             'McGregor'],
  ['Filozofe Mabete',           'Mabete'],
  ['Tom Wilson-Brown',          'Wilson-Brown', 'Wilson Brown', 'Thomas Wilson-Brown'],
  ['Billy Kirkman',             'Kirkman'],
  ['Ryan Tafazolli',            'Tafazolli'],
  ['Gavin Kilkenny',            'Kilkenny'],
  ['Darren Oldaker',            'Oldaker'],
  ['Tom Nichols',               'Nichols'],
  ['Joe Snowdon',               'Snowdon'],
  ['James Ball',                'Ball'],
  ['Ollie Clarke',              'Clarke'],
  ['Aidan Borland',             'Borland'],
  ['Daniel Butterworth',        'Butterworth'],
  ['Adam Murphy',               'Murphy'],
  ['Paul Glatzel',              'Glatzel'],
  ['Aaron Drinan',              'Drinan'],
  ['Ollie Palmer',              'Palmer'],
  ['Billy Bodin',               'Bodin'],
  ['Tom Nichols',               'Nichols'],
  ['Junior Hoilett',            'Hoilett'],
  ['Jake Tabor',                'Tabor'],
  ['Michael Olakigbe',          'Olakigbe'],
  ['Fletcher Holman',           'Holman'],
  ['James Scanlon',             'Scanlon'],
  ['Princewill Ehibhatiomhan',  'Ehibhatiomhan', 'Princewill'],
  ['Harry Smith',               'Smith'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `swi-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const swindonStartersQuiz: Quiz = {
  id: 'swindon-starters-2526',
  title: 'Swindon Town 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Swindon Town in the 2025/26 League Two season.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
