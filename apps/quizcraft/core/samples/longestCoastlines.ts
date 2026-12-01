import type { Quiz, QuizAnswer } from '../quiz';

// Top 30 countries by total coastline length (km, approximate)
const RAW: [string, ...string[]][] = [
  ['Canada',            'CA'],
  ['Indonesia',         'Republic of Indonesia'],
  ['Russia',            'Russian Federation'],
  ['Philippines'],
  ['Japan'],
  ['Australia'],
  ['Norway'],
  ['United States',     'USA', 'America'],
  ['New Zealand'],
  ['China'],
  ['Greece'],
  ['United Kingdom',    'UK', 'Britain', 'Great Britain'],
  ['Mexico'],
  ['Papua New Guinea',  'PNG'],
  ['Brazil'],
  ['Denmark'],
  ['India'],
  ['Chile'],
  ['Madagascar'],
  ['Malaysia'],
  ['Turkey',            'Türkiye'],
  ['Italy'],
  ['France'],
  ['Portugal'],
  ['Iceland'],
  ['Vietnam'],
  ['Finland'],
  ['Sweden'],
  ['South Korea',       'Korea'],
  ['Japan'],
];

// deduplicate Japan (appears twice in source data - remove duplicate)
const DEDUPED = RAW.filter((row, i) => RAW.findIndex(r => r[0] === row[0]) === i);

const answers: QuizAnswer[] = DEDUPED.map(([name, ...aliases], i) => ({
  id: `coastline-${i + 1}`,
  display: name,
  accept: [name, ...aliases],
}));

export const longestCoastlinesQuiz: Quiz = {
  id: 'longest-coastlines',
  title: 'Countries with the Longest Coastlines',
  description: 'Name the 29 countries with the longest coastlines in the world. Ranked by total coastline length.',
  timeLimitSec: 480,
  board: { type: 'list' },
  answers,
};
