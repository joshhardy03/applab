import type { Quiz, QuizAnswer } from '../quiz';

// Tiers are EXCLUSIVE — each difficulty level draws from a completely different
// pool of countries, so you never see the same flags across difficulty levels.

// [iso2, displayName, ...aliases]
const EASY_RAW: [string, string, ...string[]][] = [
  ['us', 'United States', 'USA', 'America'],
  ['gb', 'United Kingdom', 'UK', 'Britain', 'Great Britain', 'England'],
  ['fr', 'France'],
  ['de', 'Germany'],
  ['jp', 'Japan'],
  ['ca', 'Canada'],
  ['au', 'Australia'],
  ['it', 'Italy'],
  ['es', 'Spain'],
  ['br', 'Brazil'],
  ['cn', 'China'],
  ['in', 'India'],
  ['mx', 'Mexico'],
  ['kr', 'South Korea', 'Korea'],
  ['ru', 'Russia'],
  ['tr', 'Turkey', 'Türkiye'],
  ['sa', 'Saudi Arabia'],
  ['nl', 'Netherlands', 'Holland'],
  ['ch', 'Switzerland'],
  ['se', 'Sweden'],
];

const MEDIUM_RAW: [string, string, ...string[]][] = [
  ['no', 'Norway'],
  ['dk', 'Denmark'],
  ['fi', 'Finland'],
  ['pl', 'Poland'],
  ['gr', 'Greece'],
  ['ie', 'Ireland'],
  ['at', 'Austria'],
  ['pt', 'Portugal'],
  ['nz', 'New Zealand'],
  ['za', 'South Africa'],
  ['eg', 'Egypt'],
  ['ar', 'Argentina'],
  ['ua', 'Ukraine'],
  ['pk', 'Pakistan'],
  ['ng', 'Nigeria'],
  ['vn', 'Vietnam'],
  ['ph', 'Philippines'],
  ['th', 'Thailand'],
  ['sg', 'Singapore'],
  ['id', 'Indonesia'],
];

const HARD_RAW: [string, string, ...string[]][] = [
  ['kz', 'Kazakhstan'],
  ['ve', 'Venezuela'],
  ['dz', 'Algeria'],
  ['et', 'Ethiopia', 'Abyssinia'],
  ['bd', 'Bangladesh'],
  ['co', 'Colombia'],
  ['ro', 'Romania', 'Rumania'],
  ['cz', 'Czech Republic', 'Czechia'],
  ['hu', 'Hungary'],
  ['il', 'Israel'],
  ['my', 'Malaysia'],
  ['mm', 'Myanmar', 'Burma'],
  ['af', 'Afghanistan'],
  ['pe', 'Peru'],
  ['tz', 'Tanzania'],
  ['gh', 'Ghana'],
  ['sn', 'Senegal'],
  ['ma', 'Morocco'],
  ['ao', 'Angola'],
  ['mz', 'Mozambique'],
  ['ug', 'Uganda'],
  ['zw', 'Zimbabwe'],
  ['cm', 'Cameroon'],
  ['ci', 'Ivory Coast', "Cote d'Ivoire", 'Cote dIvoire'],
  ['ec', 'Ecuador'],
  ['bo', 'Bolivia'],
  ['py', 'Paraguay'],
  ['uy', 'Uruguay'],
  ['np', 'Nepal'],
  ['lk', 'Sri Lanka', 'Ceylon'],
  ['kh', 'Cambodia', 'Kampuchea'],
  ['la', 'Laos'],
  ['om', 'Oman'],
  ['qa', 'Qatar'],
  ['ae', 'United Arab Emirates', 'UAE'],
  ['jo', 'Jordan'],
  ['by', 'Belarus', 'Belorussia'],
  ['hr', 'Croatia'],
  ['rs', 'Serbia'],
  ['ge', 'Georgia'],
];

function makeAnswers(raw: [string, string, ...string[]][]): QuizAnswer[] {
  return raw.map(([iso, name, ...aliases]) => ({
    id: iso,
    display: name,
    accept: [name, ...aliases],
    layout: { imageUrl: `/images/flags/${iso}.png` },
  }));
}

const answers: QuizAnswer[] = [
  ...makeAnswers(EASY_RAW),
  ...makeAnswers(MEDIUM_RAW),
  ...makeAnswers(HARD_RAW),
];

const EASY_IDS   = EASY_RAW.map(([iso]) => iso);
const MEDIUM_IDS = MEDIUM_RAW.map(([iso]) => iso);
const HARD_IDS   = HARD_RAW.map(([iso]) => iso);

export const worldFlagsQuiz: Quiz = {
  id: 'world-flags',
  title: 'Flags of the World',
  description: 'All flags are shown — type the country name to tick each one off. Different flags every game.',
  timeLimitSec: 480,
  board: { type: 'image-grid', columns: 5, showImages: true },
  answers,
  levels: [
    {
      id: 'easy',
      label: 'Easy',
      emoji: '🟢',
      description: '15 flags from the 20 most recognisable nations (G7 + major powers).',
      answerIds: EASY_IDS,
      pickCount: 15,
    },
    {
      id: 'medium',
      label: 'Medium',
      emoji: '🟡',
      description: '15 flags from 20 well-known countries — none that appear in Easy.',
      answerIds: MEDIUM_IDS,
      pickCount: 15,
    },
    {
      id: 'hard',
      label: 'Hard',
      emoji: '🔴',
      description: '20 flags from 40 lesser-known nations — none that appear in Easy or Medium.',
      answerIds: HARD_IDS,
      pickCount: 20,
    },
  ],
};
