import type { Quiz, QuizAnswer, QuizLevel } from '../quiz';

const wp = (filename: string) => `/images/wiki/${filename}`;

// [id, display title, accept[], imageFile]
type RawEntry = [string, string, string[], string];

const EASY_RAW: RawEntry[] = [
  ['lion-king',      'The Lion King',                  ['Lion King'],         'The_Lion_King_poster.jpg'],
  ['titanic',        'Titanic',                        ['Titanic 1997'],      'Titanic_(1997_film)_poster.jpg'],
  ['jurassic-park',  'Jurassic Park',                  ['JP'],                'Jurassic_Park_poster.jpg'],
  ['forrest-gump',   'Forrest Gump',                   [],                    'Forrest_Gump_poster.jpg'],
  ['toy-story',      'Toy Story',                      [],                    'Toy_Story.jpg'],
  ['the-matrix',     'The Matrix',                     ['Matrix'],            'The_Matrix_Poster.jpg'],
  ['shrek',          'Shrek',                          [],                    'Shrek.jpg'],
  ['finding-nemo',   'Finding Nemo',                   ['Nemo'],              'Finding_Nemo.jpg'],
  ['dark-knight',    'The Dark Knight',                ['Dark Knight'],       'The_Dark_Knight_(film)_poster.jpg'],
  ['frozen',         'Frozen',                         ['Frozen 2013'],       'Frozen_(2013_film)_poster.jpg'],
  ['home-alone',     'Home Alone',                     [],                    'Home_Alone.jpg'],
  ['gladiator',      'Gladiator',                      [],                    'Gladiator_(2000_film_poster).jpg'],
  ['back-to-future', 'Back to the Future',             ['Back to the Future 1985', 'BTTF'], 'Back_to_the_Future_(1985)_theatrical_poster.jpg'],
  ['pulp-fiction',   'Pulp Fiction',                   [],                    'Pulp_Fiction_(1994)_poster.jpg'],
  ['terminator-2',   'Terminator 2',                   ['T2', 'Terminator 2 Judgment Day'], 'Terminator2poster.jpg'],
  ['star-wars',      'Star Wars',                      ['Star Wars A New Hope', 'A New Hope'], 'Star_Wars_Episode_IV-_A_New_Hope_(1977)_theatrical_poster.jpg'],
  ['harry-potter-1', 'Harry Potter and the Philosopher\'s Stone', ["Harry Potter and the Sorcerer's Stone", 'Philosopher\'s Stone', "Sorcerer's Stone", 'Harry Potter 1'], 'HarryPotterPhilosophersstonemovieposter.jpg'],
  ['spider-man-02',  'Spider-Man',                     ['Spiderman', 'Spider Man 2002'], 'Spider-Man_Poster_2002.jpg'],
  ['aladdin',        'Aladdin',                        ['Aladdin 1992'],      'Aladdin_(1992_Disney_film)_poster.jpg'],
  ['avengers-eg',    'Avengers: Endgame',              ['Endgame', 'Avengers Endgame'], 'Avengers_Endgame_poster.jpg'],
];

const MEDIUM_RAW: RawEntry[] = [
  ['fight-club',       'Fight Club',                   [],                    'Fight_Club_poster.jpg'],
  ['inception',        'Inception',                    [],                    'Inception_(2010)_theatrical_poster.jpg'],
  ['interstellar',     'Interstellar',                 [],                    'Interstellar_film_poster.jpg'],
  ['shawshank',        'The Shawshank Redemption',     ['Shawshank Redemption', 'Shawshank'], 'Shawshank_redemption_ver1.jpg'],
  ['goodfellas',       'Goodfellas',                   ['Good Fellas'],       'Goodfellas.jpg'],
  ['schindlers-list',  "Schindler's List",             ['Schindlers List'],   "Schindler's_List_movie.jpg"],
  ['silence-lambs',    'The Silence of the Lambs',     ['Silence of the Lambs'], 'The_Silence_of_the_Lambs_poster.jpg'],
  ['saving-ryan',      'Saving Private Ryan',          ['Private Ryan'],      'Saving_private_ryan_us_release_poster.jpg'],
  ['no-country',       'No Country for Old Men',       [],                    'No_Country_for_Old_Men_poster.jpg'],
  ['american-beauty',  'American Beauty',              [],                    'American_beauty_poster.jpg'],
  ['truman-show',      'The Truman Show',              ['Truman Show'],       'The_Truman_Show_film_poster.jpg'],
  ['good-will',        'Good Will Hunting',            ['Will Hunting'],      'Good_Will_Hunting.jpg'],
  ['se7en',            'Se7en',                        ['Seven', 'Se 7 en'],  'Se7en_movie.jpg'],
  ['beautiful-mind',   'A Beautiful Mind',             ['Beautiful Mind'],    'A_Beautiful_Mind_Poster.jpg'],
  ['black-swan',       'Black Swan',                   [],                    'Black_Swan_poster.jpg'],
  ['whiplash',         'Whiplash',                     [],                    'Whiplash_(2013_film)_poster.jpg'],
  ['mad-max-fury',     'Mad Max: Fury Road',           ['Mad Max Fury Road', 'Fury Road'], 'Mad_max_fury_road.jpg'],
  ['budapest-hotel',   'The Grand Budapest Hotel',     ['Grand Budapest Hotel', 'Grand Budapest'], 'The_Grand_Budapest_Hotel_(2014)_poster.jpg'],
  ['social-network',   'The Social Network',           ['Social Network'],    'Social_Network_film_poster.jpg'],
  ['memento',          'Memento',                      [],                    'Momento_movieposter.jpg'],
];

const HARD_RAW: RawEntry[] = [
  ['mulholland',       'Mulholland Drive',             ['Mulholland Dr'],     'Mulholland_Drive_(film).jpg'],
  ['there-will-blood', 'There Will Be Blood',          ['There Will Be Blood 2007'], 'There_Will_Be_Blood_poster.jpg'],
  ['drive-2011',       'Drive',                        ['Drive 2011'],        'Drive_2011_film_poster.jpg'],
  ['ex-machina',       'Ex Machina',                   [],                    'Ex_Machina_(film)_poster.jpg'],
  ['moonlight',        'Moonlight',                    ['Moonlight 2016'],    'Moonlight_(2016_film)_poster.jpg'],
  ['hereditary',       'Hereditary',                   [],                    'Hereditary_(film).png'],
  ['parasite',         'Parasite',                     ['Parasite 2019'],     'Parasite_(2019_film)_poster.png'],
  ['midsommar',        'Midsommar',                    [],                    'Midsommar_poster.jpg'],
  ['annihilation',     'Annihilation',                 [],                    'Annihilation_(film)_poster.jpg'],
  ['roma',             'Roma',                         ['Roma 2018'],         'Roma_(2018_film).png'],
  ['the-favourite',    'The Favourite',                ['Favourite'],         'The_Favourite_(film)_poster.jpg'],
  ['blade-runner-49',  'Blade Runner 2049',            ['Blade Runner 2049', 'BR2049'], 'Blade_Runner_2049_poster.jpg'],
  ['tree-of-life',     'The Tree of Life',             ['Tree of Life'],      'Tree_of_life_movie.jpg'],
  ['birdman',          'Birdman',                      ['Birdman 2014'],      'Birdman_(film)_poster.jpg'],
  ['eternal-sunshine', 'Eternal Sunshine of the Spotless Mind', ['Eternal Sunshine', 'Spotless Mind'], 'Eternal_sunshine_of_the_spotless_mind_ver2.jpg'],
  ['requiem',          'Requiem for a Dream',          ['Requiem for a Dream 2000'], 'Requiemdream.jpg'],
  ['whats-eating',     "What's Eating Gilbert Grape",  ['Gilbert Grape', "What's Eating Gilbert Grape"], "What's_Eating_Gilbert_Grape.jpg"],
  ['big-lebowski',     'The Big Lebowski',             ['Big Lebowski', 'The Dude'], 'The_Big_Lebowski.jpg'],
  ['burn-after',       'Burn After Reading',           [],                    'Burn_After_Reading_poster.jpg'],
  ['lost-in-trans',    'Lost in Translation',          [],                    'Lost_in_Translation_(film).jpg'],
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
    description: 'Blockbuster classics everyone knows',
    answerIds: EASY_IDS,
    pickCount: 12,
  },
  {
    id: 'medium',
    label: 'Medium',
    emoji: '🟡',
    description: 'Acclaimed films, slightly less mainstream',
    answerIds: MEDIUM_IDS,
    pickCount: 12,
  },
  {
    id: 'hard',
    label: 'Hard',
    emoji: '🔴',
    description: 'Art-house and cult films for true cinephiles',
    answerIds: HARD_IDS,
    pickCount: 12,
  },
];

export const filmPostersQuiz: Quiz = {
  id: 'film-posters',
  title: 'Films by Poster',
  description: 'A poster appears — type the film name or skip. Cycles through all posters in the set.',
  timeLimitSec: 360,
  board: { type: 'image-grid', columns: 1, showImages: true, mode: 'spotlight' },
  answers: allAnswers,
  levels,
};
