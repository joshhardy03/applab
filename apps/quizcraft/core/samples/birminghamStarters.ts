import type { Quiz, QuizAnswer } from '../quiz';

// [display, ...extra aliases] — last name always accepted; normalize() strips accents
const RAW: [string, ...string[]][] = [
  ['James Beadle',          'Beadle'],
  ['Ryan Allsop',           'Allsop'],
  ['Christoph Klarer',      'Klarer'],
  ['Eiran Cashin',          'Cashin'],
  ['Bright Osayi-Samuel',   'Osayi-Samuel', 'Osayi Samuel'],
  ['Ethan Laird',           'Laird'],
  ['Phil Neumann',          'Neumann'],
  ['Alex Cochrane',         'Cochrane'],
  ['Kai Wagner',            'Wagner'],
  ['Alfons Sampsted',       'Sampsted'],
  ['Jonathan Panzo',        'Panzo'],
  ['Jack Robinson',         'Robinson'],
  ['Tommy Doyle',           'Doyle'],
  ['Jhon Solís',            'Solis', 'Jhon Solis'],
  ['Marc Leonard',          'Leonard'],
  ['Seung-ho Paik',         'Paik', 'Paik Seung-ho', 'Seungho Paik'],
  ['Tomoki Iwata',          'Iwata'],
  ['Kanya Fujimoto',        'Fujimoto'],
  ['Willum Willumsson',     'Willumsson', 'Thor Willumsson', 'Willum Thor'],
  ['Jay Stansfield',        'Stansfield'],
  ['Ibrahim Osman',         'Osman'],
  ['Carlos Vicente',        'Vicente'],
  ['August Priske',         'Priske'],
  ['Lewis Koumas',          'Koumas'],
  ['Patrick Roberts',       'Roberts'],
  ['Demarai Gray',          'Gray'],
  ['Kyogo Furuhashi',       'Kyogo', 'Furuhashi'],
  ['Marvin Ducksch',        'Ducksch'],
  ['Lyndon Dykes',          'Dykes'],
  ['Keshi Anderson',        'Anderson'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `bfc-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const birminghamStartersQuiz: Quiz = {
  id: 'birmingham-starters-2526',
  title: 'Birmingham City 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Birmingham City in the 2025/26 Championship season.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
