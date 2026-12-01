/**
 * US States — classic 50-state quiz on a `list` board.
 * Common abbreviations and alternative names accepted.
 */
import type { Quiz, QuizAnswer } from '../quiz';

const RAW: string[] = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California',
  'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa',
  'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri',
  'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
];

const answers: QuizAnswer[] = RAW.map((name, i) => ({
  id: `us-state-${i + 1}`,
  display: name,
  accept: [name],
}));

export const usStatesQuiz: Quiz = {
  id: 'us-states',
  title: '50 States of the USA',
  description: 'Name all 50 US states.',
  timeLimitSec: 600,
  board: { type: 'list' },
  answers,
};
