import type { Quiz, QuizAnswer } from '../quiz';

const RAW: [string, ...string[]][] = [
  ['Arthur Okonkwo',        'Okonkwo'],
  ['Callum Burton',         'Burton'],
  ['Danny Ward',            'Ward'],
  ['Max Cleworth',          'Cleworth'],
  ['Dominic Hyam',          'Hyam'],
  ['Callum Doyle',          'Doyle'],
  ['Dan Scarr',             'Scarr'],
  ['Issa Kaboré',           'Kabore', 'Issa Kabore'],
  ['Lewis Brunt',           'Brunt'],
  ['Liberato Cacace',       'Cacace'],
  ['George Dobson',         'Dobson'],
  ['Josh Windass',          'Windass'],
  ["Lewis O'Brien",         "O'Brien", 'O Brien', 'Lewis OBrien'],
  ['Matty James',           'James'],
  ['George Thomason',       'Thomason'],
  ['Nathan Broadhead',      'Broadhead'],
  ['Ryan Longman',          'Longman'],
  ['Oliver Rathbone',       'Rathbone'],
  ['Ben Sheaf',             'Sheaf'],
  ['Ryan Barnett',          'Barnett'],
  ['Sam Smith',             'Smith'],
  ['Kieffer Moore',         'Moore'],
];

const answers: QuizAnswer[] = RAW.map(([display, ...aliases], i) => ({
  id: `wrx-${i + 1}`,
  display,
  accept: [display, ...aliases],
}));

export const wrexhamStartersQuiz: Quiz = {
  id: 'wrexham-starters-2526',
  title: 'Wrexham AFC 2025/26 Starters',
  description: 'Name every player who started 5+ matches for Wrexham in the 2025/26 Championship season.',
  timeLimitSec: 360,
  board: { type: 'list' },
  answers,
};
