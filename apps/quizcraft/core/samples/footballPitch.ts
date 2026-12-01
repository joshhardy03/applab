import type { Quiz, QuizAnswer, QuizLevel } from '../quiz';

// Pitch positions — (x, y) are normalised 0–1 on the pitch
// y=0 = attacking end (top), y=1 = defending end (bottom, where GK stands)
// x=0 = left, x=1 = right

type PosEntry = {
  id: string; display: string; accept: string[];
  x: number; y: number; position: string;
};

function pos(
  id: string, display: string, accept: string[],
  x: number, y: number, position: string,
): PosEntry {
  return { id, display, accept: [display, ...accept], x, y, position };
}

// ── Arsenal 4-3-3 ─────────────────────────────────────────────────────────────
const ARSENAL: PosEntry[] = [
  pos('ars-gk',  'David Raya',         ['Raya'],                   0.50, 0.90, 'GK'),
  pos('ars-rb',  'Ben White',          ['White'],                  0.82, 0.70, 'RB'),
  pos('ars-cb1', 'William Saliba',     ['Saliba'],                 0.62, 0.76, 'CB'),
  pos('ars-cb2', 'Gabriel Magalhães',  ['Gabriel', 'Magalhaes'],   0.38, 0.76, 'CB'),
  pos('ars-lb',  'Jurrien Timber',     ['Timber'],                 0.18, 0.70, 'LB'),
  pos('ars-dm',  'Thomas Partey',      ['Partey'],                 0.72, 0.50, 'DM'),
  pos('ars-cm',  'Martin Ødegaard',    ['Odegaard', 'Ødegaard'],   0.50, 0.46, 'CM'),
  pos('ars-cmr', 'Declan Rice',        ['Rice'],                   0.28, 0.50, 'CM'),
  pos('ars-rw',  'Bukayo Saka',        ['Saka'],                   0.80, 0.26, 'RW'),
  pos('ars-st',  'Kai Havertz',        ['Havertz'],                0.50, 0.20, 'ST'),
  pos('ars-lw',  'Gabriel Martinelli', ['Martinelli'],             0.20, 0.26, 'LW'),
];

// ── Liverpool 4-3-3 ───────────────────────────────────────────────────────────
const LIVERPOOL: PosEntry[] = [
  pos('liv-gk',  'Alisson Becker',          ['Alisson', 'Becker'],       0.50, 0.90, 'GK'),
  pos('liv-rb',  'Trent Alexander-Arnold',   ['Trent', 'TAA', 'Alexander-Arnold'], 0.82, 0.70, 'RB'),
  pos('liv-cb1', 'Ibrahima Konaté',          ['Konate', 'Konaté'],        0.62, 0.76, 'CB'),
  pos('liv-cb2', 'Virgil van Dijk',          ['Van Dijk', 'VVD'],         0.38, 0.76, 'CB'),
  pos('liv-lb',  'Andrew Robertson',         ['Robertson', 'Andy Robertson'], 0.18, 0.70, 'LB'),
  pos('liv-dm',  'Ryan Gravenberch',         ['Gravenberch'],             0.72, 0.50, 'DM'),
  pos('liv-cm',  'Alexis Mac Allister',      ['Mac Allister', 'MacAllister'], 0.50, 0.46, 'CM'),
  pos('liv-cml', 'Dominik Szoboszlai',       ['Szoboszlai'],              0.28, 0.50, 'CM'),
  pos('liv-rw',  'Mohamed Salah',            ['Salah', 'Mo Salah'],       0.80, 0.26, 'RW'),
  pos('liv-st',  'Darwin Núñez',             ['Darwin', 'Nunez', 'Núñez'], 0.50, 0.20, 'ST'),
  pos('liv-lw',  'Luis Díaz',               ['Diaz', 'Luis Diaz'],       0.20, 0.26, 'LW'),
];

// ── Manchester City 4-3-3 ─────────────────────────────────────────────────────
const MAN_CITY: PosEntry[] = [
  pos('mci-gk',  'Ederson',            ['Ederson Moraes'],         0.50, 0.90, 'GK'),
  pos('mci-rb',  'Kyle Walker',        ['Walker'],                 0.82, 0.70, 'RB'),
  pos('mci-cb1', 'Rúben Dias',         ['Ruben Dias', 'Dias'],     0.62, 0.76, 'CB'),
  pos('mci-cb2', 'Manuel Akanji',      ['Akanji'],                 0.38, 0.76, 'CB'),
  pos('mci-lb',  'Joško Gvardiol',     ['Gvardiol', 'Josko'],      0.18, 0.70, 'LB'),
  pos('mci-dm',  'Rodri',              ['Rodrigo', 'Rodri Hernandez'], 0.50, 0.46, 'DM'),
  pos('mci-cm1', 'Kevin De Bruyne',    ['De Bruyne', 'KDB'],       0.72, 0.50, 'CM'),
  pos('mci-cm2', 'Bernardo Silva',     ['Bernardo'],               0.28, 0.50, 'CM'),
  pos('mci-rw',  'Phil Foden',         ['Foden'],                  0.80, 0.26, 'RW'),
  pos('mci-st',  'Erling Haaland',     ['Haaland'],                0.50, 0.20, 'ST'),
  pos('mci-lw',  'Jeremy Doku',        ['Doku'],                   0.20, 0.26, 'LW'),
];

// ── Chelsea 4-2-3-1 ──────────────────────────────────────────────────────────
const CHELSEA: PosEntry[] = [
  pos('che-gk',   'Robert Sánchez',     ['Sanchez', 'Robert Sanchez'], 0.50, 0.90, 'GK'),
  pos('che-rb',   'Reece James',        ['James'],                  0.82, 0.70, 'RB'),
  pos('che-cb1',  'Axel Disasi',        ['Disasi'],                 0.62, 0.76, 'CB'),
  pos('che-cb2',  'Benoît Badiashile',  ['Badiashile'],             0.38, 0.76, 'CB'),
  pos('che-lb',   'Marc Cucurella',     ['Cucurella'],              0.18, 0.70, 'LB'),
  pos('che-dm1',  'Moisés Caicedo',     ['Caicedo', 'Moises Caicedo'], 0.65, 0.54, 'DM'),
  pos('che-dm2',  'Enzo Fernández',     ['Enzo', 'Fernandez'],      0.35, 0.54, 'DM'),
  pos('che-cam1', 'Noni Madueke',       ['Madueke'],                0.80, 0.36, 'AM'),
  pos('che-cam2', 'Cole Palmer',        ['Palmer'],                 0.50, 0.32, 'AM'),
  pos('che-cam3', 'Raheem Sterling',    ['Sterling'],               0.20, 0.36, 'AM'),
  pos('che-st',   'Nicolas Jackson',    ['Jackson', 'Nico Jackson'], 0.50, 0.20, 'ST'),
];

// ── Tottenham 4-2-3-1 ─────────────────────────────────────────────────────────
const TOTTENHAM: PosEntry[] = [
  pos('tot-gk',   'Guglielmo Vicario',  ['Vicario'],                0.50, 0.90, 'GK'),
  pos('tot-rb',   'Pedro Porro',        ['Porro'],                  0.82, 0.70, 'RB'),
  pos('tot-cb1',  'Cristian Romero',    ['Romero', 'Cuti Romero'],  0.62, 0.76, 'CB'),
  pos('tot-cb2',  'Micky van de Ven',   ['Van de Ven'],             0.38, 0.76, 'CB'),
  pos('tot-lb',   'Destiny Udogie',     ['Udogie'],                 0.18, 0.70, 'LB'),
  pos('tot-dm1',  'Yves Bissouma',      ['Bissouma'],               0.65, 0.54, 'DM'),
  pos('tot-dm2',  'Rodrigo Bentancur',  ['Bentancur'],              0.35, 0.54, 'DM'),
  pos('tot-cam1', 'Dejan Kulusevski',   ['Kulusevski'],             0.80, 0.36, 'AM'),
  pos('tot-cam2', 'James Maddison',     ['Maddison', 'Mad Dog'],    0.50, 0.32, 'AM'),
  pos('tot-cam3', 'Son Heung-min',      ['Son', 'Sonny'],           0.20, 0.36, 'AM'),
  pos('tot-st',   'Richarlison',        ['Richy'],                  0.50, 0.20, 'ST'),
];

function makeAnswers(entries: PosEntry[]): QuizAnswer[] {
  return entries.map(e => ({
    id: e.id,
    display: e.display,
    accept: e.accept,
    layout: { x: e.x, y: e.y, position: e.position },
  }));
}

const allAnswers: QuizAnswer[] = [
  ...makeAnswers(ARSENAL),
  ...makeAnswers(LIVERPOOL),
  ...makeAnswers(MAN_CITY),
  ...makeAnswers(CHELSEA),
  ...makeAnswers(TOTTENHAM),
];

const ARSENAL_IDS   = ARSENAL.map(e => e.id);
const LIVERPOOL_IDS = LIVERPOOL.map(e => e.id);
const MAN_CITY_IDS  = MAN_CITY.map(e => e.id);
const CHELSEA_IDS   = CHELSEA.map(e => e.id);
const TOTTENHAM_IDS = TOTTENHAM.map(e => e.id);

const levels: QuizLevel[] = [
  { id: 'arsenal',   label: 'Arsenal',   emoji: '🔴', description: 'Arsenal starting XI — 4-3-3',             answerIds: ARSENAL_IDS },
  { id: 'liverpool', label: 'Liverpool', emoji: '🔴', description: 'Liverpool starting XI — 4-3-3',           answerIds: LIVERPOOL_IDS },
  { id: 'man-city',  label: 'Man City',  emoji: '🔵', description: 'Manchester City starting XI — 4-3-3',     answerIds: MAN_CITY_IDS },
  { id: 'chelsea',   label: 'Chelsea',   emoji: '🔵', description: 'Chelsea starting XI — 4-2-3-1',           answerIds: CHELSEA_IDS },
  { id: 'tottenham', label: 'Tottenham', emoji: '⚪', description: 'Tottenham Hotspur starting XI — 4-2-3-1', answerIds: TOTTENHAM_IDS },
];

export const footballPitchQuiz: Quiz = {
  id: 'football-pitch',
  title: 'Football Starting XI',
  description: 'Name all 11 players in the starting lineup. Top 5 Premier League clubs — select a team to begin.',
  timeLimitSec: 300,
  board: { type: 'pitch' },
  answers: allAnswers,
  levels,
};
