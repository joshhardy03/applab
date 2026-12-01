import type { Quiz } from '../quiz';
import { periodicTableQuiz } from './periodicTable';
import { worldFlagsQuiz } from './worldFlags';
import { f1CircuitsQuiz } from './f1Circuits';
import { europeMapQuiz } from './worldMap';
import { africaMapQuiz } from './africaMap';
import { asiaMapQuiz } from './asiaMap';
import { northAmericaMapQuiz } from './northAmericaMap';
import { southAmericaMapQuiz } from './southAmericaMap';
import { oceaniaMapQuiz } from './oceaniaMap';
import { countriesOfWorldQuiz } from './countriesOfWorld';
import { premierLeagueQuiz } from './premierLeague';
import { usStatesQuiz } from './usStates';
import { usStatesMapQuiz } from './usStatesMap';
import { usStateAbbreviationsQuiz } from './usStateAbbreviations';
import { worldCapitalsQuiz } from './worldCapitals';
import { harryPotterQuiz } from './harryPotter';
import { nbaTeamsQuiz } from './nbaTeams';
import { longestRiversQuiz } from './longestRivers';
import { oscarBestPictureQuiz } from './oscarBestPicture';
import { commonWordsQuiz } from './commonWords';
import { brandLogosQuiz } from './brandLogos';
import { ww2CountriesQuiz } from './ww2Countries';
import { f1ChampionsQuiz } from './f1Champions';
import { longestCoastlinesQuiz } from './longestCoastlines';
import { eflChampionshipQuiz } from './eflChampionship';
import { eflLeagueOneQuiz } from './eflLeagueOne';
import { eflLeagueTwoQuiz } from './eflLeagueTwo';
import { eflLogosQuiz } from './eflLogos';
import { eflAllTeamsQuiz } from './eflAllTeams';
import { usPresidentsQuiz } from './usPresidents';
import { filmPostersQuiz } from './filmPosters';
import { europeSpotlightQuiz } from './europeSpotlight';
import { footballPitchQuiz } from './footballPitch';
import {
  birminghamStartersQuiz,
  wrexhamStartersQuiz,
  charltonStartersQuiz,
  huddersFieldStartersQuiz,
  peterboroughStartersQuiz,
  bradfordStartersQuiz,
  nottsCountyStartersQuiz,
  chesterfieldStartersQuiz,
  mkDonsStartersQuiz,
  swindonStartersQuiz,
} from './eflStarters';

export const SAMPLE_QUIZZES: Quiz[] = [
  // One-at-a-time spotlight / flashcard quizzes
  europeSpotlightQuiz,          // map spotlight — 46 countries, one at a time
  filmPostersQuiz,              // image flashcard — film posters with skip
  usPresidentsQuiz,             // image-grid — president photos, levels
  footballPitchQuiz,            // pitch — Premier League starting 11, team levels
  // EFL squad starters (2025/26, 5+ league starts per player)
  birminghamStartersQuiz,       // list — Birmingham City Championship starters
  wrexhamStartersQuiz,          // list — Wrexham Championship starters
  charltonStartersQuiz,         // list — Charlton Athletic Championship starters
  huddersFieldStartersQuiz,     // list — Huddersfield Town League One starters
  peterboroughStartersQuiz,     // list — Peterborough United League One starters
  bradfordStartersQuiz,         // list — Bradford City League One starters
  nottsCountyStartersQuiz,      // list — Notts County League Two starters
  chesterfieldStartersQuiz,     // list — Chesterfield League Two starters
  mkDonsStartersQuiz,           // list — MK Dons League Two starters
  swindonStartersQuiz,          // list — Swindon Town League Two starters
  // Image recognition
  brandLogosQuiz,               // image-grid — 24 logos, levels
  eflLogosQuiz,                 // image-grid — EFL badges, levels
  f1CircuitsQuiz,               // image-grid — 24 circuits, 6 min
  worldFlagsQuiz,               // image-grid — 30 flags
  // Football / Sports
  premierLeagueQuiz,            // list — 20 answers, 3 min
  nbaTeamsQuiz,                 // list — 30 answers, 6 min
  f1ChampionsQuiz,              // list — 34 champions, 8 min
  eflAllTeamsQuiz,              // grouped-list — 72 EFL clubs in league sections
  eflChampionshipQuiz,          // list — 24 Championship clubs
  eflLeagueOneQuiz,             // list — 24 League One clubs
  eflLeagueTwoQuiz,             // list — 24 League Two clubs
  // Pop culture
  harryPotterQuiz,              // list — 30 answers, 5 min
  oscarBestPictureQuiz,         // list — 35 films, 8 min
  // World maps
  europeMapQuiz,                // map  — 39 countries, 12 min
  africaMapQuiz,                // map  — 49 countries, 15 min
  asiaMapQuiz,                  // map  — 44 countries, 15 min
  northAmericaMapQuiz,          // map  — 16 countries, 8 min
  southAmericaMapQuiz,          // map  — 12 countries, 6 min
  oceaniaMapQuiz,               // map  — 6 countries, 3 min
  usStatesMapQuiz,              // map  — 50 states, 10 min
  // Classic geography
  worldCapitalsQuiz,            // list — 82 capitals, 15 min
  usStatesQuiz,                 // list — 50 answers, 10 min
  usStateAbbreviationsQuiz,     // list — 50 abbreviations, 8 min
  countriesOfWorldQuiz,         // list — 197 answers, 15 min
  longestCoastlinesQuiz,        // list — 29 countries, 8 min
  // History & language
  ww2CountriesQuiz,             // list — 30 countries, 8 min
  commonWordsQuiz,              // list — 100 words, 10 min
  // Trivia
  longestRiversQuiz,            // list — 30 rivers, 7 min
  // Board type showcases
  periodicTableQuiz,            // grid — 118 elements
];

export {
  periodicTableQuiz, worldFlagsQuiz, f1CircuitsQuiz,
  europeMapQuiz, africaMapQuiz, asiaMapQuiz,
  northAmericaMapQuiz, southAmericaMapQuiz, oceaniaMapQuiz,
  countriesOfWorldQuiz, premierLeagueQuiz, usStatesQuiz,
  usStatesMapQuiz, usStateAbbreviationsQuiz, worldCapitalsQuiz,
  harryPotterQuiz, nbaTeamsQuiz, longestRiversQuiz,
  oscarBestPictureQuiz, commonWordsQuiz, brandLogosQuiz,
  ww2CountriesQuiz, f1ChampionsQuiz, longestCoastlinesQuiz,
  eflChampionshipQuiz, eflLeagueOneQuiz, eflLeagueTwoQuiz,
  eflLogosQuiz, eflAllTeamsQuiz, usPresidentsQuiz, filmPostersQuiz,
  europeSpotlightQuiz, footballPitchQuiz,
  birminghamStartersQuiz, wrexhamStartersQuiz, charltonStartersQuiz,
  huddersFieldStartersQuiz, peterboroughStartersQuiz, bradfordStartersQuiz,
  nottsCountyStartersQuiz, chesterfieldStartersQuiz, mkDonsStartersQuiz,
  swindonStartersQuiz,
};
