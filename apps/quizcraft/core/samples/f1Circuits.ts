/**
 * F1 circuits — `image-grid` quiz showing circuit layout outlines.
 * Images: official F1 track icons from the Formula 1 media CDN.
 * board.showImages = true means all 24 outlines are visible upfront;
 * the player types the circuit/country name to identify each one.
 */
import type { Quiz, QuizAnswer } from '../quiz';

// [canonicalName, imageSlug, ...aliases]
const RAW: [string, string, ...string[]][] = [
  ['Bahrain', 'Bahrain', 'Sakhir'],
  ['Saudi Arabia', 'Saudi_Arabia', 'Jeddah'],
  ['Australia', 'Australia', 'Melbourne', 'Albert Park'],
  ['Japan', 'Japan', 'Suzuka'],
  ['China', 'China', 'Shanghai'],
  ['Miami', 'Miami'],
  ['Emilia-Romagna', 'Emilia_Romagna', 'Imola'],
  ['Monaco', 'Monaco', 'Monte Carlo'],
  ['Canada', 'Canada', 'Montreal', 'Gilles Villeneuve'],
  ['Spain', 'Spain', 'Barcelona', 'Catalunya'],
  ['Austria', 'Austria', 'Red Bull Ring', 'Spielberg'],
  ['Great Britain', 'Great_Britain', 'Britain', 'Silverstone'],
  ['Hungary', 'Hungary', 'Hungaroring', 'Budapest'],
  ['Belgium', 'Belgium', 'Spa', 'Spa-Francorchamps'],
  ['Netherlands', 'Netherlands', 'Zandvoort'],
  ['Italy', 'Italy', 'Monza'],
  ['Azerbaijan', 'Azerbaijan', 'Baku'],
  ['Singapore', 'Singapore', 'Marina Bay'],
  ['United States', 'United_States', 'USA', 'Austin', 'COTA'],
  ['Mexico', 'Mexico', 'Mexico City'],
  ['Brazil', 'Brazil', 'Sao Paulo', 'Interlagos'],
  ['Las Vegas', 'Las_Vegas', 'Vegas'],
  ['Qatar', 'Qatar', 'Lusail'],
  ['Abu Dhabi', 'Abu_Dhabi', 'Yas Marina'],
];

const answers: QuizAnswer[] = RAW.map(([name, slug, ...aliases]) => ({
  id: slug,
  display: name,
  accept: [name, ...aliases],
  layout: { imageUrl: `/images/f1/${slug}_Circuit.png` },
}));

export const f1CircuitsQuiz: Quiz = {
  id: 'f1-circuits',
  title: 'F1 2024 Grand Prix Circuits',
  description: 'All 24 circuit outlines are shown — name each Grand Prix location.',
  timeLimitSec: 360,
  board: { type: 'image-grid', columns: 4, showImages: true },
  answers,
};
