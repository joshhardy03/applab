import type { Quiz, QuizAnswer } from '../quiz';

// Images served locally from /images/wiki/ (downloaded to server via scripts/download-images.sh)
const wp = (filename: string) =>
  `/images/wiki/${decodeURIComponent(filename)}`;
const commons = (filename: string) =>
  `/images/wiki/${decodeURIComponent(filename)}`;

// [id, displayName, imageUrl, ...aliases]
// Tiers are EXCLUSIVE — Easy, Medium, Hard use completely separate brand pools.
const RAW: [string, string, string, ...string[]][] = [
  // ── Tier 1 EASY — household names everyone recognises ────────────────────
  ['apple',     'Apple',          commons('Apple_logo_black.svg')],
  ['google',    'Google',         commons('Google_2015_logo.svg')],
  ['amazon',    'Amazon',         commons('Amazon_logo.svg')],
  ['microsoft', 'Microsoft',      commons('Microsoft_logo_%282012%29.svg')],
  ['nike',      'Nike',           commons('Logo_NIKE.svg')],
  ['coca-cola', 'Coca-Cola',      commons('Coca-Cola_logo.svg'),        'Coke'],
  ['mcdonalds', "McDonald's",     commons('McDonald%27s_Golden_Arches.svg'), 'McDonalds'],
  ['youtube',   'YouTube',        commons('YouTube_full-color_icon_%282017%29.svg')],
  ['netflix',   'Netflix',        commons('Netflix_2015_logo.svg')],
  ['samsung',   'Samsung',        commons('Samsung_Logo.svg')],
  ['toyota',    'Toyota',         commons('Toyota_carlogo.svg')],
  ['bmw',       'BMW',            commons('BMW.svg')],
  ['disney',    'Disney',         wp('Disney%2B_logo.svg'),             'Disney+'],
  ['lego',      'LEGO',           commons('LEGO_logo.svg'),             'Lego'],
  ['meta',      'Meta',           commons('Meta_Platforms_Inc._logo.svg'), 'Facebook'],
  ['adidas',    'Adidas',         commons('Adidas_Logo.svg')],
  ['mercedes',  'Mercedes-Benz',  commons('Mercedes-Logo.svg'),         'Mercedes'],
  ['pepsi',     'Pepsi',          wp('Pepsi_logo_2014.svg')],
  ['instagram', 'Instagram',      commons('Instagram_icon.png')],
  ['spotify',   'Spotify',        commons('Spotify_logo_without_text.svg')],
  // ── Tier 2 MEDIUM — well-known but logo less instantly obvious ────────────
  ['tesla',      'Tesla',       commons('Tesla_logo.png')],
  ['intel',      'Intel',       commons('Intel_logo_%282006-2020%29.svg')],
  ['starbucks',  'Starbucks',   wp('Starbucks_Corporation_Logo_2011.svg')],
  ['airbnb',     'Airbnb',      commons('Airbnb_Logo_B%C3%A9lo.svg')],
  ['uber',       'Uber',        wp('Uber_logo_2018.png')],
  ['linkedin',   'LinkedIn',    commons('LinkedIn_logo_initials.png')],
  ['mastercard', 'Mastercard',  commons('MasterCard_Logo.svg'),          'Master Card'],
  ['visa',       'Visa',        wp('Visa_Logo.png')],
  ['paypal',     'PayPal',      commons('PayPal.svg'),                   'Pay Pal'],
  ['x-twitter',  'X',          commons('X_logo_2023_original.svg'),      'Twitter'],
  ['snapchat',   'Snapchat',    commons('Snapchat_icon.svg')],
  ['tiktok',     'TikTok',      commons('TikTok_icon.svg'),              'Tik Tok'],
  // ── Tier 3 HARD — specialist / less mainstream logos ─────────────────────
  ['adobe',      'Adobe',       commons('Adobe_Systems_logo_and_wordmark.svg')],
  ['nvidia',     'Nvidia',      commons('Nvidia_logo.svg'),              'NVIDIA'],
  ['audi',       'Audi',        commons('Audi-Logo_2016.svg')],
  ['volkswagen', 'Volkswagen',  commons('Volkswagen_logo_2019.svg'),     'VW'],
  ['ibm',        'IBM',         commons('IBM_logo.svg')],
  ['hp',         'HP',          commons('HP_logo_2012.svg'),             'Hewlett-Packard', 'Hewlett Packard'],
  ['cisco',      'Cisco',       commons('Cisco_logo_blue_2016.svg')],
  ['shell',      'Shell',       wp('Shell_logo.svg')],
  ['ikea',       'IKEA',        commons('Ikea_logo.svg'),                'Ikea'],
  ['puma',       'Puma',        commons('Puma_logo_text.svg')],
  ['oracle',     'Oracle',      commons('Oracle_logo.svg')],
  ['amd',        'AMD',         commons('AMD_Logo.svg')],
];

const EASY_IDS   = RAW.slice(0,  20).map(([id]) => id);
const MEDIUM_IDS = RAW.slice(20, 32).map(([id]) => id);
// Hard uses slice 32+ (no answerIds = all answers — but we only add tier-3 IDs here)
const HARD_IDS   = RAW.slice(32).map(([id]) => id);

const answers: QuizAnswer[] = RAW.map(([id, name, imageUrl, ...aliases]) => ({
  id,
  display: name,
  accept: [name, ...aliases],
  layout: { imageUrl },
}));

export const brandLogosQuiz: Quiz = {
  id: 'brand-logos',
  title: 'Guess the Brand Logo',
  description: 'Recognise the logo and type the brand name. Different logos appear each game.',
  timeLimitSec: 300,
  board: { type: 'image-grid', columns: 6, showImages: true },
  answers,
  levels: [
    {
      id: 'easy',
      label: 'Easy',
      emoji: '🟢',
      description: '12 logos from the world\'s most recognisable household brands.',
      answerIds: EASY_IDS,
      pickCount: 12,
    },
    {
      id: 'medium',
      label: 'Medium',
      emoji: '🟡',
      description: '10 logos from well-known tech, finance and lifestyle brands — different each time.',
      answerIds: MEDIUM_IDS,
      pickCount: 10,
    },
    {
      id: 'hard',
      label: 'Hard',
      emoji: '🔴',
      description: '10 logos from specialist and enterprise brands — none from Easy or Medium.',
      answerIds: HARD_IDS,
      pickCount: 10,
    },
  ],
};
