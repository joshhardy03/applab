import type { Quiz, QuizAnswer, QuizLevel } from '../quiz';

const wp = (filename: string) => `/images/wiki/${filename}`;

// [id, display name, accept[], imageFile]
type RawEntry = [string, string, string[], string];

// Modern presidents (most recognizable)
const EASY_RAW: RawEntry[] = [
  ['biden',    'Joe Biden',          ['Biden'],                   'Joe_Biden_presidential_portrait.jpg'],
  ['trump',    'Donald Trump',       ['Trump'],                   'Official_Portrait_of_President_Donald_Trump_(2017).jpg'],
  ['obama',    'Barack Obama',       ['Obama'],                   'Official_portrait_of_Barack_Obama.jpg'],
  ['bush-w',   'George W. Bush',     ['George Bush', 'Bush Jr'], 'George-W-Bush.jpeg'],
  ['clinton',  'Bill Clinton',       ['Clinton', 'William Clinton'], 'Bill_Clinton.jpg'],
  ['bush-sr',  'George H.W. Bush',   ['Bush Sr', 'George Bush Sr'], 'George_H._W._Bush_official_portrait_(cropped).jpg'],
  ['reagan',   'Ronald Reagan',      ['Reagan'],                  'Official_Portrait_of_President_Reagan_1981.jpg'],
  ['carter',   'Jimmy Carter',       ['Carter', 'James Carter'],  'JimmyCarterPortrait2.jpg'],
  ['ford',     'Gerald Ford',        ['Ford', 'Jerry Ford'],      'Gerald_Ford.jpg'],
  ['nixon',    'Richard Nixon',      ['Nixon'],                   'Richard_M._Nixon,_ca._1935_-_1982_-_NARA_-_530679.jpg'],
];

// Mid-century presidents (1933–1969)
const MEDIUM_RAW: RawEntry[] = [
  ['lbj',      'Lyndon B. Johnson',  ['Lyndon Johnson', 'LBJ'],   '37_Lyndon_Johnson_3x4.jpg'],
  ['jfk',      'John F. Kennedy',    ['Kennedy', 'JFK'],          'John_F._Kennedy,_White_House_photo_portrait,_looking_up.jpg'],
  ['ike',      'Dwight Eisenhower',  ['Eisenhower', 'Ike'],       'Dwight_D._Eisenhower,_official_photo_portrait,_May_29,_1959.jpg'],
  ['truman',   'Harry Truman',       ['Truman', 'Harry S Truman'],'Harry_S_Truman,_bw_half-length_photo_portrait,_facing_front,_1945.jpg'],
  ['fdr',      'Franklin Roosevelt', ['FDR', 'Franklin D Roosevelt', 'Franklin Delano Roosevelt'], 'FDR_in_1933.jpg'],
  ['hoover',   'Herbert Hoover',     ['Hoover'],                  'Herbert_Hoover_-_NARA_-_532049.jpg'],
  ['coolidge', 'Calvin Coolidge',    ['Coolidge'],                'Calvin_Coolidge,_photo_portrait.jpg'],
  ['harding',  'Warren Harding',     ['Warren G Harding', 'Harding'], 'Warren_G_Harding-Harris_&_Ewing.jpg'],
  ['wilson',   'Woodrow Wilson',     ['Wilson'],                  'President_Woodrow_Wilson_portrait_December_2_1912.jpg'],
  ['taft',     'William Howard Taft',['Taft', 'William Taft'],   'William_Howard_Taft_-_Harris_&_Ewing.jpg'],
];

// Earlier presidents (harder to identify by photo)
const HARD_RAW: RawEntry[] = [
  ['teddy',    'Theodore Roosevelt', ['Teddy Roosevelt', 'Theodore Roosevelt 1904'], 'President_Theodore_Roosevelt,_1904.jpg'],
  ['mckinley', 'William McKinley',   ['McKinley'],                'William_McKinley_-_NARA_-_518136.jpg'],
  ['cleveland','Grover Cleveland',   ['Cleveland'],               'Grover_Cleveland_-_NARA_-_518139.jpg'],
  ['b-harrison','Benjamin Harrison', ['Harrison', 'Ben Harrison'],'Benjamin_Harrison,_President_of_the_United_States,_1889_portrait_(cropped).jpg'],
  ['arthur',   'Chester Arthur',     ['Chester A Arthur'],        'Chester_A._Arthur_(1881-1885).jpg'],
  ['garfield', 'James Garfield',     ['Garfield'],                'James_Abram_Garfield,_photo_portrait_seated.jpg'],
  ['hayes',    'Rutherford Hayes',   ['Rutherford B Hayes'],      'President_Rutherford_Hayes_1870_-_1880.jpg'],
  ['grant',    'Ulysses Grant',      ['Ulysses S Grant'],         'Ulysses_S_Grant_by_Brady_c1870-restored.jpg'],
  ['a-johnson','Andrew Johnson',     ['Johnson', 'Andrew Johnson 17th'], 'Andrew_Johnson_photo_portrait_head_and_shoulders,_c1860-1865-Edit1.jpg'],
  ['lincoln',  'Abraham Lincoln',    ['Lincoln', 'Abe Lincoln'],  'Abraham_Lincoln_November_1863.jpg'],
];

function makeAnswers(raw: RawEntry[]): QuizAnswer[] {
  return raw.map(([id, display, extras, imageFile]) => ({
    id,
    display,
    accept: [display, ...extras],
    layout: { imageUrl: wp(imageFile) },
  }));
}

const allAnswers = makeAnswers([...EASY_RAW, ...MEDIUM_RAW, ...HARD_RAW]);

const EASY_IDS   = EASY_RAW.map(([id]) => id);
const MEDIUM_IDS = MEDIUM_RAW.map(([id]) => id);
const HARD_IDS   = HARD_RAW.map(([id]) => id);

const levels: QuizLevel[] = [
  {
    id: 'easy',
    label: 'Easy',
    emoji: '🟢',
    description: 'Modern presidents from 1969–present',
    answerIds: EASY_IDS,
    pickCount: 8,
  },
  {
    id: 'medium',
    label: 'Medium',
    emoji: '🟡',
    description: 'Mid-century presidents from 1913–1969',
    answerIds: MEDIUM_IDS,
    pickCount: 8,
  },
  {
    id: 'hard',
    label: 'Hard',
    emoji: '🔴',
    description: '19th-century presidents — can you recognise them?',
    answerIds: HARD_IDS,
    pickCount: 8,
  },
];

export const usPresidentsQuiz: Quiz = {
  id: 'us-presidents',
  title: 'US Presidents by Photo',
  description: 'Identify US presidents from their official portraits. Random selection each round.',
  timeLimitSec: 240,
  board: { type: 'image-grid', columns: 4, showImages: true },
  answers: allAnswers,
  levels,
};
