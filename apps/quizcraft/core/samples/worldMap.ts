/**
 * Countries of Europe — a `map` quiz.
 * Each answer's layout.regionId matches a Feature id in the 'europe' GeoJSON collection.
 */
import type { Quiz, QuizAnswer } from '../quiz';

// [regionId, display name, ...aliases]
const RAW: [string, string, ...string[]][] = [
  ['ALB', 'Albania'],
  ['AUT', 'Austria'],
  ['BLR', 'Belarus'],
  ['BEL', 'Belgium'],
  ['BIH', 'Bosnia and Herzegovina', 'Bosnia', 'Herzegovina'],
  ['BGR', 'Bulgaria'],
  ['HRV', 'Croatia'],
  ['CYP', 'Cyprus'],
  ['CZE', 'Czech Republic', 'Czechia', 'Czech'],
  ['DNK', 'Denmark'],
  ['EST', 'Estonia'],
  ['FIN', 'Finland'],
  ['FRA', 'France'],
  ['DEU', 'Germany'],
  ['GRC', 'Greece'],
  ['HUN', 'Hungary'],
  ['ISL', 'Iceland'],
  ['IRL', 'Ireland'],
  ['ITA', 'Italy'],
  ['LVA', 'Latvia'],
  ['LTU', 'Lithuania'],
  ['LUX', 'Luxembourg'],
  ['MKD', 'North Macedonia', 'Macedonia'],
  ['MDA', 'Moldova'],
  ['MNE', 'Montenegro'],
  ['NLD', 'Netherlands', 'Holland'],
  ['NOR', 'Norway'],
  ['POL', 'Poland'],
  ['PRT', 'Portugal'],
  ['ROU', 'Romania'],
  ['RUS', 'Russia'],
  ['SRB', 'Serbia'],
  ['SVK', 'Slovakia'],
  ['SVN', 'Slovenia'],
  ['ESP', 'Spain'],
  ['SWE', 'Sweden'],
  ['CHE', 'Switzerland'],
  ['GBR', 'United Kingdom', 'UK', 'Britain', 'England'],
  ['UKR', 'Ukraine'],
];

const answers: QuizAnswer[] = RAW.map(([regionId, name, ...aliases]) => ({
  id: regionId,
  display: name,
  accept: [name, ...aliases],
  layout: { regionId },
}));

export const europeMapQuiz: Quiz = {
  id: 'europe-map',
  title: 'Countries of Europe',
  description: 'Type a country name and watch it fill in on the map. How many can you get?',
  timeLimitSec: 720,
  board: { type: 'map', geo: 'europe' },
  answers,
};
